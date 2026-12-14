#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BasinScenery.h"
#include "Settlements.h"
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/Crc.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Serialization/MemoryWriter.h"

namespace
{
    constexpr EAutomationTestFlags EncounterFlags = EAutomationTestFlags::EditorContext
        | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
        | EAutomationTestFlags::ProductFilter;

    // Fixtures and the player's own save are never write targets.
    struct FEncounterSlot
    {
        FString Slot=TEXT("TidekinEncounter_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
        FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));

        ~FEncounterSlot()
        {
            auto& Files=IFileManager::Get();
            Files.Delete(*Path);
            Files.Delete(*(Path+TEXT(".tmp")));
            Files.Delete(*(Path+TEXT(".bak")));
        }
    };

    void Approach(FLineage& Sim)
    {
        Sim.Hunter.Pos=Sim.Kin[0].Pos+FVector(137,0,0);
        Sim.Combat(.02f);
    }
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTerrainTest,"Tidekin.Sim.Terrain",EncounterFlags)
bool FTidekinTerrainTest::RunTest(const FString&)
{
    using namespace BasinScenery;
    const FVector Pillar(6690,981,17), Start(5500,981,90), End(7000,981,180);
    const FVector Resolved=Resolve(Pillar,52);
    TestTrue(TEXT("An animal exactly at the east pillar center exits its footprint"),
        FVector::Dist2D(Resolved,Pillar)>=682 && !Resolved.ContainsNaN());
    TestEqual(TEXT("Terrain keeps the animal's height"),Resolved.Z,17.);
    TestTrue(TEXT("A second contact does not jitter"),Resolve(Resolved,52).Equals(Resolved,.01));
    TestTrue(TEXT("The passage under the arch stays open"),
        Resolve(FVector(6690,0,0),52).Equals(FVector(6690,0,0)));
    TestTrue(TEXT("Outer terrain ends at the simulation radius"),
        FMath::IsNearlyEqual(Resolve(FVector(FLineage::Radius+2500.,0,5),52).Size2D(),FLineage::Radius,.01));
    const FVector View=Camera(Start,End);
    TestTrue(TEXT("Camera retracts before the pillar"),View.X>Start.X && View.X<Pillar.X-630);
    TestTrue(TEXT("Camera remains on the orbit arm"),
        (View-Start).GetSafeNormal().Equals((End-Start).GetSafeNormal(),.001));
    const FVector High(0,0,4000);
    TestTrue(TEXT("An aerial view clears the top"),Camera(Start+High,End+High).Equals(End+High));
    const FVector Tree(-945,5870,0);
    TestTrue(TEXT("Rustwood trunk has a footprint"),FVector::Dist2D(Tree,Resolve(Tree,40))>200);
    const FVector Rib=FVector(0,-8130,0)+FRotator(0,-7,0).Vector()*(440*1.9);
    TestTrue(TEXT("Glass Fen stone feet block travel"),FVector::Dist2D(Rib,Resolve(Rib,40))>225);
    for (const FVector& Water : {FVector::ZeroVector,FVector(0,-6600,0),
                                FVector(-2380,-6110,0),FVector(2460,-6850,0)})
    {
        TestTrue(TEXT("The basin and mineral pools are water"),FLineage::WaterAt(Water));
        FLineage Sim;
        Sim.Plants.Reset();
        Sim.Kin[0].Pos=Water;
        Sim.Water=20;
        Sim.Interact();
        TestEqual(TEXT("Drinking refills water"),Sim.Water,100.f);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStrikeTest,"Tidekin.Sim.Strike",EncounterFlags)
bool FTidekinStrikeTest::RunTest(const FString&)
{
    FLineage Sim;
    Sim.Hunter.Pos=Sim.Kin[0].Pos+FVector(137,0,0);
    Sim.Ranks[3]=1;
    TestEqual(TEXT("Broad jaws improve damage"),Sim.BitePower(),36.f);
    TestEqual(TEXT("Broad jaws add breath cost"),Sim.BiteCost(),18.f);
    TestTrue(TEXT("Start a bite"),Sim.Strike());
    TestFalse(TEXT("Cannot queue overlapping bites"),Sim.Strike());
    TestEqual(TEXT("Only one cost applied"),Sim.Breath,82.f);
    Sim.Combat(.18f);
    TestEqual(TEXT("Windup does no damage"),Sim.Hunter.Health,100.f);
    Sim.Combat(.09f);
    TestTrue(TEXT("Strike reaches its target"),Sim.Response==EResponse::Hit && Sim.Responding==0);
    TestEqual(TEXT("Damage uses inherited jaw strength"),Sim.Hunter.Health,64.f);
    Sim.Combat(.08f);
    TestEqual(TEXT("An animation can hit only once"),Sim.Hunter.Health,64.f);

    FLineage Miss;
    Miss.Strike();
    Miss.Combat(.26f);
    TestTrue(TEXT("Out of reach is a miss"),Miss.Response==EResponse::Miss);
    FLineage Weak;
    Weak.Breath=Weak.BiteCost()-1;
    TestFalse(TEXT("Too tired to strike"),Weak.Strike());
    Weak.Breath=100;
    Weak.Paused=true;
    TestFalse(TEXT("Pause blocks attack"),Weak.Strike());
    TestFalse(TEXT("Pause blocks dodge"),Weak.Evade(FVector::ForwardVector));

    FLineage Victory;
    Victory.Hunter.Pos=Victory.Kin[0].Pos+FVector(137,0,0);
    Victory.Hunter.Health=10;
    Victory.Strike();
    Victory.Combat(.26f);
    TestTrue(TEXT("A lethal bite kills the hunter and preserves victory credit"),
        Victory.Response==EResponse::Repel && Victory.Hunter.Health==0 && Victory.Repelled==1);
    TestEqual(TEXT("A dead hunter cannot be targeted"),Victory.NearestThreat(),-1);
    TestTrue(TEXT("A kill feeds the family and partly refunds bite effort"),
        Victory.Food==92 && Victory.Breath==98 && Victory.Notice.Contains(TEXT("killed")));
    TestTrue(TEXT("The collapse has no attack or flight timer"),
        Victory.Hunter.Fall>0 && !Victory.State[0].Hunting && Victory.State[0].Flee==0);
    for (int I=0;I<400;++I) Victory.Combat(.1f);
    TestTrue(TEXT("The old flee timeout cannot resurrect the hunter"),
        Victory.Hunter.Fall==0 && !Victory.Hunter.Alive() && Victory.HuntersKilled()==1);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinLethalCounter,"Tidekin.Sim.LethalCounter",EncounterFlags)
bool FTidekinLethalCounter::RunTest(const FString&)
{
    FLineage F;
    F.Hunter.Health=18;
    F.Food=90;
    Approach(F);
    F.Combat(.21f);
    F.Guard(true);
    F.Combat(.21f);
    TestTrue(TEXT("A timed counter can end the attack at exactly zero HP"),
        F.Hunter.Health==0 && F.Counters==1 && F.Repelled==1 && F.Response==EResponse::Repel);
    TestTrue(TEXT("No lingering attack, chase or prey"),
        !F.Chasing && !F.State[0].Hunting && F.State[0].Windup==0 && F.State[0].Target<0 &&
        F.State[0].Catch<0 && F.Hunter.Pace==0 && F.Kin[0].Health==100);
    TestTrue(TEXT("Counter rewards are capped"),F.Food==100 && F.Breath==100);
    F.Food=30;
    F.Contact(0,EResponse::Hit);
    TestTrue(TEXT("Further contact cannot claim a second reward"),F.Food==30 && F.Repelled==1);
    F.Hunter.Pos=F.Kin[0].Pos;
    FSettlement Town;
    F.ResolveBodies(Town,0,0.f);
    TestTrue(TEXT("A fallen predator has no collision footprint"),F.Hunter.Pos.Equals(F.Kin[0].Pos,.01));
    F.Enemy(1).Pos=F.Kin[0].Pos+FVector(180,0,0);
    TestEqual(TEXT("Targeting chooses the living animal beyond the body"),F.NearestThreat(),1);
    F.Hunter.Pos=F.Herd[0].Pos+FVector(100,0,0);
    F.Grazing[0]=3;
    F.Update(.02f,FVector::ZeroVector,false);
    TestTrue(TEXT("Shellbacks ignore the dead hunter and remain safe"),
        F.Herd[0].Alive() && F.Grazing[0]>2.f && F.Herd[0].Pace==0);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHunterSuccession,"Tidekin.Sim.HunterSuccession",EncounterFlags)
bool FTidekinHunterSuccession::RunTest(const FString&)
{
    FEncounterSlot Temp;
    FChronicle Story,Restored;
    FLineage F,Next;
    Story.ApplyOrigin(F,1);
    for (int I=0;I<F.Enemies;++I)
    {
        F.Enemy(I).Health=1;
        F.Contact(I,EResponse::Hit);
    }
    if (!TestTrue(TEXT("Save all cleared territories"),Story.Save(F,Temp.Slot))) return false;
    if (!TestTrue(TEXT("Load all cleared territories"),Restored.Load(Next,Temp.Slot))) return false;
    Next.Update(.02f,FVector::ZeroVector,false);
    TestTrue(TEXT("No stalkers return or replay their falls on load"),
        Next.HuntersKilled()==F.Enemies && Next.NearestThreat(40000)==INDEX_NONE &&
        Next.Hunter.Fall==0 && !Next.Chasing && Next.Repelled==F.Enemies);
    Next.Draft=true;
    Next.Meals=3;
    Next.Kin[2].Pos=F.Outliers[1].Pos;
    Next.Commit(FLineage::KeepForm);
    TestTrue(TEXT("Newcomers arrive with the next heir and lifetime history remains"),
        Next.Generation==2 && Next.HuntersKilled()==0 && Next.Repelled==F.Enemies);
    for (int I=0;I<Next.Enemies;++I)
        TestTrue(TEXT("Fresh encounters begin away from the family"),
            Next.Enemy(I).Health==100 && Next.State[I].Target<0 &&
            FVector::Dist2D(Next.Enemy(I).Pos,Next.Kin[0].Pos)>1000.);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinBraceTest,"Tidekin.Sim.BraceDodge",EncounterFlags)
bool FTidekinBraceTest::RunTest(const FString&)
{
    FLineage Timed;
    Approach(Timed);
    TestTrue(TEXT("Visible windup targets the leader"),Timed.State[0].Windup>0 && Timed.State[0].Target==0);
    Timed.Combat(.21f);
    Timed.Guard(true);
    Timed.Combat(.21f);
    TestTrue(TEXT("A late brace counters the rush"),
        Timed.Response==EResponse::Counter && Timed.Counters==1 && Timed.Defenses==1);
    TestTrue(TEXT("Counter interrupts pursuit"),Timed.State[0].Stun>1.f);
    TestEqual(TEXT("Timed brace avoids injury"),Timed.Kin[0].Health,100.f);
    TestEqual(TEXT("Counter damages the attacker"),Timed.Hunter.Health,82.f);
    Timed.Cycle();
    TestFalse(TEXT("Guard is released on switch"),Timed.Guarding);

    FLineage Protect;
    Protect.Hunter.Pos=Protect.Kin[0].Pos+FVector(185,0,0);
    Protect.Kin[2].Pos=Protect.Hunter.Pos+FVector(0,133,0);
    Protect.Combat(.01f);
    TestTrue(TEXT("The stalker chooses the nearer heir"),Protect.State[0].Target==2);
    Protect.Combat(.21f);
    Protect.Guard(true);
    Protect.Combat(.20f);
    TestTrue(TEXT("An adult intercepts a bite directed at the heir"),
        Protect.Kin[2].Health==100 && Protect.Counters==1 && Protect.State[0].Target==0);

    FLineage Held;
    Approach(Held);
    Held.Guard(true);
    Held.Combat(.21f);
    Held.Combat(.21f);
    TestTrue(TEXT("Holding guard mitigates without countering"),
        Held.Response==EResponse::Guard && Held.Defenses==1 && Held.Counters==0);
    TestEqual(TEXT("A held guard has a small health cost"),Held.Kin[0].Health,94.f);
    FLineage Armored;
    Armored.Ranks[4]=2;
    Approach(Armored);
    Armored.Combat(.41f);
    TestTrue(TEXT("Plates reduce a direct injury"),FMath::IsNearlyEqual(Armored.Kin[0].Health,74.8f,.001f));

    FLineage Roll;
    Approach(Roll);
    Roll.Combat(.34f);
    const FVector Start=Roll.Kin[0].Pos;
    TestTrue(TEXT("Dodge accepts lateral input"),Roll.Evade(FVector::RightVector));
    TestFalse(TEXT("Cooldown blocks repeated dodge"),Roll.Evade(FVector::RightVector));
    Roll.Update(.08f,FVector::ZeroVector,false);
    TestTrue(TEXT("Active dodge avoids contact while in reach"),
        Roll.Response==EResponse::Evade && Roll.Kin[0].Health==100.f);
    for (int I=0; I<3; ++I) Roll.Update(.08f,FVector::ZeroVector,false);
    TestTrue(TEXT("Sidestep completes its measured arc"),
        (Roll.Kin[0].Pos-Start).Equals(FVector(0,205,0),.1));
    TestFalse(TEXT("Landing still has a cooldown"),Roll.Evade(FVector::RightVector));
    FLineage Spring;
    Spring.Ranks[5]=2;
    TestTrue(TEXT("Tendons reduce the exertion cost"),Spring.DodgeCost()<Roll.DodgeCost());
    Spring.Evade(FVector::RightVector);
    for (int I=0; I<16; ++I) Spring.Update(.02f,FVector::ZeroVector,false);
    TestTrue(TEXT("Longer dodge integrates at a different frame rate"),
        (Spring.Kin[0].Pos-Start).Equals(FVector(0,269,0),.1));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinAdaptationTest,"Tidekin.Sim.Adaptation",EncounterFlags)
bool FTidekinAdaptationTest::RunTest(const FString&)
{
    FChronicle Story;
    FLineage Family;
    Story.ApplyOrigin(Family,2);
    TestFalse(TEXT("Sap glands require a Rustwood survey"),Family.Eligible(6));
    TestFalse(TEXT("Webbing requires a Glass Fen survey"),Family.Eligible(7));
    Family.Meals=3;
    Family.Draft=true;
    Story.Trait=6;
    Story.Advance(Family,-1);
    TestEqual(TEXT("A locked trait cannot spend a generation"),Family.Generation,1);
    TestTrue(TEXT("Locked choice leaves the draft open"),Family.Draft);
    Family.Draft=false;
    Family.Kin[0].Pos=FVector(0,5600,0);
    Story.Survey(Family);
    Story.Survey(Family);
    TestTrue(TEXT("Rustwood unlocks glands only"),Family.Eligible(6) && !Family.Eligible(7));
    TestEqual(TEXT("Surveying twice gives one finding"),Story.Findings,1);
    Family.Kin[0].Pos=FVector(0,-5170,0);
    Story.Survey(Family);
    TestTrue(TEXT("Glass Fen unlocks webbed toes"),Family.Eligible(7));
    Family.Draft=true;
    Story.Advance(Family,-1);
    TestEqual(TEXT("Inherited sap adaptation"),Family.Ranks[6],1);
    TestTrue(TEXT("Habitat memory survives a new cohort"),Family.Eligible(6) && Family.Eligible(7));
    Family.Kin[0].Health=61;
    Family.Kin[0].Pos=Family.Plants[0].Pos;
    Family.Interact();
    TestEqual(TEXT("Sap glands heal the feeding adult"),Family.Kin[0].Health,69.f);
    FLineage Webbed, Plain;
    Webbed.Ranks[7]=1;
    Webbed.Update(.05f,FVector::ForwardVector,false);
    Plain.Update(.05f,FVector::ForwardVector,false);
    TestTrue(TEXT("Webbing slows travel on dry land"),Webbed.Kin[0].Pace<Plain.Kin[0].Pace);
    Webbed.Kin[0].Pos=Plain.Kin[0].Pos=FVector(0,-6600,0);
    Webbed.Update(.05f,FVector::ForwardVector,false);
    Plain.Update(.05f,FVector::ForwardVector,false);
    TestTrue(TEXT("Webbing improves wading"),Webbed.Kin[0].Pace>Plain.Kin[0].Pace);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinSnapshot03Test,"Tidekin.Sim.Snapshot03",EncounterFlags)
bool FTidekinSnapshot03Test::RunTest(const FString&)
{
    FEncounterSlot Temp;
    FChronicle World,Restored;
    FLineage Sim,Next;
    World.ApplyOrigin(Sim,1);
    Sim.Discovered=7;
    Sim.Counters=3;
    Sim.Defenses=6;
    Sim.Repelled=4;
    Sim.Kin[0].Pos=FVector(631,-5170,0);
    Sim.Outliers[1].Pos=FVector(-173,-8030,0);
    Sim.Outliers[1].Health=42;
    Sim.State[0].Stun=.7f;
    Sim.State[1].Recovery=.38f;
    Sim.State[2].Flee=13;
    Sim.Herd[15].Health=57;
    Sim.Grazing[15]=3.5f;
    Sim.Plants.Last().Cooldown=15;
    for (int I=0; I<Sim.TraitCount; ++I) Sim.Ranks[I]=1+I%3;
    if (!TestTrue(TEXT("Save expanded family"),World.Save(Sim,Temp.Slot))) return false;
    if (!TestTrue(TEXT("Restore expanded family"),Restored.Load(Next,Temp.Slot))) return false;
    TestEqual(TEXT("Outer habitat position"),Next.Kin[0].Pos,Sim.Kin[0].Pos);
    TestEqual(TEXT("Added predator location"),Next.Outliers[1].Pos,Sim.Outliers[1].Pos);
    TestEqual(TEXT("Added predator health"),Next.Outliers[1].Health,42.f);
    TestEqual(TEXT("All surveyed regions"),Next.Discovered,7);
    TestTrue(TEXT("Combat history"),Next.Counters==3 && Next.Defenses==6 && Next.Repelled==4);
    TestTrue(TEXT("Encounter timers"),
        Next.State[0].Stun==.7f && Next.State[1].Recovery==.38f && Next.State[2].Flee==13.f);
    TestTrue(TEXT("Expanded grazer state"),Next.Herd[15].Health==57 && Next.Grazing[15]==3.5f);
    TestEqual(TEXT("Food in the last patch regrows"),Next.Plants.Last().Cooldown,15.f);
    for (int I=0; I<Sim.TraitCount; ++I)
        TestEqual(TEXT("All anatomical ranks reload"),Next.Ranks[I],Sim.Ranks[I]);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinMigration02Test,"Tidekin.Sim.Migration02",EncounterFlags)
bool FTidekinMigration02Test::RunTest(const FString&)
{
    FEncounterSlot Old,Converted;
    FChronicle World,Restored;
    FLineage Source,Loaded;
    World.ApplyOrigin(Source,2);
    World.Year=915;
    World.Level=2;
    World.Arts[1]=2;
    Source.Active=1;
    Source.Generation=7;
    Source.Ranks[2]=2;
    Source.Herd[7].Health=43;
    Source.Plants[26].Cooldown=21;

    // Exercise migration on clean machines as well as against a real 0.2 fixture.
    TArray<uint8> Bytes;
    {
        FMemoryWriter Writer(Bytes);
        uint32 Version=0x544B0003;
        Writer<<Version;
        World.Pack(Writer,Source,true);
        uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
        Writer<<Check;
    }
    if (!TestEqual(TEXT("0.2 snapshot matches original byte layout"),Bytes.Num(),840)) return false;
    IFileManager::Get().MakeDirectory(*FPaths::GetPath(Old.Path),true);
    if (!TestTrue(TEXT("Create temporary old save"),FFileHelper::SaveArrayToFile(Bytes,*Old.Path))) return false;
    if (!TestTrue(TEXT("Import old save"),Restored.Load(Loaded,Old.Slot))) return false;
    TestTrue(TEXT("World and family history restored"),
        Restored.Level==2 && Restored.Year==915 && Loaded.Active==1 && Loaded.Generation==7);
    TestTrue(TEXT("Old trait and teaching restored"),
        Loaded.Eyespot && Loaded.Ranks[2]==2 && Loaded.LearnedSight==2);
    TestTrue(TEXT("Existing herds and patches restored"),
        Loaded.Herd[7].Health==43 && Loaded.Plants[26].Cooldown==21);
    TestTrue(TEXT("New world slots start healthy"),
        Loaded.Herd[15].Health==100 && Loaded.Plants.Last().Cooldown==0 && Loaded.Outliers[1].Alive());
    TestTrue(TEXT("New encounters start undiscovered"),Loaded.Discovered==1 && Loaded.Repelled==0);
    for (int I=3; I<Loaded.TraitCount; ++I)
        TestEqual(TEXT("Migration does not award new traits"),Loaded.Ranks[I],0);
    const FString Original=FPaths::ProjectSavedDir()/TEXT("SaveGames/LegacyTest.sav");
    if (IFileManager::Get().FileExists(*Original))
    {
        if (!TestTrue(TEXT("Load captured 0.2 fixture"),Restored.Load(Loaded,TEXT("LegacyTest")))) return false;
        TestTrue(TEXT("Captured family gains outer habitats"),Loaded.Plants.Num()>27 && Loaded.Discovered==1);
        AddInfo(TEXT("Exercised LegacyTest.sav without modifying the file."));
    }
    const int32 Year=Restored.Year;
    const FVector Member=Loaded.Kin[Loaded.Active].Pos;
    Loaded.Ranks[4]=1;
    if (!TestTrue(TEXT("Write migrated save to independent slot"),Restored.Save(Loaded,Converted.Slot))) return false;
    FChronicle Again;
    FLineage Second;
    if (!TestTrue(TEXT("Reload migrated save"),Again.Load(Second,Converted.Slot))) return false;
    TestTrue(TEXT("Old history and new trait survive conversion"),
        Again.Year==Year && Second.Kin[Second.Active].Pos.Equals(Member) && Second.Ranks[4]==1);
    return true;
}
#endif

