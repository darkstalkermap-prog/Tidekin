#include "TidalWater.h"
#include "Terrain.h"
#include "Nursery.h"
#include "Misc/App.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInterface.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "StaticMeshAttributes.h"

namespace TidalShore
{
constexpr float Tau=2.f*UE_PI;
constexpr float Shoal=.961f, Lip=1.018f;
struct FPool
{
    FVector Center;
    float Ebb, Spread;
    int32 Waves, Drift;
};
const FPool Pools[]={
    {{0,0,0},800,850,92,6},
    {{0,-6600,0},1050,360,83,5},
    {{-2380,-6110,0},420,180,31,2},
    {{2460,-6850,0},460,180,33,2}
};

FVector Spoke(float Angle,float R)
{
    return FVector(R*FMath::Cos(Angle),R*FMath::Sin(Angle),0);
}

// The authored pools stay in place below the flood. At the bottom of the
// cycle the upper sheet descends through them, including its entire skirt.
float Low(bool Fen) { return Fen ? 2.28f : .91f; }
float High(bool Fen,float Tide) { return FMath::Lerp(Low(Fen)-.61f,13.85f,Tide); }
float Profile(float R)
{
    return 1.f-FMath::SmoothStep(Shoal,Lip,R);
}
float Width(const FPool& Pool,float Tide)
{
    // Leave the old shallow margin exposed until water clears the bank.
    const float CatchUp=FMath::SmoothStep(.01f,.095f,Tide);
    return (Pool.Ebb+Pool.Spread*Tide)*(.938f+.062f*CatchUp);
}

float Trace(float Angle,bool Fen)
{
    if (Fen)
        return 1.f-.022f*FMath::Sin(5*Angle)+.013f*FMath::Cos(11*Angle)+.006f*FMath::Sin(17*Angle);
    float Edge=1.f+.021f*FMath::Sin(1-3*Angle)-.014f*FMath::Sin(7*Angle)
                     -.007f*FMath::Cos(.6f-13*Angle)+.005f*FMath::Sin(.5f-23*Angle);
    // Two narrow runs carry the highest wash to the stone steps. Their
    // bearings follow the actual nests rather than hard-coded compass angles.
    static const FVector Runs[]={
        FNurserySites::Center(0).GetSafeNormal2D(), FNurserySites::Center(1).GetSafeNormal2D()
    };
    const FVector Direction=Spoke(Angle,1);
    for (const FVector& Run : Runs)
    {
        const float Dot=float(Run.Dot(Direction));
        if (Dot>.988f)
            Edge=FMath::Lerp(Edge,1.124f,FMath::Square(FMath::SmoothStep(.988f,1.f,Dot)));
    }
    return Edge;
}

float EbbTrace(float A,bool Fen)
{
    // Match the imported contours, including Blender's mirrored Y axis.
    if (Fen) return (.944f-.023f*FMath::Sin(5*A)+.013f*FMath::Cos(11*A))*(833.f/788.f);
    return (800+37*FMath::Sin(1-3*A)-26*FMath::Sin(7*A)
               -12*FMath::Cos(.6f-13*A)+7*FMath::Sin(.5f-23*A))/800;
}

struct FSurface
{
    const FPool& Pool;
    bool Fen;
    float Radius, Height, Weight;

    FSurface(const FPool& In,float Tide)
        : Pool(In), Fen(In.Center.Y<0), Radius(Width(In,Tide)), Height(High(Fen,Tide)),
          Weight(FMath::SmoothStep(.029f,.116f,Tide)) {}

    float Shore(float A) const
    {
        const float Flood=Radius*Trace(A,Fen);
        return Weight>=1.f ? Flood : FMath::Lerp(Pool.Ebb*EbbTrace(A,Fen),Flood,Weight);
    }

    float Z(float A,float R) const
    {
        const float Outer=Radius*Trace(A,Fen);
        const float Water=(Height+1)*Profile(R/Outer)-1;
        if (Weight>=1.f) return Water;
        return R<Pool.Ebb*EbbTrace(A,Fen) ? FMath::Max(Low(Fen),Water) : Water;
    }
};

// Build transient, non-colliding render buffers once. The fast path is also
// available in cooked games, with no editor source models or asset writes.
struct FShape
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Group;
    const FName Slot=TEXT("TidalSurface");

    explicit FShape(int32 Count)
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
        Group=Data.CreatePolygonGroup();
        Attributes.GetPolygonGroupMaterialSlotNames()[Group]=Slot;
        Data.ReserveNewVertices(Count);
        Data.ReserveNewVertexInstances(Count);
        Data.ReserveNewEdges(3*Count);
        Data.ReserveNewTriangles(2*Count);
        Data.ReserveNewPolygons(2*Count);
    }

    FVertexInstanceID Point(FVector3f P,FLinearColor Color,FVector3f Normal=FVector3f(0,0,1))
    {
        const auto Vertex=Data.CreateVertex();
        const auto Corner=Data.CreateVertexInstance(Vertex);
        Attributes.GetVertexPositions()[Vertex]=P;
        Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(P.X,P.Y)/128.f);
        Attributes.GetVertexInstanceNormals()[Corner]=Normal;
        Attributes.GetVertexInstanceTangents()[Corner]=FVector3f(Normal.Z,0,-Normal.X).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
        Attributes.GetVertexInstanceColors()[Corner]=FVector4f(Color.R,Color.G,Color.B,1.f);
        return Corner;
    }

    void Triangle(FVertexInstanceID A,FVertexInstanceID B,FVertexInstanceID C)
    {
        const FVertexInstanceID Face[]={A,B,C};
        Data.CreateTriangle(Group,Face);
    }

    UStaticMesh* Finish(UMaterialInterface* Material)
    {
        auto* Shape=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        auto& Surface=Shape->GetStaticMaterials().Emplace_GetRef(Material,Slot);
        Surface.UVChannelData=FMeshUVChannelInfo(128.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Shape->BuildFromMeshDescriptions(LODs,Options) ? Shape : nullptr;
    }
};

UStaticMesh* Sheet(UMaterialInterface* Water,bool Fen)
{
    constexpr int32 Segments=256;
    // Densely sample the curved lip so the water meets low spots in the mud
    // without exposing a vertical face, including on the two little pools.
    constexpr float Rings[]={.13f,.25f,.37f,.46f,.54f,.62f,.68f,.73f,.78f,.82f,
        .86f,.89f,.92f,.94f,.953f,Shoal,.97f,.98f,.987f,.992f,.996f,1.f,1.004f,1.01f,Lip};
    FShape Mesh(1+UE_ARRAY_COUNT(Rings)*Segments);
    const FLinearColor Deep(Fen ? FColor(21,60,75) : FColor(23,74,74));
    const FLinearColor Clear(Fen ? FColor(69,138,145) : FColor(62,135,126));
    const FLinearColor Shallow(Fen ? FColor(122,173,164) : FColor(127,156,114));
    const FLinearColor Sand(Fen ? FColor(174,193,181) : FColor(176,190,139));
    const FLinearColor Silt(Fen ? FColor(87,109,107) : FColor(109,108,80));
    const FLinearColor Froth(FColor(217,230,208));
    const auto Axis=Mesh.Point(FVector3f(0,0,14),Deep);
    FVertexInstanceID Inner[Segments], Outer[Segments];
    for (float R : Rings)
    {
        const float Slope=Profile(R);
        for (int I=0;I<Segments;++I)
        {
            const float A=Tau*I/Segments;
            const FVector Ray=Spoke(A,1.f);
            const float Grain=.43f*FMath::Sin(31*A)+.34f*FMath::Cos(59*A)+.23f*FMath::Sin(97*A);
            const float Edge=.006f*Grain*FMath::SmoothStep(Shoal,Lip,R);
            const FVector P=Ray*(1000*(R+Edge)*Trace(A,Fen));
            // M_Lagoon contributes the moving wind normals and fine silt.
            // This larger color field describes submerged sand bars.
            const float Banks=FMath::PerlinNoise2D(FVector2D(P.X/211.,P.Y/159.));
            const float Shoals=FMath::PerlinNoise2D(FVector2D(P.X/79.,P.Y/48.));
            const float Depth=R+.12f*Banks+.032f*Shoals;
            FLinearColor Tint=FMath::Lerp(Deep,Clear,FMath::SmoothStep(.08f,.78f,Depth));
            Tint=FMath::Lerp(Tint,Shallow,FMath::SmoothStep(.64f,.95f,Depth));
            Tint=FMath::Lerp(Tint,Sand,FMath::SmoothStep(.905f,1.f,R+.014f*Shoals));
            // A broken foamy seam catches on submerged silt as the tilted
            // lip meets the uneven ground. The outermost wash is darker.
            const float Toe=R+.005f*Grain;
            const float Bubbles=FMath::Clamp(.41f+.32f*Grain+.85f*Shoals,0.f,.86f);
            Tint=FMath::Lerp(Tint,Silt,FMath::SmoothStep(.982f,1.004f,Toe));
            Tint=FMath::Lerp(Tint,Froth,Bubbles*(1-FMath::SmoothStep(0.f,.006f,FMath::Abs(Toe-.996f))));
            const float Lift=.14f*FMath::Sin(float(P.X*.088+P.Y*.019))+.15f*Shoals;
            const float Fall=.16f*FMath::Sin(UE_PI*Slope);
            const FVector3f N(float(Ray.X)*Fall,float(Ray.Y)*Fall,1);
            Outer[I]=Mesh.Point(FVector3f(float(P.X),float(P.Y),(14+Lift)*Slope),Tint,N.GetSafeNormal());
        }
        for (int I=0;I<Segments;++I)
        {
            const int J=(I+1)%Segments;
            if (R==Rings[0]) Mesh.Triangle(Axis,Outer[J],Outer[I]);
            else
            {
                Mesh.Triangle(Inner[I],Outer[J],Outer[I]);
                Mesh.Triangle(Inner[I],Inner[J],Outer[J]);
            }
        }
        for (int I=0;I<Segments;++I) Inner[I]=Outer[I];
    }
    return Mesh.Finish(Water);
}

// A tapered wave crest with small ribbons and detached bubbles behind the
// main break. Its local X axis runs along shore and Y points into the pool.
UStaticMesh* Curl(UMaterialInterface* Water,bool Foam)
{
    FShape Mesh(96);
    const FLinearColor Edge(Foam ? FColor(157,197,179) : FColor(89,150,148));
    const FLinearColor Cap(Foam ? FColor(239,247,223) : FColor(162,210,209));
    auto Ribbon=[&](float X,float Y,float Length,float Width,int Count)
    {
        FVertexInstanceID Left,Right;
        for (int J=0;J<=Count;++J)
        {
            const float T=float(J)/Count;
            const float U=X+Length*(T-.5f);
            const float V=Y+U*U*.0013f+.51f*FMath::Sin(U*.16f)+.34f*FMath::Cos(.42f*U);
            const float Crest=FMath::Sin(T*UE_PI);
            const float Half=Width*(.04f+Crest*(.74f+.21f*FMath::Sin(.31f*U)));
            const auto Tip=Mesh.Point(FVector3f(U,V-Half,0),FMath::Lerp(Edge,Cap,Crest));
            const auto Back=Mesh.Point(FVector3f(U,V+Half,.19f*Crest),Cap);
            if (J>0)
            {
                Mesh.Triangle(Left,Right,Tip);
                Mesh.Triangle(Tip,Right,Back);
            }
            Left=Tip; Right=Back;
        }
    };
    Ribbon(0,0,100,2.21f,18);
    Ribbon(-19,4,31,1.08f,6);
    if (Foam)
    {
        Ribbon(20,6,23,1.27f,5);
        Ribbon(36,4,12,.83f,3);
        Ribbon(-5,8,6,1.43f,3);
        Ribbon(-28,6,5,1.34f,3);
        Ribbon(9,4,4,.98f,3);
    }
    return Mesh.Finish(Water);
}
} // namespace TidalShore

bool FTidalWater::Contains(FVector Point,float Tide,float Inset)
{
    using namespace TidalShore;
    // Only points close to a moving edge need a full contour sample.
    for (const FPool& Pool:Pools)
    {
        const FVector Offset=Point-Pool.Center;
        const float D=float(Offset.Size2D())+Inset;
        const float R=Pool.Ebb+Pool.Spread*Tide;
        if (D>1.14f*R) continue;
        if (D<.8f*R) return true;
        const FSurface Surface(Pool,Tide);
        if (D<Surface.Shore(float(FMath::Atan2(Offset.Y,Offset.X)))) return true;
    }
    return false;
}

float FTidalWater::SurfaceHeight(FVector Point,float Tide)
{
    if (Point.X<-15000 && Terrain::RiverDistance(Point)<550.) return 300.6f;
    using namespace TidalShore;
    const int32 Index=Point.Y>-4000 ? 0 : Point.X<-1610 ? 2 : Point.X>1610 ? 3 : 1;
    const FSurface Surface(Pools[Index],Tide);
    const FVector Offset=Point-Surface.Pool.Center;
    return Surface.Z(float(FMath::Atan2(Offset.Y,Offset.X)),float(Offset.Size2D()));
}

void FTidalWater::FBatch::Init(USceneComponent* Root,UStaticMesh* Shape,int32 Capacity)
{
    if (!ensure(Shape)) return;
    Mesh=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
    Mesh->SetupAttachment(Root);
    Mesh->SetMobility(EComponentMobility::Movable);
    Mesh->SetStaticMesh(Shape);
    Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    Mesh->SetCanEverAffectNavigation(false);
    Mesh->SetGenerateOverlapEvents(false);
    Mesh->SetVisibleInRayTracing(false);
    Mesh->SetAffectDistanceFieldLighting(false);
    Mesh->SetCastShadow(false);
    Mesh->SetReceivesDecals(false);
    Mesh->RegisterComponent();
    Poses.Reserve(Capacity);
}

void FTidalWater::FBatch::Submit()
{
    if (!Mesh || Poses.IsEmpty()) { Poses.Reset(); return; }
    if (Mesh->GetInstanceCount()==0) Mesh->AddInstances(Poses,false,false,false);
    else Mesh->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
    Poses.Reset();
}

void FTidalWater::Init(USceneComponent* Root,UMaterialInterface*)
{
    using namespace TidalShore;
    // A cooked -nullrhi run has no render resources. The simulation uses
    // the shoreline contours above independently of these visual sheets.
    if (!FApp::CanEverRender() || !ensure(Root && Root->GetOwner()) || Basin.Mesh) return;
    auto* Water=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Lagoon.M_Lagoon"));
    if (!ensure(Water)) return;
    Basin.Init(Root,Sheet(Water,false),1);
    Fen.Init(Root,Sheet(Water,true),3);
    Breakers.Init(Root,Curl(Water,true),256);
    Glints.Init(Root,Curl(Water,false),192);
    Driftwood.Init(Root,LoadObject<UStaticMesh>(nullptr,TEXT("/Game/Basin/Habitat/Timber.Timber")),16);
    Lilies.Mesh=Root->GetOwner()->FindComponentByTag<UInstancedStaticMeshComponent>(TEXT("TidalLilies"));
    if (Lilies.Mesh)
    {
        LilyBeds.SetNum(Lilies.Mesh->GetInstanceCount());
        Lilies.Poses.Reserve(LilyBeds.Num());
        for (int32 I=0;I<LilyBeds.Num();++I) Lilies.Mesh->GetInstanceTransform(I,LilyBeds[I]);
    }
    Show(0,0,true);
}

void FTidalWater::Show(float Tide,float Time,bool Title)
{
    using namespace TidalShore;
    if (!Basin.Mesh) return;
    if (Title) Tide=0;
    Tide=FMath::Clamp(Tide,0.f,1.f);
    if (Time==LastTime && Tide==LastTide) return;
    const bool Moved=Tide!=LastTide;
    LastTime=Time;
    LastTide=Tide;
    for (const FPool& Pool : Pools)
    {
        const FSurface Water(Pool,Tide);
        if (Moved)
        {
            const float S=Water.Radius*.001f;
            auto& Group=Water.Fen ? Fen : Basin;
            Group.Poses.Emplace(FQuat::Identity,Pool.Center-FVector::UpVector,
                                FVector(S,S,(Water.Height+1)/14.f));
        }

        // Neighboring sections break together. Each crest rolls partway up
        // the sand, fans out and vanishes before restarting farther offshore.
        const float Clock=Time+Pool.Ebb*.021f;
        const float Run=Pool.Ebb+Pool.Spread*Tide;
        const float Pitch=Tau*Run/Pool.Waves;
        const float Top=FMath::Max(Low(Water.Fen),Water.Height);
        for (int I=0;I<Pool.Waves;++I)
        {
            const float Scatter=FMath::Sin(I*17.17f);
            const float A=Tau*(I+.16f*Scatter)/Pool.Waves+.012f*FMath::Sin(Clock*.61f+I);
            const float Crest=FMath::Frac(Clock*.316f+1.6f+.49f*FMath::Sin(A*5.0f)+.21f*Scatter);
            const float Pulse=FMath::Sin(UE_PI*Crest);
            const float Wave=.54f+.24f*FMath::Cos(3*A-Clock*1.4f)+.18f*FMath::Cos(13*A+Clock*.76f);
            const float Edge=Water.Shore(A);
            const float Radius=Edge*(.923f+.041f*Crest+.013f*Scatter);
            const float Grade=(Water.Shore(A+.009f)-Water.Shore(A-.009f))/(.018f*Edge);
            const float Turn=A+.25f*Tau-FMath::Atan(Grade)+.078f*Scatter;
            const float Strength=Pulse*(.41f+.65f*Wave)*(.47f+.59f*Tide);
            const float Length=Pitch*(.02f+Strength*(.94f+.34f*Scatter));
            const float Breadth=.025f+Strength*(1.78f+.59f*FMath::Sin(6*A+Clock+I*2.19f));
            FVector P=Pool.Center+Spoke(A,Radius);
            P.Z=Water.Z(A,Radius)+.39f;
            Breakers.Poses.Emplace(FQuat(FVector::UpVector,Turn),P,FVector(.01f*Length,Breadth,1));
        }

        // Shorter ripples follow the prevailing wind across the interior.
        // Phases wrap only where the geometry has tapered down to a speck.
        const int Count=Pool.Waves*2/3;
        for (int I=0;I<Count;++I)
        {
            const float Phase=FMath::Frac(Clock*(.301f+.035f*FMath::Cos(I*2.7f))+I*.713f);
            const float Pulse=FMath::Square(FMath::Sin(UE_PI*Phase));
            const float A=I*2.399963f+Pool.Ebb*.22f;
            const float Heading=.39f+.21f*FMath::Sin(A+Clock*.21f);
            const float Radius=Run*(.087f+.723f*FMath::Sqrt((I+.5f)/Count));
            FVector P=Pool.Center+Spoke(A,Radius)+Spoke(Heading,(Phase-.5f)*123);
            P.Z=Top+.36f;
            const float Size=.015f+Pulse*(.57f+.21f*Tide+.18f*FMath::Cos(A));
            Glints.Poses.Emplace(FQuat(FVector::UpVector,Heading+.25f*Tau),P,FVector(Size*1.1f,Size*.81f,1));
        }

        // The current carries forked sticks and short wake lines. Computing
        // their position from simulation time makes a loaded tide repeatable.
        for (int I=0;I<Pool.Drift;++I)
        {
            const float Phase=I*2.39f+Clock*.77f;
            const float Scale=.69f+.22f*FMath::Sin(I*8.21f);
            const float A=Tau*(I+.28f*Scale)/Pool.Drift+Clock*(.023f+.008f*Scale);
            const float Radius=Run*(.54f+.27f*Scale)+13*FMath::Cos(Phase);
            FVector P=Pool.Center+Spoke(A,Radius);
            P.Z=Top-.79f+FMath::Sin(Phase*2)*.38f;
            const float Yaw=90+FMath::RadiansToDegrees(A)+32*FMath::Cos(Phase*.39f);
            const FRotator Float(1.8*FMath::Sin(Phase),Yaw,4*FMath::Cos(Phase));
            Driftwood.Poses.Emplace(Float.Quaternion(),P,FVector(Scale,Scale*.7,Scale*.69));
            for (int Side : {-1,1})
            {
                FVector Wake=P+Spoke(A,Side*16*Scale)-Spoke(A+.25f*Tau,31*Scale);
                Wake.Z=Top+.42f;
                const float CurlSize=Scale*(.46f+.13f*FMath::Cos(1.7f*Phase+Side));
                Glints.Poses.Emplace(FQuat(FVector::UpVector,A+.25f*Tau+.28f*Side),
                                    Wake,FVector(CurlSize,CurlSize*.76f,1));
            }
        }
    }

    // Pad roots stay in the reed beds, letting the stalks flex as the sheet
    // rises. Derive every frame from the original authored transform.
    for (int I=0;I<LilyBeds.Num();++I)
    {
        const FTransform& Bed=LilyBeds[I];
        FVector P=Bed.GetLocation();
        const float Phase=Time*.91f+I*1.59f;
        const float Rise=SurfaceHeight(P,Tide)-Low(P.Y<-4000);
        P+=FVector(6*FMath::Cos(Phase),3*FMath::Sin(Phase),Rise+.23f*FMath::Sin(Phase*2));
        const FQuat Flex(FVector::UpVector,.06f*FMath::Cos(Phase*.64f));
        Lilies.Poses.Emplace(Flex*Bed.GetRotation(),P,Bed.GetScale3D());
    }
    Basin.Submit();
    Fen.Submit();
    Breakers.Submit();
    Glints.Submit();
    Driftwood.Submit();
    Lilies.Submit();
}
