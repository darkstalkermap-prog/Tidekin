#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "HAL/FileManager.h"
#include "Terrain.h"
#include "BasinScenery.h"
#include "Misc/AutomationTest.h"
#include "Misc/Crc.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"

namespace
{
constexpr EAutomationTestFlags ExpeditionFlags=EAutomationTestFlags::EditorContext
    | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
    | EAutomationTestFlags::ProductFilter;

struct FExpeditionSlot
{
    const FString Slot=TEXT("TidekinExpedition_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    ~FExpeditionSlot()
    {
        IFileManager::Get().Delete(*Path);
        IFileManager::Get().Delete(*(Path+TEXT(".bak")));
        IFileManager::Get().Delete(*(Path+TEXT(".tmp")));
    }
};

bool SameExpeditionRunner(const FRunner& A,const FRunner& B)
{
    return A.Pos.Equals(B.Pos) && A.Health==B.Health && A.Heading==B.Heading
        && A.Pace==B.Pace && A.Stride==B.Stride;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinBloomTest,"Tidekin.Sim.WingStudy",ExpeditionFlags)
bool FTidekinBloomTest::RunTest(const FString&)
{
    FLineage F;
    TestFalse(TEXT("No study at the starting pond"),F.StudyWings());
    TestEqual(TEXT("Only reed green is available at first"),F.NextCoat(0),0);
    F.Trail=3;
    const FVector East=F.Bloom(3), West=F.Bloom(4);
    F.Kin[0].Pos=East-FVector(500,0,0);
    TestTrue(TEXT("Wings are visible before the nectar is in reach"),F.StudyWings());
    TestFalse(TEXT("Nectar requires a closer approach"),F.DrinkNectar());
    TestFalse(TEXT("A repeated sighting grants nothing"),F.StudyWings());
    TestEqual(TEXT("Studying the destination ends its trail"),F.Trail,0);
    TestEqual(TEXT("Sunstripe available"),F.NextCoat(0),1);
    TestEqual(TEXT("The unseen pattern is skipped"),F.NextCoat(1),0);
    F.Kin[0].Pos=East;
    F.Kin[1].Pos=East+FVector(420,0,0);
    F.Kin[2].Pos=East+FVector(650,0,0);
    for (auto& K:F.Kin) K.Health=70;
    F.Food=59;
    F.Breath=22;
    F.Water=19;
    F.Guard(true);
    TestFalse(TEXT("Cannot drink while bracing"),F.DrinkNectar());
    F.Guard(false);
    TestTrue(TEXT("Drink from the eastern bloom"),F.DrinkNectar());
    TestTrue(TEXT("Nectar replenishes three resources"),F.Food==80 && F.Breath==100 && F.Water==100);
    TestTrue(TEXT("Only nearby kin share healing"),F.Kin[0].Health==86 && F.Kin[1].Health==86 && F.Kin[2].Health==70);
    TestFalse(TEXT("One drink exhausts the bloom"),F.DrinkNectar());
    F.Paused=true;
    F.Update(1.f,FVector::ZeroVector,false);
    TestEqual(TEXT("Pause freezes regrowth"),F.BloomRest[0],38.f);
    F.Paused=false;
    F.Grace=50;
    auto Wait=[&](int Ticks)
    {
        for (int i=0;i<Ticks;++i) F.Update(.125f,FVector::ZeroVector,false);
    };
    Wait(8);
    F.Kin[0].Pos=West;
    F.Trail=4;
    TestTrue(TEXT("Study the western wings"),F.StudyWings());
    TestTrue(TEXT("Both regions are recorded"),(F.Discovered&24)==24 && F.Patterns==3 && F.Trail==0);
    TestTrue(TEXT("Moonfleck completes the cycle"),F.NextCoat(1)==2 && F.NextCoat(2)==0);
    TestTrue(TEXT("The western bloom has its own nectar"),F.DrinkNectar());
    TestEqual(TEXT("Nectar respects the food cap"),F.Food,100.f);
    Wait(36*8+7);
    F.Kin[0].Pos=East;
    TestFalse(TEXT("The eastern bloom is still recharging"),F.DrinkNectar());
    Wait(1);
    TestTrue(TEXT("East refills at 38 seconds"),F.DrinkNectar());
    F.Kin[0].Pos=West;
    TestFalse(TEXT("One second remains in the west"),F.DrinkNectar());
    Wait(8);
    TestTrue(TEXT("West refills on its own schedule"),F.DrinkNectar());
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinInheritedCoatTest,"Tidekin.Sim.InheritedCoats",ExpeditionFlags)
bool FTidekinInheritedCoatTest::RunTest(const FString&)
{
    // Keep anatomy, terrain and climate identical while varying coat inheritance.
    FLineage Kin[3];
    for (int Index=0;Index<3;++Index)
    {
        FLineage& F=Kin[Index];
        FChronicle S;
        S.ApplyOrigin(F,2);
        TestTrue(TEXT("The founders start without patterns"),F.Patterns==0 && F.Coat==0);
        if (Index)
        {
            F.Kin[0].Pos=F.Bloom(Index+2);
            TestTrue(TEXT("Study the intended pattern"),F.StudyWings());
            TestEqual(TEXT("A single study only offers its own coat"),F.NextCoat(0),Index);
        }
        // Attempt an unearned coat on the control family.
        S.PendingCoat=Index ? Index : 2;
        S.Trait=F.KeepForm;
        F.Draft=true;
        S.Advance(F,-1);
        TestEqual(TEXT("An immature heir cannot apply a coat"),F.Coat,0);
        F.Meals=3;
        S.Advance(F,-1);
        TestEqual(TEXT("Only a studied coat passes to the heir"),F.Coat,Index);
        TestEqual(TEXT("The pending choice is consumed"),S.PendingCoat,-1);
        TestEqual(TEXT("A new generation took over"),F.Generation,2);
        S.Page=EChapter::Shore;
        S.Climate=0;
        const float Before=F.Breath;
        F.Update(.5f,FVector::RightVector,false);
        S.Tick(F,.5f,false,Before);
    }
    const FLineage& Plain=Kin[0];
    const FLineage& Sun=Kin[1];
    const FLineage& Moon=Kin[2];
    TestTrue(TEXT("Sunstripe uses one fifth less water"),
        FMath::IsNearlyEqual(75.f-Sun.Water,.8f*(75.f-Plain.Water),.0001f));
    TestTrue(TEXT("Sunstripe costs extra food"),
        FMath::IsNearlyEqual(75.f-Sun.Food,1.08f*(75.f-Plain.Food),.0001f));
    TestEqual(TEXT("Sunstripe keeps ordinary movement"),Sun.Kin[0].Pace,Plain.Kin[0].Pace);
    TestTrue(TEXT("Moonfleck reduces movement speed"),
        FMath::IsNearlyEqual(Moon.Kin[0].Pace,.94f*Plain.Kin[0].Pace,.001f));
    TestTrue(TEXT("Moonfleck shortens hunter detection range"),
        Plain.DetectionScale==1.f && Sun.DetectionScale==1.f && Moon.DetectionScale==.78f);
    TestTrue(TEXT("Moonfleck keeps ordinary resource costs"),Moon.Water==Plain.Water && Moon.Food==Plain.Food);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinRangeSave,"Tidekin.Sim.SkySurveySnapshot",ExpeditionFlags)
bool FTidekinRangeSave::RunTest(const FString&)
{
    FExpeditionSlot Current,Old;
    FChronicle S,Restored;
    FLineage F,Loaded;
    S.ApplyOrigin(F,2);
    S.Won=true;
    S.Level=4;
    S.Stars.Scans=7;
    S.Style.Begin();
    S.Style.Draft=FReedStyle::Preset(2);
    S.Style.Finish(true);
    S.Council.Build(0,1,S.Level);
    S.Council.Build(3,2,S.Level);
    S.Council.Build(5,3,S.Level);
    S.Council.Favor=3;
    S.Council.Tick(F,S,25.8f);
    F.Plants.Last().Cooldown=45.f;
    F.Trail=6;
    F.RidgeLore=1;
    F.Kin[0].Pos=F.Destination(5);
    if (!TestTrue(TEXT("New discoveries save and load together"),S.Save(F,Current.Slot) && Restored.Load(Loaded,Current.Slot))) return false;
    TestTrue(TEXT("Settlements resume the same shift and alliance"),Restored.Council.Allied && Restored.Council.Output().Linked() &&
        FMath::IsNearlyEqual(Restored.Council.Elapsed,5.8,.001));
    TestTrue(TEXT("Ship can resume with only Rime left"),Restored.Stars.Scans==7 && Restored.Stars.Target==3 &&
        Restored.Page==EChapter::Shore && Restored.Won);
    TestTrue(TEXT("Restore shape, destination, skills, family and mountain fruit"),Loaded.RidgeLore==1 && Loaded.Trail==6 &&
        Loaded.Kin[0].Pos.Equals(F.Destination(5)) && Restored.Style.Same(S.Style) && Loaded.Plants.Last().Cooldown==45.f);
    // Reproduce a 0.7 byte stream without any later sections. Use a new GUID slot.
    F.Trail=3;
    F.Kin[0].Pos=F.Bloom(3);
    F.Coat=1;
    F.Patterns=1;
    TArray<uint8> Bytes;
    FMemoryWriter Out(Bytes);
    uint32 Version=0x544B0007;
    Out<<Version;
    S.Pack(Out,F);
    S.PackCoast(Out,F);
    S.PackEvents(Out,F);
    S.PackFrontier(Out,F);
    uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
    Out<<Check;
    TestTrue(TEXT("Load the 0.7 layout"),!Out.IsError() && FFileHelper::SaveArrayToFile(Bytes,*Old.Path) && Restored.Load(Loaded,Old.Slot));
    TestTrue(TEXT("Earlier saves start with no fabricated progress"),Loaded.Trail==3 && Loaded.Coat==1 &&
        !Loaded.RidgeLore && Restored.Style.Same(FReedStyle{}) && !Restored.Council.Staff && !Restored.Stars.Count());
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinAtlasRange,"Tidekin.Sim.MountainPass",ExpeditionFlags)
bool FTidekinAtlasRange::RunTest(const FString&)
{
    FLineage F,Base;
    for (int I:{3,4,5,6,0}) { F.NextTrail(); TestEqual(TEXT("Trail cycle"),F.Trail,I); }
    for (int X=11500;X<19100;X+=18)
        for (int Sign:{-1,1})
        {
            const FVector P(X*Sign,0,0);
            if (!BasinScenery::Resolve(P,105).Equals(P,.01))
            {
                AddError(FString::Printf(TEXT("Impassable trail at %d"),X*Sign));
                return false;
            }
        }
    for (int Y=-4200;Y<=4200;Y+=100)
    {
        const FVector Center(Terrain::RiverX(Y),Y,0);
        TestTrue(TEXT("Drink from the same shallow river at both tides"),F.Wet(Center) &&
            F.WaterAt(Center,0,1) && !F.Wet(Center+FVector(470,0,0)) && Terrain::Height(Center)<300.);
    }
    const FVector Crystals(18100,637,0);
    const FVector Pad=BasinScenery::Resolve(Crystals,60);
    TestTrue(TEXT("Snow crystals have a continuous contact surface"),
        (Crystals-Pad).Size2D()>277. && BasinScenery::Resolve(Pad,60).Equals(Pad,.01));
    const FVector Peak(18100,0,Terrain::Height(Crystals)+71.);
    TestTrue(TEXT("Zoom retracts at the snow crystal row"),
        BasinScenery::Camera(Peak,Peak+FVector(0,670,0)).Y<427.);
    const FVector Below(-14900,0,Terrain::Height({-14900,0,0})+83);
    TestTrue(TEXT("A raised boom stops before the cave ceiling"),
        BasinScenery::Camera(Below,Below+FVector(0,0,730)).Z<Below.Z+420.);
    for (int Zone:{5,6})
    {
        F.Kin[0].Pos=F.Destination(Zone);
        F.Trail=Zone;
        TestTrue(TEXT("Skill unlocks once at each landmark"),F.StudyRidge() && !F.StudyRidge() && F.Trail==0);
    }
    F.Grace=90;
    F.Kin[0]=Base.Kin[0];
    F.Water=Base.Water=90;
    F.Update(.25f,FVector::ForwardVector,false);
    Base.Update(.25f,FVector::ForwardVector,false);
    TestTrue(TEXT("Ridge gifts affect actual travel and water"),F.Kin[0].Pace>Base.Kin[0].Pace*1.07f && F.Water>Base.Water);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinMigration,"Tidekin.Sim.TideMigration",ExpeditionFlags)
bool FTidekinMigration::RunTest(const FString&)
{
    FLineage F;
    F.Grace=310;
    double MinR[4]={20000,20000,20000,20000},MaxR[4]={};
    for (int Step=0;Step<4000;++Step)
    {
        F.Water=F.Food=99;
        F.Update(.0625f,FVector::ZeroVector,false);
        int K=0;
        for (int I:{17,18,21,22})
        {
            const auto Point=F.Herd[I].Pos=BasinScenery::Resolve(F.Herd[I].Pos,56);
            MinR[K]=FMath::Min(MinR[K],Point.Size2D());
            MaxR[K]=FMath::Max(MaxR[K],Point.Size2D());
            ++K;
        }
    }
    for (int K=0;K<4;++K)
    {
        AddInfo(FString::Printf(TEXT("Seasonal route %d from %.1fm to %.1fm"),K,MinR[K]*.01,MaxR[K]*.01));
        TestTrue(TEXT("Each pass remains open across two tides"),MinR[K]<12200. && MaxR[K]>16700.);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinExpeditionSaveTest,"Tidekin.Sim.ExpeditionSnapshot",ExpeditionFlags)
bool FTidekinExpeditionSaveTest::RunTest(const FString&)
{
    FExpeditionSlot Current,Old;
    FChronicle S,Restored;
    FLineage F,Loaded;
    S.ApplyOrigin(F,1);
    if (!TestEqual(TEXT("Frontier plant layout"),F.Plants.Num(),159)) return false;
    S.Year=789;
    S.Climate=1;
    S.TimeOffset=170.f;
    S.Floods=3;
    S.Nests[1]=2;
    F.Herd[15].Health=71;
    F.State[2].Feeding=4.f;
    F.Plants[80].Cooldown=14.f;
    F.Patterns=3;
    F.Coat=2;
    F.Trail=4;
    F.BloomRest[0]=34.25f;
    F.BloomRest[1]=8.5f;
    for (int i=16;i<F.HerdSize;++i)
    {
        F.Herd[i].Pos+=FVector(i,-13*i,0);
        F.Herd[i].Heading=15+i;
        F.Herd[i].Health=83-i;
        F.Herd[i].Stride=1.25f*i;
        F.Herd[i].Pace=28+i;
        F.Grazing[i]=i*.125f;
    }
    for (int i=3;i<F.Enemies;++i)
    {
        F.Enemy(i).Pos+=FVector(20*i,12,0);
        F.Enemy(i).Heading=-11*i;
        F.Enemy(i).Health=73-i;
        F.Enemy(i).Pace=27+i;
        F.Enemy(i).Stride=1.5f*i;
        F.State[i].Flee=3.f*i;
        F.State[i].Recovery=.25f*i;
        F.State[i].Stun=.125f*i;
        F.State[i].Feeding=.75f*i;
    }
    for (int i=81;i<117;++i) F.Plants[i].Cooldown=i-80.f;
    if (!TestTrue(TEXT("Write a fresh expedition slot"),S.Save(F,Current.Slot))) return false;
    TArray<uint8> Bytes;
    if (!TestTrue(TEXT("Read the new header"),FFileHelper::LoadFileToArray(Bytes,*Current.Path) && Bytes.Num()>=4)) return false;
    {
        FMemoryReader Reader(Bytes);
        uint32 Version=0;
        Reader<<Version;
        TestEqual(TEXT("Family archive version"),Version,uint32(0x544B0011));
    }
    if (!TestTrue(TEXT("Read the expedition slot"),Restored.Load(Loaded,Current.Slot))) return false;
    TestTrue(TEXT("Patterns, coat and trail survive"),Loaded.Patterns==3 && Loaded.Coat==2 && Loaded.Trail==4);
    TestTrue(TEXT("Moonfleck in a rainy night works from the first restored frame"),FMath::IsNearlyEqual(Loaded.DetectionScale,.78f*.84f*1.15f));
    TestTrue(TEXT("Independent bloom clocks survive"),Loaded.BloomRest[0]==34.25f && Loaded.BloomRest[1]==8.5f);
    for (int i=16;i<F.HerdSize;++i)
        TestTrue(TEXT("Outer grazer and feeding timer survive"),
            SameExpeditionRunner(F.Herd[i],Loaded.Herd[i]) && Loaded.Grazing[i]==F.Grazing[i]);
    for (int i=3;i<F.Enemies;++i)
    {
        const auto& A=F.State[i];
        const auto& B=Loaded.State[i];
        TestTrue(TEXT("Outer hunter and encounter timers survive"),SameExpeditionRunner(F.Enemy(i),Loaded.Enemy(i))
            && A.Flee==B.Flee && A.Recovery==B.Recovery && A.Stun==B.Stun && A.Feeding==B.Feeding);
    }
    for (int i=81;i<117;++i)
        TestEqual(TEXT("Outer plant regrowth survives"),Loaded.Plants[i].Cooldown,F.Plants[i].Cooldown);

    // Write the exact 0.5 sections and checksum to a separate GUID slot.
    // Reuse the populated destination so stale frontier data cannot pass.
    Bytes.Reset();
    {
        FMemoryWriter Out(Bytes);
        uint32 Version=0x544B0006;
        Out<<Version;
        S.Pack(Out,F);
        S.PackCoast(Out,F);
        S.PackEvents(Out,F);
        if (!TestFalse(TEXT("Write valid 0.5 sections"),Out.IsError())) return false;
        uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
        Out<<Check;
    }
    if (!TestTrue(TEXT("Write the isolated 0.5 slot"),FFileHelper::SaveArrayToFile(Bytes,*Old.Path))) return false;
    if (!TestTrue(TEXT("Load 0.5 over the frontier family"),Restored.Load(Loaded,Old.Slot))) return false;
    TestTrue(TEXT("Existing records survive migration"),Restored.Year==789 && Restored.Floods==3
        && Restored.Nests[1]==2 && Loaded.Herd[15].Health==71 && Loaded.State[2].Feeding==4 && Loaded.Plants[80].Cooldown==14);
    TestTrue(TEXT("Migration grants no patterns, coat or trail"),Loaded.Patterns==0 && Loaded.Coat==0 && Loaded.Trail==0);
    TestTrue(TEXT("Both blooms are ready"),Loaded.BloomRest[0]==0 && Loaded.BloomRest[1]==0);
    const FLineage Fresh;
    for (int i=16;i<F.HerdSize;++i)
        TestTrue(TEXT("New grazers use their authored initial state"),
            SameExpeditionRunner(Fresh.Herd[i],Loaded.Herd[i]) && Loaded.Grazing[i]==0);
    for (int i=3;i<F.Enemies;++i)
    {
        const auto& State=Loaded.State[i];
        TestTrue(TEXT("New hunters start in their home ranges without encounter timers"),
            SameExpeditionRunner(Fresh.Enemy(i),Loaded.Enemy(i)) && State.Flee==0 && State.Recovery==0
            && State.Stun==0 && State.Feeding==0);
    }
    for (int i=81;i<117;++i)
        TestEqual(TEXT("Added plant starts ripe"),Loaded.Plants[i].Cooldown,0.f);
    return true;
}
#endif
