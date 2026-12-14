#include "BasinMode.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "Components/PoseableMeshComponent.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/ExponentialHeightFogComponent.h"
#include "GameFramework/PlayerController.h"

void ABasinMode::CanopyInput(APlayerController& PC,float Dt)
{
    using C=FCanopyTrail;
    auto& Trail=Climb;
    auto& Book=Story.Canopy;
    auto Tap=[&](FKey K) { return PC.WasInputKeyJustPressed(K); };
    auto Down=[&](FKey K) { return PC.IsInputKeyDown(K); };
    if (Tap(EKeys::I) || Tap(EKeys::Escape) || (Trail.State==C::Home && Tap(EKeys::Enter)))
    {
        if (FApp::CanEverRender())
        {
            Forest.Show(false,0,Trail.Pos,Trail.Pos,0);
            RescueVine.Show(false,Trail,Trail.Pos);
            Birds.Show(false,Trail.Pos,Trail.Pos,0,0,0,false);
            Fans[3].Show(0,0,0);
        }
        if (Preview.Skin) Preview.Skin->SetVisibility(false);
        Preview.Stance.Fresh=true;
        if (Book.Seeds)
            Family.Say(FString::Printf(TEXT("Cloudroot   /   %s     %s"),C::Part(Book.Stage()),C::Gift(Book.Stage())));
        Trail=C{};
        Sound(TEXT("WingRustle"));
        return;
    }
    if (Tap(EKeys::BackSpace) || (Trail.State==C::Brief && Tap(EKeys::Enter)))
    {
        Trail.Start(Book);
        Sound(TEXT("Focus"));
        return;
    }
    if (Tap(EKeys::P) && Trail.State!=C::Brief && Trail.State!=C::Home)
    {
        Trail.Paused=!Trail.Paused;
        if (Trail.Paused) { Trail.Charging=false; Trail.Load=Trail.Charge=Trail.Hold=0; }
    }
    if (Trail.Paused) return;
    if (Trail.State==C::Ready)
    {
        float X,Y;
        PC.GetInputMouseDelta(X,Y);
        Trail.Angle=FMath::Clamp(Trail.Angle+X*Sensitivity*.18f+105*Dt*(int(Down(EKeys::Right))-int(Down(EKeys::Left))),-170.f,170.f);
        Trail.Pitch=FMath::Clamp(Trail.Pitch+Y*Sensitivity*(InvertLook ? -.14f : .14f)+
            42*Dt*(int(Down(EKeys::Up))-int(Down(EKeys::Down))),-42.f,-7.f);
        if (Tap(EKeys::Q)) { Trail.Angle=0; Trail.Pitch=-16; }
        if (Down(EKeys::SpaceBar)) Trail.Angle=FMath::FInterpTo(Trail.Angle,0.f,Dt,6);
        if (Tap(EKeys::Tab) && Trail.HasChoice() && !Trail.Charging) { Trail.Choose(); Sound(TEXT("Focus"),.31f); }
    }
    const auto Old=Trail.State;
    const auto Before=Book;
    const int TargetPad=Trail.Target;
    const FVector Walk(int(Down(EKeys::W))-int(Down(EKeys::S)),int(Down(EKeys::D))-int(Down(EKeys::A)),0);
    Trail.Step(Dt,Walk,Down(EKeys::SpaceBar),Tap(EKeys::E),Family,Book);
    if (Old!=Trail.State)
    {
        if (Trail.State==C::Aloft) Sound(TEXT("WingRustle"),.42f);
        if (Trail.State==C::Recover) Sound(TEXT("Evade"),.65f);
        if (Old==C::Aloft && Trail.State!=C::Recover)
        {
            Sound(Book.Stage()!=Before.Stage() ? TEXT("Inherit") : Trail.Taken ? TEXT("Nectar") :
                Trail.State==C::Nest ? TEXT("Hatchling") : Trail.Perfect ? TEXT("Focus") : TEXT("Pad"),.58f);
            UE_LOG(LogTemp,Display,TEXT("Cloudroot crown %d at %.2fs, height %.0f, seeds %d, stage %d, centers %d"),
                TargetPad,Trail.Timer,Trail.Pos.Z,Book.Count(),Book.Stage(),Trail.Centers);
        }
        if (Trail.State==C::Home)
        {
            Sound(TEXT("KinBond"),.76f);
            UE_LOG(LogTemp,Display,TEXT("Cloudroot reunion in %.2fs, seeds %d, centers %d, catches %d"),
                Trail.Timer,Book.Count(),Trail.Centers,Trail.Faults);
        }
        if (Before.Seeds!=Book.Seeds || Before.Clean!=Book.Clean || Before.Best!=Book.Best) SaveNow();
    }
}

void ABasinMode::CanopyScene(float Dt)
{
    using C=FCanopyTrail;
    if (!FApp::CanEverRender()) return;
    auto& T=Climb;
    const bool Home=T.State==C::Home,Brief=T.State==C::Brief;
    const float Frame=T.Paused ? 0.f : Dt;
    Weather.AboveForest(KeySun,Haze);
    const FVector Offset=C::Origin();
    const FRotator Attitude(0,T.Facing,0);
    Preview.Style(&Story.Style);
    Preview.ReefGrowth=Story.Reef.Count();
    Preview.CanopyGrowth=T.Growth;
    Preview.Coloration(Family.Coat);
    Preview.Leap(Rig[0],FTransform(Attitude,Offset+T.Pos),Family.Ranks,T.Time,Frame,
        T.Pace,T.Load,T.Arc,T.Land,T.Growth);
    Fans[3].Show(Story.Herd.Hidden ? 0.f : float(Story.Herd.Crest),T.Time,T.Land);
    FVector Lens=T.Camera(Frame,SteadyCamera);
    FVector Focus=T.Pos+FVector(0,0,95);
    float Field=FieldOfView;
    double Pan=0;
    if (Brief)
    {
        Lens=T.Pos+FVector(185,465,197);
        Focus=T.Pos+FVector(0,0,63);
        Field=57; Pan=11.6;
    }
    else if (Home || T.State==C::Nest)
    {
        const FVector Nest=C::Pad(C::Goal);
        const FVector Pair=Nest+FVector(116,-67,72);
        Lens=Nest+FVector(320,610,230);
        Focus=Pair;
        Pan=Home ? 15. : 0.;
        Field=Home ? 79 : 60;
    }
    int Width=0,Height=0;
    if (auto* PC=GetWorld()->GetFirstPlayerController()) PC->GetViewportSize(Width,Height);
    const double Wider=Height ? FMath::Max(1.,Width*9./(Height*16.)) : 1.;
    Eye->GetCameraComponent()->SetFieldOfView(FMath::RadiansToDegrees(2.*FMath::Atan(Wider*FMath::Tan(FMath::DegreesToRadians(Field*.5)))));
    auto Look=(Focus-Lens).Rotation();
    Look.Yaw-=Pan;
    Eye->SetActorLocationAndRotation(Lens+Offset,Look);
    Forest.Show(true,T.Time,T.Pos,Lens,T.Visited);
    RescueVine.Show(true,T,Lens);
    Birds.Show(true,T.Pos,Lens,T.Time,T.Visited,T.Target,Home);
}
