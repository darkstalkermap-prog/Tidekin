#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"

namespace
{
    constexpr EAutomationTestFlags CampaignFlags = EAutomationTestFlags::EditorContext
        | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
        | EAutomationTestFlags::ProductFilter;

    struct FCampaignScratch
    {
        const FString Slot = TEXT("TidekinTest_") + FGuid::NewGuid().ToString(EGuidFormats::Digits);
        const FString File = FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));

        ~FCampaignScratch()
        {
            auto& Disk = IFileManager::Get();
            Disk.Delete(*File);
            Disk.Delete(*(File+TEXT(".bak")));
            Disk.Delete(*(File+TEXT(".tmp")));
        }
    };

    // Retain the authored fruit layout. Only travel is skipped for deterministic tests.
    void ShareMeal(FChronicle& World, FLineage& Family, int32 Plant)
    {
        Family.Kin[Family.Active].Pos = Family.Plants[Plant].Pos;
        Family.Kin[2].Pos = Family.Kin[Family.Active].Pos + FVector(0,100,0);
        const int32 Index = Family.Nearby();
        Family.Interact();
        if (Index!=INDEX_NONE) World.Forage(Family,Index);
    }

    void VisitShore(FChronicle& World, FLineage& Family, int32 Bank)
    {
        const FVector P=FRotator(0,45*Bank,0).Vector()*2500.;
        Family.Kin[Family.Active].Pos=P;
        Family.Kin[2].Pos=P+FVector(20,40,0);
        World.Survey(Family);
    }
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCampaignTest, "Tidekin.Sim.Campaign", CampaignFlags)
bool FTidekinCampaignTest::RunTest(const FString&)
{
    FChronicle World;
    FLineage Family;
    World.ApplyOrigin(Family,1);
    TestFalse(TEXT("Founding family has no public works"), World.Build(Family,1));
    for (int32 Cohort=0;Cohort<3;++Cohort)
    {
        for (int32 I=0;I<3;++I) ShareMeal(World,Family,I);
        TestTrue(TEXT("Three witnessed meals reach maturity"),Family.Mature());
        const int32 Before=World.Total();
        Family.Draft=true;
        World.Trait=Cohort;
        World.Advance(Family,0);
        TestTrue(TEXT("Succession opens the leap report"),World.Page==EChapter::Leap);
        TestEqual(TEXT("A cohort elapsed"),Family.Generation,Cohort+2);
        TestEqual(TEXT("Chosen body change"),Family.Ranks[Cohort],1);
        TestEqual(TEXT("A new rank of transmitted foraging"),World.Arts[0],Cohort+1);
        TestEqual(TEXT("Rival baseline includes every patch"),World.PreviousPopulation,Before);
        TestTrue(TEXT("Ecology advanced"),World.Total()!=Before);
        if (Cohort<2) TestEqual(TEXT("Ordinary succession"),World.YearsSkipped,3);
        World.Page=EChapter::Shore;
    }
    TestEqual(TEXT("Third succession founds the camps"),World.Level,1);
    TestTrue(TEXT("The first leap spans centuries"),World.YearsSkipped>=500);
    TestTrue(TEXT("Sight and membrane retained"),Family.Ranks[2]>0 && Family.Membrane);
    TestFalse(TEXT("Food alone cannot build"),World.Build(Family,1));
    int32 NextPlant=3;
    for (int32 Tier=1;Tier<=3;Tier++)
    {
        const int32 Price=World.NeedFood();
        const int32 Surveys=World.NeedFindings();
        for (int32 I=0;I<Surveys;++I) VisitShore(World,Family,I);
        for (int32 I=World.Stock;I<Price;++I) ShareMeal(World,Family,NextPlant++);
        TestFalse(TEXT("Survey and food still require a delivery"),World.Build(Family,1));
        Family.Kin[Family.Active].Pos=FIndustry::Reeds(Tier-1);
        TestTrue(TEXT("Gather a fresh bundle"),World.Work(Family));
        Family.Kin[Family.Active].Pos=FIndustry::Site(Tier);
        TestTrue(TEXT("Deliver to the construction site"),World.Work(Family));
        const int32 OnHand=World.Stock;
        TestTrue(TEXT("Completed requirements unlock next project"),World.Build(Family,1));
        TestEqual(TEXT("Resources spent exactly once"),World.Stock,OnHand-Price);
        TestEqual(TEXT("Project clears the survey map"),World.Seen(),0);
        TestEqual(TEXT("Next project unlocked"),World.Level,Tier+1);
        TestEqual(TEXT("Chosen settlement tradition persists"),World.Choice,1);
    }
    TestFalse(TEXT("The pilots need a refuge to guide the people to"),World.Build(Family,1));
    Family.Kin[0].Pos=Family.Bloom(3);
    TestTrue(TEXT("Scout a refuge"),Family.StudyWings());
    TestTrue(TEXT("Observatory can launch"),World.Build(Family,1));
    TestTrue(TEXT("Flight begins at the pad"),World.Page==EChapter::Launch && World.Flight==0);
    World.Won=true;
    TestFalse(TEXT("Survey cannot launch again after completion"),World.Build(Family,1));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinLegacyTest, "Tidekin.Sim.Legacy", CampaignFlags)
bool FTidekinLegacyTest::RunTest(const FString&)
{
    FChronicle World, Other;
    FLineage Family, Membrane;
    Other.ApplyOrigin(Membrane,1);
    World.ApplyOrigin(Family,2);
    Family.Update(1.f,FVector::ZeroVector,false);
    Membrane.Update(1.f,FVector::ZeroVector,false);
    TestTrue(TEXT("Membrane conserves water"),Membrane.Water>Family.Water);
    TestTrue(TEXT("Eyespot extends perception"),Family.SenseRadius()>Membrane.SenseRadius());
    const float Before=Family.SenseRadius();
    Family.Kin[0].Pos=FVector::ZeroVector;
    World.Survey(Family);
    TestEqual(TEXT("Pond is not a bank"),World.Seen(),0);
    Family.Kin[0].Pos=FVector(2400,0,0);
    World.Tick(Family,.5f,false,Family.Breath);
    TestTrue(TEXT("Far unfamiliar territory affects fear"),World.Unknown>0);
    for (int i=0;i<8;++i) TestEqual(TEXT("Sector matches bank orientation"),World.Sector(FRotator(0,i*45,0).Vector()*1100.),i);
    VisitShore(World,Family,0);
    VisitShore(World,Family,0);
    World.Tick(Family,.5f,false,Family.Breath);
    TestEqual(TEXT("Familiar territory clears fear"),World.Unknown,0.f);
    TestEqual(TEXT("Duplicate survey blocked"),World.Findings,1);
    for (int I=1;I<8;++I) VisitShore(World,Family,I);
    TestEqual(TEXT("All eight distinct banks"),World.Seen(),8);
    TestEqual(TEXT("Witnessed skill caps at three"),World.Practice[1],3);
    for (int I=0;I<3;++I) ShareMeal(World,Family,I);
    Family.Draft=true;
    World.Trait=0;
    World.Advance(Family,1);
    TestTrue(TEXT("Survey knowledge improves sensing"),Family.SenseRadius()>Before && Family.LearnedSight==1);
    TestEqual(TEXT("Only selected ability carries over"),World.Arts[0],0);
    TestEqual(TEXT("Unfamiliar after the leap"),World.Seen(),0);
    World.Page=EChapter::Shore;
    ShareMeal(World,Family,0);
    Family.Kin[2].Health=0;
    World.Tick(Family,.1f,false,Family.Breath);
    TestEqual(TEXT("Lost student's practice is cleared"),World.Practice[0],0);
    Family.Kin[0].Health=Family.Kin[1].Health=0;
    Family.Cycle();
    TestTrue(TEXT("No survivors"),Family.Ended);
    const int32 Year=World.Year, Population=World.Total();
    World.NewKin(Family);
    TestTrue(TEXT("New family playable"),!Family.Ended && Family.Living()==3);
    TestEqual(TEXT("World date unchanged"),World.Year,Year);
    TestEqual(TEXT("New kin counted once"),World.Total(),Population-3);
    TestEqual(TEXT("Second colony"),World.Colonies,2);
    TestEqual(TEXT("Personal traditions do not transfer"),Family.LearnedSight,0);
    TestFalse(TEXT("New family has independent ancestry"),Family.Eyespot || Family.Membrane);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinSnapshotTest, "Tidekin.Sim.Snapshot", CampaignFlags)
bool FTidekinSnapshotTest::RunTest(const FString&)
{
    FCampaignScratch Scratch;
    FChronicle World;
    FLineage Family;
    TestFalse(TEXT("No preexisting slot"),World.Load(Family,Scratch.Slot));
    TestFalse(TEXT("Title screen cannot replace a game"),World.Save(Family,Scratch.Slot));
    World.ApplyOrigin(Family,2);
    Family.Cycle();
    ShareMeal(World,Family,2);
    VisitShore(World,Family,3);
    World.Arts[1]=2;
    Family.LearnedSight=2;
    const float Cooldown=Family.Plants[2].Cooldown;
    const FVector Spot=Family.Kin[1].Pos;
    if (!TestTrue(TEXT("First snapshot"),World.Save(Family,Scratch.Slot))) return false;
    Family.Water=24;
    World.Level=3;
    World.Year=1200;
    World.Choice=2;
    World.EvolvePatches(7);
    if (!TestTrue(TEXT("Second snapshot"),World.Save(Family,Scratch.Slot))) return false;
    FChronicle Restored;
    FLineage Next;
    if (!TestTrue(TEXT("Latest save loads"),Restored.Load(Next,Scratch.Slot))) return false;
    TestEqual(TEXT("Latest year"),Restored.Year,1200);
    TestEqual(TEXT("Current project"),Restored.Level,3);
    TestEqual(TEXT("Patch counts"),Restored.Total(),World.Total());
    TestEqual(TEXT("Active member"),Next.Active,1);
    TestTrue(TEXT("Exact position"),Next.Kin[1].Pos.Equals(Spot));
    TestEqual(TEXT("Food regrowth"),Next.Plants[2].Cooldown,Cooldown);
    TestEqual(TEXT("Pending growth"),Next.Meals,1);
    TestEqual(TEXT("Regional discoveries"),Restored.Seen(),1);
    TestEqual(TEXT("Learned and biological senses"),Next.SenseRadius(),Family.SenseRadius());
    TestEqual(TEXT("Water restored"),Next.Water,24.f);
    TArray<uint8> Bytes;
    if (!TestTrue(TEXT("Read test slot"),FFileHelper::LoadFileToArray(Bytes,*Scratch.File) && Bytes.Num()>4)) return false;
    Bytes.Last()^=1; // A checksum failure should recover the previous complete snapshot.
    if (!TestTrue(TEXT("Corrupt only the test slot"),FFileHelper::SaveArrayToFile(Bytes,*Scratch.File))) return false;
    TestTrue(TEXT("Backup recovery"),Restored.Load(Next,Scratch.Slot));
    TestEqual(TEXT("Previous year recovered"),Restored.Year,0);
    TestEqual(TEXT("Previous project recovered"),Restored.Level,0);
    return true;
}
#endif

#if WITH_DEV_AUTOMATION_TESTS
#include "Settlements.h"
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FOrraShoreTest,"Tidekin.Sim.Pasture",CampaignFlags)
bool FOrraShoreTest::RunTest(const FString&)
{
    FSettlement Town;
    const FVector Pad(2450,0,0);
    TestTrue(TEXT("Unbuilt land stays open"),Town.Resolve(0,Pad,50).Equals(Pad));
    TestTrue(TEXT("Launch platform solid"),FVector::Dist(Town.Resolve(4,Pad,50),Pad)>50);
    const FVector Eye=Town.Camera(4,FVector(1700,0,100),FVector(2800,0,200));
    TestTrue(TEXT("Chase camera stops in front of platform"),Eye.X<2450 && Eye.X>1700);
    FLineage Sim;
    Sim.Hunter.Pos=Sim.Herd[0].Pos+FVector(20,0,0);
    Sim.Update(.01f,FVector::ZeroVector,false);
    TestFalse(TEXT("Exposed grazer falls to Bankstalker"),Sim.Herd[0].Alive());
    TestTrue(TEXT("Predator takes time to feed"),Sim.State[0].Feeding>0);
    Sim.Herd[1].Pos=Sim.Plants.Last().Pos;
    Sim.Update(.01f,FVector::ZeroVector,false);
    TestTrue(TEXT("Grazers compete for food"),Sim.Plants.Last().Cooldown>0);
    return true;
}
#endif

