#include "Terrain.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BasinScenery.h"
#include "Lineage.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr EAutomationTestFlags ReliefFlags=EAutomationTestFlags::EditorContext
    | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
    | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTerrainRelief,"Tidekin.Sim.TerrainRelief",ReliefFlags)
bool FTidekinTerrainRelief::RunTest(const FString&)
{
    // Test both rendered triangles of every playable quad, including the
    // narrow band just beyond the world limit where a heel may still land.
    constexpr int Step=Terrain::Cell;
    double Steepest=0.,Tallest=0.;
    for (int Y=-19300;Y<19300;Y+=Step)
    {
        for (int X=-19300;X<19300;X+=Step)
        {
            const FVector A(X,Y,0);
            if (A.Size2D()>FLineage::Radius+Step) continue;
            const FVector B=A+FVector(0,Step,0), C=A+FVector(Step,0,0), D=A+FVector(Step,Step,0);
            const double H=Terrain::Height(A), U=Terrain::Height(B), V=Terrain::Height(C), W=Terrain::Height(D);
            const FVector P=A+FVector(.27*Step,.61*Step,264);
            const FVector Q=D-FVector(.63*Step,.19*Step,187);
            const double First=.12*H+.61*U+.27*V;
            const double Second=.18*W+.63*U+.19*V;
            const FVector N=Terrain::Normal(P);
            if (!FMath::IsNearlyEqual(Terrain::Height(P),First,1.e-4)
                || !FMath::IsNearlyEqual(Terrain::Height(Q),Second,1.e-4)
                || N.ContainsNaN() || N.Z<.92 || !N.IsNormalized())
            {
                AddError(FString::Printf(TEXT("Unstable ground at (%d,%d)"),X,Y));
                return false;
            }
            const double Grade1=FVector2D(H-V,H-U).Size()/Step;
            const double Grade2=FVector2D(W-U,W-V).Size()/Step;
            Steepest=FMath::Max3(Steepest,Grade1,Grade2);
            Tallest=FMath::Max(Tallest,H);
        }
    }
    TestTrue(TEXT("Rolling foothills reach at least eight meters"),Tallest>800.);
    TestTrue(TEXT("Steepest cross-slope stays below a 40 percent grade"),Steepest<.4);
    for (double Sign:{-1.,1.})
    {
        auto Trail=[Sign](double Radius) { return Terrain::Height(FVector(Sign*Radius,0,0)); };
        TestTrue(TEXT("Both ground routes climb, descend and climb again"),
            Trail(6600)>320. && Trail(8550)<Trail(6600)-65. && Trail(11100)>Trail(8550)+240.);
        TestTrue(TEXT("A stable shelf supports each nectar bloom"),
            Trail(11100)==Trail(11000) && Trail(11100)==Trail(11200));
        for (int I=0;I<19200;I+=20)
            if (FMath::Abs(Trail(I+20)-Trail(I))>6.1)
            {
                AddError(FString::Printf(TEXT("Steep step on trail at %.0f"),Sign*I));
                return false;
            }
    }
    AddInfo(FString::Printf(TEXT("Highest shelf %.2f m, steepest triangle grade %.2f percent"),Tallest*.01,100.*Steepest));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTerrainDrape,"Tidekin.Sim.TerrainDrape",ReliefFlags)
bool FTidekinTerrainDrape::RunTest(const FString&)
{
    const FVector Centers[]={{0,0,0},{0,-6600,0},{-2380,-6110,0},{2460,-6850,0}};
    const double Margins[]={3900.,1520.,660.,690.};
    for (int I=0;I<4;++I)
    {
        for (int J=0;J<360;J+=3)
        {
            const FVector Edge=Centers[I]+FRotator(0,J,0).Vector()*Margins[I];
            if (Terrain::Height(Edge)!=0.)
            {
                AddError(FString::Printf(TEXT("High water or a settlement lifted at %s"),*Edge.ToString()));
                return false;
            }
        }
    }
    const FVector Mesa(9970,900,0);
    const double Height=Terrain::Height(Mesa);
    const FVector Target(9970,0,Height+1920.);
    const FVector End=Target+FVector(0,900,0);
    const auto Eye=BasinScenery::Camera(Target,End);
    TestTrue(TEXT("A high camera retracts before the raised sandstone tower"),Eye.Y>0. && Eye.Y<540.);
    const FVector Sky(0,0,800);
    TestTrue(TEXT("The same ray is clear above the tower"),BasinScenery::Camera(Target+Sky,End+Sky).Equals(End+Sky,.01));

    const FVector Base(-1540,-5520,0);
    const FVector Focus=Base+FVector(0,0,Terrain::Height(Base)+65);
    const FVector Under=Focus+FVector(0,0,157);
    const FVector Above=Focus+FVector(0,0,738);
    TestTrue(TEXT("The lens can pass under a rib at standing height"),BasinScenery::Camera(Focus,Under).Equals(Under,.01));
    const auto Roof=BasinScenery::Camera(Focus,Above);
    TestTrue(TEXT("A raised lens stops beneath the rib"),Roof.Z>Under.Z && Roof.Z<Above.Z);
    return true;
}
#endif
