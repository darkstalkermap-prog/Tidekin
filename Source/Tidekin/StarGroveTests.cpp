#include "StarGrove.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BasinScenery.h"
#include "StarTrail.h"
#include "Terrain.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto StarGroveFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarOrchids,"Tidekin.Sim.StarOrchids",StarGroveFlags)
bool FTidekinStarOrchids::RunTest(const FString&)
{
    int Giants=0;
    for (int I=0;I<3;++I)
    {
        const FVector Center=FStarTrail::Site(I);
        const auto Plants=FStarGrove::Roots(I);
        int Orchids=0,Stars=0;
        for (int K=0;K<Plants.Num();++K)
        {
            const auto& P=Plants[K];
            const FVector At(P.Base.X,P.Base.Y,0);
            if (!BasinScenery::Resolve(At,float(P.Reach+14.)).Equals(At,.1) ||
                FMath::Abs(Terrain::Height(At)-P.Base.Z)>.01 ||
                FMath::Abs(At.X-Center.X)<P.Reach+150.)
            {
                AddError(FString::Printf(TEXT("Grove %d plant %d encroaches on the approach or the scenery at %s"),
                    I,K,*At.ToString()));
                return false;
            }
            for (int J=0;J<K;++J)
            {
                const auto& Q=Plants[J];
                if (FVector::Dist2D(P.Base,Q.Base)<P.Reach+Q.Reach+8.)
                {
                    AddError(FString::Printf(TEXT("Grove %d flowers %d and %d overlap"),I,K,J));
                    return false;
                }
            }
            if (P.Centerpiece && !P.Tall)
            {
                if (P.Orchid) ++Orchids;
                else ++Stars;
            }
            if (I==2 && P.Centerpiece && P.Tall && P.Height>1.8) ++Giants;
        }
        TestTrue(TEXT("Both headline flowers visible off the main approach"),Orchids==1 && Stars==1);
        TestTrue(TEXT("Smaller companion flowers frame the clearing"),Plants.Num()>7);
        AddInfo(FString::Printf(TEXT("Starfall site %d has %d independently grounded plants"),I,Plants.Num()));
    }
    TestTrue(TEXT("The last site has an elevated flowering canopy"),Giants>0);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarSight,"Tidekin.Sim.StarSight",StarGroveFlags)
bool FTidekinStarSight::RunTest(const FString&)
{
    int Checks=0,Folded=0;
    for (int I=0;I<3;++I)
    {
        const auto Center=FStarTrail::Site(I);
        const FVector Stand=Center-FVector(0,320,0);
        for (const auto& P:FStarGrove::Roots(I))
        {
            if (P.Centerpiece)
                TestTrue(TEXT("The central blossoms stand clear of the approaching animal"),
                    FStarGrove::Clearance(P,Stand,Stand-FVector(0,715,0))>.97);
            for (int A=0;A<360;A+=10)
            {
                const FVector Across=FRotator(0,A,0).Vector();
                const FVector Path=Stand+Across*193.;
                const FVector Camera=Path+Across*725.;
                const double Gap=FMath::PointDistToSegment(FVector(P.Base.X,P.Base.Y,0),Path,Camera);
                const double Scale=FStarGrove::Clearance(P,Path,Camera+FVector(0,0,173));
                if (!FMath::IsFinite(Scale) || Scale<0. || Scale>1. ||
                    (Scale>.001 && (Scale*P.Reach+43.>Gap || Scale*P.Reach+123.>FVector::Dist2D(Path,P.Base))))
                {
                    AddError(FString::Printf(TEXT("Grove %d view blocked at yaw %d by %s"),I,A,*P.Base.ToString()));
                    return false;
                }
                if (Scale<.1) ++Folded;
                ++Checks;
            }
        }
    }
    TestTrue(TEXT("Plants nearest the moving lens fold away"),Folded>0);
    for (const bool Tall:{false,true})
    {
        const double Bud=FStarGrove::Unfurl(0.,.31,0.,Tall);
        const double Response=FStarGrove::Unfurl(0.,.31,1.,Tall);
        const double Restored=FStarGrove::Unfurl(1.,.31,0.,Tall);
        TestTrue(TEXT("A transient musical response leaves room for permanent opening"),
            Bud<Response && Response<Restored && FMath::IsNearlyEqual(Restored,1.,.0001));
    }
    AddInfo(FString::Printf(TEXT("Starfall camera checked %d roots during orbit, %d folded"),Checks,Folded));
    return true;
}
#endif
