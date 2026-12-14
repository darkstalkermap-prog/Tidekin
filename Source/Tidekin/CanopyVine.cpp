#include "CanopyVine.h"
#include "CanopyTrail.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInterface.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace SpringVine
{
constexpr float Tau=2.f*UE_PI;

using V=FVector3f;
using C=FLinearColor;
const V Up(0,0,1);
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }
C Dye(uint32 RGB) { return C(FColor((RGB>>16)&255,(RGB>>8)&255,RGB&255)); }
C Mix(C A,C B,float T) { return FMath::Lerp(A,B,FMath::Clamp(T,0.f,1.f)); }
struct FSurface
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Group;
    const FName Slot=TEXT("Cloudvine");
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
        Data.CreateTriangle(Group,Face);
    }

    // Negative winding around a growing tip faces outward. The sample
    // derivative follows twists and folds without hard seams across a blade.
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

    UStaticMesh* Bake(UMaterialInterface* Mat)
    {
        auto* Asset=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        auto& Material=Asset->GetStaticMaterials().Emplace_GetRef(Mat,Slot);
        Material.UVChannelData=FMeshUVChannelInfo(128.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Asset->BuildFromMeshDescriptions(LODs,Options) ? Asset : nullptr;
    }
};


UStaticMesh* Cane(UMaterialInterface* Mat)
{
    // A slightly swollen joint and two amber pinstripes wind around the
    // green core. Each segment overlaps its neighbour at the joint.
    FSurface M(100);
    M.Tube<12>(6,[](float T,float A)
    {
        const float Width=.88f+.19f*FMath::Sin(UE_PI*T)+.07f*FMath::Cos(A*4.f);
        return Ray(A+.47f*T)*Width+Up*(T-.5f)*1.19f;
    },[](float T,float A)
    {
        const float Ribbon=FMath::Max(0.f,FMath::Cos(A*2.f));
        C Tone=Mix(Dye(0x2c7138),Dye(0xbcd52f),.29f+.47f*FMath::Sin(A*3.f));
        Tone=Mix(Tone,Dye(0xffbe2f),Ribbon*Ribbon);
        return Mix(Tone,Dye(0xffdf54),FMath::SmoothStep(.74f,1.f,T)*.84f);
    });
    return M.Bake(Mat);
}

UStaticMesh* Shoot(UMaterialInterface* Mat)
{
    FSurface M(300);
    for (int I=-1;I<=1;++I)
    {
        const V Out=Ray(I*.76f),Side(-Out.Y,Out.X,0);
        M.Tube<10>(8,[=](float T,float A)
        {
            const float U=FMath::Cos(A);
            const float Width=.18f+FMath::Sin(T*UE_PI)*13.f;
            return Out*(T*(I==0 ? 58.f : 38.f))+Side*(Width*U)+
                Up*(20.f*FMath::Sin(UE_PI*T)-T*6.f+Width*(.56f*U*U+.12f*FMath::Sin(A)));
        },[=](float T,float A)
        {
            C Color=Mix(Dye(0x146a32),I ? Dye(0xb2dc2d) : Dye(0xffba21),T);
            return Mix(Color,Dye(0xffed8c),1.f-FMath::SmoothStep(.26f,.51f,FMath::Abs(FMath::Cos(A))));
        });
    }
    return M.Bake(Mat);
}
}

void FCanopyVine::Create(USceneComponent* Root)
{
    if (!Root || !Root->GetOwner() || Stem || !FApp::CanEverRender()) return;
    auto* Mat=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    if (!ensure(Mat)) return;
    static TWeakObjectPtr<UStaticMesh> Cane,Shoot;
    if (!Cane.IsValid()) Cane=SpringVine::Cane(Mat);
    if (!Shoot.IsValid()) Shoot=SpringVine::Shoot(Mat);
    if (!ensure(Cane.IsValid() && Shoot.IsValid())) return;
    auto Mount=[&](UStaticMesh* Asset)
    {
        auto* Batch=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        Batch->SetupAttachment(Root);
        Batch->SetMobility(EComponentMobility::Movable);
        Batch->SetStaticMesh(Asset);
        Batch->SetRelativeLocation(FCanopyTrail::Origin());
        Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Batch->SetGenerateOverlapEvents(false);
        Batch->SetCanEverAffectNavigation(false);
        Batch->SetCastShadow(true);
        Batch->SetVisibleInRayTracing(false);
        Batch->SetAffectDistanceFieldLighting(false);
        Batch->SetReceivesDecals(false);
        Batch->SetVisibility(false);
        Batch->RegisterComponent();
        return Batch;
    };
    Stem=Mount(Cane.Get());
    Leaves=Mount(Shoot.Get());
    Links.Reserve(112);
    Fronds.Reserve(16);
}

void FCanopyVine::Show(bool Visible,const FCanopyTrail& Trail,FVector Lens)
{
    if (!Stem) return;
    const bool Carry=Trail.State==FCanopyTrail::Recover;
    const bool Falling=Trail.State==FCanopyTrail::Aloft && Trail.Arc>.43f &&
        FVector::Dist2D(Trail.Mark+Trail.Steer,Trail.Pad(Trail.Target))>Trail.SafeRadius();
    const bool Active=Visible && (Carry || Falling);
    if (Shown!=Active)
    {
        Shown=Active;
        Stem->SetVisibility(Active);
        Leaves->SetVisibility(Active);
    }
    if (!Active) return;
    const double U=Carry ? FMath::Clamp(Trail.RecoverTime/.81,0.,1.) : 0.;
    const double Raise=Carry ? 1. : FMath::SmoothStep(.43,.61,double(Trail.Arc));
    const double Release=FMath::SmoothStep(.77,1.,U);
    const double Power=Raise*(1.-Release);
    const double Spring=FMath::Sin(U*UE_DOUBLE_PI*3.)*FMath::Exp(-4.*U);
    const FVector Home=Trail.Pad(Trail.Current);
    const FVector Forward=(Trail.Pad(Trail.Target)-Trail.From).GetSafeNormal2D();
    const FVector Side(-Forward.Y,Forward.X,0);
    const FVector Up=FVector::UpVector;
    const double Radius=Trail.Radius(Trail.Current);
    const double Width=118.+25.*Spring;
    const FVector Seat=Trail.Pos-Up*(14.+6.*Spring+75.*(1.-Raise)+106.*Release);
    const double Strength=FMath::Max(.001,FMath::SmoothStep(.02,.33,Power));
    const double Extend=FMath::Min(1.,Raise/.77);
    const double SeatReach=FMath::SmoothStep(.77,.96,Raise);
    Links.Reset();
    Fronds.Reset();

    auto Link=[&](FVector A,FVector B,double Thick)
    {
        const FVector Delta=B-A;
        const double Near=FMath::PointDistToSegment(Lens,A,B);
        const double Scale=FMath::Max(.001,Thick*Strength*FMath::SmoothStep(35.,107.,Near));
        const FQuat Turn=FRotationMatrix::MakeFromZ(Delta.GetSafeNormal(1.e-8,Up)).ToQuat();
        Links.Emplace(Turn,(A+B)*.5,FVector(Scale,Scale,FMath::Max(.01,Delta.Size()+Scale*.4)));
    };
    auto Sprout=[&](FVector P,double Sign,double Scale,double Roll)
    {
        const double Gap=FMath::PointDistToSegment(P,Trail.Pos,Lens);
        const double Size=Strength*Scale*FMath::SmoothStep(68.,142.,Gap);
        const double Flutter=5.*FMath::Sin(Trail.Time*10.+Roll);
        Fronds.Emplace(FRotator(7.+Flutter,Forward.Rotation().Yaw+Sign*76.,Roll),P,FVector(FMath::Max(.001,Size)));
    };

    // Paired lianas reach from the old shelf, deflect outward under load
    // and curl up alongside the animal. The returning crown stays fixed.
    auto Rail=[&](double Sign,double Along)
    {
        const double Curve=FMath::Square(Along/95.);
        return Seat+Forward*Along+Side*(Sign*(Width-8.*Curve))+Up*(26.+10.*Curve);
    };
    for (double Sign:{-1.,1.})
    {
        const FVector Anchor=Home+Forward*(Radius*.78)+Side*(Sign*Radius*.47)-Up*23.;
        const FVector Tip=Rail(Sign,-95.);
        const FVector Bow=Forward*(Radius*.24)+Side*(Sign*(61.+Spring*54.));
        const FVector A=Anchor+Bow+Up*(63.+62.*Raise);
        const FVector B=Tip+Side*(Sign*(84.+35.*Spring))-Forward*78.-Up*92.;
        auto Path=[&](double T)
        {
            const double V=1.-T;
            return Anchor*(V*V*V)+A*(3.*V*V*T)+B*(3.*V*T*T)+Tip*(T*T*T);
        };
        FVector Last=Anchor;
        for (int J=1;J<=21;++J)
        {
            const double T=J/21.;
            const FVector P=Path(T*Extend);
            Link(Last,P,13.4-5.4*T);
            if (J%5==2) Sprout(P,Sign,.71+.24*T,Sign*J);
            Last=P;
        }
        for (int K=1;K<=10;++K)
        {
            const FVector Node=Raise<=.77 ? Last : Rail(Sign,-95.+19.*K*SeatReach);
            Link(Last,Node,8.5);
            if (K==3 || K==9) Sprout(Node,Sign,.93*SeatReach,Sign*17.);
            Last=Node;
        }
    }
    // A woven cradle cups the paws. The lowest spans pass beneath the
    // landing plane, lifting only where they meet the two outer rails.
    for (int Row=-1;Row<=1;++Row)
    {
        const double Along=Row*77.;
        const double W=FMath::SmoothStep(.92,1.,Raise);
        FVector Last=Rail(-1.,Along);
        for (int J=1;J<=14;++J)
        {
            const double T=J/14.;
            const double Edge=FMath::Abs(2.*T-1.);
            const double Sag=(26.+10.*FMath::Square(Along/95.))*(1.-Edge*Edge*Edge*Edge);
            const FVector P=FMath::Lerp(Rail(-1.,Along),Rail(1.,Along),T)-Up*Sag;
            Link(Last,P,5.9*W);
            Last=P;
        }
    }
    auto Upload=[](UInstancedStaticMeshComponent* Batch,const TArray<FTransform>& Poses)
    {
        if (!Batch->GetInstanceCount()) Batch->AddInstances(Poses,false,false,false);
        else Batch->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
    };
    Upload(Stem,Links);
    Upload(Leaves,Fronds);
}
