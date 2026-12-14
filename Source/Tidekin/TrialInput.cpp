#include "BasinMode.h"
#include "GameFramework/PlayerController.h"

// The shore and trial cannot be active together. Reuse the crossing's
// snapshot slots and keep the draft, camera, and active family untouched.
void ABasinMode::StartTrial(bool Proposed)
{
    if (!Trial.Active())
    {
        if (Story.Run.Active() || Story.Page!=EChapter::Shore || !Family.Draft ||
            !Family.Mature() || FWildTrial::Course(PreviewTrait)<0) return;
        FamilyBefore=Family;
        CoastBefore=Story;
        ReturnView={ViewYaw,ViewPitch,Boom,FootTick,ShowHud};
        TrialLocked=!Family.Eligible(PreviewTrait);
        Scores[0]=Scores[1]=FTrialScore{};
        Story=FChronicle{};
        Story.Page=EChapter::Shore;
        Story.Style=CoastBefore->Style;
        Story.Herd=CoastBefore->Herd;
    Story.Reef=CoastBefore->Reef;
    Story.Canopy=CoastBefore->Canopy;
        ShowHud=true;
    }
    Trial.Start(Family,FamilyBefore.GetValue(),PreviewTrait,CoastBefore->PendingCoat,Proposed);
    FoundAt=FootTick=0;
    ResetCamera();
    Sound(TEXT("Focus"),.33f);
}

void ABasinMode::LeaveTrial()
{
    if (!Trial.Active() || !FamilyBefore || !CoastBefore) return;
    const int Earned=Story.Style.Trials;
    Trial=FWildTrial{};
    Story=MoveTemp(CoastBefore.GetValue());
    Family=MoveTemp(FamilyBefore.GetValue());
    CoastBefore.Reset();
    FamilyBefore.Reset();
    ShowHud=ReturnView.Hud;
    PreviewOriginal=false;
    ResetCamera();
    ViewYaw=Yaw=ReturnView.Heading;
    ViewPitch=Pitch=ReturnView.Tilt;
    Distance=Boom=Arm=ReturnView.Zoom;
    FootTick=ReturnView.Steps;
    if (Story.Style.Trials!=Earned)
    {
        Story.Style.Trials=Earned;
        // Save the restored shore. A trial can never become a spawn point.
        SaveNow();
    }
}

void ABasinMode::PlayTrial(APlayerController& PC,float Dt)
{
    auto& F=Family;
    auto Tap=[&](FKey Key){return PC.WasInputKeyJustPressed(Key);};
    if (Tap(EKeys::G) || Tap(EKeys::Escape)) { LeaveTrial(); return; }
    if (Tap(EKeys::X)) { StartTrial(!Trial.Proposed); return; }
    if (Tap(EKeys::BackSpace)) { StartTrial(Trial.Proposed); return; }
    if (Trial.Finished) return;
    if (Tap(EKeys::P)) { F.Paused=!F.Paused; return; }
    if (F.Paused) return;
    const int Course=Trial.Course(Trial.Trait);
    const bool Heard=Trial.Started && Trial.Heard(F);
    const bool Winding=F.State[0].Windup>0,Tracking=F.State[0].Hunting;
    const int Before=Trial.Step;
    const bool Moving=PC.IsInputKeyDown(EKeys::W) || PC.IsInputKeyDown(EKeys::S) ||
        PC.IsInputKeyDown(EKeys::A) || PC.IsInputKeyDown(EKeys::D);
    if (!Trial.Started && !Moving && !Tap(EKeys::SpaceBar) && !Tap(EKeys::LeftMouseButton) &&
        !PC.IsInputKeyDown(EKeys::RightMouseButton) && !(Course==2 && (Tap(EKeys::Q) || Tap(EKeys::E))))
    {
        CameraInput(PC,Dt);
        return;
    }
    if (Course==2)
    {
        if (Tap(EKeys::Q))
        {
            const bool Found=Trial.Found;
            Trial.Sense(F);
            if (!Found && Trial.Found) FoundAt=FVector::Dist2D(F.Kin[0].Pos,Trial.Target(F))*.01;
            Animals[0].Signal=Rig[0].Signal.Duration;
            Sound(Trial.Found ? TEXT("Focus") : TEXT("Call"));
        }
        else if (Tap(EKeys::E))
        {
            if (!Trial.Found) F.Say(TEXT("Q    Catch the scent first"));
            else if (F.Nearby()!=0) F.Say(TEXT("Get within 1.9 m of the fruit"));
            else
            {
                Sound(TEXT("Forage"));
                F.Interact();
            }
        }
    }
    Trial.Started=true;
    MoveOnShore(PC,Dt);
    F.Update(Dt,Travel,PC.IsInputKeyDown(EKeys::LeftShift));
    F.ResolveBodies(Town,0,Dt);
    Trial.Tick(F,Dt);
    if (Course==1)
    {
        ShoreEffects(Dt,Winding,Tracking,0);
        if (F.State[0].Hunting && !Tracking) Sound(TEXT("Snarl"),.36f,0);
        ContactEffects();
    }
    if (Course==2 && F.Ranks[8]>0 && !Heard && Trial.Heard(F)) Sound(TEXT("Snarl"),.25f,0);
    StrideEffects(Dt);
    if (!Trial.Finished)
    {
        if (Before!=Trial.Step) Sound(TEXT("Nectar"),.5f);
        return;
    }
    if (Trial.Failed) { Sound(TEXT("Call")); return; }
    auto& Last=Scores[int(Trial.Proposed)];
    Last={Trial.Elapsed,F.Kin[0].Health,F.Food,F.Breath,F.Water,FoundAt,Trial.Hits,F.Counters>0};
    const bool Previously=Story.Style.HasTideglass();
    Story.Style.Trials|=1<<Course;
    Sound(!Previously && Story.Style.HasTideglass() ? TEXT("Inherit") : TEXT("KinBond"));
    UE_LOG(LogTemp,Display,TEXT("Wild trial %d pick %d proposed %d at %.2fs, awards %d"),Course,
        Trial.Trait,int(Trial.Proposed),Trial.Elapsed,Story.Style.Trials);
}
