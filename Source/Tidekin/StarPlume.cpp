#include "StarPlume.h"

#include "Fauna.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace StarSkin
{
using V=FVector3f;
using C=FLinearColor;
using Organ=FStarPlume::EOrgan;
enum EInk { Night, Mantle, Flame, Light, Pearl, Colors };

// Each translucent-looking ray is a solid, cupped blade. The spine is
// bowed away from the bearing surface and the rim narrows to a needle.
V Profile(Organ Type,float T,float A)
{
    const float Across=FMath::Cos(A),Face=FMath::Sin(A);
    const float Arc=FMath::Max(0.f,FMath::Sin(UE_PI*T));
    const float Edge=FMath::Abs(Across);
    if (Type==FStarPlume::Feeler)
    {
        // An arched filament with a swollen, fluted sensory ampulla.
        const float Bulb=FMath::SmoothStep(.73f,.91f,T);
        const float Cap=FMath::Sqrt(FMath::Max(0.f,1.f-FMath::Square(FMath::Max(0.f,(T-.91f)/.09f))));
        const float W=(1.26f-.61f*T+.85f*FMath::Square(1.f-T)+3.23f*Bulb)*
            (1.f+.067f*FMath::Cos(5.f*A+3.5f*T))*Cap+.034f;
        const float Bow=16.8f*T*T-6.1f*Arc;
        return V(57.f*T,W*Across,Bow+W*.87f*Face);
    }
    if (Type==FStarPlume::Fin)
    {
        const float W=.052f+(3.6f+4.5f*T)*FMath::Pow(Arc,.85f);
        const float Depth=.06f+(.7f+.77f*(1.f-T))*Arc+.42f*(1-T);
        const float Arch=2.15f*Arc+.41f*Edge*W;
        return V(49.f*T,W*Across+1.1f*Arc,Arch+Depth*Face);
    }
    // A narrow striped petiole opens into a spoon-shaped lantern. A
    // shallow cleft divides the two lobes around the leading filament.
    const float Lobe=FMath::Pow(FMath::Max(0.f,FMath::Sin(UE_PI*FMath::SmoothStep(.32f,1.f,T))),.71f);
    const float W=.051f+1.02f*(1-T)+5.46f*Lobe;
    const float Z=5.8f*T*T-2.1f*Arc+1.8f*Lobe*Edge*Edge;
    return V(44.f*T,Across*W,Z+Face*(.045f+.79f*(1-T)+Lobe*1.51f));
}

int Color(Organ Type,float T,float A)
{
    const float U=FMath::Abs(FMath::Cos(A));
    const float Chevron=T-.072f*U;
    if (Type==FStarPlume::Feeler)
    {
        if (T>.945f) return Pearl;
        if (T>.821f) return FMath::Cos(5*A+3.5f*T)>.71f ? Pearl : Light;
        if (T>.78f || (T>.59f && T<.625f)) return Flame;
        if (T>.71f || (T>.23f && U<.16f)) return Light;
        return T<.12f || FMath::Cos(67*T)>.64f ? Night : Mantle;
    }
    if (Type==FStarPlume::Fin)
    {
        const float Eye=FMath::Square((T-.684f)*8.3f)+FMath::Square(U*1.37f);
        if (Eye<.18f) return Pearl;
        if (Eye<.51f) return Light;
        if (Eye<.95f) return Night;
        if (Eye<1.3f || T>.94f) return Pearl;
        if (U>.947f || (Chevron>.38f && Chevron<.431f)) return Light;
        if (T<.18f || Chevron<.31f || (Chevron>.777f && Chevron<.829f)) return Night;
        return Chevron>.31f && Chevron<.38f ? Mantle : Flame;
    }
    const float Beacon=FMath::Square((T-.694f)*8.7f)+FMath::Square(U*1.4f);
    if (Beacon<.18f || T>.968f) return Pearl;
    if (Beacon<.58f || (U>.972f && T>.33f)) return Light;
    if (Beacon<1.06f) return Night;
    if (Beacon<1.4f || T>.845f) return Mantle;
    if (T>.42f) return Chevron<.39f ? Light : Flame;
    return FMath::Cos(64*T)>.64f ? Light : T<.14f ? Night : Mantle;
}

// One shared mesh for each organ, even when the juvenile and its two
// parents carry different sizes. Closed rings avoid exposed back faces.
struct FBuilder
{
    FMeshDescription Data;
    FStaticMeshAttributes Attr{Data};
    FPolygonGroupID Groups[Colors];
    const FName Slots[Colors]={TEXT("Night"),TEXT("Mantle"),TEXT("Flame"),TEXT("Light"),TEXT("Pearl")};
    FBuilder()
    {
        Attr.Register();
        Attr.GetVertexInstanceUVs().SetNumChannels(1);
        for (int I=0;I<Colors;++I)
        {
            Groups[I]=Data.CreatePolygonGroup();
            Attr.GetPolygonGroupMaterialSlotNames()[Groups[I]]=Slots[I];
        }
    }
    template<int N,class Shape,class Paint>
    void Sweep(int Steps,Shape Sample,Paint Dye)
    {
        FVertexInstanceID Ring[2][N];
        for (int I=0;I<=Steps;++I)
        {
            auto& Row=Ring[I%2];
            auto& Prev=Ring[1-I%2];
            const float T=float(I)/Steps;
            for (int J=0;J<N;++J)
            {
                const float A=-UE_TWO_PI*J/N;
                const V Around=Sample(T,A+.01f)-Sample(T,A-.01f);
                const V Along=Sample(FMath::Min(T+.003f,1.f),A)-Sample(FMath::Max(T-.003f,0.f),A);
                const auto Id=Data.CreateVertex();
                Attr.GetVertexPositions()[Id]=Sample(T,A);
                const auto Corner=Data.CreateVertexInstance(Id);
                Row[J]=Corner;
                Attr.GetVertexInstanceNormals()[Corner]=V::CrossProduct(Around,Along).GetSafeNormal(1.e-14f,V(0,0,1));
                Attr.GetVertexInstanceTangents()[Corner]=Along.GetSafeNormal(1.e-14f,V(1,0,0));
                Attr.GetVertexInstanceBinormalSigns()[Corner]=1.f;
                Attr.GetVertexInstanceColors()[Corner]=FVector4f(1,1,1,1);
                Attr.GetVertexInstanceUVs().Set(Corner,0,FVector2f(T,float(J)/N));
            }
            if (I)
                for (int J=0;J<N;++J)
                {
                    const int K=(J+1)%N;
                    const auto Slot=Groups[Dye((I-.5f)/Steps,-UE_TWO_PI*(J+.5f)/N)];
                    const FVertexInstanceID A[]={Prev[J],Prev[K],Row[K]};
                    const FVertexInstanceID B[]={Prev[J],Row[K],Row[J]};
                    Data.CreateTriangle(Slot,A);
                    Data.CreateTriangle(Slot,B);
                }
            if (I==0 || I==Steps)
                for (int J=1;J+1<N;++J)
                {
                    const FVertexInstanceID Cap[]={Row[0],Row[I ? J : J+1],Row[I ? J+1 : J]};
                    Data.CreateTriangle(Groups[Dye(T,0.f)],Cap);
                }
        }
    }
    UStaticMesh* Build(Organ Type,UMaterialInterface* Material)
    {
        Sweep<24>(52,[Type](float T,float A){return Profile(Type,T,A);},
            [Type](float T,float A){return Color(Type,T,A);});
        if (Type==FStarPlume::Feeler)
        {
            // Paired sensory cilia stream back below each light.
            for (float S:{-1.f,1.f}) for (int J=0;J<3;++J)
                Sweep<8>(12,[S,J](float T,float A)
                {
                    const float U=.5f+.098f*J+.102f*T;
                    const V Spine=(Profile(FStarPlume::Feeler,U,0)+Profile(FStarPlume::Feeler,U,UE_PI))*.5f;
                    const float W=.64f-.58f*T;
                    return Spine+V(0,S*T*(4.2f-J*.55f)+W*FMath::Cos(A),
                        T*T*3.9f+W*FMath::Sin(A));
                },[](float T,float){return T>.63f ? Light : Mantle;});
        }
        else
        {
            for (float S:{-1.f,1.f})
                Sweep<8>(22,[S,Type](float T,float A)
                {
                    const float U=.038f+.505f*T;
                    const V Skin=Profile(Type,U,S*.5f*UE_PI);
                    const float W=.74f-.67f*T;
                    return Skin+V(0,W*FMath::Cos(A),.73f*W*FMath::Sin(A));
                },[Type](float T,float){return Type==FStarPlume::Fin || T>.77f ? Pearl : Flame;});
        }
        auto* Result=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        for (const FName& Slot:Slots)
            Result->GetStaticMaterials().Emplace_GetRef(Material,Slot).UVChannelData=FMeshUVChannelInfo(45.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> Models{&Data};
        return Result->BuildFromMeshDescriptions(Models,Options) ? Result : nullptr;
    }
};
}

FVector FStarPlume::Surface(EOrgan Organ,float T,float Angle)
{
    return FVector(StarSkin::Profile(Organ,T,Angle));
}

void FStarPlume::Build(AActor* Owner,UMaterialInterface* Material)
{
    if (!Owner || !Material || Parts[0] || !FApp::CanEverRender()) return;
    static TWeakObjectPtr<UStaticMesh> Library[Organs];
    for (int I=0;I<Organs;++I)
    {
        if (!Library[I].IsValid()) Library[I]=StarSkin::FBuilder().Build(EOrgan(I),Material);
        if (!ensure(Library[I].IsValid())) return;
    }
    for (int I=0;I<Organs;++I)
    {
        auto* Batch=NewObject<UInstancedStaticMeshComponent>(Owner);
        Parts[I]=Batch;
        Batch->SetMobility(EComponentMobility::Movable);
        Batch->SetStaticMesh(Library[I].Get());
        Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Batch->SetGenerateOverlapEvents(false);
        Batch->SetCanEverAffectNavigation(false);
        Batch->SetVisibleInRayTracing(false);
        Batch->SetAffectDistanceFieldLighting(false);
        Batch->SetReceivesDecals(false);
        Batch->SetCastShadow(false);
        Batch->SetVisibility(false);
        for (int J=0;J<StarSkin::Colors;++J)
        {
            auto* Dye=UMaterialInstanceDynamic::Create(Material,Batch);
            Dyes.Add(Dye);
            Batch->SetMaterial(J,Dye);
        }
        Batch->RegisterComponent();
        Rays[I].Reserve(9);
    }
}
void FStarPlume::Pose(const FAnimalRig& Rig,TConstArrayView<FTransform> Local,float Growth,float At,float Power)
{
    for (auto& Layer:Rays) Layer.Reset();
    if (Growth<=0 || !Local.IsValidIndex(Rig.Head) || !Local.IsValidIndex(Rig.Tip) ||
        !Local.IsValidIndex(Rig.Neck) || Local.Num()!=Rig.BindPose.Num()) return;
    const auto& Parents=Rig.Ground.Parents;
    const auto& Bind=Rig.BindPose;
    TArray<FTransform,TInlineAllocator<64>> Joints;
    Joints.Reserve(Local.Num());
    for (int I=0;I<Local.Num();++I)
        Joints.Add(Parents[I]<0 ? Local[I] : Local[I]*Joints[Parents[I]]);
    auto Root=[&](int I,FVector Point)
    {
        return Joints[I].TransformPosition(Bind[I].InverseTransformPosition(Point));
    };
    auto Basis=[&](int I)
    {
        return (Joints[I].GetRotation()*Bind[I].GetRotation().Inverse()).GetNormalized();
    };
    const double Voice=FMath::SmoothStep(0.,1.,double(Power));
    const double Tuft=FMath::SmoothStep(0.,1.,double(Growth));
    const double Collar=FMath::SmoothStep(1.,2.,double(Growth));
    const double Brush=FMath::SmoothStep(2.,3.,double(Growth));
    const FQuat Skull=Basis(Rig.Head);
    const int Chest=Parents[Rig.Neck];
    const FQuat Shoulders=Basis(Chest);
    for (double S:{-1.,1.})
    {
        // Forward of the curled ram horns. The hidden follicle follows
        // skull edits, while the arch sweeps back outside the ear fans.
        const FVector Brow=Root(Rig.Head,FVector(60.2,6.1*S,68.8));
        const double Beat=FMath::Sin(3.75*At+.39*S);
        const double Flutter=FMath::Sin(8.6*At+.72*S);
        const double Splay=.95+.075*Beat+.036*Flutter-.11*Voice;
        const FVector Axis(-.055-.047*Beat-.022*Flutter,S*Splay,1.+.28*Voice);
        const FQuat Arc=FRotationMatrix::MakeFromXZ(Axis,-FVector::ForwardVector).ToQuat();
        Rays[Feeler].Emplace((Skull*Arc).GetNormalized(),Brow,
            FVector(FMath::Max(.001,Tuft)*(1.+.13*Voice)));
        if (Collar<=0.) continue;
        // A narrow vertical row along the scapula keeps the pectoral
        // wing joint free, even at full span in flight.
        for (int I=0;I<5;++I)
        {
            const double U=I*.25;
            const double Lag=FMath::Sin(3.25*At-.49*I+.31*S);
            const double Elev=.065+.276*I+.037*Lag+Voice*(.11+.095*U);
            const double Length=(.88+.25*FMath::Sin(UE_DOUBLE_PI*U)-.11*U)*Collar;
            const FVector AtBone=Root(Chest,FVector(20.2-1.53*I,10.7*S,50.6+I*2.2));
            const FVector Tip(.04-.022*I+.045*Lag,S*FMath::Cos(Elev),FMath::Sin(Elev));
            const FQuat Flare=FRotationMatrix::MakeFromXY(Tip,FVector::UpVector*S).ToQuat();
            const FVector Dimensions(Length*(1.+.12*Voice),Collar*(.92+.09*Voice),Collar);
            Rays[Fin].Emplace((Shoulders*Flare).GetNormalized(),AtBone,Dimensions.ComponentMax(FVector(.001)));
        }
    }
    if (Brush<=0.) return;
    const FQuat Rudder=Basis(Rig.Tip);
    // A flexible attachment damps roll and pitch on the caudal fin.
    // The plume follows its yaw, but cannot dive beneath the tail keel.
    const FVector Back=-Rudder.GetForwardVector();
    const FVector Aft=FVector(FMath::Min(-.24,Back.X),Back.Y,0.).GetSafeNormal();
    const FVector Right=FVector::CrossProduct(Aft,FVector::UpVector);
    const double Roll=FMath::Clamp(Rudder.GetRightVector().Z*.14,-.12,.12);
    for (int I=-4;I<=4;++I)
    {
        const double N=FMath::Abs(I);
        const double U=N*.25;
        const double Beat=FMath::Sin(4.32*At-.59*N+.13*I);
        const double Angle=I*(.263+.019*Voice+.009*Beat)+Roll+.038*FMath::Sin(3.61*At+.31*I);
        const double Trail=.39+.19*U+.067*Beat-.14*Voice;
        const FVector Direction=FVector::UpVector*FMath::Cos(Angle)+Right*FMath::Sin(Angle)+Aft*Trail;
        const FQuat Frame=FRotationMatrix::MakeFromXZ(Direction,Aft).ToQuat();
        const FVector Anchor=Root(Rig.Tip,FVector(-107.+2.6*U,I*.12,36.7-.88*U));
        const double Length=(1.-.17*U-.054*FMath::Square(FMath::Sin(I*UE_DOUBLE_PI*.5)))*
            (1.+.18*Voice+.016*Beat);
        const FVector Scale=FVector(Length,1.+.14*Voice,1.)*Brush;
        Rays[Lantern].Emplace(Frame,Anchor,Scale.ComponentMax(FVector(.001)));
    }
}

void FStarPlume::Show(const FAnimalMotion& Animal,const FAnimalRig& Rig,float Growth,float At,float Power)
{
    if (!Parts[0]) return;
    if (Growth<=0 || !Animal.Skin || !Animal.Skin->IsVisible())
    {
        for (auto* Batch:Parts) if (Batch->IsVisible()) Batch->SetVisibility(false);
        return;
    }
    Pose(Rig,Animal.Skin->BoneSpaceTransforms,Growth,At,Power);
    const int LightStep=FMath::RoundToInt((.94f+.095f*FMath::Sin(3.75f*At)+
        1.48f*FMath::SmoothStep(0.f,1.f,Power))*16.f);
    if (LightStep!=LastLight)
    {
        // M_Wild emits 9.5 percent of its linear pigment. Keep a dark
        // border on each vane so the signal reads against a bright sky.
        using namespace StarSkin;
        static const C Palette[Organs][Colors]={
            {{.012f,.057f,.11f},{.017f,.72f,.77f},{3.3f,1.23f,.26f},{.06f,13.8f,18.6f},{3.9f,19.3f,19.6f}},
            {{.074f,.025f,.09f},{2.25f,.24f,.058f},{7.6f,1.64f,.09f},{13.2f,5.86f,.34f},{13.5f,9.5f,2.4f}},
            {{.042f,.019f,.13f},{.028f,1.75f,1.42f},{9.8f,.54f,1.31f},{.08f,9.2f,8.95f},{16.3f,7.4f,3.65f}}
        };
        for (int I=0;I<Organs;++I)
            for (int J=0;J<Colors;++J)
            {
                const C Colorant=Palette[I][J]*(J<=Mantle ? .71f : LightStep/47.f);
                Dyes[I*Colors+J]->SetVectorParameterValue(TEXT("Tint"),Colorant);
            }
        LastLight=LightStep;
    }
    for (int I=0;I<Organs;++I)
    {
        auto* Batch=Parts[I];
        if (Rays[I].IsEmpty())
        {
            if (Batch->IsVisible()) Batch->SetVisibility(false);
            continue;
        }
        if (Batch->GetAttachParent()!=Animal.Skin)
            Batch->AttachToComponent(Animal.Skin,FAttachmentTransformRules::SnapToTargetIncludingScale);
        if (Batch->GetInstanceCount()!=Rays[I].Num())
        {
            Batch->ClearInstances();
            Batch->AddInstances(Rays[I],false,false,false);
        }
        else Batch->BatchUpdateInstancesTransforms(0,Rays[I],false,true,true);
        if (!Batch->IsVisible()) Batch->SetVisibility(true);
    }
}

void FAnimalMotion::SongPose(const FAnimalRig& Rig,TArray<FTransform>& Local,float Time,float Voice) const
{
    if (Voice<=0 || Rig.BindPose.Num()!=Local.Num() || !Local.IsValidIndex(Rig.Jaw)) return;
    // Support a held note with a slow breath. Faster syllables remain
    // confined to the jaw and the thin tips of the display fans.
    const double Breath=FMath::Sin(4.42*Time);
    const double Note=FMath::Sin(14.26*Time+.85*Breath);
    const double Amount=FMath::Clamp(double(Voice),0.,1.);
    auto Rotate=[&](int I,double Pitch,double Yaw,double Roll)
    {
        const FQuat Bind=Rig.BindPose[I].GetRotation();
        const FQuat Shift=FRotator(Pitch*Amount,Yaw*Amount,Roll*Amount).Quaternion();
        Local[I].ConcatenateRotation((Bind.Inverse()*Shift*Bind).GetNormalized());
    };
    Rotate(Rig.Neck,12.5+2.3*Breath,1.6*FMath::Sin(Time*3.1),0.);
    Rotate(Rig.Head,8.2+1.3*Breath+.84*Note,0.,1.4*Breath);
    Rotate(Rig.Jaw,-14.-6.6*Note-1.05*Breath,0.,0.);
    for (int Bone:Rig.Fans)
    {
        const double S=FMath::Sign(Rig.BindPose[Bone].GetLocation().Y);
        const double Wave=FMath::Sin(7.4*Time+.43*S);
        Rotate(Bone,-8.-2.1*Wave,-S*(17.5+2.7*Wave),-S*(4.2+1.8*Breath));
    }
    for (int Bone:Rig.Gills)
    {
        const double S=FMath::Sign(Rig.BindPose[Bone].GetLocation().Y);
        Rotate(Bone,1.2*Note,2.5*S,-S*(4.5+2.4*Breath));
    }
    for (int Bone:Rig.Sails)
    {
        const double S=FMath::Sign(Rig.BindPose[Bone].GetLocation().Y);
        Rotate(Bone,-3.4-1.2*Breath,-S*4.1,S*(2.2+1.4*Note));
    }
}
