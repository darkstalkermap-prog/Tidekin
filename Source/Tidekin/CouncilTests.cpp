#include "Council.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Chronicle.h"
#include "Settlements.h"
#include "Misc/AutomationTest.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"

namespace
{
constexpr EAutomationTestFlags CouncilFlags=EAutomationTestFlags::EditorContext
    | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
    | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinVillageTest,"Tidekin.Sim.VillageCrews",CouncilFlags)
bool FTidekinVillageTest::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    auto& C=S.Council;
    S.Page=EChapter::Shore;
    TestFalse(TEXT("No houses before the leap"),C.Build(0,1,0));
    S.Level=1;
    C.Tick(F,S,45);
    TestTrue(TEXT("Untouched council leaves campaign unchanged"),C.Timber==6 && C.Elapsed==0 && S.Stock==0);
    TestFalse(TEXT("Cannot assign an empty home"),C.Assign(0,1));
    TestTrue(TEXT("Choose three professions"),C.Build(0,1,1) && C.Build(4,2,1) && C.Build(3,3,1));
    TestTrue(TEXT("Crews fill all posts"),C.Staff==25 && C.Timber==0 && C.Output().Linked());
    TestFalse(TEXT("Cannot spend missing timber"),C.Build(0,2,1));
    S.Page=EChapter::Council;
    C.Tick(F,S,44);
    S.Page=EChapter::Shore;
    F.Paused=true;
    C.Tick(F,S,52);
    F.Paused=false;
    C.Tick(F,S,19.75f);
    TestTrue(TEXT("Production waits for shore time"),S.Stock==0 && C.Timber==0 && S.Findings==0);
    C.Tick(F,S,.25f);
    TestTrue(TEXT("West soil and east workshop earn bonuses"),S.Stock==2 && C.Timber==3 && S.Findings==1);
    TestTrue(TEXT("Survey charts one real sector without teaching by proxy"),S.Seen()==1 && S.Practice[1]==0);
    TestTrue(TEXT("Funding an unstaffed site is possible"),C.Build(1,1,1) && C.Staff==25);
    TestFalse(TEXT("Crews cannot be duplicated"),C.Assign(1,1));
    TestTrue(TEXT("Reassign between houses"),C.Assign(4,1) && C.Assign(1,1));
    C.Tick(F,S,40.5f);
    TestTrue(TEXT("Idle mill yields only communal driftwood"),C.Timber==3 && S.Stock==10 && S.Findings==3);
    TestTrue(TEXT("The tower grants an extra crew"),C.Assign(4,2));
    C.Tick(F,S,400.f);
    TestTrue(TEXT("Stores and sectors have hard limits"),C.Timber==24 && S.Stock==24 && S.Seen()==8 && S.Findings==8);
    TestTrue(TEXT("Carry leftover time between shifts"),FMath::IsNearlyEqual(C.Elapsed,.5));
    FSettlement Town;
    for (int I=0;I<C.Count;++I)
    {
        const FVector P=C.Cabin(I);
        TestFalse(TEXT("All roof coordinates have a real house"),Town.Resolve(1,P,0).Equals(P));
        TestTrue(TEXT("Additions fit inside the camera collision cylinder"),Town.Camera(1,P+FVector(0,0,650),P).Z>=490*C.Size(I));
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinPactTest,"Tidekin.Sim.DeltaAlliance",CouncilFlags)
bool FTidekinPactTest::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    S.Level=1;
    S.Page=EChapter::Shore;
    auto& C=S.Council;
    TestFalse(TEXT("Diplomacy cannot overdraw stores"),C.SendGift(S));
    TestFalse(TEXT("Only known clans will trade"),C.Barter(S));
    S.Stock=10;
    TestTrue(TEXT("First barter takes favor and wood"),C.SendGift(S) && C.Barter(S) && !C.Favor && S.Stock==12 && C.Timber==4);
    for (int I=0;I<3;++I) TestTrue(TEXT("Send envoys"),C.SendGift(S));
    TestFalse(TEXT("Friends decline excess gifts"),C.SendGift(S));
    C.Build(0,1,1); C.Build(1,2,1);
    C.Tick(F,S,20);
    C.Build(2,3,1);
    C.Tick(F,S,20);
    TestFalse(TEXT("Cooperation must cross the lagoon"),C.Allied);
    C.Build(3,3,1);
    C.Assign(2,1); C.Assign(3,1);
    C.Tick(F,S,19.5f);
    TestFalse(TEXT("The joint shift must finish"),C.Allied);
    F.Food=58; F.Water=95;
    C.Tick(F,S,.5f);
    TestTrue(TEXT("First shared shift ratifies the pact"),C.Allied && C.Crews(1)==4);
    TestTrue(TEXT("Deliver supplies without overfilling water"),F.Food==66 && F.Water==100);
    TestTrue(TEXT("Allied barter preserves favor"),C.Barter(S) && C.Favor==3 && C.Valid());
    TestTrue(TEXT("An ally can work the idle school"),C.Assign(2,1) && C.Staff==15);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinVillageArchiveTest,"Tidekin.Sim.CouncilArchive",CouncilFlags)
bool FTidekinVillageArchiveTest::RunTest(const FString&)
{
    FCouncil C;
    C.Build(2,2,1);
    C.Build(3,3,1);
    C.Favor=2;
    C.Elapsed=13.5;
    C.Selected=5;
    TArray<uint8> Bytes;
    FMemoryWriter Out(Bytes);
    C.Pack(Out);
    FCouncil Loaded;
    FMemoryReader In(Bytes);
    Loaded.Pack(In);
    TestTrue(TEXT("Round trip council state"),!In.IsError() && In.AtEnd() && Loaded.Valid() &&
        Loaded.Timber==2 && Loaded.Staff==12 && Loaded.Sites[3]==3 && Loaded.Favor==2 &&
        Loaded.Elapsed==13.5 && Loaded.Selected==0 && Loaded.Notice.IsEmpty());
    Loaded.Sites[2]=0;
    TestFalse(TEXT("No assignments to empty houses"),Loaded.Valid());
    Loaded=C; Loaded.Favor=4;
    TestFalse(TEXT("Bound treaty state"),Loaded.Valid());
    Loaded=C; Loaded.Elapsed=C.Shift;
    TestFalse(TEXT("No duplicated payout"),Loaded.Valid());
    Loaded=C; Loaded.Timber=-2;
    TestFalse(TEXT("No negative resources"),Loaded.Valid());
    return true;
}
#endif

