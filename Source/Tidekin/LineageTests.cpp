#include "Lineage.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

namespace
{
    constexpr EAutomationTestFlags TidekinSimFlags = EAutomationTestFlags::EditorContext
        | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
        | EAutomationTestFlags::ProductFilter;

    // A controlled supply of fresh fruit at the active runner's feet.
    void FeedRunner(FLineage& Sim)
    {
        Sim.Plants.Reset();
        Sim.Plants.Add({Sim.Kin[Sim.Active].Pos});
        Sim.Interact();
    }
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinFamilyTest, "Tidekin.Sim.Family", TidekinSimFlags)
bool FTidekinFamilyTest::RunTest(const FString&)
{
    FLineage Sim;
    TestEqual(TEXT("Starting family"), Sim.Living(), 3);
    Sim.Cycle();
    TestEqual(TEXT("Switch to second adult"), Sim.Active, 1);
    Sim.Cycle();
    TestEqual(TEXT("Switch to young"), Sim.Active, 2);
    Sim.Kin[1].Health = 0;
    Sim.Cycle();
    TestEqual(TEXT("Cycle wraps around"), Sim.Active, 0);
    Sim.Cycle();
    TestEqual(TEXT("Skip the lost adult"), Sim.Active, 2);

    Sim.Meals = 2;
    Sim.Kin[2].Health = 0.1f;
    Sim.Water = 0;
    Sim.Update(0.1f, FVector::ZeroVector, false);
    TestEqual(TEXT("Control passes to sole survivor"), Sim.Active, 0);
    TestFalse(TEXT("A single survivor can recover"), Sim.Ended);
    TestEqual(TEXT("Lost heir's growth is cleared"), Sim.Meals, 0);
    FeedRunner(Sim);
    TestEqual(TEXT("One fruit prepares the nest"), Sim.Living(), 1);
    FeedRunner(Sim);
    TestEqual(TEXT("Second fruit hatches the egg"), Sim.Living(), 2);
    TestFalse(TEXT("Hatchling needs its own meals"), Sim.Mature());
    TestEqual(TEXT("Nest is consumed"), Sim.Nest, 0);

    for (FRunner& Runner : Sim.Kin)
        if (Runner.Alive()) Runner.Health = 0.1f;
    Sim.Food = 0;
    Sim.Update(0.1f, FVector::ZeroVector, false);
    TestTrue(TEXT("Final death ends the lineage"), Sim.Ended);
    TestEqual(TEXT("No survivors"), Sim.Living(), 0);
    const float TimeAtExtinction = Sim.Time;
    FeedRunner(Sim);
    Sim.Update(1.f, FVector::ForwardVector, true);
    TestEqual(TEXT("Extinction stops time"), Sim.Time, TimeAtExtinction);
    TestEqual(TEXT("No interaction after extinction"), Sim.Food, 0.f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinForageTest, "Tidekin.Sim.Forage", TidekinSimFlags)
bool FTidekinForageTest::RunTest(const FString&)
{
    FLineage Sim;
    const FVector Origin = Sim.Kin[0].Pos;
    Sim.Plants.Reset();
    Sim.Plants.Add({Origin + FVector(135, 0, 0)});
    Sim.Plants.Add({Origin + FVector(35, 0, 0)});
    Sim.Food = 42;
    Sim.Kin[2].Pos = Origin + FVector(550, 0, 0);
    TestEqual(TEXT("Prefer nearest ripe fruit"), Sim.Nearby(), 1);
    Sim.Interact();
    TestEqual(TEXT("Eating restores food"), Sim.Food, 73.f);
    TestEqual(TEXT("Distant heir misses shared meal"), Sim.Meals, 0);
    TestEqual(TEXT("Ignore harvested fruit"), Sim.Nearby(), 0);
    Sim.Kin[2].Pos = Origin + FVector(150, 0, 0);
    Sim.Interact();
    Sim.Interact();
    TestEqual(TEXT("Only one shared meal"), Sim.Meals, 1);
    TestEqual(TEXT("Food is capped"), Sim.Food, 100.f);
    TestEqual(TEXT("All fruit harvested"), Sim.Nearby(), int32(INDEX_NONE));

    Sim.Grace = 60;
    for (int32 I = 0; I < 180; ++I) Sim.Update(0.25f, FVector::ZeroVector, false);
    TestEqual(TEXT("Fruit regrows"), Sim.Nearby(), 1);
    Sim.Kin[0].Pos = FVector::ZeroVector;
    Sim.Interact();
    TestEqual(TEXT("Pond restores water"), Sim.Water, 100.f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinInheritanceTest, "Tidekin.Sim.Inheritance", TidekinSimFlags)
bool FTidekinInheritanceTest::RunTest(const FString&)
{
    FLineage Sim;
    const FVector HeirPos = Sim.Kin[2].Pos;
    const float InitialSpeed = Sim.Speed();
    const float InitialSenses = Sim.SenseRadius();
    const float HatchlingSize = Sim.Scale(2);
    FeedRunner(Sim);
    FeedRunner(Sim);
    TestFalse(TEXT("Two shared meals are insufficient"), Sim.Mature());
    FeedRunner(Sim);
    TestTrue(TEXT("Three shared meals raise the heir"), Sim.Mature());
    TestEqual(TEXT("Heir reaches adult size"), Sim.Scale(2), 1.f);
    Sim.Commit(0);
    TestEqual(TEXT("No commitment outside a draft"), Sim.Generation, 1);
    Sim.Draft = true;
    Sim.Commit(FLineage::TraitCount);
    TestTrue(TEXT("Invalid choice leaves draft open"), Sim.Draft);
    Sim.Commit(0);
    TestEqual(TEXT("One leap"), Sim.Generation, 2);
    TestEqual(TEXT("Heir becomes leader"), Sim.Kin[Sim.Active].Pos, HeirPos);
    TestEqual(TEXT("New family"), Sim.Living(), 3);
    TestEqual(TEXT("Fresh hatchling"), Sim.Scale(2), HatchlingSize);
    TestTrue(TEXT("Long legs increase speed"), Sim.Speed() > InitialSpeed);
    TestTrue(TEXT("Brief safety after leap"), Sim.Grace > 0);
    TestFalse(TEXT("Draft closes on commitment"), Sim.Draft);

    const float LongLegSpeed = Sim.Speed();
    for (int32 Option : {1, 2, 2, 2, 2})
    {
        Sim.Meals = 3;
        Sim.Draft = true;
        Sim.Commit(Option);
    }
    TestEqual(TEXT("Earlier trait persists"), Sim.Ranks[0], 1);
    TestTrue(TEXT("Gut imposes a speed cost"), Sim.Speed() < LongLegSpeed);
    TestTrue(TEXT("Eyes extend perception"), Sim.SenseRadius() > InitialSenses);
    TestEqual(TEXT("Anatomical rank cap"), Sim.Ranks[2], 3);
    TestEqual(TEXT("At the cap, generations still turn"), Sim.Generation, 7);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHunterTest, "Tidekin.Sim.Predator", TidekinSimFlags)
bool FTidekinHunterTest::RunTest(const FString&)
{
    FLineage Sim;
    Sim.Hunter.Pos = Sim.Kin[1].Pos;
    Sim.Update(0.01f, FVector::ZeroVector, false);
    TestTrue(TEXT("Hunter warns before biting"),Sim.State[0].Windup>0 && Sim.Kin[1].Health==100.f);
    for (int i=0;i<42;++i) Sim.Update(.01f,FVector::ZeroVector,false);
    TestEqual(TEXT("Hunter bites nearest relative"), FMath::FloorToInt(Sim.Kin[1].Health), 64);
    TestEqual(TEXT("Leader remains unhurt"), Sim.Kin[0].Health, 100.f);
    Sim.Update(0.01f, FVector::ZeroVector, false);
    TestEqual(TEXT("Bite cooldown protects family"), FMath::FloorToInt(Sim.Kin[1].Health), 64);

    Sim.Grace = 0;
    Sim.Hunter.Pos = Sim.Kin[0].Pos + FVector(710, 0, 0);
    Sim.Update(0.01f, FVector::ZeroVector, false);
    TestTrue(TEXT("Hunter detects prey on land"), Sim.Chasing);
    Sim.Hunter.Pos = Sim.Kin[0].Pos + FVector(1300, 0, 0);
    Sim.Update(0.01f, FVector::ZeroVector, false);
    TestTrue(TEXT("Hunter pursues beyond detection range"), Sim.Chasing);
    for (FRunner& Runner : Sim.Kin) Runner.Pos = FVector::ZeroVector;
    Sim.Hunter.Pos = FVector::ZeroVector;
    Sim.Update(0.01f, FVector::ZeroVector, false);
    TestFalse(TEXT("Shallows end pursuit"), Sim.Chasing);
    TestEqual(TEXT("Safe from bites in shallows"), Sim.Kin[0].Health, 100.f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinMovementTest, "Tidekin.Sim.Movement", TidekinSimFlags)
bool FTidekinMovementTest::RunTest(const FString&)
{
    FLineage Sim;
    FLineage Switch;
    Switch.Cycle();
    double Minimum=1000;
    for (int i=0;i<180;++i)
    {
        Switch.Update(1.f/60.f,FVector::ZeroVector,false);
        Minimum=FMath::Min(Minimum,FVector::Dist(Switch.Kin[0].Pos,Switch.Kin[1].Pos));
    }
    TestTrue(TEXT("An adult walks around the new leader after switching"),Minimum>=129.9);
    TestTrue(TEXT("The family settles into formation"),Switch.Kin[0].Pace<2 && Switch.Kin[2].Pace<2);
    const FVector Diagonal(1, 1, 0);
    Sim.Paused = true;
    Sim.Update(1.f, Diagonal, true);
    FeedRunner(Sim);
    TestEqual(TEXT("Pause freezes simulation"), Sim.Time, 0.f);
    TestEqual(TEXT("Pause blocks feeding"), Sim.Meals, 0);
    Sim.Paused = false;
    Sim.Update(0.1f, Diagonal, false);
    TestEqual(TEXT("Diagonal movement is normalized"), Sim.Kin[0].Pace, Sim.Speed());
    Sim.Update(0.1f, Diagonal, true);
    TestTrue(TEXT("Sprint increases pace"), Sim.Kin[0].Pace > Sim.Speed());
    const float AfterSprint = Sim.Breath;
    TestTrue(TEXT("Sprint costs breath"), AfterSprint < 100);
    Sim.Update(0.1f, FVector::ZeroVector, false);
    TestTrue(TEXT("Rest restores breath"), Sim.Breath > AfterSprint);
    Sim.Kin[0].Pos = FVector(FLineage::Radius-1, 0, 0);
    Sim.Update(0.1f, FVector::ForwardVector, true);
    TestEqual(TEXT("Leader stays in the basin"), Sim.Kin[0].Pos.Size(), FLineage::Radius);
    return true;
}
#endif
