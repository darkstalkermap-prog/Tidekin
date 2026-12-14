#include "BasinMode.h"
#include "GameFramework/PlayerController.h"

void ABasinMode::SaveNow(bool Message)
{
    if (Demo || Story.Run.Active() || Trial.Active() || Escort.Active()) return;
    AutoTime=0;
    bool OK=Story.Save(Family);
    HasSave|=OK;
    if (!OK || Message) Family.Say(OK ? TEXT("Family saved") : TEXT("Could not save your family"));
}

void ABasinMode::RecordForm()
{
    EarlierCoat=Family.Coat;
    FMemory::Memcpy(ParentRanks,Family.Ranks,sizeof(Family.Ranks));
    FromBase=false;
    RevealTime=0;
    PreviewOriginal=PreviewFuture=false;
    PreviewAngle=-5.f;
    Preview.Stance.Fresh=true;
    Preview.Motion=Preview.Gallop=Preview.Curl=Preview.Turn=0;
}

void ABasinMode::Inherit(int Lesson)
{
    if (Story.MayLeap(Family))
    {
        Story.PendingLesson=Lesson;
        Story.Page=EChapter::Forecast;
        return;
    }
    RecordForm();
    Story.Advance(Family,Lesson);
    Family.ResolveBodies(Town,Story.Level,0.f);
    SaveNow(); Sound(TEXT("Inherit"));
}

bool ABasinMode::HandleStory(APlayerController& PC,float Dt)
{
    auto Tap=[&](FKey Key) { return PC.WasInputKeyJustPressed(Key); };
    auto Held=[&](FKey Key) { return PC.IsInputKeyDown(Key); };
    auto& S=Story;
    auto& F=Family;
    const int Pick=Tap(EKeys::One)?1:Tap(EKeys::Two)?2:Tap(EKeys::Three)?3:0;
    const bool Enter=Tap(EKeys::Enter) || Tap(EKeys::SpaceBar);
    if (S.Run.Active())
    {
        if (Tap(EKeys::P)) { F.Paused=!F.Paused; return true; }
        if (F.Paused)
        {
            if (Tap(EKeys::M)) EndCrossing(false,TEXT("You turned back. Your family is ready to try again."));
            else CameraSettings(PC);
            return true;
        }
        return false;
    }
    if (Tap(EKeys::L) && (S.Page==EChapter::Journal || (S.Page==EChapter::Shore && !F.Draft)))
    {
        TreeReturn=S.Page;
        S.Tree.Open(F,S);
        S.Page=EChapter::Heritage;
        return true;
    }
    switch (S.Page)
    {
    case EChapter::Title:
        if (HasSave && Enter && S.Load(F))
        {
            Confirm=false; ResetCamera();
            F.Say(TEXT("The basin remembers")); return true;
        }
        if (Tap(EKeys::BackSpace)) Confirm=false;
        if (Pick==1 || Pick==2)
        {
            if (HasSave && !Confirm) { Confirm=true; return true; }
            Confirm=false;
            S=FChronicle(); F=FLineage(); Microbe=FCell{};
            Setback.Reset(); ShowHud=true;
            ResetCamera();
            S.Page=Pick==1 ? EChapter::Cell : EChapter::Shore;
            if (Pick==2) { S.Tree.Record(F,S); SaveNow(); }
            Sound(TEXT("Call"));
        }
        return true;
    case EChapter::Cell:
    {
        const int Last=Microbe.Meals, Seeds=Microbe.Gifts();
        if (Tap(EKeys::P)) F.Paused=!F.Paused;
        if (F.Paused)
        {
            if (Tap(EKeys::M)) { S.Page=EChapter::Title; F.Paused=false; }
            return true;
        }
        FVector2D Dir(Held(EKeys::D)-Held(EKeys::A),Held(EKeys::S)-Held(EKeys::W));
        Microbe.Update(Dt,Dir.GetSafeNormal(),Held(EKeys::LeftShift));
        if (Microbe.Gifts()>Seeds) Sound(TEXT("Focus"),.52f);
        else if (Microbe.Meals!=Last) Sound(Microbe.Meals>Last ? TEXT("Focus") : TEXT("Snarl"),.3f);
        if (Microbe.Meals>=9) { S.Page=EChapter::Origin; Sound(TEXT("Inherit")); }
        return true;
    }
    case EChapter::Origin:
        if (Pick==1 || Pick==2) { S.ApplyOrigin(F,Pick); S.Stock=Microbe.Gifts(); SaveNow(); }
        return true;
    case EChapter::Heritage:
        if (Tap(EKeys::L) || Tap(EKeys::P)) S.Page=TreeReturn;
        else S.Tree.Navigate(int(Tap(EKeys::Right))-int(Tap(EKeys::Left)),Enter);
        return true;
    case EChapter::Forecast:
        if (Tap(EKeys::G)) S.Page=EChapter::Shore;
        else if (Enter || Pick==2)
        {
            RecordForm();
            S.Advance(F,S.PendingLesson,Pick==2);
            F.ResolveBodies(Town,S.Level,0.f);
            SaveNow(); Sound(TEXT("Inherit"));
        }
        return true;
    case EChapter::Chart:
        if (Tap(EKeys::T)) F.NextTrail();
        if (Tap(EKeys::M) || Tap(EKeys::P)) S.Page=EChapter::Shore;
        if (Tap(EKeys::J)) { FieldNotes=false; S.Page=EChapter::Journal; }
        return true;
    case EChapter::Roost:
        if (Tap(EKeys::F) || Tap(EKeys::P)) S.Page=EChapter::Shore;
        else if (Pick && S.Tend(F,Pick))
        {
            if (Pick==1 && S.Nests[S.RoostIndex]==1) RecordMemory(FChronicle::Protect);
            if (Pick==3) { S.Tree.Record(F,S); AnswerDelay=.27f; }
            SaveNow();
            Sound(Pick==1 ? TEXT("Weave") : TEXT("Inherit"));
        }
        return true;
    case EChapter::Legacy:
        if (Tap(EKeys::G)) S.Page=EChapter::Shore;
        else if (Enter || (Pick && S.Practice[Pick-1]>=2) || (Tap(EKeys::Four) && S.Practice[3]>=2))
        {
            Inherit(Enter?-1:Tap(EKeys::Four)?3:Pick-1);
        }
        return true;
    case EChapter::Leap:
        RevealTime+=Dt;
        PreviewOriginal=Held(EKeys::LeftShift) || Held(EKeys::RightShift);
        PreviewAngle=FMath::UnwindDegrees(PreviewAngle+(int(Held(EKeys::Right))-int(Held(EKeys::Left)))*Dt*75);
        if (Tap(EKeys::R) || Tap(EKeys::F))
        {
            FromBase=Tap(EKeys::F);
            RevealTime=0;
            Preview.Signal=0;
            Preview.Stance.Fresh=true;
            Sound(TEXT("Focus"));
        }
        if (Enter)
        {
            PreviewOriginal=false;
            S.Page=EChapter::Shore;
            Travel=FVector::ZeroVector;
            for (int I=0;I<3;++I) Animals[I].Stance.Fresh=true;
            const FBodyPlan Plan(F.Ranks);
            if (Plan.Full()) F.Say(FString::Printf(TEXT("%s    /    X    %s       V    Windways"),Plan.Name(),Plan.Skill()));
            else if (Plan.Total) F.Say(TEXT("V    Open your sails and guide a young windray home"));
        }
        return true;
    case EChapter::Journal:
        if (Tap(EKeys::B) && !FieldNotes && S.RequestBundle(F))
        {
            S.Page=EChapter::Shore;
            SaveNow(); Sound(TEXT("Weave"));
            return true;
        }
        if (Tap(EKeys::U)) { S.Style.Begin(); S.Page=EChapter::Studio; return true; }
        if (Tap(EKeys::C) && S.Level>=1) { S.Page=EChapter::Council; return true; }
        if (Tap(EKeys::M)) { S.Page=EChapter::Chart; return true; }
        if (Tap(EKeys::J) || Tap(EKeys::P)) S.Page=EChapter::Shore;
        else if (Tap(EKeys::V)) FieldNotes=!FieldNotes;
        else if (!FieldNotes && (Pick==1 || Pick==2 || (S.Level>=2 && Enter)) && S.Build(F,Pick))
        {
            SaveNow(); Sound(TEXT("Inherit"));
        }
        return true;
    case EChapter::Launch:
        S.Flight+=Dt;
        if (S.Flight>=15 || Enter)
        {
            S.Won=true; S.Flight=16; S.Page=EChapter::Orbit;
            SaveNow(); Sound(TEXT("Inherit"));
        }
        return true;
    case EChapter::Studio:
    {
        const int Choice=S.Style.Input(PC,Dt);
        if (Choice)
        {
            S.Page=EChapter::Shore;
            if (Choice>0)
            {
                F.Say(TEXT("New markings and body shape inherited by your family"));
                SaveNow(); Sound(TEXT("Inherit"));
            }
        }
        return true;
    }
    case EChapter::Council:
        if (S.Council.Input(PC,F,S,Dt)) { S.Page=EChapter::Shore; SaveNow(); }
        return true;
    case EChapter::Crossing:
        if (Tap(EKeys::P) || Tap(EKeys::B)) { S.Page=EChapter::Shore; Setback.Reset(); }
        else if (Pick==1 || Pick==2) BeginCrossing(2+Pick);
        return true;
    case EChapter::Homecoming:
        if (Enter || Tap(EKeys::P)) S.Page=EChapter::Shore;
        return true;
    case EChapter::Flight:
    {
        const int Before=S.Stars.Count(), Echoes=S.Stars.EchoCount();
        const bool Land=S.Stars.Input(PC,Dt);
        if (S.Stars.Count()>Before)
        {
            F.Food=F.Water=100;
            S.Stock=FMath::Min(24,S.Stock+3);
            Sound(TEXT("Inherit"));
            SaveNow();
        }
        else if (S.Stars.EchoCount()!=Echoes)
        {
            Sound(TEXT("Focus")); SaveNow();
        }
        if (Land)
        {
            Setback.Reset();
            S.Page=S.Stars.Complete() ? EChapter::Crossing : EChapter::Shore;
            F.Say(S.Stars.Complete() ? TEXT("The forecast is ready    /    B    Plan your crossing") :
                FString::Printf(TEXT("Welcome home    /    %d of 4 worlds surveyed"),S.Stars.Count()));
            SaveNow();
        }
        return true;
    }
    case EChapter::Orbit:
        if (Tap(EKeys::O)) { S.Stars.Begin(); S.Page=EChapter::Flight; Sound(TEXT("Focus")); }
        else if (Enter) S.Page=EChapter::Shore;
        return true;
    case EChapter::Shore:
        if (F.Ended || F.Draft) return false;
        if (!F.Paused && Tap(EKeys::I))
        {
            Climb.Start(S.Canopy,true);
            Preview.Stance.Fresh=true;
            Sound(TEXT("SkimmerSong"));
            return true;
        }
        if (!F.Paused && Tap(EKeys::K))
        {
            Dive=FReefDive{};
            Dive.Mode=FReefDive::Brief;
            Dive.Grow=Dive.OldGrowth=S.Reef.Count();
            Preview.Stance.Fresh=true;
            Sound(TEXT("Focus"));
            return true;
        }
        if (!F.Paused && Tap(EKeys::Y)) { JoinHerd(); return true; }
        if (!F.Paused && Tap(EKeys::N) && S.Herd.Crest>0)
        {
            S.Herd.Hidden=!S.Herd.Hidden;
            F.Say(S.Herd.Hidden ? TEXT("Sunburst folded    /    N to show") : TEXT("Sunburst open    /    N to fold"));
            SaveNow(); return true;
        }
        if (!F.Paused && Tap(EKeys::V))
        {
            if (!FBodyPlan(F.Ranks).Total) F.Say(TEXT("Raise an heir and inherit a trait to open the Windways"));
            else
            {
                Air.Choose(FMath::Min(2,S.Style.Flights.Count()));
                Preview.Stance.Fresh=true;
                Sound(TEXT("Windray"),.42f);
            }
            return true;
        }
        if (!F.Paused && S.Stars.Complete() && Tap(EKeys::B))
        {
            Setback.Reset();
            S.Page=EChapter::Crossing;
            SaveNow();
            return true;
        }
        if (!F.Paused && (Tap(EKeys::U) || Tap(EKeys::C) || Tap(EKeys::O)))
        {
            if (Tap(EKeys::U))
            {
                S.Style.Begin(); S.Page=EChapter::Studio;
            }
            else if (Tap(EKeys::C))
            {
                if (S.Level<1) F.Say(TEXT("Found a tribe to convene the council"));
                else S.Page=EChapter::Council;
            }
            else if (S.Won) { S.Stars.Begin(); S.Page=EChapter::Flight; }
            else F.Say(TEXT("Build and launch the observatory to pilot the survey ship"));
            if (S.Page!=EChapter::Shore) { Travel=FVector::ZeroVector; Sound(TEXT("Focus")); }
            return true;
        }
        if (F.Paused && Tap(EKeys::M))
        {
            SaveNow(); F.Paused=false; S.Page=EChapter::Title; return true;
        }
        if (!F.Paused && Tap(EKeys::M)) { S.Page=EChapter::Chart; return true; }
        if (!F.Paused && Tap(EKeys::F))
        {
            int I=S.NearestNest(F);
            if (I<0) F.Say(TEXT("M    Look for a nest on the coast map"));
            else if (F.Chasing || F.NearestThreat(480)>=0) F.Say(TEXT("Lose the stalker before tending the nest"));
            else if (F.Swing<=0 && F.Dodge<=0)
            {
                S.RoostIndex=I;
                S.Page=EChapter::Roost;
                return true;
            }
        }
        if (!F.Paused && Tap(EKeys::J)) { FieldNotes=false; S.Page=EChapter::Journal; return true; }
        if (Tap(EKeys::F5)) SaveNow(true);
        if (Tap(EKeys::F9) && !Demo && S.Load(F)) { ResetCamera(); F.Say(TEXT("Family restored")); return true; }
        return false;
    }
    return false;
}

