#include "BasinMode.h"
#include "GameFramework/PlayerController.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "Components/PoseableMeshComponent.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/ExponentialHeightFogComponent.h"

void ABasinMode::ReefInput(APlayerController& PC,float Dt)
{
    auto Tap=[&](FKey Key){ return PC.WasInputKeyJustPressed(Key); };
    auto Down=[&](FKey Key){ return PC.IsInputKeyDown(Key); };
    auto& D=Dive;
    auto& Log=Story.Reef;
    const bool Finished=D.Mode==FReefDive::Lost || D.Mode==FReefDive::Safe;
    if (Tap(EKeys::K) || Tap(EKeys::Escape) || (Finished && Tap(EKeys::Enter)))
    {
        if (FApp::CanEverRender())
        {
            Seabed.Show(false,0,0);
            Shoals.Show(false,D.Pos,0,0,D.CameraPos);
            Gardens.Show(false,D);
            Fans[3].Show(0,0,0);
        }
        if (Preview.Skin) Preview.Skin->SetVisibility(false);
        Preview.Stance.Fresh=true;
        if (Log.Beds) Family.Say(FString::Printf(TEXT("Reef gardens    %d / 3     %s"),Log.Count(),D.Part(Log.Count())));
        D=FReefDive{};
        Sound(TEXT("Wade"));
        return;
    }
    if ((Tap(EKeys::F) && Log.Best>0 && !D.Moving()) || Tap(EKeys::BackSpace) ||
        (Tap(EKeys::Enter) && D.Mode==FReefDive::Brief))
    {
        D.Start(Log,Tap(EKeys::F) || D.Mode==FReefDive::Roam);
        Sound(TEXT("Wade"));
        return;
    }
    if (D.Moving() && Tap(EKeys::P)) D.Paused=!D.Paused;
    if (D.Paused) return;
    if (D.Moving())
    {
        float X,Y;
        PC.GetInputMouseDelta(X,Y);
        if (FMath::Abs(X)>.5f || Down(EKeys::Left) || Down(EKeys::Right)) D.Guided=false;
        if (Tap(EKeys::H)) D.Quiet=!D.Quiet;
        D.Yaw=FRotator::NormalizeAxis(D.Yaw+.20f*Sensitivity*X+100*Dt*(int(Down(EKeys::Right))-int(Down(EKeys::Left))));
        D.Tilt=FMath::Clamp(D.Tilt+(InvertLook ? -.16f : .16f)*Y*Sensitivity+
            62*Dt*(int(Down(EKeys::Up))-int(Down(EKeys::Down))),-51.f,15.f);
        if (Tap(EKeys::R)) D.AutoDepth=!D.AutoDepth;
        if (Tap(EKeys::Q)) { D.Sonar(); Sound(TEXT("Focus"),.35f); }
        if (Tap(EKeys::Tab) && D.Mode==FReefDive::Search) { D.Cycle(); Sound(TEXT("Focus"),.36f); }
    }
    FVector Input(int(Down(EKeys::W))-int(Down(EKeys::S)),int(Down(EKeys::D))-int(Down(EKeys::A)),
        int(Down(EKeys::SpaceBar))-int(Down(EKeys::LeftControl)||Down(EKeys::RightControl)));
    const bool Watch=!SteadyCamera && D.Moving() && !D.Guided && Input.IsNearlyZero() && D.Flash>.95f && D.OldGrowth<Log.Count();
    D.Reveal=FMath::FInterpTo(D.Reveal,Watch ? 1.f : 0.f,Dt,Watch ? 2.75f : 5.f);
    const auto Before=D.Mode;
    const int Records=Log.Beds,Old=D.Visited;
    const float Breath=D.Air;
    D.Step(Dt,Input,Down(EKeys::LeftShift),Down(EKeys::E),Family,Log);
    if (D.Visited!=Old)
    {
        Sound(Records!=Log.Beds ? TEXT("Inherit") : TEXT("Nectar"),.6f);
        UE_LOG(LogTemp,Display,TEXT("Undertow garden %d at %.2fs, restored %d, adaptations %d"),D.Last,D.Travel,D.Visited,Log.Count());
    }
    if (Before!=D.Mode && D.Mode==FReefDive::Safe)
    {
        Sound(TEXT("KinBond"),.72f);
        UE_LOG(LogTemp,Display,TEXT("Undertow home at %.2fs, surge %.2fs, record %.2fs"),D.Travel,D.Surge,Log.Best);
    }
    if (Before!=D.Mode && D.Mode==FReefDive::Lost) Sound(TEXT("Call"));
    if (D.Air<22 && Breath>=22) Sound(TEXT("Call"));
    if (Records!=Log.Beds || (Before!=D.Mode && D.Record)) SaveNow();
}

void ABasinMode::SwimScene(float Dt)
{
    if (!FApp::CanEverRender()) return;
    auto& D=Dive;
    const bool Portrait=!D.Moving();
    const float Frame=D.Paused ? 0 : Dt;
    Weather.Underwater(KeySun,Haze,D.Season());
    Seabed.Show(true,D.Time,D.Season());
    const FVector Offset=D.Origin();
    // Frame the side of the animal in the briefing and after surfacing.
    // On a loss stay over its existing position, clear of coral and surface.
    const FRotator Rotation(Portrait ? 0 : D.Pitch,Portrait ? 0 : D.Heading,Portrait ? 0 : D.Turn*17);
    const FVector Center=D.Pos+FVector(0,0,4*FMath::Sin(2*D.Time));
    const FVector Base=Offset+Center-Rotation.RotateVector(FVector(0,0,48));
    Preview.CanopyGrowth=Story.Canopy.Stage();
    Preview.Style(&Story.Style);
    Preview.Coloration(Family.Coat,1);
    Preview.Swim(Rig[0],FTransform(Rotation,Base),Family.Ranks,D.Time,Frame,D.Beat,
        Portrait ? 0 : D.Turn,Portrait ? 0 : D.Pitch/50.f,D.Grow);
    Fans[3].Show(Story.Herd.Hidden ? 0.f : float(Story.Herd.Crest),D.Time,D.Ping);
    int Width=0,Height=0;
    if (auto* PC=GetWorld()->GetFirstPlayerController()) PC->GetViewportSize(Width,Height);
    const double Wider=Height ? FMath::Max(1.,Width*9./(Height*16.)) : 1.;
    const float Field=Portrait ? 55.f : FieldOfView;
    Eye->GetCameraComponent()->SetFieldOfView(FMath::RadiansToDegrees(2.*FMath::Atan(Wider*FMath::Tan(FMath::DegreesToRadians(Field*.5)))));
    // Q directs the swimmer immediately. Ease the camera around the turn.
    // A brief side view shows the new limbs if the player stops to look.
    const float CatchUp=FMath::Abs(FMath::FindDeltaAngleDegrees(D.ViewYaw,D.Yaw));
    D.ViewYaw=FMath::FixedTurn(D.ViewYaw,D.Yaw,FMath::Min(242.f,12.f+CatchUp*12.f)*Frame);
    FVector Lens=D.Lens(Frame);
    FRotator View=(D.Pos+FVector(0,0,54)-Lens).Rotation();
    if (Portrait)
    {
        Lens=D.Pos+FVector(128,390,92);
        for (int I=1;I<=16;++I)
        {
            const FVector P=FMath::Lerp(D.Pos,Lens,I/16.);
            Lens.Z=FMath::Max(Lens.Z,Lens.Z+(FReefFloor::Top(P)+52-P.Z)*16./I);
        }
        View=(Center-FVector(18,0,0)-Lens).Rotation();
        View.Yaw-=10.8f;
    }
    D.CameraPos=Lens;
    Eye->SetActorLocationAndRotation(Offset+Lens,View);
    Shoals.Show(true,D.Pos,D.Time,D.Season(),D.CameraPos);
    Gardens.Show(true,D);
}
