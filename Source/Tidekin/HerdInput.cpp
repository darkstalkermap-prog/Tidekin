#include "BasinMode.h"
#include "GameFramework/PlayerController.h"

void ABasinMode::JoinHerd()
{
    if (!Escort.Active())
    {
        if (Story.Page!=EChapter::Shore || Story.Run.Active() || Family.Paused || Family.Ended ||
            Family.Draft || Trial.Active() || Air.Active() || CoastBefore || FamilyBefore) return;
        FamilyBefore=Family;
        CoastBefore=Story;
        ReturnView={ViewYaw,ViewPitch,Boom,FootTick,ShowHud};
    }
    Story=FChronicle{};
    Story.Page=EChapter::Shore;
    Story.Style=CoastBefore->Style;
    Story.Herd=CoastBefore->Herd;
    Story.Reef=CoastBefore->Reef;
    Story.Canopy=CoastBefore->Canopy;
    Story.TimeOffset=28;
    Escort.Begin(Family,FamilyBefore.GetValue());
    ShowHud=true;
    FootTick=0;
    ResetCamera();
    ViewPitch=Pitch=-24;
    Distance=Boom=Arm=677;
    Sound(TEXT("KinBond"));
}

void ABasinMode::LeaveHerd()
{
    if (!Escort.Active() || !CoastBefore || !FamilyBefore) return;
    const bool Earned=Escort.Meadow>0;
    Family=MoveTemp(FamilyBefore.GetValue());
    Story=MoveTemp(CoastBefore.GetValue());
    FamilyBefore.Reset(); CoastBefore.Reset();
    Escort=FHerdPass{};
    ResetCamera();
    ViewYaw=Yaw=ReturnView.Heading;
    ViewPitch=Pitch=ReturnView.Tilt;
    Distance=Boom=Arm=ReturnView.Zoom;
    ShowHud=ReturnView.Hud; FootTick=ReturnView.Steps;
    if (Earned)
    {
        Family.Say(TEXT("Q    Call nearby Shellbacks     /     N    Fold crest"));
        SaveNow();
    }
}

void ABasinMode::WalkHerd(APlayerController& PC,float Dt)
{
    auto& F=Family;
    auto& E=Escort;
    auto Tap=[&](FKey Key){return PC.WasInputKeyJustPressed(Key);};
    if (Tap(EKeys::Y) || Tap(EKeys::Escape) || (E.Finished() && Tap(EKeys::Enter))) { LeaveHerd(); return; }
    if (Tap(EKeys::BackSpace)) { JoinHerd(); return; }
    if (E.Finished())
    {
        E.Bloom+=Dt;
        F.Time+=Dt;
        if (E.Mode==FHerdPass::Home)
        {
            auto& Hero=F.Kin[0];
            auto& Moss=F.Herd[0];
            const FVector Together=Moss.Pos-Hero.Pos;
            const double Gap=Together.Size2D();
            // Turn the two animals towards each other. Leave room for the
            // broadest evolved muzzle and let the calf cover the last steps.
            Hero.Heading=FMath::FixedTurn(Hero.Heading,float(Together.Rotation().Yaw),Dt*132.f);
            Moss.Heading=FMath::FixedTurn(Moss.Heading,float((-Together).Rotation().Yaw),Dt*212.f);
            Moss.AttemptedStep=-Together.GetSafeNormal2D()*FMath::Clamp(Gap-157.,0.,Dt*145.);
            Moss.Pos+=Moss.AttemptedStep;
            Moss.Pace=Moss.AttemptedStep.Size2D()/FMath::Max(.001f,Dt);
            if (E.Bloom>=1.18f && E.Bloom-Dt<1.18f)
            {
                Animals[0].Signal=Rig[0].Signal.Duration;
                Sound(TEXT("KinBond"),.46f);
            }
            for (int I=0;I<2;++I)
            {
                auto& Hunter=F.Enemy(I);
                const FVector Away=(Hunter.Pos-Moss.Pos).GetSafeNormal2D();
                Hunter.Heading=FMath::FixedTurn(Hunter.Heading,float(Away.Rotation().Yaw),Dt*216.f);
                Hunter.Pace=E.Bloom>.7f && E.Bloom<4.f ? 355.f : 0.f;
                Hunter.AttemptedStep=Away*Hunter.Pace*Dt;
                Hunter.Pos+=Hunter.AttemptedStep;
            }
            F.ResolveBodies(Town,0,Dt);
        }
        else CameraInput(PC,Dt);
        return;
    }
    if (Tap(EKeys::P)) { F.Paused=!F.Paused; return; }
    if (F.Paused) return;
    if ((Tap(EKeys::Q) || (Tap(EKeys::Enter) && E.Calling())) && E.Call(F))
    {
        Animals[0].Signal=Rig[0].Signal.Duration;
        Sound(TEXT("Call"),.52f);
    }
    if (E.Mode==FHerdPass::Ready) { CameraInput(PC,Dt); return; }
    if (Tap(EKeys::X) && F.Awaken())
    {
        Animals[0].Signal=Rig[0].Signal.Duration;
        Sound(TEXT("Inherit"),.36f);
    }
    MoveOnShore(PC,Dt);
    const int Marks=E.Meadow,Stopped=E.Stops,Hearts=E.Calm;
    const bool Alert=E.Attacking();
    const bool Winding[]={F.State[0].Windup>0,F.State[1].Windup>0};
    F.Update(Dt,Travel,PC.IsInputKeyDown(EKeys::LeftShift));
    E.Step(F,Dt);
    F.ResolveBodies(Town,0,Dt);
    for (int I=0;I<2;++I)
    {
        ShoreEffects(Dt,Winding[I],Alert,I);
        if (!Alert && F.State[I].Hunting) Sound(TEXT("Snarl"),.48f,I);
    }
    StrideEffects(Dt);
    ContactEffects();
    if (E.Calm<Hearts) Sound(TEXT("Hurt"));
    if (E.Stops>Stopped) Sound(E.Display>0 ? TEXT("Deflect") : TEXT("Focus"));
    if (E.Meadow!=Marks)
    {
        // Checkpoint only the original shore and its reward. Neither a
        // restart nor a quit at the next meadow can erase a completed leg.
        E.NewBest=CoastBefore->Herd.Record(E.Meadow,E.Calm,E.Time);
        if (E.NewBest)
        {
            CoastBefore->Herd.Hidden=false;
            if (!Demo)
            {
                auto Snapshot=CoastBefore.GetValue();
                auto Kin=FamilyBefore.GetValue();
                if (Snapshot.Save(Kin)) HasSave=true;
                else F.Say(TEXT("Could not save. Return to shore to retry."));
            }
        }
        Sound(TEXT("Inherit"));
        UE_LOG(LogTemp,Display,TEXT("Herd meadow %d at %.2fs, hearts %d, deflections %d, rival clashes %d"),
            E.Meadow,E.Time,E.Calm,E.Stops,E.Duels);
    }
    if (E.Mode==FHerdPass::Lost) Sound(TEXT("Call"));
    if (E.Finished())
    {
        for (auto& G:F.Herd) G.Pace=0;
        for (int I=0;I<2;++I) F.Enemy(I).Pace=0;
        F.Kin[0].Pace=0;
        if (E.Mode==FHerdPass::Home)
            for (int I=20;I<24;++I) Grazers[I].Acting=Rig[2].Action.Duration;
        F.Guard(false);
        F.Swing=F.Dodge=0;
    }
}
