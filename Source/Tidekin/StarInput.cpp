#include "BasinMode.h"
#include "BasinScenery.h"
#include "Camera/CameraActor.h"
#include "Components/PointLightComponent.h"
#include "GameFramework/PlayerController.h"
#include "GroundMotion.h"

FVector ABasinMode::StarCourse() const
{
    const FVector P=Family.Kin[Family.Active].Pos;
    if (GrovePath.Flash>1.25f || FVector::Dist2D(P,GrovePath.Destination())<385.) return FVector::ZeroVector;
    const FVector Way=(GrovePath.Waypoint(P)-P).GetSafeNormal2D();
    // Fan out ahead of the nose when a trunk blocks the most direct route.
    // The usual movement and body collision code still resolves every step.
    for (float Turn:{0.f,27.f,-27.f,52.f,-52.f,76.f,-76.f,94.f,-94.f})
    {
        const FVector V=FRotator(0,Turn,0).RotateVector(Way);
        const FVector Q=P+V*162;
        if (FVector::DistSquared2D(Q,BasinScenery::Resolve(Q,84))<4.) return V;
    }
    return Way;
}
void ABasinMode::StarInput(APlayerController& PC,float Dt)
{
    auto& T=GrovePath;
    auto& R=Story.Grove;
    const bool Up=PC.IsInputKeyDown(EKeys::Up);
    T.Step(Dt,Family,R,PC.WasInputKeyJustPressed(EKeys::Enter),PC.WasInputKeyJustPressed(EKeys::BackSpace));
    if (T.Tracking && T.Singing() && Up)
    {
        FRunner& K=Family.Kin[Family.Active];
        K.Heading=FMath::FixedTurn(K.Heading,float((T.Destination()-K.Pos).Rotation().Yaw),230.f*Dt);
    }
    if (T.Event==T.Start || T.Event==T.Near)
    {
        Sound(T.Event==T.Start ? TEXT("SkimmerSong") : TEXT("Focus"),.48f);
        const FVector P=Family.Kin[Family.Active].Pos;
        Yaw=float((T.Waypoint(P)-P).Rotation().Yaw);
        Pitch=-14.f;
    }
    if (T.Event==T.Hit) Sound(T.Notes%2 ? TEXT("WestAnswer") : TEXT("EastAnswer"));
    if (T.Event==T.Miss) Sound(TEXT("Pad"),.38f);
    if (T.Event==T.Leave) Family.Say(TEXT("Trail hidden. Your flowers will keep blooming."));
    if (T.Event==T.Wait) Family.Say(FString::Printf(TEXT("Lantern call in %d s"),FMath::CeilToInt(R.Rest)));
    if (T.Event==T.Call || T.Event==T.Home || T.Event==T.Bloom)
    {
        Sound(T.Event==T.Bloom ? TEXT("Inherit") : TEXT("KinBond"),.6f);
        if (T.Event==T.Call) Family.Say(TEXT("Lantern call    /    Six seconds of protection"));
        if (T.Event==T.Home) Family.Say(TEXT("Pond reunited    /    Press Enter to protect your kin"));
        UE_LOG(LogTemp,Display,TEXT("Starfall %s at %.2fs, blooms %d, centers %d, living %d"),
            T.Event==T.Bloom ? TEXT("flower") : T.Event==T.Home ? TEXT("home") : TEXT("call"),Family.Time,R.Blooms,R.Centers,Family.Living());
        SaveNow();
    }
}

void ABasinMode::StarScene(float Dt)
{
    auto& T=GrovePath;
    const auto& F=Family;
    const bool Away=Climb.Active() || Dive.Active() || Air.Active();
    const bool Study=Story.Page==EChapter::Studio || Story.Page==EChapter::Leap || F.Draft;
    const bool Coast=!Away && !Trial.Active() && !Escort.Active() && Story.Page==EChapter::Shore && !Study && !F.Ended;
    const bool Moving=Coast && !F.Paused;
    const float Frame=Moving ? Dt : 0.f;
    const float Lit=Coast ? T.Power : 0.f;
    const float Growth=T.Tracking ? FMath::Min(T.Growth,float(Story.Grove.Blooms)) : float(Story.Grove.Blooms);
    const float At=Climb.Active() ? Climb.Time : Study || Away ? Clock : F.Time;
    for (int i=0;i<3;++i)
        Plumes[i].Show(Animals[i],Rig[0],!Away && !Study && Story.Page!=EChapter::Title && F.Kin[i].Alive() ? Growth : 0,F.Time,Lit);
    Plumes[3].Show(Preview,Rig[0],Away || Study ? Growth : 0,At,0);
    const FVector Player=GroundMotion::Lift(F.Kin[F.Active].Pos);
    const FVector Look=Eye->GetActorLocation();
    const bool Tracking=Coast && T.Tracking && !Story.Run.Active();
    const int Focus=Tracking && T.Flash>1.1f ? Story.Grove.Blooms-1 : Tracking ? T.Target : -1;
    const float Pulse=T.Singing() && Tracking ? FMath::Max(0.f,1.f-FMath::Abs(T.Phase-.5f)*4.f) : 0.f;
    const float Glow=FMath::Max(Lit,Pulse*.78f);
    const int Active=Tracking ? T.Target : Story.Grove.Blooms==3 ? 3 : -1;
    const FVector Goal=T.Flash>1.1f && Tracking ? T.Site(Focus) : Tracking ? T.Waypoint(F.Kin[F.Active].Pos) : F.Kin[F.Active].Pos;
    Blossoms.Show(Coast,Player,Look,F.Time,Story.Grove.Mask(),Focus,Glow);
    Lanterns.Show(Coast,Player,Look,GroundMotion::Lift(Goal),F.Time,Frame,Story.Grove.Mask(),Active,Glow);
    const bool On=Coast && (Tracking || Growth>.05f);
    if (StarLight->IsVisible()!=On) StarLight->SetVisibility(On);
    if (On)
    {
        StarLight->SetWorldLocation(Player+FVector(0,0,138));
        StarLight->SetIntensity((400.f+660.f*Growth+Glow*4900.f)*F.Scale(F.Active));
    }
}
