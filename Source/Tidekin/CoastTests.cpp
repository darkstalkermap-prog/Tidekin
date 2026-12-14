#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Nursery.h"
#include "Skimmers.h"
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/Crc.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Serialization/MemoryWriter.h"

namespace
{
    constexpr EAutomationTestFlags CoastFlags=EAutomationTestFlags::EditorContext
        | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
        | EAutomationTestFlags::ProductFilter;

    // Both test formats use an independent slot, never a campaign or fixture path.
    struct FCoastScratch
    {
        const FString Slot=TEXT("CoastTest_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
        const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
        ~FCoastScratch()
        {
            auto& Files=IFileManager::Get();
            Files.Delete(*Path);
            Files.Delete(*(Path+TEXT(".bak")));
            Files.Delete(*(Path+TEXT(".tmp")));
        }
    };
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FCoastNurseryTest,"Tidekin.Sim.Nursery",CoastFlags)
bool FCoastNurseryTest::RunTest(const FString&)
{
    FLineage F;
    FChronicle S;
    const FVector West=FNurserySites::Center(0);
    F.Kin[0].Pos=West+FVector(175,0,0);
    F.Kin[1].Pos=FNurserySites::Center(1);
    F.Kin[2].Pos=West+FVector(100,150,0);
    S.Stock=11;
    TestEqual(TEXT("West nest in reach"),S.NearestNest(F),0);
    TestFalse(TEXT("Must enter the nest screen"),S.Tend(F,1));
    S.Page=EChapter::Roost;
    TestFalse(TEXT("A distant nest cannot be upgraded"),S.CanTend(F,1,1));
    TestFalse(TEXT("An invalid nest is rejected"),S.CanTend(F,-1,1));
    TestFalse(TEXT("Unknown action is rejected"),S.Tend(F,99));
    TestFalse(TEXT("No rest on bare ground"),S.Tend(F,2));
    const FVector Home=F.Hunter.Pos;
    F.Hunter.Pos=West;
    TestFalse(TEXT("Nearby predator prevents construction"),S.Tend(F,1));
    F.Hunter.Pos=Home;
    F.Chasing=true;
    TestFalse(TEXT("Cannot tend while chased"),S.Tend(F,1));
    F.Chasing=false;
    TestEqual(TEXT("Rejected actions cost no stock"),S.Stock,11);
    S.Stock=1;
    TestFalse(TEXT("Insufficient stock"),S.Tend(F,1));
    S.Stock=11;
    if (!TestTrue(TEXT("Weave a cradle"),S.Tend(F,1))) return false;
    TestTrue(TEXT("Only the selected site changes"),S.Nests[0]==1 && S.Nests[1]==0 && S.Stock==9);
    TestTrue(TEXT("A successful action closes the menu"),S.Page==EChapter::Shore);
    S.Page=EChapter::Roost;
    TestFalse(TEXT("Cannot hatch a second live heir"),S.Tend(F,3));
    for (auto& K:F.Kin) K.Health=42;
    F.Food=50; F.Breath=12; F.Water=60;
    if (!TestTrue(TEXT("Rest at the woven nest"),S.Tend(F,2))) return false;
    TestTrue(TEXT("Rest heals only nearby family"),F.Kin[0].Health==82 && F.Kin[1].Health==42 && F.Kin[2].Health==82);
    TestTrue(TEXT("Cradle rest consumes fruit and water"),S.Stock==8 && F.Water==54 && F.Food==85 && F.Breath==100);
    TestTrue(TEXT("Rest skips to dusk"),S.DayTime(F)==90 && FString(S.Light(F))==TEXT("Dusk"));
    S.Page=EChapter::Roost;
    TestFalse(TEXT("Immediate rest is blocked"),S.Tend(F,2));
    TestTrue(TEXT("Build a fruit store"),S.Tend(F,1));
    S.Page=EChapter::Roost;
    TestTrue(TEXT("Add the rain catcher"),S.Tend(F,1));
    S.Page=EChapter::Roost;
    TestFalse(TEXT("The nest stops at tier three"),S.Tend(F,1));
    S.Tick(F,35.f,false,F.Breath);
    TestTrue(TEXT("Rest becomes available again"),S.Tend(F,2));
    TestTrue(TEXT("The store covers food and the catcher supplies water"),S.Stock==1 && F.Water==100 && S.DayTime(F)==180);
    F.Kin[2].Health=0; F.Meals=2; F.Nest=1;
    S.Practice[3]=2; S.Page=EChapter::Roost;
    TestTrue(TEXT("Hatch a replacement from the last fruit"),S.Tend(F,3));
    TestTrue(TEXT("A new student starts without prior training"),
        S.Stock==0 && F.Kin[2].Alive() && F.Meals==0 && F.Nest==0 && S.Practice[3]==0);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FCoastSkimmerTest,"Tidekin.Sim.SkimmerCalls",CoastFlags)
bool FCoastSkimmerTest::RunTest(const FString&)
{
    FLineage F;
    F.Kin[0].Pos=FVector(4000,0,0);
    TestFalse(TEXT("A distant bird cannot be studied"),FSkimmers::Study(F));
    TestFalse(TEXT("Ear fans begin locked"),F.Eligible(8));
    for (int Zone=0;Zone<3;++Zone)
    {
        F.Time=7.1f+Zone*29.3f;
        const FVector Bird=FSkimmers::Position(Zone,Zone+1,F.Time);
        F.Kin[0].Pos=FVector(Bird.X,Bird.Y,0);
        TestEqual(TEXT("The actual flock passes through its habitat"),F.Region(F.Kin[0].Pos),Zone);
        TestTrue(TEXT("Bird flies above the player within hearing"),Bird.Z>0 && FSkimmers::Nearest(F,F.Hearing())>=0);
        TestTrue(TEXT("First study records a new call"),FSkimmers::Study(F));
        TestFalse(TEXT("Repeat study cannot duplicate the call"),FSkimmers::Study(F));
        TestEqual(TEXT("Exactly one bit per flock"),F.Calls,(1<<(Zone+1))-1);
        TestEqual(TEXT("Three habitats required for ear fans"),F.Eligible(8),Zone==2);
    }
    const float Baseline=F.Hearing();
    F.Meals=3; F.Draft=true;
    F.Commit(8);
    TestTrue(TEXT("The ninth mutation increases hearing and preserves calls"),
        F.Ranks[8]==1 && F.Hearing()==Baseline+550 && F.Calls==7);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FCoastWitnessTest,"Tidekin.Sim.DefenseTeaching",CoastFlags)
bool FCoastWitnessTest::RunTest(const FString&)
{
    FLineage F;
    FChronicle S;
    const FVector Near=F.Kin[2].Pos;
    F.Kin[2].Pos=F.Kin[0].Pos+FVector(0,751,0);
    F.Response=EResponse::Counter;
    S.ObserveDefense(F);
    F.Kin[2].Pos=Near; F.Active=2;
    S.ObserveDefense(F);
    F.Active=0; F.Response=EResponse::Repel;
    S.ObserveDefense(F);
    TestEqual(TEXT("Remote, self-taught and unguarded events earn no lesson"),S.Practice[3],0);
    F.Response=EResponse::Guard;
    S.ObserveDefense(F);
    F.Meals=3; F.Draft=true;
    FChronicle Early=S;
    FLineage Student=F;
    Early.Advance(Student,3);
    TestEqual(TEXT("A single demonstration cannot be inherited"),Student.LearnedGuard,0);
    F.Draft=false;
    F.Guard(true); F.Response=EResponse::Repel;
    S.ObserveDefense(F);
    TestEqual(TEXT("A witnessed protected retreat counts"),S.Practice[3],2);
    F.Response=EResponse::Counter;
    S.ObserveDefense(F); S.ObserveDefense(F);
    TestEqual(TEXT("Defensive practice is capped"),S.Practice[3],3);
    F.Draft=true;
    S.Advance(F,3);
    TestTrue(TEXT("Teach the fourth skill on succession"),
        S.Arts[3]==1 && F.LearnedGuard==1 && S.Practice[3]==0 && S.Log[0]%10==4);
    TestTrue(TEXT("Inherited defense widens the timing window"),F.CounterWindow()>Student.CounterWindow());

    // Place a hunter in the final approach to the young. The same adult
    // interception at 295 ms is a normal guard before training and a counter after.
    auto Intercept=[](FLineage& Group)
    {
        Group.Hunter.Pos=Group.Kin[0].Pos+FVector(194,0,0);
        Group.Hunter.Heading=180;
        Group.State[0].Target=2;
        Group.State[0].Windup=.29f;
        Group.Guard(true);
        Group.Combat(.295f);
    };
    Intercept(Student); Intercept(F);
    TestTrue(TEXT("The trained parent counters a rush aimed at its child"),
        Student.Response==EResponse::Guard && F.Response==EResponse::Counter && F.Kin[2].Health==100);
    TestTrue(TEXT("Training lowers brace effort"),F.Breath==93 && Student.Breath==92);
    S.ObserveDefense(F);
    TestEqual(TEXT("The next student witnessed a counter"),S.Practice[3],1);
    F.Kin[2].Health=0;
    S.Tick(F,.1f,false,F.Breath);
    TestTrue(TEXT("Loss clears the student's practice but preserves adult knowledge"),
        S.Practice[3]==0 && S.Arts[3]==1 && F.LearnedGuard==1);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FCoastFeedingTest,"Tidekin.Sim.IndependentPredators",CoastFlags)
bool FCoastFeedingTest::RunTest(const FString&)
{
    FLineage F;
    FChronicle S;
    const int Before=S.Total();
    F.Herd[9].Pos=F.Enemy(1).Pos+FVector(45,0,0);
    F.Hunter.Pos=F.Kin[0].Pos+FVector(190,0,0);
    F.Update(.01f,FVector::ZeroVector,false);
    TestTrue(TEXT("The outer stalker eats a nearby grazer"),F.State[1].Catch==9 && F.State[1].Feeding>3);
    TestTrue(TEXT("Other stalkers keep pursuing"),F.State[0].Windup>0 && F.Grace<=0);
    S.NoteHunt(F,F.State[1].Catch);
    F.Update(.01f,FVector::ZeroVector,false);
    TestTrue(TEXT("Count a kill once"),F.State[1].Catch<0 && S.Total()==Before-1);
    S.Climate=1; S.Tick(F,.01f,false,F.Breath);
    TestTrue(TEXT("Rain shields the family"),F.DetectionScale<1);
    S.Climate=0; S.TimeOffset=180; S.Tick(F,.01f,false,F.Breath);
    TestTrue(TEXT("Stalkers detect at greater range at night"),F.DetectionScale>1);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FCoastSelectionTest,"Tidekin.Sim.GrazerSelection",CoastFlags)
bool FCoastSelectionTest::RunTest(const FString&)
{
    FLineage F;
    FChronicle BoldLoss,WaryLoss;
    const int Total=BoldLoss.Total();
    BoldLoss.NoteHunt(F,-1);
    BoldLoss.NoteHunt(F,F.HerdSize);
    TestEqual(TEXT("Invalid hunt indices are ignored"),BoldLoss.Total(),Total);
    for (int I=0; I<F.HerdSize; ++I)
    {
        if (F.WaryGrazer(I)) WaryLoss.NoteHunt(F,I);
        else BoldLoss.NoteHunt(F,I);
    }
    TestTrue(TEXT("Visible herd represents the founding trait ratio"),
        WaryLoss.LostWary==6 && BoldLoss.LostBold==18 && WaryLoss.LostBold==0 && BoldLoss.LostWary==0);
    TestTrue(TEXT("Each kill deducts one from a habitat"),WaryLoss.Total()==Total-6 && BoldLoss.Total()==Total-18);
    F.Meals=3; F.Draft=true;
    BoldLoss.Advance(F,-1);
    WaryLoss.EvolvePatches(F.Generation);
    TestTrue(TEXT("Heavy losses shift trait frequency by at most fifteen points"),
        BoldLoss.LastWary==25 && BoldLoss.Wary==40 && WaryLoss.LastWary==25 && WaryLoss.Wary==10);
    TestEqual(TEXT("The visible cohort uses the new frequency"),F.WaryPercent,40);
    TestTrue(TEXT("Hunts count once per selection interval"),BoldLoss.LostBold==0 && WaryLoss.LostWary==0);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FCoastPersistenceTest,"Tidekin.Sim.CoastSnapshot",CoastFlags)
bool FCoastPersistenceTest::RunTest(const FString&)
{
    FCoastScratch Earlier,Current;
    FChronicle World,Coast,Check;
    FLineage Family,Next,Restored;
    World.ApplyOrigin(Family,1);
    World.Year=2041; World.Wary=41; World.Climate=2;
    Family.Discovered=7; Family.Ranks[7]=2;
    Family.State[2].Stun=.75f;
    Family.Herd[15].Health=18;
    Family.Plants[FLineage::CoastPlants-1].Cooldown=11;
    Family.Time=237;
    TArray<uint8> Bytes;
    {
        FMemoryWriter Writer(Bytes);
        uint32 Version=0x544B0004;
        Writer<<Version;
        World.Pack(Writer,Family,false);
        uint32 Sum=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
        Writer<<Sum;
    }
    if (!TestEqual(TEXT("The 0.3 layout is unchanged"),Bytes.Num(),1560)) return false;
    IFileManager::Get().MakeDirectory(*FPaths::GetPath(Earlier.Path),true);
    if (!TestTrue(TEXT("Create an isolated 0.3 save"),FFileHelper::SaveArrayToFile(Bytes,*Earlier.Path))) return false;
    if (!TestTrue(TEXT("Read an original-format save"),Coast.Load(Next,Earlier.Slot))) return false;
    TestTrue(TEXT("Old biology, time and extended populations remain"),
        Next.Membrane && Next.Ranks[7]==2 && Next.State[2].Stun==.75f && Next.Herd[15].Health==18 &&
        Next.Plants[FLineage::CoastPlants-1].Cooldown==11 && Coast.Year==2041 && Coast.DayTime(Next)==237);
    TestTrue(TEXT("Old population initializes selection"),Coast.LastWary==41 && Next.WaryPercent==41);
    TestTrue(TEXT("No free new features on migration"),
        !Next.Eligible(8) && Next.Calls==0 && Next.LearnedGuard==0 && Coast.Nests[0]==0 && Coast.Nests[1]==0);
    Coast.Practice[3]=2; Coast.Arts[3]=1; Next.LearnedGuard=1;
    Coast.Nests[0]=3; Coast.Nests[1]=1;
    Coast.RestLock[0]=14.5f; Coast.RestLock[1]=28.f;
    Next.Calls=7; Next.Ranks[8]=2;
    Next.State[1].Feeding=2.1f;
    Coast.TimeOffset=180; Coast.LastWary=33;
    Coast.LostBold=3; Coast.LostWary=1;
    if (!TestTrue(TEXT("Save current coast data"),Coast.Save(Next,Current.Slot))) return false;
    if (!TestTrue(TEXT("Load current coast data"),Check.Load(Restored,Current.Slot))) return false;
    TestTrue(TEXT("Both sites retain independent upgrades and cooldowns"),
        Check.Nests[0]==3 && Check.Nests[1]==1 && Check.RestLock[0]==14.5f && Check.RestLock[1]==28);
    TestTrue(TEXT("Defense training survives loading"),
        Check.Practice[3]==2 && Check.Arts[3]==1 && Restored.LearnedGuard==1);
    TestEqual(TEXT("Individual feeding clock survives"),Restored.State[1].Feeding,2.1f);
    TestTrue(TEXT("Recorded calls and ear fans restored"),
        Restored.Calls==7 && Restored.Eligible(8) && Restored.Ranks[8]==2 && Restored.Hearing()==Next.Hearing());
    TestTrue(TEXT("Rest wraps at one day"),Check.TimeOffset==180 && Check.DayTime(Restored)==57);
    TestTrue(TEXT("Outstanding selection pressures survive loading"),
        Check.LostBold==3 && Check.LostWary==1 && Check.LastWary==33 && Restored.WaryPercent==41);
    return true;
}
#endif

