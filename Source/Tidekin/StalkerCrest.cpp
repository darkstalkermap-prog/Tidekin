#include "Fauna.h"
#include "Components/PoseableMeshComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace StalkerCrests
{
using V=FVector3f;

// The existing skull is one rigid bone from brow to snout. Two articulated
// rows of growths emerge from the paired ridges behind the eyes. Each side
// is a single draw call and all hunters with the same form share a mesh.
struct FPlume
{
    V Start, Bend, End;
    float Width, Thickness;
};

FPlume Profile(int Form,int N)
{
    const float J=N;
    const V Root(4.5f-2.7f*J,.7f*J,-.45f*J);
    switch (Form)
    {
    case 1: // Long, flexible scent vanes.
        return {Root,V(6-4*J,5+2*J,17-1.7f*J),V(-4-4*J,8+4.5f*J,35-5*J),3.65f-.34f*J,1.55f};
    case 2: // Low, swept streamers.
        return {Root,V(1-4*J,7+1.5f*J,10-J),V(-25-4*J,13+3.2f*J,18-3*J),3.05f-.24f*J,1.75f};
    case 3: // A recurved boss surrounded by overlapping lateral armor.
        return N==0 ? FPlume{Root,V(1,12,20),V(14,16,24),6.6f,4.1f} :
            FPlume{Root,V(4-3*J,7+J,11-J),V(6-6*J,16+2.2f*J,19-2.9f*J),5.8f-.54f*J,3.25f};
    default:
        return {Root,V(2-3*J,5+J,9-J),V(-4-4*J,8+3*J,15-2.4f*J),3.4f-.37f*J,1.7f};
    }
}

FLinearColor Pigment(int Form,float T,float A,int N)
{
    static const FColor Band[]={FColor(204,119,63),FColor(246,167,59),FColor(100,194,186),FColor(202,80,50)};
    const float Edge=FMath::Abs(FMath::Cos(A));
    const float Bar=T+.042f*FMath::Sin(2*A+.73f*N);
    const bool Stripe=Bar>.57f && Bar<.71f;
    const FColor Color=T>.924f || (Edge>.941f && T>.28f) ? FColor(230,199,148) :
        Stripe || (Bar>.79f && Bar<.85f) ? Band[Form] : T<.21f ? FColor(118,70,45) : FColor(64,43,38);
    return FLinearColor::FromSRGBColor(Color)*(.87f+.13f*FMath::Cos(61*T));
}

UStaticMesh* MeshFor(int Form,int Side)
{
    static TWeakObjectPtr<UStaticMesh> Library[4][2];
    auto& Cached=Library[Form][Side>0];
    if (Cached.IsValid()) return Cached.Get();
    auto* Material=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    if (!Material) return nullptr;
    FMeshDescription Data;
    FStaticMeshAttributes Attributes(Data);
    Attributes.Register();
    Attributes.GetVertexInstanceUVs().SetNumChannels(1);
    const auto Group=Data.CreatePolygonGroup();
    const FName Slot=TEXT("StalkerKeratin");
    Attributes.GetPolygonGroupMaterialSlotNames()[Group]=Slot;
    constexpr int Steps=24,Sides=12;
    for (int N=0;N<4;++N)
    {
        const FPlume P=Profile(Form,N);
        auto Surface=[&](float T,float A)
        {
            const V Base=FMath::Lerp(P.Start,P.Bend,T),End=FMath::Lerp(P.Bend,P.End,T);
            const V Tangent=(End-Base).GetSafeNormal();
            const V Across=V::CrossProduct(V(0,1,0),Tangent).GetSafeNormal();
            const V Deep=V::CrossProduct(Tangent,Across);
            const float W=.012f+FMath::Pow(FMath::Max(0.f,1-T),.79f)*(1+.25f*FMath::Sin(UE_PI*T));
            V Out=FMath::Lerp(Base,End,T)+Across*(P.Width*W*FMath::Cos(A))+
                Deep*(P.Thickness*W*FMath::Sin(A)*(1+.1f*FMath::Cos(4*A)));
            Out.Y*=Side;
            return Out;
        };
        FVertexInstanceID Ring[2][Sides];
        for (int I=0;I<=Steps;++I)
        {
            const float T=float(I)/Steps;
            auto& Next=Ring[I%2];
            for (int J=0;J<Sides;++J)
            {
                const float A=-2*UE_PI*J*Side/Sides;
                const auto Id=Data.CreateVertex();
                const auto Corner=Data.CreateVertexInstance(Id);
                Next[J]=Corner;
                const V Along=(Surface(FMath::Min(1.f,T+.002f),A)-Surface(FMath::Max(0.f,T-.002f),A)).GetSafeNormal();
                const V Around=Surface(T,A+.014f)-Surface(T,A-.014f);
                const V Normal=V::CrossProduct(Around,Along).GetSafeNormal(1.e-15f,V(0,0,1))*float(Side);
                const FLinearColor C=Pigment(Form,T,A,N);
                Attributes.GetVertexPositions()[Id]=Surface(T,A);
                Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(T,float(J)/Sides));
                Attributes.GetVertexInstanceColors()[Corner]=FVector4f(C.R,C.G,C.B,1);
                Attributes.GetVertexInstanceNormals()[Corner]=Normal;
                Attributes.GetVertexInstanceTangents()[Corner]=Along;
                Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
            }
            if (I==0) continue;
            const auto& Last=Ring[1-I%2];
            for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                const FVertexInstanceID A[]={Last[J],Last[K],Next[K]};
                const FVertexInstanceID B[]={Last[J],Next[K],Next[J]};
                Data.CreateTriangle(Group,A);
                Data.CreateTriangle(Group,B);
            }
        }
    }
    auto* Shape=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
    auto& Surface=Shape->GetStaticMaterials().Emplace_GetRef(Material,Slot);
    Surface.UVChannelData=FMeshUVChannelInfo(40.f);
    UStaticMesh::FBuildMeshDescriptionsParams Options;
    Options.bFastBuild=true;
    Options.bCommitMeshDescription=false;
    Options.bMarkPackageDirty=false;
    const TArray<const FMeshDescription*> LODs{&Data};
    if (!Shape->BuildFromMeshDescriptions(LODs,Options)) return nullptr;
    Cached=Shape;
    return Shape;
}
}

FTransform FAnimalMotion::CrownFrame(const FAnimalRig& Rig,const FTransform& HeadPose,
    int Side,float At,float Free) const
{
    const FTransform& Bind=Rig.BindPose[Rig.Head];
    const FVector Socket=Bind.InverseTransformPosition(FVector(57,Side*8.,53.));
    const double Flex=PredatorForm==3 ? .23 : PredatorForm==1 ? 1. : .76;
    const double Flick=FMath::Pow(FMath::Max(0.,FMath::Cos(At*3.91+Side*.86)),10.);
    const double Fan=Alert*Free;
    const double Sweep=Flex*(5.+Motion*7.-Fan*12.+1.45*FMath::Sin(3.9*At+Side*.39));
    const double Cant=Flex*(18.*Fan+6.*Flick+1.8*FMath::Sin(4.4*At+.31*Side));
    const FQuat Pose=FRotator(Sweep,0.,Side*Cant).Quaternion();
    return FTransform(Bind.GetRotation().Inverse()*Pose,Socket)*HeadPose;
}

void FAnimalMotion::ShowCrown(const FAnimalRig& Rig,const TArray<FTransform>& Local,float At,float Free)
{
    if (!FApp::CanEverRender() || Rig.BindPose.Num()!=Local.Num() || Rig.Head<0) return;
    const int Index=FMath::Clamp(PredatorForm,0,3);
    if (Index!=CrownForm)
    {
        static const FLinearColor Coats[]={{1,1,1},{1.16f,1.20f,.84f},{.69f,1.18f,1.47f},{.74f,.65f,.60f}};
        static const FLinearColor Plates[]={{1,1,1},{1.38f,1.3f,.91f},{.72f,1.45f,1.85f},{1.75f,.99f,.80f}};
        for (const FHide& Part:Pelt)
        {
            Part.Material->SetVectorParameterValue(TEXT("Tint"),Part.Original*(Part.Crest ? Plates[Index] : Coats[Index]));
        }
        for (int I=0;I<2;++I)
        {
            UStaticMesh* Mesh=StalkerCrests::MeshFor(Index,I ? 1 : -1);
            if (!Mesh) continue;
            auto*& Part=Crown[I];
            if (!Part)
            {
                Part=NewObject<UStaticMeshComponent>(Skin->GetOwner());
                Part->SetupAttachment(Skin);
                Part->SetMobility(EComponentMobility::Movable);
                Part->SetCollisionEnabled(ECollisionEnabled::NoCollision);
                Part->SetCanEverAffectNavigation(false);
                Part->SetStaticMesh(Mesh);
                Part->RegisterComponent();
            }
            else Part->SetStaticMesh(Mesh);
        }
        CrownForm=Index;
    }
    // Rebuild the current head frame after both clearance corrections.
    // Reading last tick's socket would detach the ridges during a lunge.
    auto Component=[&](auto&& Self,int I)->FTransform
    {
        const int Parent=Rig.Ground.Parents[I];
        return Parent<0 ? Local[I] : Local[I]*Self(Self,Parent);
    };
    const FTransform Skull=Component(Component,Rig.Head);
    for (int I=0;I<2;++I) if (Crown[I])
        Crown[I]->SetRelativeTransform(CrownFrame(Rig,Skull,I ? 1 : -1,At,Free));
}

