#include "Veilwings.h"
#include "Engine/SkeletalMesh.h"
#include "Engine/StaticMesh.h"
#include "Animation/AnimSequence.h"
#include "Components/PoseableMeshComponent.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/PointLightComponent.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"

bool FVeilwings::Init(USceneComponent* Root,UMaterialInterface* Dye)
{
    Rig.Asset=LoadObject<USkeletalMesh>(nullptr,TEXT("/Game/Basin/Veilwing.Veilwing"));
    if (!Rig.Asset || !Rig.Walk.Cache(Rig.Asset,LoadObject<UAnimSequence>(nullptr,TEXT("/Game/Basin/VeilwingBeat.VeilwingBeat"))) ||
        !Rig.Idle.Cache(Rig.Asset,LoadObject<UAnimSequence>(nullptr,TEXT("/Game/Basin/VeilwingGlide.VeilwingGlide")))) return false;
    auto* Ball=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    if (!Ball) return false;
    for (int n=0;n<2;n++)
    {
        for (int i=0;i<Swarm;++i) if (!Moths[n*Swarm+i].SetUp(Root,Rig,n+1)) return false;
        const FVector C=GroundMotion::Lift(FLineage::Bloom(n+3));
        auto Group=[&](FLinearColor Color,bool Moving=false)
        {
            auto* M=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
            M->SetupAttachment(Root);
            M->SetMobility(Moving ? EComponentMobility::Movable : EComponentMobility::Static);
            M->SetStaticMesh(Ball);
            M->SetCollisionEnabled(ECollisionEnabled::NoCollision);
            auto* Tint=UMaterialInstanceDynamic::Create(Dye,M);
            Tint->SetVectorParameterValue(TEXT("Tint"),Color);
            M->SetMaterial(0,Tint);
            M->SetCastShadow(!Moving);
            M->RegisterComponent();
            return M;
        };
        const FLinearColor Tint=n ? FLinearColor(.1f,.84f,1.f) : FLinearColor(1.f,.49f,.045f);
        auto* Leaf=Group(n ? FLinearColor(.048f,.13f,.23f) : FLinearColor(.17f,.28f,.065f));
        auto* Petal=Group(n ? FLinearColor(.40f,.17f,.78f) : FLinearColor(.9f,.16f,.046f));
        auto* Inner=Group(n ? FLinearColor(.46f,.85f,1.f) : FLinearColor(1.f,.72f,.24f));
        Pollen[n]=Group(Tint*2.f,true);
        // A cluster of deep cupped flowers. Petal tips curve toward the light.
        for (int j=0;j<5;++j)
        {
            double A=2.39996*j;
            FVector Base=C+FVector(FMath::Cos(A),FMath::Sin(A),0)*(j?78.:0.);
            const double Size=j ? .42+.047*j : 1.;
            const FVector Top=Base+FVector(0,0,94*Size);
            Leaf->AddInstance(FTransform(FQuat::Identity,(Base+Top)*.5,FVector(.27,.27,1.12)*Size));
            for (int s=0;s<3;++s)
                for (int i=0;i<10;++i)
                {
                    const double Yaw=36*i+19*s+22*j;
                    const FRotator R((s==0 ? 24 : s==1 ? 15 : 42)+9*FMath::Sin(i*3.3+j),Yaw,9*FMath::Cos(i*2.7));
                    const double L=(s==0?51:s==1?35:21)*Size;
                    const FVector Mid=(s ? Top : Base)+R.Vector()*L;
                    (s==0 ? Leaf : s==1 ? Petal : Inner)->AddInstance(
                        FTransform(R,Mid,FVector(L*2.34,L*.76,L*.19)*.01));
                }
            Inner->AddInstance(FTransform(FQuat::Identity,Top+FVector(0,0,11*Size),FVector(.43,.43,.34)*Size));
        }
        for (int i=0;i<32;++i)
            Pollen[n]->AddInstance(FTransform(FQuat::Identity,C,FVector(.025)));
        auto* Glow=NewObject<UPointLightComponent>(Root->GetOwner());
        Heart[n]=Glow;
        Glow->SetMobility(EComponentMobility::Movable);
        Glow->SetLightColor(Tint);
        Glow->SetWorldLocation(C+FVector(0,0,177));
        Glow->SetAttenuationRadius(565);
        Glow->SetCastShadows(false);
        Glow->SetIntensity(780);
        Glow->RegisterComponent();
    }
    return true;
}
FVector FVeilwings::Flight(int Region,int Index,float Time)
{
    const double T=Time+Index*2.19+Region*.44;
    const double A=T*(.61+.08*Index)+.46*FMath::Sin(T*1.14);
    const double Height=165+26*Index+38*FMath::Cos(.96*T)+12*FMath::Sin(T*2.68);
    const double Radius=127+Index*67+64*FMath::Sin(.74*T);
    return FLineage::Bloom(Region)+FVector(FMath::Cos(A)*Radius,FMath::Sin(A)*Radius,Height);
}
void FVeilwings::Update(const FLineage& F,bool Visible)
{
    for (int n=0;n<2;++n)
    {
        const int Zone=n+3;
        const FVector C=GroundMotion::Lift(F.Bloom(Zone));
        const bool Near=Visible && FVector::DistSquared2D(C,F.Kin[F.Active].Pos)<4700.*4700.;
        Heart[n]->SetVisibility(Near);
        Pollen[n]->SetVisibility(Near && F.BloomRest[n]<=0);
        if (Near)
        {
            const float Pulse=.5f+.5f*FMath::Sin(2.2f*F.Time);
            Heart[n]->SetIntensity(F.BloomRest[n]>0 ? 94.f : 725.f+280*Pulse);
            for (int i=0;i<32;++i)
            {
                const double T=F.Time*.205+i/32., A=T*2.96+i*2.4;
                const double U=FMath::Frac(T), R=33+99*U+15*FMath::Sin(A);
                const FVector P=C+FVector(FMath::Cos(A)*R,FMath::Sin(A)*R,100+U*169);
                Pollen[n]->UpdateInstanceTransform(i,FTransform(FQuat::Identity,P,FVector(.038*FMath::Sin(U*PI))),false,i==31,true);
            }
        }
        for (int i=0;i<Swarm;++i)
        {
            auto* Mesh=Moths[n*Swarm+i].Skin;
            Mesh->SetVisibility(Near);
            if (!Near) continue;
            const FVector P=Flight(Zone,i,F.Time);
            const FVector V=(Flight(Zone,i,F.Time+.03f)-Flight(Zone,i,F.Time-.03f))/.06;
            const auto Future=Flight(Zone,i,F.Time+.15f)-P;
            const auto Past=P-Flight(Zone,i,F.Time-.15f);
            const double Turn=FMath::FindDeltaAngleDegrees(Past.Rotation().Yaw,Future.Rotation().Yaw);
            FRotator Face=V.Rotation();
            Face.Pitch=FMath::Clamp(Face.Pitch*.48,-22.,23.);
            Face.Roll=FMath::Clamp(Turn*1.44,-33.,33.);
            const double T=F.Time*(1+.052*i)+.16*i;
            const float Beat=FMath::SmoothStep(-.55,.12,.6*FMath::Sin(1.66*T)+.01*V.Z+.18);
            auto& Bones=Mesh->BoneSpaceTransforms;
            for (int j=0;j<Bones.Num();++j)
                Bones[j].Blend(Rig.Idle.Pose(j,FMath::Frac(T/Rig.Idle.Duration)),Rig.Walk.Pose(j,FMath::Frac(T/Rig.Walk.Duration)),Beat);
            Mesh->SetWorldTransform(FTransform(Face,GroundMotion::Lift(P),FVector(.86+i*.083)));
            Mesh->MarkRefreshTransformDirty();
        }
    }
}
