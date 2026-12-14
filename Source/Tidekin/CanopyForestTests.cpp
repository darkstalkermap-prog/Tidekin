#include "CanopyForest.h"
#include "CanopyTrail.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto CloudrootForestFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCrownSurface,"Tidekin.Sim.CrownSurface",CloudrootForestFlags)
bool FTidekinCrownSurface::RunTest(const FString&)
{
    double Largest=0;
    int Samples=0;
    for (int I=0;I<FCanopyTrail::Count;++I)
    {
        const FVector Center=FCanopyTrail::Pad(I);
        const double R=FCanopyTrail::Radius(I);
        for (int J=0;J<FCanopyForest::Segments;++J)
        {
            const FVector A=FCanopyForest::RimPoint(I,J);
            const FVector B=FCanopyForest::RimPoint(I,(J+1)%FCanopyForest::Segments);
            const double Chord=FVector::Dist2D((A+B)*.5,Center);
            const double Reach=FVector::Dist2D(A,Center);
            Largest=FMath::Max(Largest,Reach-R);
            if (A.Z!=Center.Z || B.Z!=Center.Z || FVector::CrossProduct(A-Center,B-Center).Z>=0 ||
                FMath::Abs(Chord-R)>.001 || Reach<R || Reach>R+.25)
            {
                AddError(FString::Printf(TEXT("Landing disk %d chord %d misaligned, %.4f to %.4f expected %.4f"),
                    I,J,Chord,Reach,R));
                return false;
            }
            if (!FCanopyTrail::Obstructed(A-FVector(0,0,1),1.) ||
                FCanopyTrail::Obstructed(A+FVector(0,0,2),1.))
            {
                AddError(FString::Printf(TEXT("Camera and rendered shelf disagree at %d / %d"),I,J));
                return false;
            }
            ++Samples;
        }
    }
    AddInfo(FString::Printf(TEXT("Cloudroot checked %d crown edges. Largest lip beyond the landing disk %.3f cm"),Samples,Largest));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCrownLeaves,"Tidekin.Sim.CrownLeaves",CloudrootForestFlags)
bool FTidekinCrownLeaves::RunTest(const FString&)
{
    int Open=0,Folded=0;
    for (int I=0;I<FCanopyTrail::Count;++I)
    {
        const FVector Base=FCanopyTrail::Pad(I);
        for (int Rotation=0;Rotation<360;Rotation+=15)
        {
            const FVector Out=FRotator(0,Rotation,0).Vector();
            const FVector Player=Base+Out*(FCanopyTrail::Radius(I)-165.);
            const FVector Lens=Player+Out*520.+FVector(0,0,198);
            for (int K=0;K<FCanopyForest::Segments;K+=2)
            {
                const FVector P=FCanopyForest::RimPoint(I,K)-FVector(0,0,4);
                constexpr double Reach=186.;
                const double Size=FCanopyForest::FoliageScale(P,Player,Lens,Reach);
                const double Gap=FMath::PointDistToSegment(P,Player,Lens);
                if (Size<0 || Size>1 || !FMath::IsFinite(Size) || Gap-Reach*Size<30. ||
                    FVector::Distance(P,Player)-Reach*Size<101.)
                {
                    AddError(FString::Printf(TEXT("Leaves block the lens at crown %d yaw %d, gap %.1f scale %.3f"),
                        I,Rotation,Gap,Size));
                    return false;
                }
                if (Size>.99) ++Open;
                if (Size<.1) ++Folded;
            }
        }
    }
    TestTrue(TEXT("Distant fronds stay at their natural size"),Open>1000);
    TestTrue(TEXT("Fronds withdraw as the lens sweeps across the rim"),Folded>100);
    return true;
}
#endif
