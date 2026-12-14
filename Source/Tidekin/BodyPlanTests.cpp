#include "BodyPlan.h"
#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/Crc.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Serialization/MemoryWriter.h"

namespace
{
constexpr auto BodyPlanFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

struct FPowerTestSlot
{
    const FString Slot=TEXT("TidekinPower_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    ~FPowerTestSlot()
    {
        IFileManager::Get().Delete(*Path);
        IFileManager::Get().Delete(*(Path+TEXT(".bak")));
        IFileManager::Get().Delete(*(Path+TEXT(".tmp")));
    }
};
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinLivingForms,"Tidekin.Sim.LivingForms",BodyPlanFlags)
bool FTidekinLivingForms::RunTest(const FString&)
{
    int32 Ranks[FLineage::TraitCount]={};
    const FBodyPlan Base(Ranks);
    const auto First=FBodyPlan::Forecast(Ranks,0);
    const auto Future=FBodyPlan::Forecast(Ranks,0,true);
    const auto Other=FBodyPlan::Forecast(Ranks,4,true);
    TestTrue(TEXT("Previewing two branches leaves the starting family intact"),
        !Base.Full() && FString(Base.Name())==TEXT("Reedrunner") && FBodyPlan(Ranks).Total==0 &&
        Future.Legs>Base.Legs && Future.Shield==Base.Shield && Other.Legs==Base.Legs && Other.Shield>Base.Shield);
    Ranks[0]=1;
    const auto Second=FBodyPlan::Forecast(Ranks,0);
    Ranks[0]=2;
    const auto Third=FBodyPlan::Forecast(Ranks,0);
    TestTrue(TEXT("Stacking limb ranks grows the legs and sails at each step"),
        First.Total==1 && !Second.Full() && Third.Full() && Third.Kind==FBodyPlan::Wind &&
        First.Legs<Second.Legs && Second.Legs<Third.Legs && Third.Legs==Future.Legs &&
        First.Sail<Second.Sail && Second.Sail<Third.Sail && Third.Sail==Future.Sail);
    Ranks[0]=3;
    const auto Capped=FBodyPlan::Forecast(Ranks,0);
    TestTrue(TEXT("A capped limb cannot add a fourth rank"),Capped.Total==3 && Capped.Legs==Third.Legs);

    Ranks[0]=Ranks[3]=1;
    const auto Mix=FBodyPlan::Forecast(Ranks,7);
    TestTrue(TEXT("Balanced inheritance combines the three systems"),
        Mix.Full() && Mix.Kind==FBodyPlan::Mixed && FString(Mix.Skill())==TEXT("Veil") &&
        Mix.Sail>Base.Sail && Mix.Ram>Base.Ram && Mix.Web>Base.Web && Ranks[7]==0);
    Ranks[7]=1;
    const auto Stone=FBodyPlan::Forecast(Ranks,1);
    const auto Tide=FBodyPlan::Forecast(Ranks,8);
    TestTrue(TEXT("Breaking a tie keeps the other inherited organs"),
        Stone.Kind==FBodyPlan::Stone && Stone.Depth>Mix.Depth && Stone.Width>Mix.Width && Stone.Web>Base.Web &&
        Tide.Kind==FBodyPlan::Tide && Tide.Gill>Mix.Gill && Tide.Ram>Base.Ram && Tide.Legs==Mix.Legs &&
        FBodyPlan(Ranks).Kind==FBodyPlan::Mixed);
    for (int32& Rank:Ranks) Rank=3;
    const auto All=FBodyPlan::Forecast(Ranks,4,true);
    TestTrue(TEXT("A fully capped family stays balanced"),All.Total==27 && All.Kind==FBodyPlan::Mixed &&
        All.Sail==1 && All.Shield==1 && All.Ram==1 && All.Web==1 && All.Gill==1);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinFamilyPowers,"Tidekin.Sim.FamilyPowers",BodyPlanFlags)
bool FTidekinFamilyPowers::RunTest(const FString&)
{
    FLineage Wind;
    Wind.Ranks[0]=2;
    TestTrue(TEXT("Two inherited ranks cannot activate a power"),!Wind.Awaken() && Wind.PowerRest==0);
    Wind.Ranks[0]=3;
    FLineage Normal=Wind;
    TestTrue(TEXT("Tailwind starts a four second burst and a 24 second cooldown"),
        Wind.Awaken() && Wind.Power==4 && Wind.PowerRest==24);
    constexpr float Dt=.125f;
    Wind.Update(Dt,FVector::ForwardVector,true);
    Normal.Update(Dt,FVector::ForwardVector,true);
    TestTrue(TEXT("Tailwind adds 35 percent to sprint pace and saves breath"),
        Normal.Kin[0].Pace>0 && FMath::IsNearlyEqual(Wind.Kin[0].Pace,Normal.Kin[0].Pace*1.35f,.01f) &&
        Wind.Breath==100 && Normal.Breath<100);
    Wind.Paused=true;
    Wind.Update(Dt,FVector::ZeroVector,false);
    TestTrue(TEXT("Pausing freezes both timers"),Wind.Power==4-Dt && Wind.PowerRest==24-Dt);
    Wind.Paused=false;
    Wind.Grace=30;
    for (int Step=1;Step<32;++Step) Wind.Update(Dt,FVector::ZeroVector,false);
    TestTrue(TEXT("Cooldown outlasts the burst"),Wind.Power==0 && Wind.PowerRest==20 && !Wind.Awaken());
    Wind.Update(Dt,FVector::ForwardVector,true);
    TestTrue(TEXT("Sprint drains breath again"),Wind.Breath<100);
    for (int Step=33;Step<192;++Step) Wind.Update(Dt,FVector::ZeroVector,false);
    TestTrue(TEXT("Tailwind is ready after 24 seconds"),Wind.PowerRest==0 && Wind.Awaken());

    FLineage Stone;
    Stone.Ranks[3]=3;
    const FVector Here=Stone.Kin[0].Pos;
    Stone.Enemy(0).Pos=Here+FVector(901,0,0);
    Stone.Enemy(1).Pos=Here+FVector(100,0,0);
    Stone.State[1].Flee=1;
    Stone.Enemy(2).Pos=Here+FVector(200,0,0);
    Stone.Enemy(2).Health=0;
    TestTrue(TEXT("No eligible hunter leaves Bellow ready"),!Stone.Awaken() && Stone.Power==0 && Stone.PowerRest==0);
    Stone.Enemy(3).Pos=Here+FVector(900,0,0);
    Stone.State[3].Hunting=true;
    Stone.State[3].Windup=.2f;
    Stone.Enemy(4).Pos=Here+FVector(-300,0,0);
    Stone.State[4].Feeding=2;
    TestTrue(TEXT("Bellow interrupts attacks and feeding through the nine metre boundary"),
        Stone.Awaken() && Stone.State[3].Stun==4 && Stone.State[4].Stun==4 && !Stone.State[3].Hunting &&
        Stone.State[3].Windup==0 && Stone.State[4].Feeding==0 && Stone.State[0].Stun==0 &&
        Stone.State[1].Stun==0 && Stone.State[2].Stun==0);

    FLineage Tide;
    Tide.Ranks[6]=Tide.Ranks[7]=Tide.Ranks[8]=1;
    Tide.Water=7;
    TestTrue(TEXT("Spring song replenishes water and masks scent for six seconds"),
        Tide.Awaken() && Tide.Water==100 && Tide.Power==6 && Tide.Grace==6);
    Tide.Water=50;
    TestTrue(TEXT("Cooldown prevents a second refill"),!Tide.Awaken() && Tide.Water==50);

    FLineage Mix;
    Mix.Ranks[0]=Mix.Ranks[1]=Mix.Ranks[6]=1;
    TestTrue(TEXT("Veil masks scent for four seconds"),Mix.Awaken() && Mix.Grace==4 && Mix.Power==4);
    Mix.Update(Dt,FVector::ForwardVector,true);
    TestTrue(TEXT("Veil allows free sprinting as grace ticks down"),Mix.Breath==100 && Mix.Grace==4-Dt);
    Mix.Meals=3;
    Mix.Draft=true;
    Mix.Commit(FLineage::KeepForm);
    TestTrue(TEXT("A new generation clears the cooldown and preserves longer grace"),
        Mix.Generation==2 && Mix.Power==0 && Mix.PowerRest==0 && Mix.Awaken() && Mix.Grace==6);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinPowerSnapshot,"Tidekin.Sim.PowerSnapshot",BodyPlanFlags)
bool FTidekinPowerSnapshot::RunTest(const FString&)
{
    FPowerTestSlot Current,Legacy;
    FChronicle Story,Loaded;
    FLineage Family,Restored;
    Story.ApplyOrigin(Family,2);
    Story.Style.Trials=5;
    Family.Ranks[0]=3;
    if (!TestTrue(TEXT("Activate before saving"),Family.Awaken())) return false;
    Family.Update(.125f,FVector::ForwardVector,true);
    if (!TestTrue(TEXT("Load an active power"),Story.Save(Family,Current.Slot) &&
        Loaded.Load(Restored,Current.Slot))) return false;
    TestTrue(TEXT("Reload resumes both timers without refreshing the ability"),
        Restored.Power==Family.Power && Restored.PowerRest==Family.PowerRest &&
        FBodyPlan(Restored.Ranks).Kind==FBodyPlan::Wind && !Restored.Awaken());
    Restored.Update(.125f,FVector::ForwardVector,true);
    TestTrue(TEXT("The restored power still works"),Restored.Power==3.75f && Restored.Breath==100);
    Loaded.NewKin(Restored);
    TestTrue(TEXT("Replacement kin start without the previous power"),Restored.Power==0 &&
        Restored.PowerRest==0 && !Restored.Awaken());

    // Sign the prior layout in a separate slot so a backup cannot hide a migration failure.
    TArray<uint8> Bytes;
    FMemoryWriter Out(Bytes);
    uint32 Version=0x544B000B;
    Out<<Version;
    Story.Pack(Out,Family); Story.PackCoast(Out,Family); Story.PackEvents(Out,Family);
    Story.PackFrontier(Out,Family); Story.PackJourney(Out,Family); Story.PackTide(Out);
    Story.PackFamily(Out); Out<<Story.Style.Trials;
    uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
    Out<<Check;
    Restored=Family;
    TestTrue(TEXT("Previous saves keep stamps and anatomy with the ability ready"),
        !Out.IsError() && FFileHelper::SaveArrayToFile(Bytes,*Legacy.Path) && Loaded.Load(Restored,Legacy.Slot) &&
        Loaded.Style.Trials==5 && Restored.Eyespot && Restored.Ranks[0]==3 &&
        Restored.Power==0 && Restored.PowerRest==0 && Restored.Awaken());
    return true;
}
#endif
