#include "WildTrial.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
#include "Settlements.h"

namespace
{
constexpr auto TrialFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

void TrialFrame(FWildTrial& Trial,FLineage& Runner,float Dt,FVector Move=FVector::ZeroVector,bool Sprint=false)
{
    static const FSettlement Empty;
    Runner.Update(Dt,Move,Sprint);
    Runner.ResolveBodies(Empty,0,Dt);
    Trial.Tick(Runner,Dt);
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWildTrialSetup,"Tidekin.Sim.WildTrialSetup",TrialFlags)
bool FTidekinWildTrialSetup::RunTest(const FString&)
{
    FLineage Source,Runner;
    Source.Draft=true;
    Source.Meals=3;
    Source.Ranks[0]=3;
    Source.Ranks[1]=2;
    Source.Patterns=3;
    Source.Coat=1;
    Source.LearnedSight=1;
    Source.LearnedGuard=2;
    Source.RidgeLore=1;
    Source.Eyespot=true;
    Source.Membrane=true;
    Source.Kin[0].Health=17;
    Source.Plants[0].Cooldown=22;
    const int Courses[]={0,0,2,1,1,0,2,0,2};
    FWildTrial Trial;
    TestFalse(TEXT("The trial must be opened explicitly"),Trial.Active());
    for (int Pick=0;Pick<Source.TraitCount;++Pick)
    {
        Trial.Start(Runner,Source,Pick,2,true);
        TestTrue(TEXT("Playable proposed body"),Trial.Active() && Trial.Proposed &&
            Trial.Course(Pick)==Courses[Pick] && !Runner.Draft && Runner.Living()==1 && Runner.Coat==2 &&
            Runner.Plants.Num()==Source.Plants.Num() && Runner.Kin[0].Heading==0);
        TestTrue(TEXT("Learned skills and origins carry through"),Runner.LearnedSight==1 && Runner.LearnedGuard==2 &&
            Runner.RidgeLore==1 && Runner.Eyespot && Runner.Membrane);
        for (int I=0;I<Source.TraitCount;++I)
            TestEqual(TEXT("Only chosen rank changes within cap"),Runner.Ranks[I],FMath::Min(3,Source.Ranks[I]+int(I==Pick)));
        const FVector Spawn=Runner.Kin[0].Pos;
        Trial.Tick(Runner,3);
        TestEqual(TEXT("No penalty for reading controls"),Trial.Elapsed,0.f);
        Trial.Started=true;
        Runner.Paused=true;
        Trial.Tick(Runner,1);
        TestEqual(TEXT("Pausing stops the clock"),Trial.Elapsed,0.f);
        Trial.Start(Runner,Source,Pick,2,false);
        TestTrue(TEXT("Same start with original body"),Runner.Kin[0].Pos==Spawn && Runner.Coat==1 &&
            !Trial.Proposed && Runner.Ranks[Pick]==Source.Ranks[Pick] && !Trial.Started && !Runner.Paused);
    }
    Trial.Start(Runner,Source,-1,0,true);
    TestFalse(TEXT("Invalid selection remains closed"),Trial.Active());
    TestTrue(TEXT("No campaign mutation or unlock"),Source.Meals==3 && Source.Draft &&
        Source.Kin[0].Health==17 && Source.Plants[0].Cooldown==22 && !Source.Eligible(8) && Source.Ranks[8]==0);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinPondDash,"Tidekin.Sim.PondDash",TrialFlags)
bool FTidekinPondDash::RunTest(const FString&)
{
    FLineage Source,Runner;
    FWildTrial Trial;
    Trial.Start(Runner,Source,0,0,true);
    Trial.Started=true;
    Runner.Kin[0].Pos=Trial.Gate(2);
    Trial.Tick(Runner,.01f);
    TestEqual(TEXT("Last gate alone gives no credit"),Trial.Step,0);
    for (int Rate:{15,30,60,120})
    {
        const float Dt=1.f/Rate;
        float Times[4]={},Food[4]={};
        for (int Body=0;Body<4;++Body)
        {
            Trial.Start(Runner,Source,Body==3 ? 1 : Body==2 ? 7 : 0,0,Body>0);
            Trial.Started=true;
            bool Waded=false;
            for (int I=0;I<Rate*19 && !Trial.Finished;++I)
            {
                const FVector D=(Trial.Target(Runner)-Runner.Kin[0].Pos).GetSafeNormal2D();
                TrialFrame(Trial,Runner,Dt,D,true);
                Waded|=Runner.Wet(Runner.Kin[0].Pos);
            }
            TestTrue(TEXT("West shore to east shore through the pond"),Waded && !Runner.Wet(Runner.Kin[0].Pos) &&
                Trial.Finished && !Trial.Failed && Trial.Step==3 && Runner.Kin[0].Health==100);
            Times[Body]=Trial.Elapsed;
            Food[Body]=Runner.Food;
            Trial.Tick(Runner,1);
            TestEqual(TEXT("Finish freezes elapsed time"),Trial.Elapsed,Times[Body]);
        }
        TestTrue(TEXT("Long legs and webbing each shorten the run"),Times[1]<Times[0] && Times[2]<Times[0]);
        TestTrue(TEXT("Deep gut saves food but costs time"),Food[3]>Food[0] && Times[3]>Times[0]);
        Trial.Start(Runner,Source,5,0,true);
        Trial.Started=true;
        const FVector Start=Runner.Kin[0].Pos;
        TestTrue(TEXT("Tendons reduce dodge cost"),Runner.Evade(FVector::ForwardVector) && Runner.Breath==79);
        for (int I=0;I<Rate && Runner.Dodge>0;++I) TrialFrame(Trial,Runner,Dt);
        TestTrue(TEXT("A tendon rank extends the dodge by 32 cm"),
            FMath::Abs(FVector::Dist2D(Start,Runner.Kin[0].Pos)-237.)<.01);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStandGuard,"Tidekin.Sim.StandGuard",TrialFlags)
bool FTidekinStandGuard::RunTest(const FString&)
{
    FLineage Source,Runner;
    FWildTrial Trial;
    for (int Rate:{15,30,60,120})
    {
        const float Dt=1.f/Rate;
        for (int Mode=0;Mode<4;++Mode)
        {
            Trial.Start(Runner,Source,Mode==1 ? 3 : 4,0,true);
            Trial.Started=true;
            for (int I=0;I<Rate*11 && !Trial.Finished;++I)
            {
                if (Mode==0) Runner.Guard(Runner.State[0].Windup>0 && Runner.State[0].Windup<.23f);
                if (Mode==1 && FVector::Dist2D(Runner.Kin[0].Pos,Runner.Hunter.Pos)<=Runner.BiteRange())
                    Runner.Strike();
                TrialFrame(Trial,Runner,Dt);
                if (Mode==2 && Runner.HitFlash>0) break;
            }
            switch (Mode)
            {
            case 0: TestTrue(TEXT("A timed counter wins"),Trial.Finished && !Trial.Failed && Runner.Counters==1 && Trial.Hits==0); break;
            case 1: TestTrue(TEXT("Broader jaws repel in three bites"),Trial.Finished && !Trial.Failed && Runner.Repelled==1 && Trial.Hits==3); break;
            case 2: TestTrue(TEXT("Plates reduce the first hit"),FMath::IsNearlyEqual(Runner.Kin[0].Health,69.4f,.01f)); break;
            case 3: TestTrue(TEXT("Losing ends the practice round"),Trial.Finished && Trial.Failed); break;
            }
        }
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinFindFood,"Tidekin.Sim.FindFood",TrialFlags)
bool FTidekinFindFood::RunTest(const FString&)
{
    FLineage Source,Runner;
    FWildTrial Trial;
    for (int Rate:{15,30,60,120})
    {
        const float Dt=1.f/Rate;
        for (int Pick:{2,6,8})
        {
            Trial.Start(Runner,Source,Pick,0,true);
            Trial.Started=true;
            TestEqual(TEXT("Only ear fans hear the hunter at spawn"),Trial.Heard(Runner),Pick==8);
            Trial.Sense(Runner);
            TestEqual(TEXT("Only wide eyes find fruit from spawn"),Trial.Found,Pick==2);
            for (int I=0;I<Rate*8 && Runner.Nearby()!=0;++I)
                TrialFrame(Trial,Runner,Dt,FVector::ForwardVector);
            Trial.Sense(Runner);
            TestTrue(TEXT("Reach the fruit with no passive recovery"),Trial.Found && Runner.Nearby()==0 &&
                Runner.Kin[0].Health==55 && !Runner.Chasing);
            Runner.Interact();
            TrialFrame(Trial,Runner,Dt);
            TestTrue(TEXT("Feed to finish with the correct healing"),Trial.Finished && !Trial.Failed &&
                Runner.Kin[0].Health==(Pick==6 ? 63.f : 55.f));
        }
    }
    return true;
}
#endif
