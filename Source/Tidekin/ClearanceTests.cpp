#include "Lineage.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
#include "Nursery.h"
#include "Settlements.h"

namespace
{
constexpr auto ClearanceFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

void IsolateRunner(FLineage& F)
{
    for (int& Rank:F.Ranks) Rank=3;
    for (auto& Animal:F.Kin) Animal.Health=0;
    for (auto& Animal:F.Herd) Animal.Health=0;
    for (int I=0;I<F.Enemies;++I) F.Enemy(I).Health=0;
    F.Kin[F.Active].Health=100;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinEvolvedClearance,"Tidekin.Sim.EvolvedClearance",ClearanceFlags)
bool FTidekinEvolvedClearance::RunTest(const FString&)
{
    const FSettlement Town;
    // Test model landmarks, independently of how the footprint is sampled.
    // Include the rudder at full extension and while swinging to either side.
    const FVector Profile[]={
        {-137,0,0},{-122,28,0},{-122,-28,0},{-68,45,0},{-68,-45,0},
        {43,42,0},{43,-42,0},{97,10,0},{97,-10,0}
    };
    double Minimum=1.e6;
    int Samples=0;
    for (int Member:{0,2})
    {
        FLineage F;
        F.Active=Member;
        IsolateRunner(F);
        auto& K=F.Kin[Member];
        const FVector Nest=FNurserySites::Center(0);
        const double Size=F.Scale(Member);
        for (int Heading=0;Heading<360;Heading+=5)
        {
            K.Pos=Nest+FVector(162,0,0);
            K.Heading=float(Heading);
            F.ResolveBodies(Town,0,1.f/60);
            const FRotator Facing(0,Heading,0);
            for (const auto& Point:Profile)
            {
                const FVector Site=K.Pos+Facing.RotateVector(Point*Size);
                const double Gap=FVector::Dist2D(Site,Nest)-135.;
                Minimum=FMath::Min(Minimum,Gap);
                ++Samples;
                if (!FNurserySites::Resolve(Site,0).Equals(Site,.01))
                {
                    AddError(FString::Printf(TEXT("At heading %d, landmark %s enters nest"),Heading,*Point.ToString()));
                    return false;
                }
            }
            const FVector Rest=K.Pos;
            F.ResolveBodies(Town,0,1.f/60);
            if (!K.Pos.Equals(Rest,.01))
            {
                AddError(TEXT("Repeated projection moved a resting animal"));
                return false;
            }
        }
    }
    AddInfo(FString::Printf(TEXT("Evolved clearance %d samples, closest model landmark %.2f cm from nest"),Samples,Minimum));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinFlankClearance,"Tidekin.Sim.FlankClearance",ClearanceFlags)
bool FTidekinFlankClearance::RunTest(const FString&)
{
    const FSettlement Town;
    FLineage F;
    IsolateRunner(F);
    const FVector P=F.Kin[0].Pos;
    auto& Other=F.Kin[1];
    Other.Health=100;
    Other.Heading=180;
    Other.Pos=P+FVector(-232,0,0);
    F.ResolveBodies(Town,0,0);
    TestTrue(TEXT("Opposing rudders separate while the leader holds position"),
        F.Kin[0].Pos.Equals(P) && P.X-Other.Pos.X>=279.9);
    Other.Pos=P+FVector(191,0,0);
    F.ResolveBodies(Town,0,0);
    TestTrue(TEXT("Broadened jaws clear one another"),Other.Pos.X-P.X>=204.9);
    Other.Heading=0;
    Other.Pos=P+FVector(0,115,0);
    F.ResolveBodies(Town,0,0);
    TestTrue(TEXT("Developed flanks leave more room in the formation"),Other.Pos.Y-P.Y>=121.);
    Other.Health=0;

    F.Hunter.Health=100;
    F.PredatorForm=3;
    F.Hunter.Heading=180;
    F.Hunter.Pos=P+FVector(-290,0,0);
    F.ResolveBodies(Town,0,0);
    TestTrue(TEXT("A passing hunter cannot drag its tail through the family"),P.X-F.Hunter.Pos.X>328.);
    for (int Side:{-1,1})
    {
        F.State[0]=FStalker{};
        F.Hunter.Heading=Side>0 ? 180.f : 0.f;
        F.Hunter.Pos=P+FVector(Side*194,0,0);
        F.ResolveBodies(Town,0,0);
        F.Combat(1.f/60);
        TestTrue(TEXT("A hunter can still approach either end for a bite"),
            F.State[0].Windup>0 && F.State[0].Target==0 && F.Kin[0].Pos.Equals(P));
    }
    return true;
}
#endif
