#include "Lineage.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BasinScenery.h"
#include "Nursery.h"
#include "Settlements.h"
#include "Misc/AutomationTest.h"

namespace
{
    constexpr EAutomationTestFlags SpacingFlags=EAutomationTestFlags::EditorContext |
        EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext |
        EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinBodyClearance,"Tidekin.Sim.BodyClearance",SpacingFlags)
bool FTidekinBodyClearance::RunTest(const FString&)
{
    FLineage F;
    FSettlement Town;
    const FVector Home=F.Kin[0].Pos;
    F.Kin[1].Pos=Home+FVector(154,0,0);
    F.Kin[1].Heading=180;
    F.Herd[0].Pos=F.Herd[1].Pos=FVector(2800,0,0);
    F.ResolveBodies(Town,0,0);
    TestTrue(TEXT("Approaching adults keep their snouts apart without displacing the player"),
        F.Kin[0].Pos.Equals(Home) && F.Kin[1].Pos.X>=Home.X+171.95);
    TestTrue(TEXT("Two grazers arriving at exactly the same fruit separate"),
        FVector::Dist2D(F.Herd[0].Pos,F.Herd[1].Pos)>77.9);
    F.Kin[1].Heading=0;
    const FVector Alongside=Home+FVector(0,110,0);
    F.Kin[1].Pos=Alongside;
    F.ResolveBodies(Town,0,0);
    TestTrue(TEXT("Side by side needs less room than face to face"),F.Kin[1].Pos.Equals(Alongside,.01));

    F.Kin[1].Pos=Home+FVector(139,0,0);
    F.Kin[1].Heading=180;
    F.Grace=12;
    for (int I=0;I<45;++I)
    {
        const float Dt=1.f/60;
        F.Update(Dt,FVector::ForwardVector,true);
        F.ResolveBodies(Town,0,Dt);
        if (FVector::Dist2D(F.Kin[0].Pos,F.Kin[1].Pos)<103.8)
        {
            AddError(TEXT("The lead passed through the adult on a sudden reversal"));
            return false;
        }
    }
    TestTrue(TEXT("Companions cannot block forward input"),F.Kin[0].Pos.X>Home.X+400);

    FLineage Rush;
    Rush.Ranks[3]=3;
    Rush.PredatorForm=3;
    Rush.Hunter.Pos=Rush.Kin[0].Pos+FVector(196,0,0);
    Rush.Hunter.Heading=180;
    Rush.ResolveBodies(Town,0,0);
    Rush.Combat(.01f);
    Rush.ResolveBodies(Town,0,.01f);
    TestTrue(TEXT("A broad jaw still reaches an armored stalker during windup"),
        Rush.State[0].Windup>0 && Rush.Strike());
    Rush.Combat(.26f);
    TestTrue(TEXT("The strike connects without a torso overlap"),
        Rush.Response==EResponse::Hit && FVector::Dist2D(Rush.Hunter.Pos,Rush.Kin[0].Pos)>190);

    FLineage Chase;
    Chase.Herd[0].Pos=Chase.Hunter.Pos+FVector(155,0,0);
    Chase.ResolveBodies(Town,0,0);
    Chase.Combat(.01f);
    TestTrue(TEXT("A predator reaches a grazing shell without entering its body"),
        Chase.State[0].Catch==0 && Chase.State[0].Feeding>0 && !Chase.Herd[0].Alive());
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinOrientedFootprints,"Tidekin.Sim.OrientedFootprints",SpacingFlags)
bool FTidekinOrientedFootprints::RunTest(const FString&)
{
    FSettlement Town;
    FLineage F;
    F.Grace=12;
    FRunner& Lead=F.Kin[0];
    const FVector Pillar(6690,981,0);
    Lead.Pos=Pillar-FVector(683,0,0);
    F.ResolveBodies(Town,0,0);
    const FVector Stop=Lead.Pos;
    TestTrue(TEXT("The ribcage clears the arch and so does the forward muzzle"),
        Pillar.X-Stop.X>=715.9 && Stop.Z==0 && Stop.Y==Pillar.Y);
    for (const float Dt : {1.f/15,1.f/30,1.f/60,1.f/120})
    {
        F.Update(Dt,FVector::ForwardVector,true);
        F.ResolveBodies(Town,0,Dt);
        TestTrue(TEXT("Pushing into stone halts the walk cycle without jitter"),
            Lead.Pos.Equals(Stop,.02) && Lead.Pace<.1f);
    }
    Lead.Heading=180;
    F.ResolveBodies(Town,0,0);
    TestTrue(TEXT("Turning in place keeps the tail out of the pillar"),
        Pillar.X-Lead.Pos.X>=742.9 && Lead.Pos.Y==Pillar.Y);
    Lead.Heading=0;
    Lead.Pos=FNurserySites::Center(0)-FVector(190,0,0);
    F.ResolveBodies(Town,1,0);
    const FVector Muzzle=Lead.Pos+FVector(63,0,0);
    TestTrue(TEXT("Nest beds block the snout"),
        FNurserySites::Resolve(Muzzle,23).Equals(Muzzle,.01));
    Lead.Pos=FVector(2450-268,0,0);
    F.ResolveBodies(Town,4,0);
    const FVector AtPort=Lead.Pos+FVector(63,0,0);
    TestTrue(TEXT("Port foundations also block the snout"),
        Town.Resolve(4,AtPort,23).Equals(AtPort,.01) && Lead.Pos.X<2170);
    return true;
}
#endif

