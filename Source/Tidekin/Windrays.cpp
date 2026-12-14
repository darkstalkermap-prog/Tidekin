#include "Windrays.h"
#include "Windway.h"
#include "Terrain.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInterface.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace FrostWings
{
using V=FVector3f;
using C=FLinearColor;
constexpr float Tau=UE_PI*2;
constexpr float FinLength=20.f;
constexpr float TailLength=15.f;
const C Ink(FColor(19,39,76)), Deep(FColor(19,71,121)), Sea(FColor(26,165,201));
const C Opal(FColor(123,225,225)), Ice(FColor(242,243,213)), Gold(FColor(255,174,45));
const C Saffron(FColor(218,84,24)), Black(FColor(3,9,23));

// The pigment belongs to the skin. Both faces have volume and their own
// pattern, so a ray overhead can be recognised by its ventral chevrons.
struct FRayShape
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Group;
    const FName Slot=TEXT("Windray");
    using Loop=TArray<FVertexInstanceID>;
    FRayShape()
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
        Group=Data.CreatePolygonGroup();
        Attributes.GetPolygonGroupMaterialSlotNames()[Group]=Slot;
    }
    FVertexInstanceID Point(V P,V N,C Color)
    {
        const auto Vertex=Data.CreateVertex();
        const auto Corner=Data.CreateVertexInstance(Vertex);
        Attributes.GetVertexPositions()[Vertex]=P;
        Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(P.X+P.Y*.3f,P.Z+P.Y)/40.f);
        Attributes.GetVertexInstanceNormals()[Corner]=N;
        const V Axis=FMath::Abs(N.Y)>.95f ? V(1,0,0) : V(0,1,0);
        Attributes.GetVertexInstanceTangents()[Corner]=V::CrossProduct(Axis,N).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
        Attributes.GetVertexInstanceColors()[Corner]=FVector4f(Color.R,Color.G,Color.B,1);
        return Corner;
    }
    void Join(Loop& Last,Loop& Next)
    {
        for (int I=0;I<Last.Num();++I)
        {
            const int J=(I+1)%Last.Num();
            const FVertexInstanceID A[]={Last[I],Last[J],Next[J]};
            const FVertexInstanceID B[]={Last[I],Next[J],Next[I]};
            Data.CreateTriangle(Group,A);
            Data.CreateTriangle(Group,B);
        }
        Swap(Last,Next);
        Next.Reset();
    }
    // Surface parameterisation with shared rings. Evaluate the true normal
    // from the two surface derivatives for tapered edges and spiralling horns.
    template<class Position,class Dye>
    void Sweep(int Length,int Sides,Position Shape,Dye Tint)
    {
        Loop Last,Next;
        for (int I=0;I<=Length;++I)
        {
            const float U=float(I)/Length;
            for (int J=0;J<Sides;++J)
            {
                const float A=-Tau*J/Sides;
                const V P=Shape(U,A);
                const V Along=Shape(FMath::Min(U+.003f,1.f),A)-Shape(FMath::Max(0.f,U-.003f),A);
                const V Around=Shape(U,A+.014f)-Shape(U,A-.014f);
                const V Normal=V::CrossProduct(Around,Along).GetSafeNormal(1.e-15f,V(0,0,1));
                Next.Add(Point(P,Normal,Tint(U,A,P)));
            }
            Join(Last,Next);
        }
    }
    void Lens(V Center,V Radius,C Tint,int Sides=16)
    {
        Sweep(8,Sides,[&](float U,float A)
        {
            const float Theta=(U-.5f)*3.13f;
            const float R=FMath::Cos(Theta);
            return Center+Radius*V(FMath::Sin(Theta),R*FMath::Cos(A),R*FMath::Sin(A));
        },[&](float,float,V){return Tint;});
    }
    UStaticMesh* Finish(UMaterialInterface* Material)
    {
        auto* Shape=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        auto& Surface=Shape->GetStaticMaterials().Emplace_GetRef(Material,Slot);
        Surface.UVChannelData=FMeshUVChannelInfo(40.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Shape->BuildFromMeshDescriptions(LODs,Options) ? Shape : nullptr;
    }
};

UStaticMesh* Mantle(UMaterialInterface* Material)
{
    FRayShape M;
    M.Sweep(42,52,[](float U,float A)
    {
        const float X=-79+140*U;
        const float R=FMath::Sqrt(FMath::Max(.001f,1.f-FMath::Square(2*U-1)));
        const float Head=FMath::SmoothStep(.08f,.79f,U);
        return V(X,(13+24*Head)*R*FMath::Cos(A),
            4*FMath::Sin(3*U)+(8+8*Head)*R*FMath::Sin(A));
    },[](float U,float A,V P)
    {
        const float Z=FMath::Sin(A);
        const float Band=.5f+.5f*FMath::Sin(U*44+FMath::Abs(P.Y)*.31f);
        if (Z<-.5f) return Band>.92f && U>.47f && U<.79f ? Deep : Ice;
        if (Z<-.29f) return Opal;
        if (Z<-.14f) return Ink;
        if (Z<.09f) return Gold;
        if (FMath::Abs(P.Y)<1.6f) return Opal;
        if (FMath::Abs(P.Y)<4.6f) return Ink;
        return FMath::Lerp(Deep,Sea,.7f*Band);
    });
    // A flexible arched mouth and a narrow golden lower rim.
    for (int K=0;K<2;++K)
        M.Sweep(20,8,[K](float U,float A)
        {
            const float S=2*U-1;
            return V(58.f-6.41f*S*S-1.4f*K+1.3f*FMath::Cos(A),14.f*S,
                -3.5f-2.3f*S*S-2.f*K-(1.45f-.51f*K)*FMath::Sin(A));
        },[K](float,float,V){return K==0 ? Black : Gold;});
    for (int Sign:{-1,1})
    {
        const float S=float(Sign);
        // Paired, inward-curving sensory horns with ivory tips.
        M.Sweep(18,14,[S](float U,float A)
        {
            const float Width=(1-U)*8.4f+.13f;
            return V(35+43*U,S*(18+12*FMath::Sin(2.8f*U))+Width*FMath::Cos(A),
                6.f*U-9.f*FMath::Sin(2.8f*U)+.76f*Width*FMath::Sin(A));
        },[](float U,float A,V)
        {
            if (U>.89f) return Ice;
            if (U>.64f) return Gold;
            if (U>.56f) return Ink;
            return FMath::Sin(A)>.2f ? Sea : Deep;
        });
        V Eye(37,S*22,5);
        M.Lens(Eye,V(9,7,7),Ink);
        M.Lens(Eye+V(2,S*3,0),V(6.8f,5.4f,5.8f),Gold);
        M.Lens(Eye+V(3,S*5,0),V(5,4.3f,3.3f),Black);
        M.Lens(Eye+V(5,S*8,1.9f),V(1.3f),Ice,9);
        // A swept pair of thin stabilizers swept back from the tail root.
        M.Sweep(14,14,[S](float U,float A)
        {
            const float R=FMath::Sin(.03f+U*3.08f);
            return V(-77+80*U,S*(16-10*U)+R*2.3f*FMath::Cos(A),
                6.f+16.f*R*(1-U)+R*(18-10*U)*FMath::Sin(A));
        },[](float U,float A,V)
        {
            return FMath::Sin(A)>.8f ? Gold : U<.28f ? Sea : Ink;
        });
    }
    return M.Finish(Material);
}

UStaticMesh* Blade(UMaterialInterface* Material,int Segment)
{
    FRayShape M;
    // Profile rings run along +Y. Use the lower contour for the first
    // half-turn so the airfoil has the same outward winding as the body.
    M.Sweep(10,56,[Segment](float U,float A)
    {
        const float Y=FMath::Lerp(-2.6f,Segment==FWindrays::Sections-1 ? FinLength : FinLength+2.6f,U);
        const float T=FMath::Clamp((Segment+Y/FinLength)/FWindrays::Sections,0.f,1.f);
        const float Sweep=FMath::Sin(UE_PI*T);
        const float Width=FMath::Pow(1.f-T,.72f)*(59.f+4*Sweep)+.18f;
        const float D=FMath::Cos(A);
        const float Ripple=1.8f*FMath::Sin(29.f*T)*FMath::Max(0.f,-D)*Sweep;
        const float X=-4+27*T*T+9*Sweep+Width*D+Ripple;
        const float Depth=(1-T)*(10.3f-4.1f*T)+.33f;
        const float Z=3.2f*Sweep*(1-D*D)+T*T*4.f-Depth*FMath::Sin(A)*(1.f+.31f*D);
        return V(X,Y,Z);
    },[Segment](float,float A,V P)
    {
        const float T=(Segment+P.Y/FinLength)/FWindrays::Sections;
        const float Along=FMath::Cos(A);
        const bool Top=FMath::Sin(A)<0;
        const float Edge=FMath::Abs(Along);
        if (T>.956f) return Ice;
        if (T>.865f) return T>.9f ? Gold : Saffron;
        if (Edge>.978f || T>.828f) return Ink;
        if (Edge>.909f) return Gold;
        if (Edge>.855f) return Ink;

        // Concentric markings sit on both surfaces of the fin. On the
        // underside pale bars reach the dark contour from the belly.
        const float Ring=FMath::Square((T-.59f)*9.4f)+FMath::Square((Along-.14f)*2.58f);
        if (Ring<.11f) return Opal;
        if (Ring<.34f) return Ink;
        if (Ring<.72f) return Gold;
        if (Ring<1.13f) return Deep;
        const float Ray=FMath::Sin(T*48+Along*3.4f+2*FMath::Sin(5*T));
        if (Ray>.75f && Along<-.27f) return Opal;
        if (Ray<-.74f && Along<-.22f) return Deep;
        if (!Top && T<.47f && Along<.67f)
            return Ray<-.57f ? Sea : Ice;
        if (Along>.5f) return Ray<0 ? Ink : Deep;
        return FMath::Lerp(Deep,Sea,.64f+.35f*Ray);
    });
    return M.Finish(Material);
}

UStaticMesh* Ribbon(UMaterialInterface* Material,int Segment)
{
    FRayShape M;
    M.Sweep(10,18,[Segment](float U,float A)
    {
        const float X=FMath::Lerp(-TailLength-1.5f,1.5f,U);
        const float T=(Segment-X/TailLength)/FWindrays::Ribbons;
        const float Tip=FMath::Exp(-FMath::Square((T-.863f)*13.f));
        const float Width=4.3f*(1-T)+7.8f*Tip+.33f;
        return V(X,Width*FMath::Cos(A),((1-T)*3.45f+Tip*3.34f+.18f)*FMath::Sin(A));
    },[Segment](float,float A,V P)
    {
        const float T=(Segment-P.X/TailLength)/FWindrays::Ribbons;
        if (T>.92f) return Ice;
        if (T>.77f) return FMath::Abs(FMath::Cos(A))>.77f ? Gold : Sea;
        return FMath::Abs(FMath::Cos(A))>.64f ? Gold : Deep;
    });
    return M.Finish(Material);
}

double Phase(int Index,double Time)
{
    const double Beat=Time*.48+Index*UE_TWO_PI/3.;
    return Beat+.17*FMath::Sin(2.*Beat);
}

double Stroke(int Index,int Section,double Time)
{
    const double Span=double(Section)/FWindrays::Sections;
    const double Clock=Time*(3.67+.134*Index)+Index*1.89;
    const double Active=FMath::SmoothStep(-.32,.50,FMath::Cos(.82*Time+1.68*Index));
    const double Drive=FMath::Sin(Clock-Span*1.84);
    return 3.+Span*11.+(3.+Active*(20.+14.*Span))*Drive;
}
}

FVector FWindrays::Flight(int Index,float Time)
{
    const double A=FrostWings::Phase(Index,Time);
    const double U=FMath::Cos(A);
    const double X=17160.+920.*U;
    const double Y=345.*FMath::Sin(A)*(1.-.25*U);
    const double Z=245.+57.*Index+54.*FMath::Sin(2*A)+14.*FMath::Sin(Time*(3.67+.134*Index)+Index*1.89);
    return FVector(X,Y,Terrain::Height(FVector(X,Y,0))+Z);
}

bool FWindrays::Init(USceneComponent* Root,UMaterialInterface* Dye)
{
    if (!FApp::CanEverRender()) return true;
    auto* Pigment=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    if (!Pigment || !Root || !Dye) return false;
    UStaticMesh* BodyMesh=FrostWings::Mantle(Pigment);
    UStaticMesh* Wings[Sections]={};
    UStaticMesh* Tail[Ribbons]={};
    if (!BodyMesh) return false;
    for (int I=0;I<Sections;++I)
    {
        Wings[I]=FrostWings::Blade(Pigment,I);
        if (!Wings[I]) return false;
    }
    for (int I=0;I<Ribbons;++I)
    {
        Tail[I]=FrostWings::Ribbon(Pigment,I);
        if (!Tail[I]) return false;
    }
    auto Mount=[Root](UStaticMesh* Mesh)
    {
        auto* Part=NewObject<UStaticMeshComponent>(Root->GetOwner());
        Part->SetupAttachment(Root);
        Part->SetMobility(EComponentMobility::Movable);
        Part->SetStaticMesh(Mesh);
        Part->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Part->SetCanEverAffectNavigation(false);
        Part->SetCastShadow(true);
        Part->RegisterComponent();
        return Part;
    };
    for (auto& Ray:Animals)
    {
        Ray.Torso=Mount(BodyMesh);
        for (auto& Side:Ray.Wing)
            for (int I=0;I<Sections;++I) Side[I]=Mount(Wings[I]);
        for (int I=0;I<Ribbons;++I) Ray.Tail[I]=Mount(Tail[I]);
    }
    bReady=true;
    Update(0,true);
    return true;
}

void FWindrays::Update(float Time,bool Visible,const FWindway* Escort)
{
    if (!bReady || !FApp::CanEverRender()) return;
    if (bShown!=Visible || (FlyingWithFamily && !Escort))
    {
        bShown=Visible;
        for (auto& Ray:Animals)
        {
            Ray.Torso->SetVisibility(Visible);
            for (auto& Side:Ray.Wing) for (auto* Fin:Side) Fin->SetVisibility(Visible);
            for (auto* Tip:Ray.Tail) Tip->SetVisibility(Visible);
        }
    }
    FlyingWithFamily=Escort!=nullptr;
    if (!Visible) return;
    for (int N=0;N<Flock;++N)
    {
        auto& Ray=Animals[N];
        FVector P=Flight(N,Time);
        const FVector After=Flight(N,Time+.12f)-P;
        const FVector Before=P-Flight(N,Time-.12f);
        FRotator Attitude=(Before+After).Rotation();
        const double Turn=FMath::FindDeltaAngleDegrees(Before.Rotation().Yaw,After.Rotation().Yaw);
        Attitude.Roll=FMath::Clamp(Turn*1.6,-35.,35.);
        Attitude.Pitch=FMath::Clamp(Attitude.Pitch*.62,-18.,18.);
        double Size=1.-N*.096;
        if (Escort)
        {
            const auto& A=*Escort;
            const bool Landed=A.Mode==FWindway::EFlight::Home;
            const bool Chart=A.Mode==FWindway::EFlight::Map;
            const bool Appear=N==0 || (Landed && A.Hits>=A.Goal());
            if (Ray.Torso->IsVisible()!=Appear)
            {
                Ray.Torso->SetVisibility(Appear);
                for (auto& Side:Ray.Wing) for (auto* Fin:Side) Fin->SetVisibility(Appear);
                for (auto* Tip:Ray.Tail) Tip->SetVisibility(Appear);
            }
            if (!Appear) continue;
            const float Float=FMath::Sin(2.4f*Time+N);
            Size=N==0 ? .54 : .92;
            const float Side=N==0 ? (Chart ? 186 : Landed ? 223 : 272) : (N==1 ? -346.f : 156.f);
            const double Along=N ? 580. : (Chart ? 62. : Landed ? 30. : 140.);
            P=A.Position()+A.Forward()*Along+A.Right()*Side+
                FVector(0,0,(N ? 125. : Landed ? -47. : Chart ? 62. : 28.)+Float*18.);
            Attitude=A.Attitude();
            Attitude.Roll*=.60;
            Attitude.Pitch=Attitude.Pitch*.58f+6*Float;
        }
        const FTransform Body(Attitude,P,FVector(Size));
        Ray.Torso->SetWorldTransform(Body);

        for (int Side=0;Side<2;++Side)
        {
            const double Sign=Side ? 1. : -1.;
            FVector Joint(0.,Sign*17.,3.);
            for (int I=0;I<Sections;++I)
            {
                const double Stroke=FrostWings::Stroke(N,I,Time);
                const FRotator Rotation(0.,0.,-Stroke*Sign);
                const FTransform Section(Rotation,Joint,FVector(1.,Sign,1.));
                // Mirror the same foil about the centreline. A small overlap
                // inside each joint seals the membrane in a deep downstroke.
                Ray.Wing[Side][I]->SetWorldTransform(FTransform(
                    Body.GetRotation()*Section.GetRotation(),Body.TransformPosition(Joint),Section.GetScale3D()*Size));
                Joint=Section.TransformPosition(FVector(0,FrostWings::FinLength,0));
            }
        }
        FVector Base(-66.,0.,0.);
        for (int I=0;I<Ribbons;++I)
        {
            const double Lag=Time*2.93+N*1.32-I*.54;
            const double Yaw=(4.5+I*1.9)*FMath::Sin(Lag)-Attitude.Roll*(.27+.086*I);
            const double Lift=5.-(5.+1.55*I)*FMath::Cos(Lag);
            const FTransform Joint(FRotator(Lift,Yaw,0.),Base);
            Ray.Tail[I]->SetWorldTransform(Joint*Body);
            Base=Joint.TransformPosition(FVector(-FrostWings::TailLength,0.,0.));
        }
    }
}

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinRayFlight,"Tidekin.Sim.WindrayFlight",
    EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter)
bool FTidekinRayFlight::RunTest(const FString&)
{
    double Closest=1.e6, MinHeight=1.e6, Margin=1.e6, Peak=0, Trough=0;
    for (int Frame=0;Frame<=6000;++Frame)
    {
        const float T=Frame/60.f;
        for (int I=0;I<FWindrays::Flock;++I)
        {
            const FVector P=FWindrays::Flight(I,T);
            MinHeight=FMath::Min(MinHeight,P.Z-Terrain::Height(P));
            const double DX=FMath::Max(0.,17830.-P.X);
            const double DY=FMath::Max(0.,550.-FMath::Abs(P.Y));
            Margin=FMath::Min(Margin,FMath::Sqrt(DX*DX+DY*DY));
            for (int J=0;J<I;++J)
                Closest=FMath::Min(Closest,FVector::Dist2D(P,FWindrays::Flight(J,T)));
            const double Angle=FrostWings::Stroke(I,FWindrays::Sections-1,T);
            Peak=FMath::Max(Peak,Angle);
            Trough=FMath::Min(Trough,Angle);
        }
    }
    AddInfo(FString::Printf(TEXT("Windray flight, closest %.1f cm, low pass %.1f cm, shards %.1f cm"),Closest,MinHeight,Margin));
    TestTrue(TEXT("Wings stay clear of the shard rows"),Margin>220.);
    TestTrue(TEXT("The formation keeps its distance"),Closest>390.);
    TestTrue(TEXT("The flock has room for a downstroke"),MinHeight>175.);
    TestTrue(TEXT("The wing tips flex through a full beat"),Peak>38. && Trough<-16.);
    return true;
}
#endif
