#include "Chronicle.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Nursery.h"
#include "Misc/AutomationTest.h"
#include "Misc/FileHelper.h"
#include "Serialization/MemoryWriter.h"
#include "HAL/FileManager.h"

namespace
{
constexpr auto FloodFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

void ForecastReady(FChronicle& S,FLineage& F)
{
    S.ApplyOrigin(F,2);
    S.Page=EChapter::Crossing;
    S.Level=4; S.Won=true; S.Stars.Scans=15; S.Stars.Echoes=9;
    F.Patterns=1;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinGrowing,"Tidekin.Sim.GrowingTogether",FloodFlags)
bool FTidekinGrowing::RunTest(const FString&)
{
    FChronicle S; FLineage F;
    S.ApplyOrigin(F,1);
    TestTrue(TEXT("The first instruction gives a name and action"),S.Goal(F).Contains(TEXT("Ask Pip to find fruit")));
    F.Kin[2].Pos=FVector(500,0,0);
    TestFalse(TEXT("A distant heir cannot learn a defense"),S.Raise(F,TEXT("helped"),1));
    F.Kin[0].Pos=FNurserySites::Center(0);
    F.Kin[2].Pos=F.Kin[0].Pos+FVector(0,180,0);
    S.Raise(F,TEXT("watched"),1);
    TestEqual(TEXT("One defense is one growth"),F.Meals,1);
    S.Page=EChapter::Roost;
    S.Stock=2;
    TestTrue(TEXT("A newly woven cradle raises the child"),S.Tend(F,1) && F.Mature());
    TestTrue(TEXT("One bank is ready"),S.AlarmMask()==1);
    const FString First=S.Hatchling(F);
    F.Draft=true; S.Advance(F,-1);
    TestTrue(TEXT("First child now leads"),First==S.Hatchling(F,1) && First!=S.Hatchling(F));
    TestTrue(TEXT("Second family has a new purpose"),S.Goal(F).Contains(TEXT("refuge")));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinVillageAid,"Tidekin.Sim.VillageAid",FloodFlags)
bool FTidekinVillageAid::RunTest(const FString&)
{
    FChronicle S; FLineage F;
    S.ApplyOrigin(F,2);
    S.Level=1; S.Council.Build(3,2,1);
    S.Page=EChapter::Journal;
    TestFalse(TEXT("First delivery stays hands-on"),S.RequestBundle(F));
    S.Level=2;
    F.Carrying=true;
    TestFalse(TEXT("No duplicate shipment"),S.RequestBundle(F));
    F.Carrying=false;
    S.Council.Assign(3,2);
    TestFalse(TEXT("Crew needed"),S.RequestBundle(F));
    S.Council.Assign(3,2);
    TestTrue(TEXT("Crew can substitute timber for the second walk"),S.RequestBundle(F));
    TestTrue(TEXT("Exactly two timber, once"),!S.RequestBundle(F) && S.Council.Timber==2 && S.Delivered==1);
    S.Council.Build(0,3,2);
    S.Known=17; S.Findings=2;
    F.Meals=3; F.Draft=true;
    S.Advance(F,-1);
    TestTrue(TEXT("Teachers pass on bank surveys"),S.Known==17 && S.Findings==2);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCrossing,"Tidekin.Sim.Crossing",FloodFlags)
bool FTidekinCrossing::RunTest(const FString&)
{
    FChronicle S; FLineage F;
    ForecastReady(S,F);
    TestFalse(TEXT("Must scout each trail"),S.SetOut(F,4));
    F.Kin[2].Health=0;
    TestFalse(TEXT("Heir needed for rescue"),S.SetOut(F,3));
    F.Kin[2].Health=100;
    S.Nests[0]=1;
    TestTrue(TEXT("Start for Dawn with time from two echoes"),S.SetOut(F,3) && S.Run.Limit==64 && S.Run.Warned==1);
    TestFalse(TEXT("Can never overwrite campaign from a trial"),S.Save(F,TEXT("Tidekin_IsolatedCrossingTest")));
    F.Kin[0].Pos=FNurserySites::Center(1);
    TestTrue(TEXT("Q alerts the exposed bank"),!S.Run.Call(F) && S.Run.Warned==3);
    F.Kin[0].Pos=F.Bloom(3);
    TestFalse(TEXT("The leader alone cannot finish"),S.Run.Call(F));
    F.Kin[2].Pos=F.Bloom(3);
    S.Run.Elapsed=S.Run.Limit;
    TestFalse(TEXT("A late call does not count"),S.Run.Call(F));
    S.Run.Elapsed-=1.f;
    TestTrue(TEXT("Both reach the refuge"),S.Run.Call(F));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinLasting,"Tidekin.Sim.BanksRemember",FloodFlags)
bool FTidekinLasting::RunTest(const FString&)
{
    FChronicle S; FLineage F;
    ForecastReady(S,F);
    S.ReturnSafe({3,1,45,64});
    S.ReturnSafe({3,0,50,64});
    TestTrue(TEXT("No replay removes a rescue or a fast time"),S.BestTime[0]==45 && S.Protected==1);
    S.Stock=10; F.Time=62;
    S.CoastEvents(F,.05f);
    TestEqual(TEXT("Only the unprotected bank loses fruit"),S.Stock,9);
    S.ReturnSafe({4,2,32,64});
    F.Time+=120;
    S.CoastEvents(F,.05f);
    TestTrue(TEXT("Both routes count, both banks safe"),S.Stock==9 && S.Shelters==3 && S.Protected==3);
    S.Forage(F,0);
    TestEqual(TEXT("Dawn harvest stores a second fruit"),S.Stock,11);
    F.Breath=60;
    S.Tick(F,.1f,false,50);
    TestEqual(TEXT("Moonwood improves recovery"),F.Breath,62.5f);
    S.NewKin(F);
    TestEqual(TEXT("Even the next family gets the warning"),S.AlarmMask(),3);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinRescueSlot,"Tidekin.Sim.TideSnapshot",FloodFlags)
bool FTidekinRescueSlot::RunTest(const FString&)
{
    FChronicle S,Other; FLineage F,Loaded;
    ForecastReady(S,F);
    S.ReturnSafe({3,2,39.75f,64}); S.Brood=2;
    const FString Slot=TEXT("TidekinTide_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    TestTrue(TEXT("Rescue record saved"),S.Save(F,Slot) && Other.Load(Loaded,Slot));
    TestTrue(TEXT("Landing restores the coast, best and earned warnings"),Other.Page==EChapter::Shore &&
        Other.Protected==2 && Other.BestTime[0]==39.75f && Other.Brood==2 && Other.Stars.Echoes==9 && !Other.Run.Active());
    TArray<uint8> Bytes;
    FMemoryWriter Writer(Bytes);
    uint32 Version=0x544B0008;
    Writer<<Version;
    S.Pack(Writer,F); S.PackCoast(Writer,F); S.PackEvents(Writer,F);
    S.PackFrontier(Writer,F); S.PackJourney(Writer,F);
    uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
    Writer<<Check;
    TestTrue(TEXT("Sky Survey v8 can continue"),FFileHelper::SaveArrayToFile(Bytes,*Path) && Other.Load(Loaded,Slot));
    TestTrue(TEXT("Older charts open the new finale without granting rewards"),
        Other.Stars.Complete() && Other.Stars.EchoCount()==0 && Other.Shelters==0 && !Other.Protected && Loaded.Patterns==1);
    IFileManager::Get().Delete(*Path);
    return true;
}
#endif
