#include "StarMoths.h"
#include "StarTrail.h"
#include "StarGrove.h"
#include "Components/PoseableMeshComponent.h"
#include "BasinScenery.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Terrain.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace StarWings
{
using V=FVector3f;
using C=FLinearColor;
struct FForm
{
    FMeshDescription Data;
    FStaticMeshAttributes Skin{Data};
    FPolygonGroupID Pattern,Light;
    const FName Pigment=TEXT("Silk"), Glow=TEXT("Gleam");

    FForm()
    {
        Skin.Register();
        Skin.GetVertexInstanceUVs().SetNumChannels(1);
        Pattern=Data.CreatePolygonGroup();
        Skin.GetPolygonGroupMaterialSlotNames()[Pattern]=Pigment;
    }

    // Tangents follow each ring. The contours may change axis between the
    // abdomen, a recurved tail and the curve of the wing.
    template<class Surface,class Color>
    void Loft(int Length,int Sides,Surface Point,Color Paint,bool Radiant=false)
    {
        if (Radiant && Light.GetValue()==INDEX_NONE)
        {
            Light=Data.CreatePolygonGroup();
            Skin.GetPolygonGroupMaterialSlotNames()[Light]=Glow;
        }
        const auto Group=Radiant ? Light : Pattern;
        TArray<FVertexInstanceID,TInlineAllocator<32>> Now,Last;
        for (int I=0;I<=Length;++I)
        {
            const float T=float(I)/Length;
            for (int J=0;J<Sides;++J)
            {
                const float A=-UE_TWO_PI*J/Sides;
                const V P=Point(T,A);
                const V Around=Point(T,A+.015f)-Point(T,A-.015f);
                const V Along=Point(FMath::Min(1.f,T+.004f),A)-Point(FMath::Max(0.f,T-.004f),A);
                const V N=V::CrossProduct(Around,Along).GetSafeNormal(1.e-16f,V(0,0,1));
                const auto Vertex=Data.CreateVertex();
                const auto Corner=Data.CreateVertexInstance(Vertex);
                Skin.GetVertexPositions()[Vertex]=P;
                Skin.GetVertexInstanceNormals()[Corner]=N;
                Skin.GetVertexInstanceTangents()[Corner]=V::CrossProduct(FMath::Abs(N.Z)>.92f?V(0,1,0):V(0,0,1),N).GetSafeNormal();
                Skin.GetVertexInstanceBinormalSigns()[Corner]=1.f;
                Skin.GetVertexInstanceUVs().Set(Corner,0,FVector2f(T,float(J)/Sides));
                const C Dye=Paint(T,A,P);
                Skin.GetVertexInstanceColors()[Corner]=FVector4f(Dye.R,Dye.G,Dye.B,1);
                Now.Add(Corner);
            }
            if (I>0) for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                const FVertexInstanceID A[]={Last[J],Last[K],Now[K]};
                const FVertexInstanceID B[]={Last[J],Now[K],Now[J]};
                Data.CreateTriangle(Group,A);
                Data.CreateTriangle(Group,B);
            }
            Swap(Last,Now);
            Now.Reset();
        }
    }

    void Spot(V Center,V Radius,C Tone,bool Radiant=false,int Segments=8)
    {
        Loft(4,Segments,[=](float T,float A)
        {
            const float H=3.13f*(T-.5f), W=FMath::Cos(H);
            return Center+Radius*V(FMath::Sin(H),W*FMath::Cos(A),W*FMath::Sin(A));
        },[Tone](float,float,V){return Tone;},Radiant);
    }

    UStaticMesh* Build(UMaterialInterface* Surface,UMaterialInterface* Shine)
    {
        auto* Mesh=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        Mesh->GetStaticMaterials().Emplace_GetRef(Surface,Pigment).UVChannelData=FMeshUVChannelInfo(32.f);
        if (Light.GetValue()!=INDEX_NONE) Mesh->GetStaticMaterials().Emplace_GetRef(Shine,Glow).UVChannelData=FMeshUVChannelInfo(32.f);
        UStaticMesh::FBuildMeshDescriptionsParams Settings;
        Settings.bFastBuild=true;
        Settings.bCommitMeshDescription=false;
        Settings.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Mesh->BuildFromMeshDescriptions(LODs,Settings) ? Mesh : nullptr;
    }
};



const V Up(0,0,1);
const C Jet(FColor(9,16,31)),Indigo(FColor(25,36,69)),Cobalt(FColor(20,67,94));
const C Amber(FColor(255,161,31)),Marigold(FColor(255,202,57)),Cream(FColor(255,244,190));
const C Lagoon(FColor(14,178,172)),Ice(FColor(133,255,223)),Carmine(FColor(176,50,33));
const C Velvet(FColor(90,40,132)),Peony(FColor(254,101,172)),Lilac(FColor(255,205,249));
struct FThread { C Base,Field,Edge,Light; };
const FThread Silks[]={
    {Cobalt,Lagoon,Ice,C(.43f,5.5f,4.9f)},
    {Carmine,Amber,Cream,C(7.6f,2.9f,.36f)},
    {Velvet,Peony,Lilac,C(5.7f,1.35f,5.9f)},
    {Carmine,Marigold,Cream,C(7.3f,4.5f,.71f)}
};
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }
float Round(float T) { return FMath::Sqrt(FMath::Max(.0001f,1.f-FMath::Square(T*2.f-1.f))); }

void Torso(FForm& M,bool Small)
{
    // Segmented, tapering abdomen and a ruff of fine scales behind the head.
    M.Loft(Small ? 12 : 38,Small ? 6 : 14,[](float T,float A)
    {
        const float Rib=.56f*FMath::Cos(T*14.f*UE_PI);
        const float W=.13f+Round(T)*(4.1f+3.5f*T+Rib);
        return V(-36.f+37.f*T,W*FMath::Cos(A),W*FMath::Sin(A)-5.f*(1.f-T)*(1.f-T));
    },[](float T,float A,V)
    {
        if (T<.07f) return Amber;
        if (FMath::Cos(T*14.f*UE_PI)<-.49f) return Indigo;
        return FMath::Sin(A)>.43f ? Lagoon : Cream;
    });
    M.Spot(V(2,0,0),V(13,8.5f,8.4f),Amber,false,Small ? 8 : 16);
    M.Spot(V(13,0,1),V(7.75f,7.15f,6.97f),Cream,false,Small ? 8 : 16);
    if (Small) return;
    for (int J=0;J<22;++J)
    {
        const float A=J*2.39996f;
        const V U(0,FMath::Cos(A),FMath::Sin(A)),W(0,-U.Z,U.Y);
        M.Loft(6,6,[=](float T,float B)
        {
            const float H=.1f+Round(T);
            return V(10.f-(13.f+(J%3)*3.f)*T,0,0)+U*(5.f+7.f*T+H*FMath::Cos(B))+W*(2.4f*H*FMath::Sin(-B));
        },[=](float T,float,V){return J%3==0 || T>.75f ? Cream : Marigold;});
    }
    for (int S:{-1,1})
    {
        const V Eye(16,5.63f*S,1.5f);
        M.Spot(Eye,V(4.f,3.57f,4.26f),Indigo,false,14);
        M.Spot(Eye+V(.86f,1.12f*S,.25f),V(3.23f,2.95f,3.51f),Jet,false,14);
        M.Spot(Eye+V(2.07f,3.31f*S,1.29f),V(.94f),Cream,true);
        // Comb-like antennae, each barb growing out of a curved central shaft.
        auto Tip=[S](float T)
        {
            return V(15.f+25.f*T-5.f*T*T,S*(2.f+16.f*T*T),4.f+16.f*T+5.f*FMath::Sin(T*UE_PI));
        };
        M.Loft(16,6,[=](float T,float A)
        {
            return Tip(T)+V(0,FMath::Cos(A),FMath::Sin(A))*(1.32f-.84f*T);
        },[](float T,float,V){return T>.8f ? Marigold : Indigo;});
        for (int J=0;J<10;++J)
        {
            const float U=.21f+.077f*J;
            M.Loft(4,6,[=](float T,float A)
            {
                const float R=.6f-.53f*T;
                return Tip(U)+V(-3.8f*T,S*T*(1.03f+5.f*FMath::Sin(U*UE_PI))+R*FMath::Cos(A),
                    3.8f*T+R*FMath::Sin(A));
            },[](float T,float,V){return T<.41f ? Amber : Cream;});
        }
        M.Spot(Tip(1),V(1.38f),Cream,true);
        for (int J=0;J<3;++J)
        {
            M.Loft(9,6,[=](float T,float A)
            {
                const float R=1.13f-.82f*T;
                return V(9.f-6.f*J+(1-J)*9.f*T,S*(4.f+6.f*T+4.f*FMath::Sin(T*UE_PI)),-4.f-10.f*T)+Ray(-A)*R;
            },[](float T,float,V){return T<.47f ? Amber : Indigo;});
        }
    }
}

// A wing is a closed curved membrane. Span U runs out from the body, chord V
// toward its leading edge. Eye rings use the same map on both faces.
struct FWing
{
    int S;
    bool Hind;
    int Pattern;
    V At(float U,float Q,float Depth) const
    {
        const float Bell=FMath::Sin(U*UE_PI);
        const float Tip=FMath::Pow(U,5.f);
        const float Scallop=Bell*FMath::Sin(9.f*UE_PI*U);
        const float Front=Hind ? -3.f-7.f*U-15.f*Tip : 11.f+34.f*(1.f-FMath::Square(1.f-U))-9.f*Tip;
        const float Rear=Hind ? -12.f-14.f*U-37.f*Bell+2.2f*Scallop : -9.f-14.f*Bell+44.f*Tip+1.6f*Scallop;
        const float Flute=.95f*FMath::Sin(9.f*UE_PI*U+Q*3.f)*Bell*(1.f-Q);
        const float Camber=(Hind ? -4.2f : .92f)+Flute+4.f*Bell*Q+4.1f*Tip;
        return V(FMath::Lerp(Rear,Front,Q),S*(2.7f+(Hind ? 58.f : 76.f)*U),
            Camber+.88f*Depth);
    }

    C Color(float U,float Q) const
    {
        const auto& Paint=Silks[Hind && Pattern==3 ? 0 : Pattern];
        const float Arc=Q+.06f*FMath::Sin(9.f*UE_PI*U);
        if (U<.1f) return Paint.Base;
        if (Q>.945f || U>.952f || Q<.025f) return Indigo;
        if (Q>.87f || U>.9f) return Paint.Edge;
        if (Arc<.13f) return Paint.Base;
        if (Arc<.205f) return Pattern==3 && !Hind ? Lagoon : Paint.Edge;
        if (Arc<.248f) return Indigo;
        const float Cell=.76f+.2f*FMath::Sin(U*UE_PI*5.7f+Q*1.9f);
        return FMath::Lerp(Paint.Base,Paint.Field,FMath::SmoothStep(0.f,.46f,U)*Cell);
    }

    void Eye(FForm& M,float Center,float Cord,float Radius,float Width) const
    {
        for (int Face:{-1,1})
        {
            // Concentric ocellus with a tilted pupil, an amber crescent and
            // an offset highlight. Both rings follow the surface as it curls.
            auto Lens=[&](float T,float A)
            {
                const float Vary=FMath::Sin(A)*T;
                const float U=Center+Radius*(T*FMath::Cos(A)+.14f*Vary);
                const float Q=Cord+Width*Vary*S*Face;
                const float D=Face*(1.18f+.79f*(1.f-T*T));
                return At(U,Q,D);
            };
            M.Loft(12,24,[&](float T,float A){return Lens(.006f+.994f*T,A);},
                [&](float T,float A,V)
            {
                if (T>.91f) return Indigo;
                if (T>.82f) return Cream;
                if (T>.61f) return Indigo;
                if (T>.46f) return Hind ? Amber : Ice;
                if (T>.28f) return Hind ? Carmine : Lagoon;
                return Jet;
            });
            M.Spot(Lens(.19f,.86f),V(1.87f,1.54f,1.23f),Cream,true);
        }
    }

    void Weave(FForm& M,bool Small) const
    {
        M.Loft(Small ? 15 : 38,Small ? 12 : 28,[this](float U,float A)
        {
            return At(U,.5f+.5f*FMath::Cos(A),-S*FMath::Sin(A));
        },[this](float U,float A,V){return Color(U,.5f+.5f*FMath::Cos(A));});
        // The pale seam reads as a line against both twilight and strong sun.
        M.Loft(Small ? 10 : 23,6,[this,Small](float T,float A)
        {
            const float U=.065f+.9f*T;
            const V P=At(U,Hind ? .08f : .935f,0);
            const float R=(Small ? 2.42f : 1.2f)*(.36f+Round(T));
            return P+V(FMath::Cos(A)*R,0,-S*FMath::Sin(A)*R);
        },[](float,float,V){return Cream;},true);
        if (Small)
        {
            const V P=At(.6f,.52f,0);
            M.Spot(P,V(9.f,9.f,2.3f),Indigo);
            M.Spot(P,V(4.9f,4.8f,2.84f),Cream,true);
            return;
        }
        const float U0=Hind ? .42f : .61f;
        Eye(M,U0,.546f,Hind ? .158f : .145f,Hind ? .24f : .21f);
        for (int J=0;J<6;++J)
        {
            const float U=.23f+.115f*J;
            const V P=At(U,.116f,0);
            M.Spot(P,V(2.9f-J*.18f,1.67f,1.43f),Cream,J%2==0);
            // Structural veins split toward the outer margin, stopping short
            // of the eye marking. A shallow elliptical cross-section keeps
            // the raised lines visible from grazing angles.
            const float Start=FMath::Abs(U-U0)<.24f ? .277f : .74f;
            M.Loft(8,6,[=,this](float T,float A)
            {
                const float Q=FMath::Lerp(Start,.146f,T);
                const V P0=At(U-.067f*Q,Q,0);
                return P0+V(0,S*(.57f-.24f*T)*FMath::Cos(A),-1.13f*FMath::Sin(A));
            },[this](float,float,V){return Hind ? Cobalt : Carmine;});
        }
    }
};

void Ribbon(FForm& M)
{
    M.Loft(26,12,[](float T,float A)
    {
        const float Wave=FMath::Sin(T*4.1f);
        const float Paddle=FMath::Pow(FMath::Sin(UE_PI*T*T),5.f);
        const float W=.21f+(1.f-T)*(4.f+5.f*FMath::Pow(1.f-T,5.f))+6.f*Paddle;
        return V(-59.f*T,W*FMath::Cos(A),4.1f*Wave-9.f*T*T-1.18f*FMath::Sin(A));
    },[](float T,float A,V P)
    {
        if (T>.83f || FMath::Abs(FMath::Cos(A))>.85f) return Indigo;
        if (T>.62f && FMath::Abs(P.Y)<4.6f) return Marigold;
        return T>.49f ? Ice : Lagoon;
    });
    M.Spot(V(-42.f,0,-3.76f),V(3.83f,2.72f,1.97f),Cream,true);
}

void Satellite(FForm& M,int Pattern)
{
    FWing{1,false,Pattern}.Weave(M,true);
    FWing{1,true,Pattern}.Weave(M,true);
    const V Start=FWing{1,true,Pattern}.At(.48f,.046f,0);
    M.Loft(12,6,[=](float T,float A)
    {
        const float W=2.1f+3.9f*Round(T);
        return Start+V(-42.f*T,T*11.f+W*FMath::Cos(A),-12.f*T*T-1.61f*FMath::Sin(A));
    },[=](float T,float,V){return T>.7f ? Silks[Pattern].Edge : Silks[Pattern].Field;});
}


FVector Dawn(int Site)
{
    FVector P=FStarTrail::Site(Site);
    P.Z=Terrain::Height(P);
    return P;
}

// The two central flowers survive placement changes around tree roots. Match
// the actual open corolla so the first wingbeat begins inside its stamens.
FVector Source(int Site,double Side)
{
    const FVector Origin=Dawn(Site);
    for (const auto& Bed:FStarGrove::Roots(Site))
        if (Bed.Centerpiece && !Bed.Tall && (Bed.Base.X-Origin.X)*Side>0)
            return Bed.Base+FVector(0,0,228.*Bed.Height+22.);
    return Origin+FVector(Side*268.,100.,220.);
}

void OverLeaves(FVector& P,double Radius)
{
    P.Z=FMath::Max(P.Z,Terrain::Height(P)+Radius+70.);
    for (int Site=0;Site<3;++Site)
    {
        if (FVector::DistSquared2D(P,FStarTrail::Site(Site))>2300.*2300.) continue;
        for (const auto& Bed:FStarGrove::Roots(Site))
        {
            const double Reach=Bed.Reach+Radius;
            const double D=FVector::DistSquared2D(P,Bed.Base);
            if (D>FMath::Square(Reach+92.)) continue;
            const double Weight=1.-FMath::SmoothStep(Reach,Reach+92.,FMath::Sqrt(D));
            const double High=Bed.Base.Z+244.*Bed.Height+58.*Bed.Width+Radius;
            P.Z=FMath::Max(P.Z,FMath::Lerp(P.Z,High,Weight));
        }
    }
}

double Heading(double A,double B,double U)
{
    return A+FMath::FindDeltaAngleDegrees(A,B)*U;
}
}

void FStarMoths::Build(AActor* Owner,UMaterialInterface* Material)
{
    if (!Owner || !Owner->GetRootComponent() || Parts[Body] || !FApp::CanEverRender()) return;
    auto* Silk=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    if (!Material) Material=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
    if (!Silk || !Material) return;
    for (int I=0;I<Count;++I)
    {
        using namespace StarWings;
        FForm Form;
        switch (I)
        {
        case Body: case Dancer: Torso(Form,I==Dancer); break;
        case LeftFore: case RightFore:
        case LeftHind: case RightHind:
            FWing{I==LeftFore || I==LeftHind ? -1 : 1,I>=LeftHind,3}.Weave(Form,false);
            break;
        case Tail: Ribbon(Form); break;
        case Mist: case Apricot: case Orchid: Satellite(Form,I-Mist); break;
        case Grains: Form.Spot(V(0,0,0),V(1.f),Cream,false,6); break;
        }
        auto* Shape=Form.Build(I==Grains ? Material : Silk,Material);
        if (!Shape) continue;
        auto* M=NewObject<UInstancedStaticMeshComponent>(Owner);
        M->SetupAttachment(Owner->GetRootComponent());
        M->SetMobility(EComponentMobility::Movable);
        M->SetStaticMesh(Shape);
        M->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        M->SetGenerateOverlapEvents(false);
        M->SetCanEverAffectNavigation(false);
        M->SetCastShadow(false);
        M->SetVisibleInRayTracing(false);
        M->SetAffectDistanceFieldLighting(false);
        M->SetReceivesDecals(false);
        M->SetVisibility(false);
        if (I==Grains || Shape->GetStaticMaterials().Num()>1)
        {
            const int Tone=I>=Mist && I<=Orchid ? I-Mist : I==LeftHind || I==RightHind ? 0 : 3;
            if (auto* Dye=M->CreateDynamicMaterialInstance(I==Grains ? 0 : 1))
                Dye->SetVectorParameterValue(TEXT("Tint"),Silks[Tone].Light);
        }
        M->RegisterComponent();
        Parts[I]=M;
    }
}

FStarMoths::FFlight FStarMoths::Guide(FVector Player,FVector Lens,FVector Goal,double Time,
    int Active,double Power,double Celebration)
{
    using namespace StarWings;
    FFlight B;
    if (Active<0 || Active>3) return B;
    const FVector View=(Player-Lens).GetSafeNormal2D(.01,FVector::ForwardVector);
    const FVector Right=FVector::CrossProduct(FVector::UpVector,View);
    const FVector Toward=(Goal-Player).GetSafeNormal2D(.01,View);
    const double Lateral=Toward.Dot(Right);
    const double Forward=Toward.Dot(View);
    const double Dist=FVector::Dist2D(Player,Goal);
    const double Dart=FMath::Sin(2.57*Time);
    const double Sway=FMath::Sin(1.91*Time);
    const double Rise=FMath::Sin(3.38*Time+.6);
    const double Effort=FMath::Clamp(Power,0.,1.);
    // Lead along the chosen bearing, but keep an offset from the player's
    // head. If the destination is behind, sweep out to the turning side.
    const double Hand=2.*FMath::SmoothStep(-.32,-.05,Lateral)-1.;
    const double Lead=FMath::Lerp(66.,310.,FMath::SmoothStep(-.15,.97,Forward));
    const double Wide=Hand*(149.+26.*Dart+71.*FMath::Max(0.,-Forward));
    const FVector Ahead=Player+View*(Lead+38.*Sway)+Right*(Wide+Lateral*109.)+FVector(0,0,189.+24.*Rise);
    const FVector Companion=Player+View*(94.+44.*Sway)+Right*(238.+23.*Dart)+FVector(0,0,196.+23.*Rise);
    const bool Together=Active==3;
    const double Near=Together ? 0. : 1.-FMath::SmoothStep(465.,860.,Dist);
    const double Celebrate=Celebration>=0 ? 1.-FMath::SmoothStep(1.05,2.62,Celebration) : 0.;
    const double Loop=FMath::Max(Near,Celebrate);
    const double A=Time*1.91+.38*Effort;
    const double Circle=94.+12.*Effort+14.*Celebrate;
    const FVector Hover=Goal+FVector(Circle*FMath::Cos(A),89.*FMath::Sin(A),
        204.+20.*Rise+31.*Effort+72.*Celebrate);
    B.Point=FMath::Lerp(Together ? Companion : Ahead,Hover,Loop);
    const double Angle=FMath::Fmod(FMath::RadiansToDegrees(A),360.)+90.;
    const double HeadingOut=Together ? View.Rotation().Yaw-22. : Toward.Rotation().Yaw;
    B.Facing.Yaw=Heading(HeadingOut,FMath::UnwindDegrees(Angle),Loop)+13.*Sway;
    B.Facing.Pitch=27.+8.*Dart+8.*Effort;
    B.Facing.Roll=13.*FMath::Cos(1.91*Time)+Loop*17.;
    B.Size=.94+.07*Effort+.06*Celebrate;
    B.Beat=Time*18.7+.76*FMath::Sin(Time*3.1);
    B.Sweep=.78+.17*Sway+.14*Effort;
    OverLeaves(B.Point,64.);
    return B;
}

FStarMoths::FFlight FStarMoths::Swarm(int Grove,int Member,FVector Player,double Time,double Age)
{
    using namespace StarWings;
    FFlight B;
    const int N=Member/2;
    const double Side=Member%2 ? 1. : -1.;
    const double Delay=.24+.12*N+.09*(Member%2);
    if (Age<=Delay) return B;
    const double U=FMath::SmoothStep(Delay,Delay+1.37,Age);
    const double Birth=FMath::SmoothStep(Delay,Delay+.55,Age);
    const double Phase=Member*2.399963+Grove*1.17;
    const double A=Time*(.73+.11*(N%3))+Phase;
    const double Radius=88.+17.*N;
    const FVector Base=Dawn(Grove);
    FVector Loop=Base+FVector(Side*(191.+Radius*FMath::Cos(A)),
        -33.+(152.+12.*N)*FMath::Sin(A),226.+20.*N+51.*FMath::Sin(2.*A+Phase));
    const FVector Delta=Loop-Player;
    const double Avoid=1.-FMath::SmoothStep(115.,340.,Delta.Size2D());
    Loop+=FVector(Side*41.,12.*FMath::Cos(Phase),86.)*Avoid;
    OverLeaves(Loop,30.);
    const FVector Tangent(-Side*Radius*FMath::Sin(A),(152.+12.*N)*FMath::Cos(A),0);
    B.Point=Loop;
    if (U<1.)
    {
        const FVector SourcePoint=Source(Grove,Side);
        const double Arc=FMath::Sin(U*UE_DOUBLE_PI*.5);
        B.Point=FMath::Lerp(SourcePoint,Loop,U)+FVector(Side*Arc*24.,Arc*35.*FMath::Sin(Phase),Arc*158.);
    }
    B.Size=(.31+.063*FMath::Cos(Phase)+.018*(N%3))*Birth;
    B.Facing=FRotator(24.+14.*(1.-U)+9.*FMath::Cos(2.*A),Tangent.Rotation().Yaw,Side*(14.+7.*FMath::Sin(A)));
    B.Beat=Phase+Time*(21.+4.*FMath::Cos(Phase));
    B.Sweep=.8+.18*FMath::Sin(A*3.);
    return B;
}

double FStarMoths::Sight(FVector Point,FVector Player,FVector Lens)
{
    const FVector Focus=Player+FVector(0,0,92);
    const double Separation=FMath::PointDistToSegment(Point,Lens,Focus);
    const double Distance=FVector::Dist(Point,Lens);
    return FMath::SmoothStep(64.,165.,Separation)*FMath::SmoothStep(154.,294.,Distance);
}

void FStarMoths::Follow(const FFlight& Aim,float Dt)
{
    // Use continuous bank and heading, including at +/-180 degrees when a
    // singing loop crosses the guide's previous bearing.
    const double Step=FMath::Clamp(double(Dt),0.,.16);
    const double Response=1.-FMath::Exp(-9.4*Step);
    Leader.Point=FMath::Lerp(Leader.Point,Aim.Point,Response);
    const double Delta=FMath::FindDeltaAngleDegrees(Leader.Facing.Yaw,Aim.Facing.Yaw);
    Leader.Facing.Yaw=FMath::UnwindDegrees(Leader.Facing.Yaw+FMath::Clamp(Delta*Response,-360.*Step,360.*Step));
    Leader.Facing.Pitch=FMath::Lerp(Leader.Facing.Pitch,Aim.Facing.Pitch,Response);
    const double Bank=Aim.Facing.Roll+FMath::Clamp(.43*Delta,-23.,23.);
    Leader.Facing.Roll=FMath::Lerp(Leader.Facing.Roll,Bank,Response);
    Leader.Size=FMath::Lerp(Leader.Size,Aim.Size,Response);
    Leader.Beat=Aim.Beat;
    Leader.Sweep=Aim.Sweep;
}

void FStarMoths::Pose(const FFlight& Moth,int Grove,double Time,double Energy)
{
    if (Moth.Size<.005) return;
    const bool Main=Grove<0;
    const FTransform BodyFrame(Moth.Facing,Moth.Point,FVector(Moth.Size));
    Poses[Main ? Body : Dancer].Add(BodyFrame);
    const double Beat=Moth.Beat;
    for (int S:{-1,1})
    {
        // The forewing starts the downstroke, then the softer hindwing and
        // tail follow it. A shallow twist pitches the leading seam into air.
        const double Stroke=15.+53.*FMath::Sin(Beat)*Moth.Sweep;
        const double Twist=9.*FMath::Cos(Beat);
        const double Draw=S*(3.+5.*FMath::Sin(Beat-.75));
        if (!Main)
        {
            Poses[Mist+Grove].Add(FTransform(FRotator(Twist,Draw,(S>0 ? 0. : 180.)-S*Stroke))*BodyFrame);
            continue;
        }
        const FTransform Leading(FRotator(Twist,Draw,-S*Stroke));
        const double Dip=10.+43.*FMath::Sin(Beat-.39)*Moth.Sweep;
        const FTransform Trailing(FRotator(.42*Twist,S*4.*FMath::Sin(Beat-.96),-S*Dip));
        Poses[S<0 ? LeftFore : RightFore].Add(Leading*BodyFrame);
        Poses[S<0 ? LeftHind : RightHind].Add(Trailing*BodyFrame);
        const FVector Root(StarWings::FWing{S,true,3}.At(.49f,.052f,0));
        const FVector Anchor=Trailing.TransformPosition(Root);
        const double Wave=FMath::Sin(Beat*.48-1.1);
        const FRotator Stream(7.+14.*Wave,-S*(15.+5.*FMath::Cos(Beat*.31)),-S*Dip*.45);
        Poses[Tail].Add(FTransform(Stream,Anchor)*BodyFrame);
    }
    // Pollen trails the abdomen. A short-lived spray lifts off the tips as
    // each sung note takes hold, then falls back toward the stem.
    for (int I=0;I<13;++I)
    {
        const double U=FMath::Fmod(Time*1.36+I*.618033989,1.);
        const double S=I%2 ? -1. : 1.;
        const double Burst=I<4 ? .47 : Energy;
        const double Size=FMath::Max(.001,Burst*2.5*FMath::Sin(U*UE_DOUBLE_PI));
        const FVector P(-22.-79.*U,S*(8.+U*(14.+35.*Burst)),6.+18.*FMath::Sin(U*UE_DOUBLE_PI)-11.*U);
        Poses[Grains].Add(FTransform(FQuat::Identity,P,FVector(Size))*BodyFrame);
    }
}

void FStarMoths::Show(bool Visible,FVector Player,FVector Lens,FVector Goal,float Time,float Dt,
    int Mask,int Active,float Power)
{
    if (!Parts[Body]) return;
    if (!Visible)
    {
        if (PreviousTime>=0) for (auto* M:Parts) if (M) M->SetVisibility(false);
        PreviousTime=-1.;
        return;
    }
    const bool Reset=PreviousTime<0 || Time<PreviousTime || FVector::DistSquared(Player,LastPlayer)>980.*980.;
    if (Reset)
    {
        LastActive=-1;
        PreviousMask=Mask;
        Leader={};
        Retreat=Victory=-1.;
        for (auto& T:Born) T=-10.;
    }
    for (auto& Batch:Poses) Batch.Reset();
    for (int I=0;I<3;++I)
    {
        if ((Mask&~PreviousMask)&(1<<I))
        {
            Born[I]=Time;
            Victory=Time;
        }
    }

    if (Animals.IsEmpty())
    {
        TInlineComponentArray<UPoseableMeshComponent*> Rigs(Parts[Body]->GetOwner());
        for (auto* Rig:Rigs) Animals.Add(Rig);
    }
    auto Clear=[&](FFlight& B,bool Main)
    {
        // Lift above grazing kin and the player's tallest crest. At the
        // camera a soft falloff avoids a wing crossing the viewfinder.
        const double Rise=1.-FMath::SmoothStep(105.,261.,FVector::Dist2D(Player,B.Point));
        B.Point.Z=FMath::Max(B.Point.Z,FMath::Lerp(B.Point.Z,Player.Z+(Main ? 253. : 206.),Rise));
        for (const auto& Weak:Animals)
        {
            const auto* Rig=Weak.Get();
            if (!Rig || !Rig->IsVisible()) continue;
            const FVector P=Rig->GetComponentLocation();
            const double D=FVector::DistSquared2D(B.Point,P);
            if (D>275.*275.) continue;
            const double Lift=1.-FMath::SmoothStep(125.,275.,FMath::Sqrt(D));
            const double High=P.Z+(Main ? 236. : 200.);
            B.Point.Z=FMath::Max(B.Point.Z,FMath::Lerp(B.Point.Z,High,Lift));
        }
        B.Size*=Sight(B.Point,Player,Lens);
    };

    if (Active>=0 && Active<=3)
    {
        const double Elapsed=Victory>=0 ? Time-Victory : -1.;
        auto B=Guide(Player,Lens,Goal,Time,Active,Power,Elapsed);
        // Steer around the same trunks as the family. Work in XY, preserving
        // the moth's independent vertical track on uphill approaches.
        const FVector Plane(B.Point.X,B.Point.Y,0);
        B.Point+=BasinScenery::Resolve(Plane,76.f)-Plane;
        if (LastActive<0 && Retreat<0) Leader=B;
        else Follow(B,Dt);
        B=Leader;
        StarWings::OverLeaves(B.Point,62.);
        Clear(B,true);
        const double Bloom=Elapsed<0 ? 0. : 1.-FMath::SmoothStep(.72,2.1,Elapsed);
        Pose(B,-1,Time,FMath::Max(Bloom,double(Power)));
        Retreat=-1.;
    }
    else
    {
        if (LastActive>=0) Retreat=Time;
        if (Retreat>=0)
        {
            FFlight B=Leader;
            const double U=FMath::SmoothStep(0.,.87,Time-Retreat);
            B.Point+=B.Facing.Vector()*(132.*U)+FVector(0,0,U*127.);
            B.Beat+=(Time-Retreat)*19.;
            B.Facing.Pitch+=27.*U;
            B.Size*=1.-U;
            Clear(B,true);
            Pose(B,-1,Time,0.);
            if (U>=1) Retreat=-1.;
        }
    }
    for (int I=0;I<3;++I)
    {
        if (!(Mask&(1<<I))) continue;
        const double Distance=FVector::Dist2D(Player,FStarTrail::Site(I));
        if (Distance>=4650.) continue;
        const double Fade=1.-FMath::SmoothStep(3250.,4650.,Distance);
        for (int J=0;J<PerGrove;++J)
        {
            auto B=Swarm(I,J,Player,Time,Time-Born[I]);
            if (B.Size<=0) continue;
            B.Size*=Fade;
            Clear(B,false);
            Pose(B,I,Time,0.);
        }
    }
    for (int I=0;I<Count;++I)
    {
        auto* M=Parts[I];
        if (!M) continue;
        auto& Batch=Poses[I];
        if (Batch.IsEmpty())
        {
            if (M->IsVisible()) M->SetVisibility(false);
            continue;
        }
        if (M->GetInstanceCount()!=Batch.Num())
        {
            if (M->GetInstanceCount()) M->ClearInstances();
            M->AddInstances(Batch,false,true,false);
        }
        else M->BatchUpdateInstancesTransforms(0,Batch,true,true,true);
        if (!M->IsVisible()) M->SetVisibility(true);
    }
    LastPlayer=Player;
    LastActive=Active;
    PreviousTime=Time;
    PreviousMask=Mask;
}
