#include "Chronicle.h"
#include "Nursery.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Serialization/MemoryWriter.h"

namespace
{
constexpr EAutomationTestFlags TideEventFlags = EAutomationTestFlags::EditorContext
    | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
    | EAutomationTestFlags::ProductFilter;

// Exercise the actual save path without reading or replacing a campaign.
struct FTideEventScratch
{
    const FString Slot=TEXT("TidekinEvents_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    ~FTideEventScratch()
    {
        const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
        IFileManager::Get().Delete(*Path);
        IFileManager::Get().Delete(*(Path+TEXT(".bak")));
        IFileManager::Get().Delete(*(Path+TEXT(".tmp")));
    }
};

TArray<uint8> AncestryBytes(FHeritage& Tree)
{
    TArray<uint8> Data;
    FMemoryWriter Out(Data);
    Tree.Pack(Out);
    return Data;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinSurgeTest,"Tidekin.Sim.TidalProtection",TideEventFlags)
bool FTidekinSurgeTest::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    S.ApplyOrigin(F,1);
    const FVector Shelf(1150,0,0);
    TestFalse(TEXT("Dry bank at low tide"),F.Wet(Shelf));
    F.Time=37.875f;
    F.Update(.125f,FVector::ZeroVector,false);
    S.Stock=4;
    S.CoastEvents(F,.125f);
    TestTrue(TEXT("Small tide covers the shelf"),F.Wet(Shelf));
    TestEqual(TEXT("First wave spares both stores"),S.Stock,4);
    F.Time=45.875f;
    F.Update(.125f,FVector::ZeroVector,false);
    TestFalse(TEXT("The ebb exposes the shelf"),F.Wet(Shelf));

    // Drive across each crest by one simulation tick, then another tick on
    // the plateau to catch a second debit during the same flood.
    for (int i=0;i<3;++i)
    {
        F.Time=61.9375f+120*i;
        S.Nests[0]=i>0 ? 1 : 0;
        S.Nests[1]=i>1 ? 3 : 0;
        TestEqual(TEXT("Countdown to the next crest"),F.CrestIn(),1);
        F.Update(.125f,FVector::ZeroVector,false);
        S.CoastEvents(F,.125f);
        TestTrue(TEXT("The high tide reaches the reed beds"),F.Wet(FIndustry::Reeds(i)));
        F.Update(.125f,FVector::ZeroVector,false);
        S.CoastEvents(F,.125f);
        TestEqual(TEXT("Only one flood per crest"),S.Floods,i+1);
        TestEqual(TEXT("Only unraised stores lose fruit"),S.Stock,i==0 ? 2 : 1);
    }
    TestEqual(TEXT("Losses accumulate across successive tides"),S.LostStock,3);
    for (int N=0;N<2;++N)
    {
        FVector Inlet=FNurserySites::Center(N).GetSafeNormal2D()*1790.;
        TestTrue(TEXT("A crest reaches each nest inlet"),F.Wet(Inlet));
        TestFalse(TEXT("The inlet drains at low tide"),FLineage::WaterAt(Inlet));
    }
    S.Nests[0]=S.Nests[1]=0;
    F.Time=422.f;
    S.CoastEvents(F,.125f);
    TestEqual(TEXT("A flood cannot take more than remains"),S.Stock,0);
    TestEqual(TEXT("Only actual losses count"),S.LostStock,4);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCargoTest,"Tidekin.Sim.ReedCargo",TideEventFlags)
bool FTidekinCargoTest::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    S.ApplyOrigin(F,2);
    F.Kin[0].Pos=FIndustry::Reeds(1);
    TestFalse(TEXT("No harvest before the tribe"),S.Work(F));
    S.Level=2;
    TestEqual(TEXT("Nearest living patch"),S.NearestReeds(F),1);
    F.Guard(true);
    TestFalse(TEXT("Bracing blocks collection"),S.Work(F));
    F.Guard(false);
    TestTrue(TEXT("Collect a bundle"),S.Work(F));
    TestTrue(TEXT("Reeds direct the carrier to the workshop"),S.WorkTarget(F).Equals(FIndustry::Site(2)));
    TestFalse(TEXT("A second harvest cannot count as delivery"),S.Work(F));
    TestTrue(TEXT("Regrowing reeds are skipped"),S.NearestReeds(F)!=1);
    TestEqual(TEXT("Each cut starts a single cooldown"),S.ReedCooldown[1],24.f);

    F.Kin[1].Pos=F.Kin[0].Pos+FVector(500,0,0);
    F.Kin[2].Pos=F.Kin[0].Pos;
    TestTrue(TEXT("A nearby hatchling cannot help lift"),FMath::IsNearlyEqual(F.LoadFactor(),.74f));
    F.Kin[1].Pos=F.Kin[0].Pos+FVector(200,0,0);
    TestTrue(TEXT("A second adult shares the burden"),FMath::IsNearlyEqual(F.LoadFactor(),.86f));
    F.Ranks[3]=3;
    TestTrue(TEXT("Broad jaws further improve carrying"),FMath::IsNearlyEqual(F.LoadFactor(),.98f));
    F.Kin[1].Health=0;
    TestTrue(TEXT("A fallen helper no longer contributes"),FMath::IsNearlyEqual(F.LoadFactor(),.86f));

    F.Kin[0].Pos=FIndustry::Site(2)+FVector(246,0,0);
    TestFalse(TEXT("Delivery requires reaching the rack"),S.Work(F));
    F.Kin[0].Pos=FIndustry::Site(2);
    TestTrue(TEXT("The rack accepts a sheaf"),S.Work(F));
    TestTrue(TEXT("Delivery clears the load and target"),!F.Carrying && S.WorkTarget(F).IsZero());
    TestEqual(TEXT("Full speed resumes"),F.LoadFactor(),1.f);
    TestFalse(TEXT("Only one delivery per project"),S.Work(F));
    S.CoastEvents(F,24.5f);
    TestEqual(TEXT("Regrowth clamps at zero"),S.ReedCooldown[1],0.f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinEventSaveTest,"Tidekin.Sim.EventSnapshot",TideEventFlags)
bool FTidekinEventSaveTest::RunTest(const FString&)
{
    FTideEventScratch Scratch;
    FChronicle S;
    FLineage F;
    S.ApplyOrigin(F,2);
    F.Meals=3;
    F.Draft=true;
    S.Trait=3;
    S.Advance(F,-1);
    S.Page=EChapter::Shore;
    S.Level=1;
    S.Stock=4;
    S.Nests[1]=1;
    F.Kin[0].Pos=FIndustry::Reeds(0);
    if (!TestTrue(TEXT("Prepare a loaded runner"),S.Work(F))) return false;
    F.Time=62.125f;
    F.Tide=F.TideAt(F.Time);
    S.CoastEvents(F,.25f);
    if (!TestTrue(TEXT("Save in transit"),S.Save(F,Scratch.Slot))) return false;
    const TArray<uint8> History=AncestryBytes(S.Tree);

    FChronicle Loaded;
    FLineage Carrier;
    if (!TestTrue(TEXT("Read transit snapshot"),Loaded.Load(Carrier,Scratch.Slot))) return false;
    TestTrue(TEXT("Bundle remains on the runner"),Carrier.Carrying && Loaded.Delivered==0);
    TestEqual(TEXT("Patch has partial regrowth"),Loaded.ReedCooldown[0],23.75f);
    TestEqual(TEXT("Flood count survives"),Loaded.Floods,1);
    TestEqual(TEXT("Fruit lost to flooding survives"),Loaded.LostStock,1);
    TestEqual(TEXT("Post-flood inventory survives"),Loaded.Stock,3);
    TestEqual(TEXT("Founders and descendants both survive"),Loaded.Tree.Count(),2);
    TestTrue(TEXT("All recorded ancestry fields round-trip"),History==AncestryBytes(Loaded.Tree));
    Carrier.Time+=.125f;
    Loaded.CoastEvents(Carrier,.125f);
    TestEqual(TEXT("Loading during a crest does not repeat its losses"),Loaded.Stock,3);
    Carrier.Kin[Carrier.Active].Pos=Loaded.WorkTarget(Carrier);
    if (!TestTrue(TEXT("Complete a resumed delivery"),Loaded.Work(Carrier))) return false;
    if (!TestTrue(TEXT("Save delivered state"),Loaded.Save(Carrier,Scratch.Slot))) return false;

    FChronicle Finished;
    FLineage Next;
    if (!TestTrue(TEXT("Read delivered snapshot"),Finished.Load(Next,Scratch.Slot))) return false;
    TestTrue(TEXT("Only the rack holds the load"),Finished.Delivered==1 && !Next.Carrying && !Finished.NeedsCargo());
    TestTrue(TEXT("Repeated saves preserve the same family rows"),History==AncestryBytes(Finished.Tree));

    // A 0.4 slot starts its tree at the restored cohort, with no speculative
    // event history or extra penalty from loading in the middle of a crest.
    FTideEventScratch Old;
    TArray<uint8> Bytes;
    FMemoryWriter Legacy(Bytes);
    uint32 Version=0x544B0005;
    Legacy<<Version;
    S.Pack(Legacy,F);
    S.PackCoast(Legacy,F);
    uint32 CRC=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
    Legacy<<CRC;
    FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Old.Slot+TEXT(".sav"));
    if (!TestTrue(TEXT("Create a 0.4 snapshot"),FFileHelper::SaveArrayToFile(Bytes,*Path))) return false;
    FChronicle Before;
    FLineage Prior;
    if (!TestTrue(TEXT("Open the 0.4 snapshot"),Before.Load(Prior,Old.Slot))) return false;
    Before.CoastEvents(Prior,.1f);
    TestTrue(TEXT("An older save has one founding row and no cargo"),
        Before.Tree.Count()==1 && !Prior.Carrying && !Before.Delivered && Prior.Generation==2);
    TestTrue(TEXT("Resume the crest without charging a loss"),Before.Stock==S.Stock && Before.Floods==0 && Prior.Tide==1);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinForecastTest,"Tidekin.Sim.Forecast",TideEventFlags)
bool FTidekinForecastTest::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    S.ApplyOrigin(F,1);
    for (int i=0;i<2;++i)
    {
        F.Draft=true;
        F.Meals=3;
        S.Trait=i;
        S.Advance(F,-1);
        S.Page=EChapter::Shore;
    }
    TestTrue(TEXT("Third succession can found a tribe"),S.MayLeap(F));
    const int32 Before=S.Year;
    F.Meals=3;
    F.Draft=true;
    S.Trait=2;
    S.Page=EChapter::Forecast;
    S.Advance(F,-1,true);
    TestEqual(TEXT("Deferring keeps the family in the creature stage"),S.Level,0);
    TestEqual(TEXT("Only an ordinary generation elapses"),S.Year,Before+3);
    TestEqual(TEXT("The heir still inherits its adaptation"),F.Ranks[2],1);
    TestTrue(TEXT("Deferring offers another leap next succession"),S.MayLeap(F));

    F.Meals=3;
    F.Draft=true;
    S.Trait=3;
    S.Page=EChapter::Forecast;
    S.Practice[1]=2;
    const int32 Prediction=S.LeapLength(-1);
    TestEqual(TEXT("The forecast counts a selected lesson once"),S.LeapLength(1),Prediction+250);
    S.Advance(F,-1);
    TestEqual(TEXT("Accepting the offer founds the tribe"),S.Level,1);
    TestEqual(TEXT("Predicted years match the actual leap"),S.Year,Before+3+Prediction);
    TestTrue(TEXT("The leap report opens"),S.Page==EChapter::Leap);
    TestEqual(TEXT("Every succession appears once in the family tree"),S.Tree.Count(),5);
    return true;
}
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinRivalTest,"Tidekin.Sim.PredatorPressure",TideEventFlags)
bool FTidekinRivalTest::RunTest(const FString&)
{
    FTideEventScratch Scratch;
    FChronicle S;
    FLineage F;
    S.ApplyOrigin(F,1);
    F.Response=EResponse::Counter;
    S.ObserveDefense(F);
    S.ObserveDefense(F);
    F.Draft=true; F.Meals=3;
    S.Trait=F.KeepForm;
    S.Advance(F,-1);
    TestTrue(TEXT("Decline mutation and pass on the family"),F.Generation==2 && F.Speed()==310 && S.Log[0]==100);
    TestTrue(TEXT("Defended coast selects thick hides"),S.LastResistance==2 && !S.Resistance && F.PredatorForm==3);
    F.Contact(0,EResponse::Hit);
    TestTrue(TEXT("Resistant to direct bites"),FMath::IsNearlyEqual(F.Hunter.Health,79.2f));
    const float BeforeCounter=F.Hunter.Health;
    F.Contact(0,EResponse::Counter);
    TestEqual(TEXT("Counter still deals full damage"),BeforeCounter-F.Hunter.Health,18.f);
    if (!TestTrue(TEXT("Archive rival pressure"),S.Save(F,Scratch.Slot))) return false;
    FChronicle R;
    FLineage Loaded;
    if (!TestTrue(TEXT("Read rival pressure"),R.Load(Loaded,Scratch.Slot))) return false;
    TestTrue(TEXT("Restored ecology and defenses"),R.Stalkers==S.Stalkers && Loaded.PredatorForm==3 && R.LastResistance==2);
    Loaded.Draft=true; Loaded.Meals=3;
    R.Advance(Loaded,-1);
    TestTrue(TEXT("Drought favors trackers"),Loaded.PredatorForm==1 && Loaded.Pursuit(0)<365);
    R.LostBold=4;
    Loaded.Draft=true; Loaded.Meals=3;
    R.Advance(Loaded,-1);
    TestTrue(TEXT("Successful hunts favor sprinters"),Loaded.PredatorForm==2 && Loaded.Pursuit(0)>365 && R.LastHunts==4);
    return true;
}
#endif
