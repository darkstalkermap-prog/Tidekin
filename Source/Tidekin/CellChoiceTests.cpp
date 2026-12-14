#include "Cell.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCellSeedsTest, "Tidekin.Sim.CellSeeds",
    EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter)

bool FTidekinCellSeedsTest::RunTest(const FString&)
{
    constexpr float Dt=1.f/60.f;
    FCell C;
    TestEqual(TEXT("The shore bonus starts empty"),C.Gifts(),0);
    C.Pos=C.BlueSeed();
    C.Energy=0;
    C.Exhausted=true;
    C.Update(Dt,FVector2D(1,0),true);
    TestTrue(TEXT("The seed refills burst, even when exhausted"),C.Energy==1 && !C.Exhausted);
    TestTrue(TEXT("A seed supplies fruit without advancing division"),C.Gifts()==1 && C.Meals==0 && C.Eaten==0);
    C.Update(Dt,FVector2D(1,0),true);
    TestTrue(TEXT("The seed cannot be farmed by hovering"),C.Gifts()==1 && C.Energy<1);
    C.Pos=C.Morsel(0);
    C.Update(Dt,FVector2D::ZeroVector,false);
    C.Hunters[0].Center=C.Pos+FVector2D(20,0);
    C.Update(Dt,FVector2D::ZeroVector,false);
    TestTrue(TEXT("A spine can take the last nutrient but the seed is safe"),C.Hurt>0 && C.LostMeal && C.Meals==0 && C.Gifts()==1);

    FCell Skip;
    for (int Step=0;Step<3;++Step)
    {
        for (int I=0;I<3;++I)
        {
            Skip.Pos=Skip.Morsel(I);
            Skip.Update(Dt,FVector2D::ZeroVector,false);
        }
        for (int Frame=0;Frame<120 && Skip.Split>0;++Frame)
            Skip.Update(Dt,FVector2D::ZeroVector,false);
    }
    TestTrue(TEXT("Nine gold clusters are enough to leave without seeds"),Skip.Meals==9 && Skip.Gifts()==0);

    // Real swimming with the same eight input directions as WASD. Detour
    // for a seed each division, then use the usual cluster-seeking route.
    FCell Swimmer;
    FVector2D Input=FVector2D::ZeroVector;
    bool Sprint=false;
    for (int Frame=0;Frame<150*60 && Swimmer.Meals<9;++Frame)
    {
        if (Frame%6==0)
        {
            if (Swimmer.HasSeed() || Swimmer.Split>0) Swimmer.SwimTest(Input,Sprint);
            else
            {
                const FVector2D Goal=Swimmer.BlueSeed()-Swimmer.Pos;
                const FVector2D Dir=(Goal-Swimmer.Velocity*.12).GetSafeNormal();
                auto Key=[](double Axis){ return FMath::Abs(Axis)>.38 ? FMath::Sign(Axis) : 0.; };
                Input=FVector2D(Key(Dir.X),Key(Dir.Y));
                Sprint=Goal.SizeSquared()>135*135 && Swimmer.Energy>.36f;
            }
        }
        Swimmer.Update(Dt,Input,Sprint);
    }
    AddInfo(FString::Printf(TEXT("Blue seed route, %d seeds and %d gold clusters in %.1f s"),Swimmer.Gifts(),Swimmer.Meals,Swimmer.Time));
    TestEqual(TEXT("Keyboard swimming can collect all three seeds"),Swimmer.Gifts(),3);
    TestEqual(TEXT("The bonus route still requires nine gold clusters"),Swimmer.Meals,9);
    return true;
}
#endif
