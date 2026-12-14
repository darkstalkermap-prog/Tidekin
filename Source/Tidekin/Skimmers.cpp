#include "Skimmers.h"
#include "Animation/AnimSequence.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/SkeletalMesh.h"

bool FSkimmers::Init(USceneComponent* Root)
{
    Rig.Asset=LoadObject<USkeletalMesh>(nullptr,TEXT("/Game/Basin/Skimmer04.Skimmer04"));
    if (!Rig.Asset || !Rig.Walk.Cache(Rig.Asset,LoadObject<UAnimSequence>(nullptr,TEXT("/Game/Basin/Skimmer04Beat.Skimmer04Beat"))) ||
        !Rig.Idle.Cache(Rig.Asset,LoadObject<UAnimSequence>(nullptr,TEXT("/Game/Basin/Skimmer04Glide.Skimmer04Glide")))) return false;
    for (auto& Bird:Birds)
        if (!Bird.SetUp(Root,Rig,0)) return false;
    return true;
}
FVector FSkimmers::Position(int Region,int Member,double Time)
{
    // A flock wheels above each open stretch of water or clearing. The lead
    // bird banks first and its companions arrive at the same turn in sequence.
    const double T=Time-Member*.52;
    const double A=T*(Region==1 ? .7 : .575)+Region*2.05+.095*FMath::Sin(T*.93);
    const double Span=(Member%2 ? -1 : 1)*(Member ? 92 : 0);
    const double Lift=FMath::Sin(T*1.71+.33*Member);
    const double Z=258+Lift*56+Member*23+83*FMath::Sin(T*.49);
    if (Region==1)
        return FVector((334+Span)*FMath::Cos(A),6070+1120*FMath::Sin(A),Z+44);
    const double R=Region==0 ? 1050 : 919;
    return FVector((R+Span)*FMath::Cos(A),(Region==0 ? 0 : -6600)+(R+Span)*FMath::Sin(A),Z);
}
int FSkimmers::Nearest(const FLineage& F,float Range)
{
    const FVector P=F.Kin[F.Active].Pos;
    const int Zone=F.Region(P);
    if (Zone>=Flocks) return INDEX_NONE;
    int Closest=-1;
    for (int i=0;i<Size;++i)
    {
        const double Distance=FVector::Dist(P,Position(Zone,i,F.Time));
        if (Distance<Range) { Range=Distance; Closest=i; }
    }
    return Closest;
}
bool FSkimmers::Study(FLineage& F)
{
    const int Region=F.Region(F.Kin[F.Active].Pos);
    if (F.Calls&(1<<Region) || Nearest(F,F.Hearing())<0) return false;
    F.Calls|=1<<Region;
    const int Total=FMath::CountBits(uint32(F.Calls));
    F.Say(Total==3 ? TEXT("Three coastal calls learned    /    Ear fans unlocked") :
        FString::Printf(TEXT("%s Sunskimmer call    /    %d of 3 learned"),F.RegionName(Region),Total));
    F.NoticeTime=4.8f;
    return true;
}
void FSkimmers::Glide(float Time,bool Visible)
{
    for (int Zone=0;Zone<Flocks;Zone++)
        for (int i=0;i<Size;i++)
        {
            auto* Skin=Birds[Zone*Size+i].Skin;
            Skin->SetVisibility(Visible);
            if (!Visible) continue;
            const FVector P=Position(Zone,i,Time);
            const FVector V=(Position(Zone,i,Time+.035)-Position(Zone,i,Time-.035))/.07;
            const FVector Ahead=Position(Zone,i,Time+.25)-P;
            const FVector Behind=P-Position(Zone,i,Time-.25);
            const double Omega=FMath::DegreesToRadians(FMath::FindDeltaAngleDegrees(Behind.Rotation().Yaw,Ahead.Rotation().Yaw))/.25;
            FRotator Attitude=V.Rotation();
            Attitude.Roll=FMath::Clamp(FMath::RadiansToDegrees(FMath::Atan2(V.Size2D()*Omega,981.)),-37.,37.);
            const double T=Time+.179*i+Zone;
            const double Beat=FMath::Frac(T/Rig.Walk.Duration);
            const double GlidePhase=FMath::Frac(T/Rig.Idle.Duration);
            const float Power=FMath::SmoothStep(-.45,.32,FMath::Sin(T*2.4)+V.Z*.006);
            auto& Local=Skin->BoneSpaceTransforms;
            for (int j=0;j<Local.Num();j++)
                Local[j].Blend(Rig.Idle.Pose(j,GlidePhase),Rig.Walk.Pose(j,Beat),Power);
            Skin->SetWorldTransform(FTransform(Attitude,GroundMotion::Lift(P),FVector(1.-i*.042)));
            Skin->MarkRefreshTransformDirty();
        }
}

