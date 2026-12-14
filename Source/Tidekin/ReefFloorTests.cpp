#include "ReefFloor.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto ReefGroundFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefRelief,"Tidekin.Sim.ReefRelief",ReefGroundFlags)
bool FTidekinReefRelief::RunTest(const FString&)
{
    constexpr int S=FReefFloor::Cell;
    double Low=5000.,High=-5000.,Grade=0.;
    int Count=0;
    for (int Y=-5500;Y<5500;Y+=S)
    for (int X=-5500;X<5500;X+=S)
    {
        const FVector P(X,Y,0);
        if (P.SizeSquared2D()>5500.*5500.) continue;
        const double A=FReefFloor::Height(P);
        const double B=FReefFloor::Height(P+FVector(S,0,0));
        const double C=FReefFloor::Height(P+FVector(0,S,0));
        const double D=FReefFloor::Height(P+FVector(S,S,0));
        const double South=FReefFloor::Height(P+FVector(S*.2,S*.4,65000));
        const double North=FReefFloor::Height(P+FVector(S*.8,S*.6,-700));
        const double Shared=FReefFloor::Height(P+FVector(S*.5,S*.5,1200));
        if (FMath::Abs(South-(.4*A+.2*B+.4*C))>.001 ||
            FMath::Abs(North-(.4*D+.4*B+.2*C))>.001 || FMath::Abs(Shared-.5*(B+C))>.001)
        {
            AddError(FString::Printf(TEXT("Diver and bed triangles disagree at %d, %d"),X,Y));
            return false;
        }
        Grade=FMath::Max3(Grade,FVector2D(B-A,C-A).Size()/S,FVector2D(D-B,D-C).Size()/S);
        Low=FMath::Min(Low,A);
        High=FMath::Max(High,A);
        Count+=2;
    }
    TestTrue(TEXT("The sand remains below the swimming band"),Low>=0. && High<555.);
    TestTrue(TEXT("Distinct low channels and raised terraces"),High-Low>305.);
    TestTrue(TEXT("Neither triangle of a shelf has a near-vertical face"),Grade<1.7);
    AddInfo(FString::Printf(TEXT("Reef relief %d triangles, bed %.2f to %.2f cm, maximum grade %.3f"),Count,Low,High,Grade));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefClearance,"Tidekin.Sim.ReefClearance",ReefGroundFlags)
bool FTidekinReefClearance::RunTest(const FString&)
{
    int Open=0,Count=0,Dense=0;
    double Peak=0.,Step=0.;
    for (int I=0;I<8;++I)
    {
        const FVector Out=FRotator(0,I*45.,0).Vector();
        const FVector Across(-Out.Y,Out.X,0);
        for (int D=0;D<=4200;D+=20)
        for (int Offset=-300;Offset<=300;Offset+=50)
        {
            const FVector P=Out*D+Across*Offset;
            if (FMath::Abs(FReefFloor::Top(P)-FReefFloor::Height(P))>.001)
            {
                AddError(FString::Printf(TEXT("Coral intruding into the route at %s"),*P.ToString()));
                return false;
            }
            ++Open;
        }
    }
    for (int Y=-5400;Y<=5400;Y+=32)
    for (int X=-5400;X<=5400;X+=32)
    {
        const FVector P(X,Y,0);
        if (P.SizeSquared2D()>5400.*5400.) continue;
        const double Sand=FReefFloor::Height(P);
        const double Top=FReefFloor::Top(P);
        if (!FMath::IsFinite(Top) || Top<Sand || Top>=1380. ||
            (P.SizeSquared2D()<850.*850. && Top>Sand+.001))
        {
            AddError(FString::Printf(TEXT("Unsafe reef envelope %.2f above sand %.2f at %s"),Top,Sand,*P.ToString()));
            return false;
        }
        if (Top>Sand+30.) ++Dense;
        Peak=FMath::Max(Top,Peak);
        Step=FMath::Max(Step,FMath::Abs(FReefFloor::Top(P+FVector(8,0,0))-Top));
        ++Count;
    }
    TestTrue(TEXT("Gardens occupy a distinct part of the playable area"),Dense>Count*.03 && Peak>700.);
    TestTrue(TEXT("Camera can ease along the edges of coral patches"),Step<58.);
    AddInfo(FString::Printf(TEXT("Reef clearance %d route samples, %d raised of %d, peak %.2f cm, worst 8 cm step %.2f cm"),
        Open,Dense,Count,Peak,Step));
    return true;
}
#endif
