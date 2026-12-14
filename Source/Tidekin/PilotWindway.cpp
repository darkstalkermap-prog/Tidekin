#include "BasinMode.h"
#include "GameFramework/PlayerController.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "Components/PoseableMeshComponent.h"

void ABasinMode::FoldWings()
{
    const bool Home=Air.Mode==FWindway::EFlight::Home && Air.Hits>=Air.Goal();
    Air=FWindway{};
    for (auto& Gate:Halos) Gate.Show(false,FVector::ZeroVector,FVector::RightVector,400,0,0,0,false);
    if (Preview.Skin) Preview.Skin->SetVisibility(false);
    Preview.Stance.Fresh=true;
    if (Home) Family.Say(FString::Printf(TEXT("Windrays safe    %d / 3     +%d s for the Long Tide"),
        Story.Style.Flights.Count(),2*Story.Style.Flights.Count()));
}

void ABasinMode::PilotWindway(APlayerController& PC,float Dt)
{
    using Flight=FWindway::EFlight;
    auto Tap=[&](FKey K){return PC.WasInputKeyJustPressed(K);};
    auto Held=[&](FKey K){return PC.IsInputKeyDown(K);};
    auto& A=Air;
    auto& Book=Story.Style.Flights;
    if (Tap(EKeys::V)) { FoldWings(); return; }
    if (A.Mode==Flight::Map)
    {
        const int Move=int(Tap(EKeys::Right)||Tap(EKeys::Down))-int(Tap(EKeys::Left)||Tap(EKeys::Up));
        const int Pick=Tap(EKeys::One)?0:Tap(EKeys::Two)?1:Tap(EKeys::Three)?2:(A.Route+Move+3)%3;
        if (Pick!=A.Route) { A.Choose(Pick); Sound(TEXT("Focus"),.24f); }
        if (Tap(EKeys::Enter) && Book.Open(A.Route))
        {
            A.Start(FBodyPlan(Family.Ranks));
            Sound(TEXT("Inherit"),.36f);
        }
        else if (Tap(EKeys::P)) FoldWings();
        return;
    }
    if (Tap(EKeys::M))
    {
        A.Choose(A.Mode==Flight::Home && A.Hits>=A.Goal() ? FMath::Min(2,A.Route+1) : A.Route);
        return;
    }
    if (Tap(EKeys::R))
    {
        A.Start(FBodyPlan(Family.Ranks));
        Sound(TEXT("Focus")); return;
    }
    if (A.Mode==Flight::Home)
    {
        if (Tap(EKeys::Enter))
        {
            if (A.Hits<A.Goal()) A.Start(FBodyPlan(Family.Ranks));
            else if (A.Route<2) A.Choose(A.Route+1);
            else FoldWings();
        }
        return;
    }
    if (Tap(EKeys::P)) { A.Mode=A.Mode==Flight::Flying ? Flight::Pause : Flight::Flying; return; }
    if (A.Mode==Flight::Pause) return;
    const FVector2D Stick(int(Held(EKeys::D)||Held(EKeys::Right))-int(Held(EKeys::A)||Held(EKeys::Left)),
        int(Held(EKeys::W)||Held(EKeys::Up))-int(Held(EKeys::S)||Held(EKeys::Down)));
    const int Last=A.Next;
    A.Advance(Dt,Stick,Held(EKeys::LeftShift)||Held(EKeys::RightShift),Held(EKeys::SpaceBar));
    if (A.Next!=Last)
    {
        Sound(A.Chain>0 ? TEXT("Focus") : TEXT("Evade"),.42f);
        if (A.Mode==Flight::Home)
        {
            A.Complete(Book);
            if (A.Record) SaveNow();
            Sound(A.Hits>=A.Goal() ? TEXT("Windray") : TEXT("Call"),.68f);
            UE_LOG(LogTemp,Display,TEXT("Windways route %d, gates %d/%d, streak %d, time %.2fs, rescues %d, bonus %ds"),
                A.Route,A.Hits,A.Gates(),A.Longest,A.Time,Book.Count(),2*Book.Count());
        }
    }
}

void ABasinMode::Soar(float Dt)
{
    using Flight=FWindway::EFlight;
    auto& A=Air;
    const bool Map=A.Mode==Flight::Map, Home=A.Mode==Flight::Home;
    const bool Frozen=A.Mode==Flight::Pause;
    if (!Frozen) A.DisplayTime+=Dt;
    const FVector Path=A.Forward(),Right=A.Right(),Pos=A.Position();
    // Keep the shore simulation (including weather damage, cooldowns and
    // leading the heir to fruit) completely separate from the excursion.
    Weather.Update(KeySun,Haze,Pos,Family.Time+Story.TimeOffset,Story.Climate,true,0.f);
    Water.Show(Family.Tide,Family.Time+A.DisplayTime,false);
    Rays.Update(A.DisplayTime,true,&A);
    for (int N=0;N<5;++N)
    {
        const int Index=A.Next+N-1;
        const bool Current=Index==A.Next;
        const bool Past=N==0;
        const bool Show=!Map && !Home && Index>=0 && Index<A.Gates() && (!Past || (A.Chain && A.Distance-A.At(Index)<340.f));
        const float Pulse=Past && A.Chain ? A.Flash : 0.f;
        Halos[N].Show(Show,Show ? A.Gate(Index) : FVector::ZeroVector,Right,A.Radius(),A.DisplayTime,
            Current ? 1.f : Past ? .59f : .48f,Pulse,Index==A.Gates()-1);
    }

    const FRotator Orientation=A.Attitude();
    const FVector Origin=Pos-Orientation.RotateVector(FVector(0,0,48));
    Preview.ReefGrowth=Story.Reef.Count();
    Preview.CanopyGrowth=Story.Canopy.Stage();
    Preview.Style(&Story.Style);
    Preview.Coloration(Family.Coat);
    Preview.Glide(Rig[0],FTransform(Orientation,Origin),Family.Ranks,A.DisplayTime,Frozen?0.f:Dt,
        Map ? FMath::SmoothStep(.02f,.97f,A.DisplayTime) : 1.f,A.Bank,A.Climb);

    Fans[3].Show(Story.Herd.Hidden ? 0.f : float(Story.Herd.Crest),A.DisplayTime,A.Flash);
    int Width=0,Height=0;
    if (auto* PC=GetWorld()->GetFirstPlayerController()) PC->GetViewportSize(Width,Height);
    const double Extra=Height ? FMath::Max(1.,Width*9./(Height*16.)) : 1.;
    const float Field=Map || Home ? 66.f : 74.f+FMath::Clamp((A.Speed-800.f)*.008f,-3.f,6.f);
    Eye->GetCameraComponent()->SetFieldOfView(FMath::RadiansToDegrees(2.*FMath::Atan(Extra*FMath::Tan(FMath::DegreesToRadians(Field*.5)))));
    // Look a little way into the next current. Keep manual climb and
    // steering independent of the camera so the ring remains a fixed target.
    const double Grade=(A.Center(A.Distance+2600)-A.Center(A.Distance)).Rotation().Pitch;
    FRotator View=Path.Rotation();
    View.Pitch=.82*Grade;
    FVector Lens=Pos+View.RotateVector(FVector(-580,0,190));
    View.Pitch-=10;
    View.Roll=SteadyCamera ? 0 : 6*A.Bank;
    if (Map || Home)
    {
        Lens=Map ? Pos+Path*376+Right*456+FVector(0,0,216) : Pos-Path*981+Right*286+FVector(0,0,322);
        View=(Pos-Lens).Rotation();
        View.Yaw-=Map ? 17.f : 13.f;
    }
    Eye->SetActorLocationAndRotation(Lens,View);
}

