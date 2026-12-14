#include "Chronicle.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
#include "Misc/Guid.h"
#include "HAL/FileManager.h"
#include "Misc/Paths.h"
namespace
{
constexpr auto StarChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FStarChorus,"Tidekin.Sim.StarChorus",StarChecks)
bool FStarChorus::RunTest(const FString&)
{
    for (int Rate:{15,30,60,120})
    {
        const float Dt=1.f/Rate;
        FStarTrail T; FStarRecord R; FLineage F;
        T.Step(Dt,F,R,true,false);
        T.Step(Dt,F,R,true,false);
        TestTrue(TEXT("Cannot sing from outside"),!T.Notes && T.Tracking);
        for (int I=0;I<3;++I)
        {
            F.Kin[0].Pos=T.Site(I);
            for (int J=0;J<Rate*15 && R.Blooms==I;++J)
            {
                const bool Center=FMath::Abs(T.Phase-.5f)<.035f && T.Answer==0;
                T.Step(Dt,F,R,Center,false);
            }
            TestTrue(TEXT("Each chorus blooms exactly once"),R.Blooms==I+1 && R.Valid());
        }
        TestTrue(TEXT("Nine perfect notes"),R.Centers==9);
        F.Hunter.Pos=F.Kin[0].Pos;
        F.State[0].Windup=.1f;
        F.State[0].Hunting=true;
        T.Step(Dt,F,R,true,false);
        TestTrue(TEXT("A call breaks the lunge"),R.Rest==24 && !F.State[0].Hunting && !F.State[0].Windup);
        T.Step(Dt,F,R,true,false);
        TestTrue(TEXT("Cannot spam calls"),T.Event==T.Wait && R.Rest<24);
        T.Step(Dt,F,R,false,true);
        TestTrue(TEXT("Hide guide without losing progress"),!T.Tracking && R.Blooms==3);
    }
    return true;
}
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FStarInheritance,"Tidekin.Sim.StarInheritance",StarChecks)
bool FStarInheritance::RunTest(const FString&)
{
    FChronicle S,L;
    FLineage F,G;
    S.ApplyOrigin(F,1);
    const FString Slot=TEXT("StarTest_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString File=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    S.Grove={3,6,12.25f};
    TestTrue(TEXT("Call cooldown and scores persist"),S.Save(F,Slot) && L.Load(G,Slot) &&
        L.Grove.Centers==6 && L.Grove.Blooms==3 && L.Grove.Rest==12.25f);
    for (FStarRecord Bad:{FStarRecord{1,3,0},FStarRecord{4,0,0},FStarRecord{2,3,1},FStarRecord{3,6,25}})
    {
        S.Grove=Bad;
        TestFalse(TEXT("Bad blooms rejected"),S.Save(F,Slot));
    }
    FLineage A,B;
    B.StarStage=3;
    A.Update(.05f,FVector::ForwardVector,true); B.Update(.05f,FVector::ForwardVector,true);
    TestTrue(TEXT("Sensory and sprint benefits"),B.SenseRadius()-A.SenseRadius()==800 && B.Breath>A.Breath);
    for (auto& Path:{File,File+TEXT(".bak"),File+TEXT(".tmp")}) IFileManager::Get().Delete(*Path);
    return true;
}
#endif
