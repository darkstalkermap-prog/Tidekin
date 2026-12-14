#include "Evacuation.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BasinScenery.h"
#include "Chronicle.h"
#include "Nursery.h"
#include "Settlements.h"
#include "Terrain.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto EvacuationFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

void ClearRefugePaths(FLineage& F)
{
    // Isolate the paths from moving animals. The player stays at the spawn.
    for (auto& Grazer:F.Herd) Grazer.Health=0;
    for (int I=0;I<F.Enemies;++I) F.Enemy(I).Health=0;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinRefugeRoutes,"Tidekin.Sim.EvacuationRoutes",EvacuationFlags)
bool FTidekinRefugeRoutes::RunTest(const FString&)
{
    FAnimalRig Rig;
    FChronicle S;
    FLineage F;
    FSettlement Town;
    S.Page=EChapter::Shore;
    S.Level=4;
    ClearRefugePaths(F);
    int Checks=0;
    double Lowest=1.e5,Spacing=1.e5,Fastest=0.;
    for (int Rate:{15,60,120})
    {
        FEvacuation V;
        S.Run={3,3,0,58};
        V.Update(Rig,S,F,0,false);
        for (int I=0;I<2;++I)
        {
            const FVector Nest=FNurserySites::Center(I);
            TestTrue(TEXT("Both residents begin within sight of their nest"),
                FVector::Dist2D(V.Lead(I),Nest)<530 && FVector::Dist2D(V.Young(I),Nest)<530);
        }
        const float Dt=1.f/Rate;
        for (int Step=1;Step<=Rate*17;++Step)
        {
            const FVector Old[]={V.Lead(0),V.Young(0),V.Lead(1),V.Young(1)};
            S.Run.Elapsed=Step*Dt;
            V.Update(Rig,S,F,Dt,false);
            for (int I=0;I<2;++I)
            {
                Spacing=FMath::Min(Spacing,FVector::Dist2D(V.Lead(I),V.Young(I)));
                for (int J=0;J<2;++J)
                {
                    const FVector P=J ? V.Young(I) : V.Lead(I);
                    const float Radius=J ? 75.f : 111.f;
                    if (!Town.Resolve(4,P,Radius).Equals(P,.01) || !BasinScenery::Resolve(P,Radius).Equals(P,.01) ||
                        !FNurserySites::Resolve(P,Radius).Equals(P,.01) || P.ContainsNaN())
                    {
                        AddError(FString::Printf(TEXT("Resident %d at %s hits scenery at %.2fs"),2*I+J,*P.ToString(),S.Run.Elapsed));
                        return false;
                    }
                    Fastest=FMath::Max(Fastest,FVector::Dist2D(Old[I*2+J],P)/Dt);
                    ++Checks;
                }
            }
        }
        TestEqual(TEXT("Both families settled"),V.ArrivedMask(),3);
        TestEqual(TEXT("No family remains en route"),V.MovingMask(),0);
        TestTrue(TEXT("They climbed on opposite sides"),V.Lead(0).X<-6000. && V.Lead(1).X>6000.);
        for (int I=0;I<2;++I)
            Lowest=FMath::Min3(Lowest,Terrain::Height(V.Lead(I)),Terrain::Height(V.Young(I)));
    }
    AddInfo(FString::Printf(TEXT("Evacuation %d samples, closest pair %.1f cm, lowest refuge %.2f m, peak pace %.1f cm/s"),
        Checks,Spacing,Lowest/100.,Fastest));
    TestTrue(TEXT("Young runner stays clear of the adult's tail"),Spacing>=180.);
    TestTrue(TEXT("Residents run continuously up both slopes"),Fastest>365. && Fastest<490.);
    TestTrue(TEXT("Both families reached dry high ground"),Lowest>270.);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinRefugePause,"Tidekin.Sim.EvacuationPause",EvacuationFlags)
bool FTidekinRefugePause::RunTest(const FString&)
{
    FEvacuation V;
    FAnimalRig Rig;
    FChronicle S;
    FLineage F;
    S.Page=EChapter::Shore;
    S.Level=1;
    V.Update(Rig,S,F,.02f,false);
    const FVector West=V.Lead(0),East=V.Lead(1);
    TestTrue(TEXT("First settlement has both groups"),West.X<0 && East.X>0);
    S.Level=4;
    S.Run={4,1,0,58};
    for (int I=0;I<90;++I) V.Update(Rig,S,F,1.f/30,false);
    TestEqual(TEXT("Only the warned bank runs"),V.MovingMask(),1);
    const FVector Lead=V.Lead(0),Young=V.Young(0);
    TestTrue(TEXT("The other bank waits"),V.Lead(1).Equals(East) && Lead.X<West.X-600.);
    for (int I=0;I<90;++I) V.Update(Rig,S,F,0,I<45);
    TestTrue(TEXT("Pausing and hiding freeze both poses"),V.Lead(0).Equals(Lead) && V.Young(0).Equals(Young));
    S.Run.Warned=3;
    for (int I=0;I<90;++I) V.Update(Rig,S,F,1.f/30,false);
    TestTrue(TEXT("The second bank responds to a later call"),V.MovingMask()==3 && V.Lead(1).X>East.X+500.);
    S.Run={};
    V.Update(Rig,S,F,0,false);
    TestTrue(TEXT("Returning to shore restores both groups"),V.MovingMask()==0 && V.ArrivedMask()==0 &&
        V.Lead(0).Equals(West) && V.Lead(1).Equals(East));
    S.Run={3,2,0,58};
    V.Update(Rig,S,F,.02f,false);
    TestEqual(TEXT("A retry starts with only this attempt's warnings"),V.MovingMask(),2);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinRefugeRightOfWay,"Tidekin.Sim.EvacuationRightOfWay",EvacuationFlags)
bool FTidekinRefugeRightOfWay::RunTest(const FString&)
{
    FAnimalRig Rig;
    FChronicle S;
    FLineage F;
    FEvacuation V;
    S.Page=EChapter::Shore;
    S.Level=4;
    S.Run={4,3,0,58};
    ClearRefugePaths(F);
    F.Kin[0].Pos=FVector(-3940,-125,0);
    F.Kin[1].Pos=FVector(5340,75,0);
    const FVector Player=F.Kin[0].Pos;
    double Closest=1.e5;
    for (int Step=0;Step<900;++Step)
    {
        V.Update(Rig,S,F,1.f/60,false);
        for (int I=0;I<2;++I)
            Closest=FMath::Min3(Closest,FVector::Dist2D(V.Lead(I),F.Kin[I].Pos),FVector::Dist2D(V.Young(I),F.Kin[I].Pos));
    }
    TestTrue(TEXT("Villagers yield to the family standing on each trail"),Closest>=168.);
    TestEqual(TEXT("Both pairs made it past the family"),V.ArrivedMask(),3);
    TestTrue(TEXT("Resident motion never pushes the player or advances the rescue"),
        Player.Equals(F.Kin[0].Pos) && !S.Run.Elapsed && !S.Shelters && S.Page==EChapter::Shore);
    return true;
}
#endif
