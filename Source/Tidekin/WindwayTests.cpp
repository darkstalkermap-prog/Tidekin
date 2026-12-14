#include "Windway.h"
#include "Lineage.h"
#include "Terrain.h"
#include "BasinScenery.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

namespace
{
    constexpr auto WindFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
        EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWindControls,"Tidekin.Sim.WindControls",WindFlags)
bool FTidekinWindControls::RunTest(const FString&)
{
    FLineage Base;
    Base.Ranks[3]=1;
    FWindway Normal;
    Normal.Start(FBodyPlan(Base.Ranks));
    auto Slow=Normal,Fast=Normal,Skysail=Normal,Tidefin=Normal;
    Base.Ranks[0]=3; Skysail.Start(FBodyPlan(Base.Ranks));
    Base.Ranks[7]=3; Tidefin.Start(FBodyPlan(Base.Ranks));
    for (int I=0;I<60;++I)
    {
        const FVector2D Input(1,1);
        Normal.Advance(1.f/60,Input,false,false);
        Fast.Advance(1.f/60,Input,true,false);
        Slow.Advance(1.f/60,Input,true,true);
        Skysail.Advance(1.f/60,Input,false,false);
        Tidefin.Advance(1.f/60,Input,false,false);
    }
    TestTrue(TEXT("Brake overrides racing"),Slow.Distance<Normal.Distance && Fast.Distance>Normal.Distance);
    TestTrue(TEXT("Positive input banks right and climbs"),Normal.Bank>.4f && Normal.Climb>.4f && Normal.Offset.GetMin()>210);
    TestTrue(TEXT("Wind traits improve lateral control"),Skysail.Offset.X>Normal.Offset.X+20);
    TestTrue(TEXT("Tide traits improve lift"),Tidefin.Offset.Y>Normal.Offset.Y+20);
    Normal.Choose(1);
    Normal.Start(FBodyPlan(Base.Ranks));
    Base.Ranks[1]=3;
    auto Plated=Normal;
    Plated.Start(FBodyPlan(Base.Ranks));
    TestTrue(TEXT("Stone ranks resist crosswinds"),FMath::Abs(Plated.Wind(1750))<FMath::Abs(Normal.Wind(1750)));
    auto Frozen=Normal;
    Frozen.Mode=FWindway::EFlight::Pause;
    Frozen.Advance(.5f,FVector2D(-1,0),true,false);
    TestTrue(TEXT("Pause holds the airframe"),Frozen.Position()==Normal.Position() && Frozen.Time==Normal.Time);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWindCourse,"Tidekin.Sim.WindCourse",WindFlags)
bool FTidekinWindCourse::RunTest(const FString&)
{
    FLineage F;
    F.Ranks[1]=1;
    int Flights=0;
    float MaxDrift=0;
    for (int Course=0;Course<3;Course++)
    {
        float Baseline=0;
        for (int Rate:{15,30,60,120})
        {
            FWindway A;
            A.Choose(Course);
            A.Start(FBodyPlan(F.Ranks));
            for (int Step=0;Step<Rate*45 && A.Mode==FWindway::EFlight::Flying;Step++)
            {
                const auto Gap=A.Target(A.Next)-A.Offset-A.Velocity*.125;
                auto Stick=[](double D){ return FMath::Abs(D)<44 ? 0. : FMath::Sign(D); };
                A.Advance(1.f/Rate,FVector2D(Stick(Gap.X),Stick(Gap.Y)),false,false);
            }
            TestTrue(TEXT("All rings reachable"),A.Mode==FWindway::EFlight::Home && A.Hits==A.Gates() &&
                A.Longest==A.Gates() && A.HitMask==(1<<A.Gates())-1);
            if (Rate==15) Baseline=A.Time;
            MaxDrift=FMath::Max(MaxDrift,FMath::Abs(A.Time-Baseline));
            ++Flights;
        }
    }
    AddInfo(FString::Printf(TEXT("Windways %d clean runs, maximum time spread %.4f s"),Flights,MaxDrift));
    TestTrue(TEXT("Duration is stable at all four rates"),MaxDrift<.01f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWindScenery,"Tidekin.Sim.WindScenery",WindFlags)
bool FTidekinWindScenery::RunTest(const FString&)
{
    for (int Route=0;Route<3;++Route)
    {
        FWindway A; A.Choose(Route);
        double Closest=1.e5,Obstacle=0;
        int Samples=0;
        FVector Low;
        for (double D=-750.;D<=A.Length()+750;D+=48.)
        for (double Y=-2100;Y<=2100;Y+=50)
        {
            const FVector P=A.Center(D)+A.Right()*Y;
            const FVector Floor(P.X,P.Y,Terrain::Height(P));
            const FVector Top=BasinScenery::Camera(Floor+FVector(0,0,6000),Floor);
            const double Margin=P.Z-950-Top.Z;
            ++Samples;
            if (Margin<Closest) { Low=P; Closest=Margin; Obstacle=Top.Z; }
        }
        AddInfo(FString::Printf(TEXT("Flight corridor %d, %d samples, minimum gap %.1f cm at %s, obstacle %.1f"),
            Route,Samples,Closest,*Low.ToString(),Obstacle));
        TestTrue(TEXT("Room for a banked wing at the lowest dive"),Closest>240);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWindPrecision,"Tidekin.Sim.WindPrecision",WindFlags)
bool FTidekinWindPrecision::RunTest(const FString&)
{
    FLineage F;
    for (double Margin:{-.1,.1})
    {
        FWindway A;
        A.Start(FBodyPlan(F.Ranks));
        A.Offset.X=A.Radius()+Margin;
        A.Distance=A.At(0)-1;
        A.Advance(.08f,FVector2D::ZeroVector,true,false);
        TestTrue(TEXT("Only strict inner edge scores"),A.Next==1 && A.Hits==int(Margin<0));
        A.Advance(.08f,FVector2D::ZeroVector,false,true);
        TestTrue(TEXT("A single pass cannot register twice"),A.Next==1 && A.Hits==int(Margin<0));
        A.Advance(70,FVector2D(1,-1),true,false);
        TestTrue(TEXT("Full dive is bounded and run ends"),A.Mode==FWindway::EFlight::Home &&
            A.Next==A.Gates() && A.Distance==A.Length() && A.Offset.X<=1750 && A.Offset.Y>=-950);
    }
    return true;
}
#endif
