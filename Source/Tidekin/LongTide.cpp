#include "BasinMode.h"
#include "Serialization/Archive.h"

const TCHAR* FChronicle::Hatchling(const FLineage& F,int Back) const
{
    return FHeritage::YoungName(Colonies,F.Generation,Brood-Back);
}

bool FChronicle::Raise(FLineage& F,const TCHAR* How,int Amount)
{
    if (Run.Active() || !F.Kin[2].Alive() || F.Mature() ||
        FVector::Dist2D(F.Kin[F.Active].Pos,F.Kin[2].Pos)>650) return false;
    F.Meals=FMath::Min(3,F.Meals+Amount);
    F.Say(FString::Printf(TEXT("%s %s    /    %s"),Hatchling(F),How,
        F.Mature() ? TEXT("G    Choose an inheritance") : TEXT("Growth +1")));
    F.NoticeTime=4.f;
    return true;
}

bool FChronicle::HelpAvailable(const FLineage& F) const
{
    return Level>=2 && NeedsCargo() && !F.Carrying && Council.Timber>=2 && (Council.Output().Kinds & 2);
}

bool FChronicle::RequestBundle(FLineage& F)
{
    if (Page!=EChapter::Journal || !HelpAvailable(F) || F.Ended) return false;
    Council.Timber-=2;
    Delivered=1;
    F.Say(TEXT("Workshop crew delivered the reeds    /    2 timber spent"));
    return true;
}

int32 FChronicle::AlarmMask() const
{
    return Protected | (Nests[0]>0 ? 1 : 0) | (Nests[1]>0 ? 2 : 0);
}

int32 FCrossing::NearbyBank(const FLineage& F) const
{
    for (int32 I=0;I<2;++I)
        if (!(Warned&(1<<I)) && FVector::Dist2D(F.Kin[F.Active].Pos,FNurserySites::Center(I))<=500)
            return I;
    return INDEX_NONE;
}

bool FCrossing::AtSafety(const FLineage& F) const
{
    return Active() && F.Kin[2].Alive() && F.NearBloom(630)==Zone &&
        FVector::Dist2D(F.Kin[2].Pos,F.Bloom(Zone))<=900;
}

bool FCrossing::Call(FLineage& F)
{
    if (!Active() || Elapsed>=Limit || !F.Kin[2].Alive() || F.Ended || F.Paused) return false;
    const int32 Bank=NearbyBank(F);
    if (Bank>=0)
    {
        Warned|=1<<Bank;
        F.Say(Bank ? TEXT("East bank heard your call. The families are climbing.") :
                     TEXT("West bank heard your call. The families are climbing."));
    }
    else if (AtSafety(F)) return true;
    else if (F.NearBloom(630)==Zone) F.Say(TEXT("Wait for your heir to reach the bloom"));
    else F.Say(TEXT("Call within 5 m of a nest or at the refuge flower"));
    return false;
}

bool FChronicle::SetOut(FLineage& F,int32 Zone)
{
    if (Page!=EChapter::Crossing || Run.Active() || !Won || !Stars.Complete() ||
        (Zone!=3 && Zone!=4) || !(F.Patterns&(1<<(Zone-3))) || F.Ended || !F.Kin[2].Alive())
        return false;
    Run={Zone,Council.Allied ? 3 : AlarmMask(),0,float(SecondsToCrest())};
    // Give both routes the same rested start. Inherited abilities, coat, age
    // and surviving kin travel with the player. Reset encounters for fair retries.
    FLineage Start;
    for (int I=0;I<3;++I)
    {
        const bool Alive=F.Kin[I].Alive();
        F.Kin[I]=Start.Kin[I];
        if (Zone==4) F.Kin[I].Heading=180;
        if (!Alive) F.Kin[I].Health=0;
    }
    F.Active=F.Kin[0].Alive() ? 0 : F.Kin[1].Alive() ? 1 : 2;
    for (int I=0;I<F.Enemies;++I)
    {
        F.State[I]=FStalker{};
        F.Enemy(I)=Start.Enemy(I);
    }
    for (int I=0;I<F.HerdSize;++I) { F.Herd[I]=Start.Herd[I]; F.Grazing[I]=0; }
    F.Guard(false);
    F.Chasing=F.Paused=F.Draft=false;
    F.Time=F.Tide=F.GuardTime=F.Swing=F.AttackRest=F.Dodge=F.DodgeRest=F.HitFlash=F.SenseTime=0;
    F.Water=F.Food=F.Breath=100;
    F.Power=F.PowerRest=0;
    F.Grace=5;
    F.SurgeLimit=Run.Limit;
    F.Recall();
    RallyRest=0;
    F.Trail=Zone;
    F.LastRegion=0;
    Climate=1;
    TimeOffset=0;
    Page=EChapter::Shore;
    F.Say(FString::Printf(TEXT("Lead %s to %s    /    Q at the flower"),Hatchling(F),F.RegionName(Zone)));
    return true;
}

void FChronicle::ReturnSafe(const FCrossing& Finished)
{
    if (!Finished.Active() || !Stars.Complete() || Finished.Elapsed>=Finished.Limit) return;
    const int I=Finished.Zone-3;
    Shelters|=1<<I;
    Protected|=Finished.Warned;
    if (!BestTime[I] || BestTime[I]>Finished.Elapsed) BestTime[I]=Finished.Elapsed;
    Page=EChapter::Homecoming;
}

void FChronicle::PackTide(FArchive& Ar)
{
    Ar<<Stars.Echoes<<Shelters<<Protected<<BestTime[0]<<BestTime[1]<<Brood;
    if (!Stars.Valid() || Brood<0 || Protected<0 || Protected>3 || Shelters<0 || Shelters>3 ||
        (Protected && !Shelters) || (Shelters && !Stars.Complete())) Ar.SetError();
    for (int I=0;I<2;++I)
        if (!FMath::IsFinite(BestTime[I]) || BestTime[I]<0 || BestTime[I]>76 ||
            ((BestTime[I]>0) != bool(Shelters&(1<<I)))) Ar.SetError();
}

void ABasinMode::BeginCrossing(int Zone)
{
    if (Story.Run.Active()) return;
    CoastBefore=Story;
    FamilyBefore=Family;
    if (!Story.SetOut(Family,Zone))
    {
        CoastBefore.Reset(); FamilyBefore.Reset();
        Setback=Family.Kin[2].Alive() ? TEXT("Scout that flower first. Return with P, follow T and study it with Q.") :
            TEXT("Return with P and hatch an heir before setting out.");
        return;
    }
    Setback.Reset();
    ShowHud=true;
    ResetCamera();
    PendingAlarms=Story.Run.Warned;
    AlarmDelay=.68f;
    Sound(TEXT("Call"));
}

void ABasinMode::EndCrossing(bool Safe,const TCHAR* Reason)
{
    if (!Story.Run.Active() || !CoastBefore || !FamilyBefore) return;
    Debrief=Story.Run;
    UE_LOG(LogTemp,Display,TEXT("Long Tide %s via %s in %.2f of %.0f seconds. Banks %d, kin %d"),
        Safe?TEXT("SAFE"):TEXT("RETURN"),Family.RegionName(Debrief.Zone),Debrief.Elapsed,Debrief.Limit,Debrief.Warned,Family.Living());
    Story=MoveTemp(CoastBefore.GetValue());
    Family=MoveTemp(FamilyBefore.GetValue());
    CoastBefore.Reset();
    FamilyBefore.Reset();
    ResetCamera();
    Setback=Reason;
    if (Safe)
    {
        Story.ReturnSafe(Debrief);
        SaveNow();
        Sound(TEXT("Inherit"));
    }
    else Sound(TEXT("Call"));
}

FString FChronicle::Purpose(const FLineage& F) const
{
    if (Shelters)
    {
        if (Protected!=3) return TEXT("Warn both banks on your next run to protect their food at every future high tide.");
        if (Shelters!=3) return TEXT("Both banks are safe. Can you lead the family up the other trail?");
        return TEXT("Both escape routes are open. Every nest will keep its fruit when the water rises.");
    }
    if (Stars.Complete()) return TEXT("Get your heir to a scouted flower before the flood. Only the crossing is timed.");
    if (Won) return TEXT("Each perfect echo adds 3 seconds to escape. Hold E to fly and time Q in the gold band.");
    if (Level==4) return F.Patterns ? TEXT("The pilots can see four worlds. Their orbits will tell us when to run.") :
        TEXT("Scout an escape route before launch. Studying either flower also unlocks its coat.");
    if (Level==3) return TEXT("The observatory can put a pilot in orbit. The coast needs an accurate forecast.");
    if (Level==2) return TEXT("Workshops supply the observatory. Staff a workshop in the council to delegate hauling.");
    if (Level==1) return TEXT("Tide towers give 15 seconds more warning. Choose a tradition to cut later costs.");
    if (!F.Kin[2].Alive()) return TEXT("A new hatchling can still inherit this world. The cradles and your discoveries remain.");
    if (F.Generation==1) return TEXT("Raise three heirs to found a tribe. The coast will need a warning when the Long Tide comes.");
    if (!F.Patterns) return TEXT("The flower helps your heir grow. Dawn unlocks a water-saving coat. Moonwood offers camouflage.");
    if (F.Mature()) return TEXT("Choose a trait with G. Use V there to pass on the coat you found in the highlands.");
    return TEXT("A new cradle raises your heir and sends that bank uphill automatically during the flood.");
}
