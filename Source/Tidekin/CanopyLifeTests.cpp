#include "CanopyLife.h"
#include "CanopyTrail.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto CanopyLifeFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCanopyFlockTest,"Tidekin.Sim.CanopyFlock",CanopyLifeFlags)
bool FTidekinCanopyFlockTest::RunTest(const FString&)
{
    using Life=FCanopyLife;
    using Route=FCanopyTrail;
    const FVector Start=Route::Pad(0),Goal=Route::Pad(Route::Goal);
    const FVector Lens=Goal+FVector(320,610,230);
    const auto Perched=Life::Bird(Life::Guides,Start,0,1,-1);
    const auto Launch=Life::Bird(Life::Guides,Start+FVector(700,0,300),1,1,-1);
    TestTrue(TEXT("Starter guide waits for the leap"),Perched.Air==0 && Launch.Air>.95 && Launch.Feet.Z>400);
    TestTrue(TEXT("A clear launch lane remains"),FVector::Dist2D(Perched.Feet,Start)>260);
    const auto Alone=Life::Bird(Life::Chick,Goal,42,Route::Goal,-1);
    const auto Calling=Life::Bird(Life::Chick,Goal,42,Route::Goal,1.);
    TestTrue(TEXT("The chick turns toward its parent"),FMath::Abs(Alone.Facing.Yaw-Calling.Facing.Yaw)>80.);
    const auto Adult=Life::Bird(Life::Parent,Goal,46,Route::Goal,4.);
    TestTrue(TEXT("Parent lands beside chick on a clear part of the final crown"),
        Adult.Air==0 && FVector::Dist2D(Goal,Adult.Feet)<Route::Radius(Route::Goal)-90.
        && FVector::Dist(Adult.Feet,Alone.Feet)>130. && FVector::Dist(Adult.Feet,Alone.Feet)<160.);
    TestTrue(TEXT("Both faces are clear of the reunion camera"),
        Life::Clearance(Alone.Feet,Goal,Lens)>.99 && Life::Clearance(Adult.Feet,Goal,Lens)>.99);
    bool Valid=true;
    for (int I=0;I<Life::Flock;++I)
    {
        for (int K=0;K<160;++K)
        {
            const double T=K*.18;
            const int Site=(K/8)%Route::Goal;
            const FVector Pos=FMath::Lerp(Route::Pad(Site),Route::Pad(Site+1),double(K%8)/8.);
            const auto B=Life::Bird(I,Pos,T,Site+1,-1);
            Valid &= !B.Feet.ContainsNaN() && !B.Facing.ContainsNaN() && B.Scale>.64 && B.Air>=0 && B.Air<=1.;
            for (int J=0;J<Route::Count;++J)
            {
                const FVector Floor=Route::Pad(J);
                if (FVector::Dist2D(B.Feet,Floor)<Route::Radius(J)+100.)
                    Valid &= B.Feet.Z>=Floor.Z+80.*B.Air-.01;
            }
        }
    }
    TestTrue(TEXT("Glides and launches clear the canopy across the route"),Valid);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCanopySeedsTest,"Tidekin.Sim.CanopySeeds",CanopyLifeFlags)
bool FTidekinCanopySeedsTest::RunTest(const FString&)
{
    using Life=FCanopyLife;
    using Route=FCanopyTrail;
    int Gold=0,Mint=0;
    for (int I=1;I<Route::Count;++I)
    {
        if (I==Route::Goal) continue;
        if (Route::Gold(I)) ++Gold;
        else ++Mint;
        const FVector At=Route::Pad(I);
        const auto Bud=Life::Flower(I,At+FVector(-1200,0,0),0,INDEX_NONE,false,0);
        const auto Ready=Life::Flower(I,At,0,I,false,0);
        const auto Land=Life::Flower(I,At,0,I,true,.36);
        const auto Taken=Life::Flower(I,At,0,I,true,2.);
        const double Distance=FVector::Dist(Ready.Root,At);
        TestTrue(TEXT("Beacon is rooted off the landing zone and inside the rim"),
            Distance>200. && Distance<Route::Radius(I)-87. && Ready.Root.Z==At.Z);
        TestTrue(TEXT("Petals open before arrival and close after harvest"),
            Ready.Open>Bud.Open && Ready.Open>Land.Open && Land.Open>Taken.Open && Taken.Open<.05);
        TestTrue(TEXT("Harvest leaves a smaller rosette"),Taken.Scale<Ready.Scale*.5);
        TestTrue(TEXT("Leaf canopy folds at the lens"),Life::Clearance(Ready.Root,At,Ready.Root)==0.);
    }
    TestEqual(TEXT("Alternate route seeds"),Gold,5);
    TestEqual(TEXT("Main route seeds"),Mint,11);
    return true;
}
#endif
