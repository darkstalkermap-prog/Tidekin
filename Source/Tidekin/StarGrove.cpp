#include "StarGrove.h"
#include "StarTrail.h"
#include "Terrain.h"
#include "BasinScenery.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/PointLightComponent.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace StarGarden
{
using V=FVector3f;
using C=FLinearColor;
using FRoot=FStarGrove::FRoot;
constexpr float Tau=2.f*UE_PI;
constexpr float StalkHeight=228.f;
constexpr double Lane=150.;
constexpr double Range=5760.;
const V Up(0,0,1);
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }
C Dye(uint32 Value) { return C(FColor((Value>>16)&255,(Value>>8)&255,Value&255)); }
C Mix(C A,C B,float T) { return FMath::Lerp(A,B,FMath::Clamp(T,0.f,1.f)); }

struct FPalette
{
    C Base,Middle,Edge,Glow;
};
const FPalette Colors[3]={
    {Dye(0x103c69),Dye(0x07cdc2),Dye(0xb8ffce),C(1.31f,9.7f,6.1f)},
    {Dye(0x9c2326),Dye(0xff8434),Dye(0xffec86),C(10.7f,4.47f,.29f)},
    {Dye(0x421877),Dye(0xd14fbc),Dye(0xffc1e3),C(9.5f,2.36f,6.9f)}
};

// Keep the saplings out of the approach. The current world may contain
// highland spires as well as the red forest and its shelf mushrooms.
struct FBeds
{
    TArray<FRoot> Site[3];
    FRandomStream Dice{170922};
    float Random(float Low,float High) { return Dice.FRandRange(Low,High); }
    bool Plant(int Index,FVector Local,double Width,double Height,bool Orchid,bool Tall,bool Main)
    {
        const double Reach=Width*151.+Height*14.;
        if (FMath::Abs(Local.X)<Lane+Reach) return false;
        FVector P=FStarTrail::Site(Index)+Local;
        P.Z=0;
        if (Terrain::Normal(P).Z<.85 || !BasinScenery::Resolve(P,float(Reach+15.)).Equals(P,.1))
            return false;
        for (const auto& Other:Site[Index])
            if (FVector::DistSquared2D(P,Other.Base)<FMath::Square(Reach+Other.Reach+9.)) return false;
        P.Z=Terrain::Height(P);
        const double Yaw=Random(-180.f,180.f);
        const double Phase=Random(.01f,6.25f);
        Site[Index].Add({P,Width,Height,Yaw,Phase,Reach,Orchid,Tall,Main});
        return true;
    }

    FBeds()
    {
        for (int I=0;I<3;++I)
        {
            for (int Side:{-1,1})
            {
                // Search outward in either direction along the open lane
                // when a fixed tree occupies a planned rosette.
                for (int K=0;K<30;++K)
                {
                    const int D=K/5;
                    const double Y=169.+(K%5==0 ? 0. : ((K%5)%2 ? 1. : -1.)*(1+((K%5)-1)/2)*106.);
                    const double Size=1.-.065*D;
                    const bool Orchid=Side==(I==1 ? -1 : 1);
                    const FVector Offset(Side*(343.+D*38.),Y,0);
                    if (Plant(I,Offset,Size,Size*(Orchid ? .97 : .86),Orchid,false,true)) break;
                }
            }

            if (I==2)
            {
                // The final chord opens a second, high tier of star flowers
                // on either side of the little path to the northern woods.
                for (int Side:{-1,1})
                    for (int K=0;K<15;++K)
                    {
                        const FVector P(Side*(635.+(K%3)*126.),610.+(K/3)*143.,0);
                        if (Plant(I,P,1.54,1.98,Side<0,true,true)) break;
                    }
            }
            for (int Side:{-1,1})
            {
                for (int J=0;J<12;++J)
                {
                    const double Size=Random(.73f,1.25f);
                    const double Height=Random(1.24f,1.86f);
                    const FVector P(Side*Random(611,1510),Random(-465,1380),0);
                    Plant(I,P,Size,Height,J%2==0,true,false);
                }
                for (int J=0;J<28;++J)
                {
                    const double Size=Random(.29f,.62f);
                    const FVector P(Side*Random(274,1040),Random(-721,805),0);
                    Plant(I,P,Size,Size*Random(.69f,1.06f),J%3==1,false,false);
                }
                for (int J=0;J<24;++J)
                {
                    const double Size=Random(.29f,.53f);
                    const FVector P(Side*Random(665,1620),Random(-720,1420),0);
                    Plant(I,P,Size,Size*Random(.91f,1.39f),J%2!=0,false,false);
                }
            }
        }
    }
};
}

TConstArrayView<FStarGrove::FRoot> FStarGrove::Roots(int Site)
{
    static const StarGarden::FBeds Beds;
    return Beds.Site[FMath::Clamp(Site,0,2)];
}

double FStarGrove::Clearance(const FRoot& Plant,FVector Walker,FVector Lens)
{
    const FVector P(Plant.Base.X,Plant.Base.Y,0);
    Walker.Z=0;
    Lens.Z=0;
    // A vertical column covers the entire swaying stem, even while the boom
    // is retracted to the animal. Bend clear before a paw reaches a leaf.
    const double Body=FMath::SmoothStep(148.,Plant.Reach+229.,FVector::Dist2D(P,Walker));
    const double Gap=FMath::PointDistToSegment(P,Walker,Lens);
    return FMath::Min(Body,FMath::SmoothStep(63.,Plant.Reach+158.,Gap));
}

double FStarGrove::Unfurl(double Growth,double Delay,double Response,bool Tall)
{
    const double Open=FMath::SmoothStep(Delay,.64+Delay,Growth);
    const double Bud=Tall ? .15 : .23;
    return FMath::Lerp(Bud,1.,Open)+(.37-.31*Open)*FMath::Clamp(Response,0.,1.);
}

namespace StarGarden
{
struct FSurface
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Group,Emitter;
    bool Lit=false;
    const FName Slot=TEXT("Blossom"),Fire=TEXT("Pollen");
    explicit FSurface(int Count=1800)
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
        Group=Data.CreatePolygonGroup();
        Attributes.GetPolygonGroupMaterialSlotNames()[Group]=Slot;
        Data.ReserveNewVertices(Count);
        Data.ReserveNewVertexInstances(Count);
        Data.ReserveNewEdges(Count*3);
        Data.ReserveNewTriangles(Count*2);
        Data.ReserveNewPolygons(Count*2);
    }
    FVertexInstanceID Point(V P,C Color,V Normal)
    {
        const auto ID=Data.CreateVertex();
        const auto Corner=Data.CreateVertexInstance(ID);
        Attributes.GetVertexPositions()[ID]=P;
        Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(P.X+P.Z*.3f,P.Y)/128.f);
        Attributes.GetVertexInstanceNormals()[Corner]=Normal;
        const V Basis=FMath::Abs(Normal.Y)>.9f ? V(0,0,1) : V(0,1,0);
        Attributes.GetVertexInstanceTangents()[Corner]=V::CrossProduct(Basis,Normal).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
        Attributes.GetVertexInstanceColors()[Corner]=FVector4f(Color.R,Color.G,Color.B,Color.A);
        return Corner;
    }
    void Tri(FVertexInstanceID A,FVertexInstanceID B,FVertexInstanceID D)
    {
        const FVertexInstanceID Face[]={A,B,D};
        Data.CreateTriangle(Lit ? Emitter : Group,Face);
    }

    // Negative winding around a growing tip faces outward. The sample
    // derivative follows twists and folds without hard seams across a blade.
    void Illuminate()
    {
        Lit=true;
        Emitter=Data.CreatePolygonGroup();
        Attributes.GetPolygonGroupMaterialSlotNames()[Emitter]=Fire;
    }
    template<int Sides,class Shape,class Pigment>
    void Tube(int Length,Shape At,Pigment Color)
    {
        FVertexInstanceID Rows[2][Sides];
        for (int I=0;I<=Length;++I)
        {
            const float T=float(I)/Length;
            auto& Row=Rows[I%2];
            auto& Last=Rows[1-I%2];
            for (int J=0;J<Sides;++J)
            {
                const float A=-Tau*J/Sides;
                const V Along=At(FMath::Min(1.f,T+.002f),A)-At(FMath::Max(0.f,T-.002f),A);
                const V Across=At(T,A+.02f)-At(T,A-.02f);
                Row[J]=Point(At(T,A),Color(T,A),V::CrossProduct(Across,Along).GetSafeNormal(1.e-15f,Up));
            }
            if (I==0) continue;
            for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                Tri(Last[J],Last[K],Row[K]);
                Tri(Last[J],Row[K],Row[J]);
            }
        }
    }

    UStaticMesh* Bake(UMaterialInterface* Mat,UMaterialInterface* Light=nullptr)
    {
        auto* Asset=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        auto& Material=Asset->GetStaticMaterials().Emplace_GetRef(Mat,Slot);
        Material.UVChannelData=FMeshUVChannelInfo(128.f);
        if (Lit) Asset->GetStaticMaterials().Emplace_GetRef(Light,Fire).UVChannelData=FMeshUVChannelInfo(64.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Asset->BuildFromMeshDescriptions(LODs,Options) ? Asset : nullptr;
    }
};


// A three-strand climbing stalk rooted in a broad rosette. The endpoint
// is exactly (0,0,StalkHeight) at any instance scale.
V Spine(float T)
{
    const float Bend=FMath::Sin(UE_PI*T);
    return Up*(-18.f+(StalkHeight+18.f)*T)+Ray(8.4f*T)*(24.f*Bend);
}

UStaticMesh* Stems(UMaterialInterface* Mat)
{
    FSurface M;
    for (int J=0;J<3;++J)
    {
        const float Phase=Tau*J/3.f;
        M.Tube<9>(25,[=](float T,float A)
        {
            const float W=7.6f-2.6f*T+3.f*FMath::Pow(T,9.f);
            return Spine(T)+Ray(Phase+11.3f*T)*W+Ray(A)*W;
        },[=](float T,float A)
        {
            const float Curl=FMath::Cos(A-Phase-11.3f*T);
            return Mix(Dye(0x103435),J==2 ? Dye(0xc69233) : Dye(0x9eca3c),.31f+.22f*T+.28f*Curl);
        });
    }

    for (int I=0;I<15;++I)
    {
        const float Phase=2.39996f*I;
        const V Out=Ray(Phase),Side(-Out.Y,Out.X,0);
        const bool Base=I<8;
        const float Rise=Base ? 28.f+14.f*FMath::Cos(Phase) : 63.f-I*1.3f;
        const V Root=Spine(Base ? .091f : .18f+(I-8)*.096f);
        const float Length=Base ? 119.f-6.f*I : 80.f-(I-8)*7.f;
        M.Tube<10>(9,[=](float T,float A)
        {
            const float U=FMath::Cos(A);
            const float Frill=1.f+.087f*FMath::Sin(34.f*T+Phase);
            const float W=.21f+Frill*Length*.26f*FMath::Sin(UE_PI*T);
            const float Curl=FMath::Sin(T*UE_PI)*(Base ? 26.f : 17.f);
            return Root+Out*(T*Length)+Side*(U*W+12.f*T*T)+
                Up*(Curl+T*Rise+W*(.47f*U*U+.11f*FMath::Sin(A)));
        },[=](float T,float A)
        {
            const float U=FMath::Abs(FMath::Cos(A));
            const float Rib=.13f*FMath::Sin(32.f*T-U*4.f+Phase);
            const C Tip=I%3 ? Dye(0x79bd32) : Dye(0x2db281);
            C Leaf=Mix(Dye(0x08362b),Tip,.23f+.76f*T-.23f*U+Rib);
            Leaf=Mix(Leaf,Dye(0xb2de62),U<.1f ? .61f : U>.9f ? .26f : .025f);
            return Leaf;
        });
    }
    // A corolla of spear-shaped sepals supports the swivel of the flower.
    for (int I=0;I<7;++I)
    {
        const V Out=Ray(Tau*I/7.f),Side(-Out.Y,Out.X,0);
        M.Tube<6>(6,[=](float T,float A)
        {
            const float W=.26f+11.f*FMath::Sin(T*UE_PI);
            return Up*(StalkHeight-29.f+T*35.f)+Out*(T*T*43.f+.24f*W*FMath::Sin(A))+Side*(W*FMath::Cos(A));
        },[](float T,float){return Mix(Dye(0x225934),Dye(0xc6d967),T);});
    }
    return M.Bake(Mat);
}

// Cupped tepals with a narrow pale vein and a contrasting
// rim. Large orchid wings have round lobes, while the lotus is pointed.
UStaticMesh* Blade(UMaterialInterface* Mat,int Site,bool Broad)
{
    FSurface M(320);
    const FPalette Palette=Colors[Site];
    M.Tube<16>(14,[=](float T,float A)
    {
        const float U=FMath::Cos(A);
        const float Arc=FMath::Sin(UE_PI*T);
        const float Petal=Broad ? FMath::Sqrt(FMath::Max(0.f,Arc))*(.45f+.88f*T) : Arc*(1.19f-.51f*T);
        const float Scallop=Broad ? 1.f+.092f*FMath::Cos(30.f*T+U*2.f) : 1.f;
        const float W=.25f+(Broad ? 46.f : 24.f)*Petal*Scallop;
        const float Tip=T*T*T;
        const float Cup=Arc*(Broad ? 21.f : 12.f)-Tip*(Broad ? 18.f : 24.f);
        return V(T*(Broad ? 112.f : 128.f),W*U+Tip*8.f,Cup+
            W*(.47f*U*U+.108f*FMath::Sin(A)-.08f*FMath::Cos(4.f*A)));
    },[=](float T,float A)
    {
        const float U=FMath::Abs(FMath::Cos(A));
        const float Vein=FMath::Sin(14.f*A-3.f*T);
        const float Rim=FMath::SmoothStep(.76f,.99f,U);
        C Color=Mix(Palette.Base,Palette.Middle,.19f+.89f*T+.16f*Vein);
        Color=Mix(Color,Palette.Edge,.23f*Rim+.68f*FMath::SmoothStep(.56f,1.f,T));
        Color=Mix(Color,Palette.Edge,(U<.075f ? .49f : 0.f)+.19f*FMath::Sin(UE_PI*T));
        if (Broad && T<.61f && U>.23f && FMath::Cos(25.f*T+3.f*A)>.51f)
            Color=Mix(Color,Palette.Base,.59f);
        return Color;
    });
    return M.Bake(Mat);
}

// Folded lip of the orchid. The spotted tongue and striped throat face
// the approaching animal even as the weight of the bud tips forward.
UStaticMesh* Lip(UMaterialInterface* Mat,int Site)
{
    FSurface M(503);
    const FPalette Palette=Colors[Site];
    M.Tube<20>(18,[](float T,float A)
    {
        const float U=FMath::Cos(A);
        const float W=.25f+FMath::Sin(T*UE_PI)*(28.f+22.f*FMath::Cos(8.f*T));
        const float Fold=U*U*(.62f+.18f*FMath::Sin(21.f*T));
        return V(92.f*T,W*U,11.f+36.f*FMath::Sin(4.46f*T)+W*(Fold+.17f*FMath::Sin(A)));
    },[=](float T,float A)
    {
        const float U=FMath::Abs(FMath::Cos(A));
        const float Spots=FMath::Sin(30.f*T)*FMath::Cos(14.f*A);
        C Color=Mix(Dye(0xffbf3c),Dye(0xfff5ca),U);
        Color=Mix(Color,Palette.Base,FMath::SmoothStep(.28f,.73f,Spots));
        return Mix(Color,Palette.Middle,FMath::SmoothStep(.54f,.74f,T+.12f*U));
    });
    return M.Bake(Mat);
}

UStaticMesh* Stamen(UMaterialInterface* Mat,UMaterialInterface* Light,int Site)
{
    FSurface M(844);
    const FPalette Palette=Colors[Site];
    M.Tube<16>(9,[](float T,float A)
    {
        const float R=.33f+34.f*FMath::Sin(UE_PI*T)*(1.f+.09f*FMath::Sin(A*7.f));
        return Ray(A)*R+Up*(57.f*T-11.f);
    },[=](float T,float A)
    {
        C Color=Mix(Palette.Base,Dye(0xff9f37),T);
        return Mix(Color,Palette.Edge,.41f+.26f*FMath::Cos(7.f*A-6.f*T));
    });
    V Tips[12];
    for (int I=0;I<12;++I)
    {
        const V Out=Ray(Tau*I/12.f);
        const float H=I%2 ? 54.f : 39.f;
        const float R=I%2 ? 32.f : 45.f;
        Tips[I]=Out*R+Up*H;
        M.Tube<5>(6,[=](float T,float A)
        {
            return Out*(18.f+(R-18.f)*T+7.f*FMath::Sin(T*UE_PI))+Up*(12.f+(H-12.f)*T)+
                Ray(A)*(2.41f-1.21f*T);
        },[=](float T,float){return Mix(Palette.Middle,Dye(0xffdf77),T);});
    }
    M.Illuminate();
    auto Anther=[&](V P,float W)
    {
        M.Tube<6>(4,[=](float T,float A)
        {
            return P+Up*(W*2.46f*(T-.5f))+Ray(A)*(.13f+W*FMath::Sin(UE_PI*T));
        },[](float,float){return C::White;});
    };
    for (const auto& Tip:Tips) Anther(Tip,3.91f);
    // Golden-angle seed arrangement on a domed centre.
    for (int I=0;I<22;++I)
    {
        const float T=I/22.f;
        Anther(Ray(2.39996f*I)*(26.f*FMath::Sqrt(T))+Up*(45.f-9.f*T),2.1f+1.2f*T);
    }
    return M.Bake(Mat,Light);
}

UStaticMesh* Mote(UMaterialInterface* Mat)
{
    FSurface M(22);
    M.Tube<5>(3,[](float T,float A)
    {
        return Ray(A)*(.02f+FMath::Sin(UE_PI*T))+Up*(2.1f*T-1.05f);
    },[](float,float){return C::White;});
    return M.Bake(Mat);
}
}

void FStarGrove::Build(AActor* Owner,UMaterialInterface* Material)
{
    namespace SG=StarGarden;
    if (!Owner || !Owner->GetRootComponent() || !Material || Gardens[0].Light || !FApp::CanEverRender()) return;
    auto* Surface=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    if (!ensure(Surface)) return;
    static TWeakObjectPtr<UStaticMesh> Shapes[3][Count];
    if (!Shapes[0][Stalk].IsValid()) Shapes[0][Stalk]=SG::Stems(Surface);
    if (!Shapes[0][Pollen].IsValid()) Shapes[0][Pollen]=SG::Mote(Material);
    for (int I=0;I<3;++I)
    {
        auto& Parts=Shapes[I];
        Parts[Stalk]=Shapes[0][Stalk];
        Parts[Pollen]=Shapes[0][Pollen];
        if (!Parts[Star].IsValid()) Parts[Star]=SG::Blade(Surface,I,false);
        if (!Parts[Wing].IsValid()) Parts[Wing]=SG::Blade(Surface,I,true);
        if (!Parts[Throat].IsValid()) Parts[Throat]=SG::Lip(Surface,I);
        if (!Parts[Heart].IsValid()) Parts[Heart]=SG::Stamen(Surface,Material,I);
        for (const auto& Shape:Parts) if (!ensure(Shape.IsValid())) return;
    }

    for (int I=0;I<3;++I)
    {
        auto& Site=Gardens[I];
        Site.Nectar=UMaterialInstanceDynamic::Create(Material,Owner);
        Site.Nectar->SetVectorParameterValue(TEXT("Tint"),SG::Colors[I].Glow);
        for (int K=0;K<Count;++K)
        {
            auto* Batch=NewObject<UInstancedStaticMeshComponent>(Owner);
            Batch->SetupAttachment(Owner->GetRootComponent());
            Batch->SetMobility(EComponentMobility::Movable);
            Batch->SetStaticMesh(Shapes[I][K].Get());
            Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
            Batch->SetGenerateOverlapEvents(false);
            Batch->SetCanEverAffectNavigation(false);
            Batch->SetCastShadow(K!=Pollen && K!=Heart);
            Batch->SetAffectDistanceFieldLighting(false);
            Batch->SetVisibleInRayTracing(false);
            Batch->SetReceivesDecals(false);
            Batch->SetVisibility(false);
            if (K==Heart) Batch->SetMaterial(1,Site.Nectar);
            if (K==Pollen) Batch->SetMaterial(0,Site.Nectar);
            Batch->SetCullDistances(3700,5720);
            Batch->RegisterComponent();
            Site.Layer[K]=Batch;
        }

        // Soft local light links the glowing stamens to the animal and
        // the ground. No per-flower shadow maps are required.
        auto* Lamp=NewObject<UPointLightComponent>(Owner);
        Lamp->SetupAttachment(Owner->GetRootComponent());
        Lamp->SetMobility(EComponentMobility::Movable);
        Lamp->SetVisibility(false);
        Lamp->SetCastShadows(false);
        Lamp->SetAttenuationRadius(675.f);
        Lamp->SetLightColor(SG::Colors[I].Middle);
        Lamp->SetIntensity(0.f);
        FVector At=FStarTrail::Site(I)+FVector(0,145,0);
        At.Z=Terrain::Height(At)+202.;
        Lamp->SetWorldLocation(At);
        Lamp->RegisterComponent();
        Site.Light=Lamp;
        Roots(I);
    }
}

void FStarGrove::Show(bool Visible,FVector Player,FVector Lens,float Time,int Mask,int Active,float Power)
{
    namespace SG=StarGarden;
    if (!Gardens[0].Light) return;
    const bool Reset=LastTime<0.f || Time<LastTime || (LastMask&~Mask)!=0;
    const float Dt=Reset ? 0.f : FMath::Max(0.f,Time-LastTime);
    LastMask=Mask;
    LastTime=Time;
    const FVector Sight=(Player-Lens).GetSafeNormal2D();
    int Nearby=0;
    double Distance[3];
    for (int I=0;I<3;++I)
    {
        auto& Site=Gardens[I];
        const bool Done=(Mask&(1<<I))!=0;
        if (!Done) Open[I]=0;
        else if (Reset || !Visible) Open[I]=1;
        else Open[I]=FMath::Min(1.f,Open[I]+Dt*(I==2 ? .46f : .63f));
        Distance[I]=FVector::Dist2D(Lens,FStarTrail::Site(I));
        // Entire beds behind a chase camera require no per-stem work.
        const bool Behind=FVector::DotProduct(Sight,FStarTrail::Site(I)-Lens)<-2840.;
        const bool Present=Visible && !Behind && Distance[I]<SG::Range+2030.;
        if (Present!=Site.Shown)
        {
            Site.Shown=Present;
            Site.LastFrame=-1;
            for (auto* Part:Site.Layer) Part->SetVisibility(Present);
            if (!Present) Site.Light->SetVisibility(false);
        }
        if (Present) ++Nearby;
    }
    if (!Nearby) return;

    // The habitat owner also carries the family, herd, predators and
    // returning neighbours. Cache the visible rigs after world creation.
    if (Animals.IsEmpty())
    {
        TInlineComponentArray<UPoseableMeshComponent*> Rigs(Gardens[0].Light->GetOwner());
        for (auto* Rig:Rigs) Animals.Add(Rig);
    }
    struct FAnimal { FVector Rear,Head; double Radius; };
    TArray<FAnimal,TInlineAllocator<64>> Bodies;
    for (const auto& Animal:Animals)
    {
        const auto* Skin=Animal.Get();
        if (!Skin || !Skin->IsVisible()) continue;
        FVector P=Skin->GetComponentLocation();
        if (FVector::DistSquared2D(P,Lens)>FMath::Square(6150.) ||
            FMath::Abs(P.Z-Terrain::Height(P))>720.) continue;
        P.Z=0.;
        const double Size=FMath::Clamp(Skin->GetComponentTransform().GetScale3D().GetAbsMax(),.47,1.3);
        const FVector Across=Skin->GetForwardVector().GetSafeNormal2D()*Size;
        Bodies.Add({P-Across*117.,P+Across*99.,Size*81.});
    }

    for (int I=0;I<3;++I)
    {
        auto& Site=Gardens[I];
        if (!Site.Shown) continue;
        const float Interval=Distance[I]>4300. ? .145f : Distance[I]>2550. ? .068f : 0.f;
        if (!Reset && Site.LastFrame>=0 && Time-Site.LastFrame<Interval) continue;
        Site.LastFrame=Time;
        const double Music=I==Active ? FMath::Clamp(double(Power),0.,1.) : 0.;
        const double Progress=Open[I];
        const double Burst=FMath::Square(FMath::Sin(UE_DOUBLE_PI*Progress));
        const double Breath=.5+.5*FMath::Sin(Time*2.78+I);
        const double Energy=.35+.17*Breath+.34*Progress+Music*.91+Burst*.95;
        Site.Nectar->SetVectorParameterValue(TEXT("Tint"),SG::Colors[I].Glow*float(Energy));
        const double Fade=1.-FMath::SmoothStep(1380.,2150.,Distance[I]);
        if (Fade>0.) Site.Light->SetIntensity(float(Fade*(2900.+5970.*Energy)));
        if (Site.Light->IsVisible()!=(Fade>0.)) Site.Light->SetVisibility(Fade>0.);

        for (auto& Batch:Poses) Batch.Reset();
        const FVector Center=FStarTrail::Site(I);
        for (const auto& Plant:Roots(I))
        {
            const FVector P=Plant.Base;
            const double D=FVector::Dist2D(Lens,P);
            const double Limit=Plant.Centerpiece ? 5660. : Plant.Tall ? 4700. : 3150.;
            const double Far=1.-FMath::SmoothStep(Limit*.77,Limit,D);
            double Room=Clearance(Plant,Player,Lens);
            const FVector Feet(P.X,P.Y,0);
            if (Far>0.)
            {
                for (const auto& Body:Bodies)
                {
                    const double Max=Plant.Reach+Body.Radius+226.;
                    if (FVector::DistSquared2D(Feet,Body.Head)>Max*Max) continue;
                    const double Gap=FMath::PointDistToSegment(Feet,Body.Rear,Body.Head);
                    Room=FMath::Min(Room,FMath::SmoothStep(Body.Radius,Body.Radius+Plant.Reach+85.,Gap));
                }
            }
            const double Strength=FMath::Max(.001,Far*Room);
            const double Phase=Plant.Phase;
            const double Clock=Time*1.37+Phase;
            const double Delay=Plant.Centerpiece ? (Plant.Tall ? .33 : .02) : .08+.26*(Phase/SG::Tau);
            const double Opened=Unfurl(Progress,Delay,Music,Plant.Tall);
            const double Size=Strength*Plant.Width;
            const double Height=Strength*Plant.Height*(.83+.17*Opened+.037*Music);
            const double Sway=(1.77+1.03*Music)*FMath::Sin(Clock)+.46*FMath::Sin(Clock*2.31);
            const FQuat Bend=FRotator(Sway,Plant.Heading,1.14*FMath::Cos(Clock*1.31)).Quaternion();
            const FVector Foot=P-FVector(0,0,5.*(1.-Strength));
            Poses[Stalk].Emplace(Bend,Foot,FVector(Size,Size,Height));

            // Tilt the flower towards the incoming path. A single animated
            // attachment frame drives petals, stamens and the pollen cloud.
            const FVector Pivot=Foot+Bend.RotateVector(FVector(0,0,Height*SG::StalkHeight));
            const double Yaw=(Center+FVector(0,-410,0)-P).Rotation().Yaw+90.;
            const double Tilt=(Plant.Orchid ? 56. : 36.)+5.*Opened+2.65*FMath::Sin(Clock+.7);
            const FQuat Face=FRotator(0,Yaw,0).Quaternion()*
                FQuat(FVector::ForwardVector,FMath::DegreesToRadians(Tilt));
            const double Petal=Size*(.74+.24*Opened+.047*Music);
            const double HeartScale=Size*(.4+.57*Opened+.041*Burst);
            Poses[Heart].Emplace(Face,Pivot,FVector(HeartScale));
            auto Spread=[&](ELayer Kind,double Roll,double Azimuth,double Angle,double Scale,double Depth)
            {
                const FQuat Turn=Face*FRotator(Angle,Azimuth,Roll).Quaternion();
                Poses[Kind].Emplace(Turn,Pivot+Face.RotateVector(FVector(0,0,Depth*Petal)),FVector(Petal*Scale));
            };

            if (Plant.Orchid)
            {
                for (int K=0;K<5;++K)
                {
                    const double Y=90.+72.*K;
                    const double Flutter=2.8*FMath::Sin(Clock+K*1.7);
                    Spread(Star,Flutter,Y,57.-65.*Opened+Flutter,.97,-4.);
                }
                for (int Sign:{-1,1})
                {
                    const double Flutter=2.7*FMath::Sin(Clock*1.9+Sign);
                    Spread(Wing,Sign*(21.-24.*Opened),Sign>0 ? 16. : 164.,
                        70.-58.*Opened+Flutter,1.11,0.);
                }
                Spread(Throat,Sway,-90.,64.-42.*Opened,.93,6.);
            }
            else
            {
                // Two offset whorls. The angular lag travels around each
                // star and the shorter inner blades open a moment later.
                const int Rays=Plant.Centerpiece ? 7 : 5;
                for (int K=0;K<Rays;++K)
                {
                    const double Y=360.*K/Rays+Phase*18.;
                    const double Pulse=FMath::Sin(Clock+K*1.73);
                    const double Flutter=3.*Pulse+(1.-Opened)*7.*Pulse;
                    Spread(Star,Flutter,Y,66.-73.*Opened+Flutter,1.,0.);
                    Spread(Star,-Flutter,Y+180./Rays,72.-49.*Opened+Flutter,.76,3.);
                }
            }

            const int CountMotes=Plant.Centerpiece ? 19 : Plant.Tall ? 6 : 3;
            for (int K=0;K<CountMotes;++K)
            {
                const double Spin=K*2.39996+Phase+Time*(.31+.061*(K%3));
                const double Age=K*.3873+Phase+Time*(.22+.053*FMath::Cos(K*1.7));
                const double U=Age-FMath::FloorToDouble(Age);
                const double Radius=Size*(17.+U*(54.+44.*Opened+63.*Burst));
                const FVector Drift(FMath::Cos(Spin)*Radius,FMath::Sin(Spin)*Radius,
                    Size*(12.+U*(132.+73.*Burst)));
                const FVector At=Pivot+Face.RotateVector(FVector(0,0,29.*HeartScale))+Drift;
                const double Flicker=.88+.47*FMath::Cos(4.1*Time+Spin*3.);
                const double Clear=FMath::SmoothStep(85.,202.,FVector::Distance(At,Lens));
                const double R=FMath::Max(.004,Size*Flicker*FMath::Sin(U*UE_DOUBLE_PI)*Clear*
                    (.81+1.34*Opened+.77*Music+1.12*Burst));
                Poses[Pollen].Emplace(FQuat::Identity,At,FVector(R,R,R*1.32));
            }
        }

        for (int K=0;K<Count;++K)
        {
            auto* Batch=Site.Layer[K];
            const auto& Frame=Poses[K];
            if (!Frame.Num()) continue;
            if (!Batch->GetInstanceCount()) Batch->AddInstances(Frame,false,true,false);
            else Batch->BatchUpdateInstancesTransforms(0,Frame,true,true,true);
        }
    }
}
