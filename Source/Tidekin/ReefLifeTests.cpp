#include "ReefLife.h"
#include "ReefFloor.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefLifeTest,"Tidekin.Sim.ReefLife",
    EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter)

bool FTidekinReefLifeTest::RunTest(const FString&)
{
    const FVector Entry(-2800,0,1180), Lens=Entry+FVector(-510,0,168);
    const FVector Far(17000,0,0);
    using F=FReefLife;
    int VisibleFish=0,VisibleBells=0;
    bool Valid=true,Clear=true,Flee=true;
    for (int Season=0;Season<4;++Season)
    {
        for (int Tick=0;Tick<32;++Tick)
        {
            const float Time=.81f*Tick;
            for (int I=0;I<F::Fish+F::Bells;++I)
            {
                const auto A=F::Sample(I,Far,Time,Season);
                const auto B=F::Sample(I,A.Point,Time,Season);
                Flee &= A.Alarm==0 && B.Alarm>.99 && FVector::Dist(A.Point,B.Point)>245.;
                for (const auto& Pose : {A,B})
                {
                    Valid &= !Pose.Point.ContainsNaN() && !Pose.Facing.ContainsNaN() && Pose.Size>.8 && Pose.Size<1.6;
                    const double Reach=I<F::Fish ? 46. : 75.;
                    Clear &= Pose.Point.Z-FReefFloor::Top(Pose.Point)>Reach*Pose.Size;
                    Clear &= Pose.Point.Z+Reach*Pose.Size<2650 && Pose.Point.Size2D()<5000;
                }
                if (Tick==0 && Season==0)
                {
                    const auto Start=F::Sample(I,Entry,0,0);
                    const FVector D=Start.Point-Entry;
                    if (D.X>400 && D.X<2050 && FMath::Abs(D.Y)<D.X*.56 && FMath::Abs(D.Z)<D.X*.34
                        && F::LensScale(Start.Point,Entry,Lens)>.95)
                    {
                        if (I<F::Fish) ++VisibleFish;
                        else ++VisibleBells;
                    }
                }
            }
        }
    }
    TestTrue(TEXT("At least one school crosses the entry view"),VisibleFish>=8);
    TestTrue(TEXT("A lantern jelly is in the entry view"),VisibleBells>0);
    TestTrue(TEXT("Swimmer transforms remain finite"),Valid);
    TestTrue(TEXT("Swimmers stay within the reef and clear of rock, kelp and surface"),Clear);
    TestTrue(TEXT("Approach displaces each swimmer from its undisturbed path"),Flee);
    const FVector Center=F::Sample(0,Far,0,0).Point;
    const FVector Left=F::Sample(0,Center-FVector::RightVector,0,0).Point;
    const FVector Right=F::Sample(0,Center+FVector::RightVector,0,0).Point;
    TestTrue(TEXT("A vertical dive never flips fish across the camera"),FVector::Dist(Left,Right)<1.);
    TestTrue(TEXT("Lens and aim line stay clear"),F::LensScale(Lens,Entry,Lens)==0.
        && F::LensScale((Entry+Lens)*.5,Entry,Lens)==0. && F::LensScale(Lens+FVector(0,300,0),Entry,Lens)==1.);
    TestTrue(TEXT("Surge changes shoal motion"),FVector::Dist(F::Sample(0,Entry,3,0).Point,F::Sample(0,Entry,3,3).Point)>20.);
    return true;
}
#endif
