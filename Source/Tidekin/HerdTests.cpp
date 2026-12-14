#include "HerdPass.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
#include "Settlements.h"
#include "BasinScenery.h"
namespace
{
    constexpr auto EscortChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
        EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHerdPace,"Tidekin.Sim.HerdPace",EscortChecks)
bool FTidekinHerdPace::RunTest(const FString&)
{
    FSettlement Town;
    int Clean=0;
    double Closest=10000;
    for (int Hz:{15,30,60,120}) for (int Plan=0;Plan<4;++Plan)
    {
        FLineage Original,F;
        if (Plan) Original.Ranks[Plan==1 ? 0 : Plan==2 ? 4 : 7]=3;
        FHerdPass E;
        E.Begin(F,Original);
        const float Dt=1.f/Hz;
        for (int Tick=0;Tick<Hz*88 && !E.Finished();++Tick)
        {
            if (E.Calling() || (E.Rush>0 && E.Rush<=.86f)) E.Call(F);
            const double Dx=F.Herd[0].Pos.X-F.Kin[0].Pos.X;
            FVector Go(FMath::Clamp((Dx-127.)*.016,0.,1.),FMath::Clamp((-117.-F.Kin[0].Pos.Y)*.01,-.7,.7),0);
            F.Update(Dt,Go,false);
            E.Step(F,Dt);
            F.ResolveBodies(Town,0,Dt);
            for (int I=20;I<24;++I) Closest=FMath::Min(Closest,FVector::Dist2D(F.Herd[I].Pos,F.Herd[0].Pos));
        }
        if (E.Mode!=FHerdPass::Home || E.Calm!=3 || E.Meadow!=3 || E.Duels!=1 || E.Stops!=5)
        {
            AddError(FString::Printf(TEXT("Escort %d Hz plan %d meadow %d attack %d at %.2f lead %s calf %s"),
                Hz,Plan,E.Meadow,E.Attack,E.Time,*F.Kin[0].Pos.ToString(),*F.Herd[0].Pos.ToString()));
            return false;
        }
        ++Clean;
    }
    AddInfo(FString::Printf(TEXT("Herdkeepers %d full crossings, minimum calf to adult %.1f cm"),Clean,Closest));
    return TestTrue(TEXT("Calf stays clear of the adults"),Closest>60);
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHerdDefense,"Tidekin.Sim.HerdDefense",EscortChecks)
bool FTidekinHerdDefense::RunTest(const FString&)
{
    FLineage Original,F;
    FHerdPass E;
    auto Prepare=[&](){
        E.Begin(F,Original); E.Call(F);
        F.Herd[0].Pos.X=2360;
        F.Kin[0].Pos=F.Herd[0].Pos-FVector(160,0,0);
        E.Step(F,.02f);
    };
    Prepare();
    TestTrue(TEXT("The approach begins with a warning"),E.Attacking() && !E.Call(F));
    F.Paused=true;
    const float Left=E.Rush;
    E.Step(F,1);
    TestTrue(TEXT("Pause protects the countdown"),E.Rush==Left && !E.Call(F));
    F.Paused=false;
    E.Rush=.15f; F.Guard(true); F.GuardTime=.8f;
    for(int J=0;J<10;++J) E.Step(F,.02f);
    TestTrue(TEXT("Holding guard close to the calf spends breath"),F.Defenses==1 && E.Calm==3 && F.Breath==69 && E.Stops==1);
    Prepare(); E.Rush=.01f; F.Guard(true); E.Step(F,.02f);
    TestTrue(TEXT("Timing the brace conserves breath"),F.Counters==1 && E.Calm==3 && F.Breath==100);
    Prepare(); E.Rush=.01f; F.Kin[0].Pos.X-=800; F.Guard(true);
    TestFalse(TEXT("Calling from too far away cannot save Moss"),E.Call(F));
    E.Step(F,.02f);
    TestTrue(TEXT("A distant brace fails"),E.Calm==2 && F.Defenses==0);
    Prepare(); E.Rush=.01f; E.Calm=1; E.Step(F,.02f);
    TestTrue(TEXT("Panic ends the run"),E.Mode==FHerdPass::Lost && !E.Call(F));
    Prepare(); E.Time=119.99f; E.Step(F,.02f);
    TestTrue(TEXT("Running out of time closes the pass"),E.Mode==FHerdPass::Lost);
    Original.Ranks[4]=3;
    Prepare(); F.Enemy(0).Pos=F.Kin[0].Pos+FVector(480,0,0);
    if (!TestTrue(TEXT("Crownback can stun the ambusher"),F.Awaken())) return false;
    E.Step(F,.02f);
    TestTrue(TEXT("Bellow stops an active hunt"),E.Stops==1 && E.Calm==3);
    Original.Ranks[4]=0; Original.Ranks[8]=3;
    Prepare(); F.Awaken(); E.Rush=.7f; E.Step(F,.02f);
    TestTrue(TEXT("Tidefin can mask the calf at close range"),E.Stops==1 && E.Radius(F)>780);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHerdBond,"Tidekin.Sim.HerdBond",EscortChecks)
bool FTidekinHerdBond::RunTest(const FString&)
{
    FLineage F;
    F.Herd[0].Pos=F.Kin[0].Pos+FVector(850,0,0);
    F.HerdSong=4; F.Update(.05f,FVector::ZeroVector,false);
    TestTrue(TEXT("Survey call attracts nearby grazers"),F.Herd[0].Pos.X<-600 && F.Herd[0].Pace>0);
    F.Hunter.Pos=F.Herd[0].Pos-FVector(320,0,0);
    F.Update(.05f,FVector::ZeroVector,false);
    TestTrue(TEXT("A nearby predator overrides trust"),F.Herd[0].AttemptedStep.X>0);
    FHerdRecord R;
    TestTrue(TEXT("The deepest meadow survives restarts"),R.Record(1,1,10) && R.Record(2,2,19) &&
        !R.Record(1,3,11) && R.Crest==2);
    TestTrue(TEXT("Calm beats time and a tie uses the faster time"),R.Record(3,2,45) && R.Record(3,3,47) &&
        !R.Record(3,1,35) && R.Record(3,3,43) && !R.Record(3,3,49) && R.Seconds==43 && R.Hearts==3);
    return true;
}
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHerdTrails,"Tidekin.Sim.HerdTrails",EscortChecks)
bool FTidekinHerdTrails::RunTest(const FString&)
{
    FLineage F;
    double Closest=1.e5,Deflection=0;
    int Count=0;
    for (int Step=0;Step<960;++Step)
    {
        for (int I=16;I<24;++I)
        {
            const float Clock=Step*.25f;
            const FVector A=F.Migration(I,Clock);
            const FVector B=F.Migration(I^1,Clock);
            if (A.Size2D()>F.Radius-125 || FVector::Dist2D(A,F.Migration(I,Clock+.25f))>28)
            { AddError(TEXT("A highland companion left its lane")); return false; }
            const FVector P=BasinScenery::Resolve(A,80.f);
            Deflection=FMath::Max(Deflection,FVector::Dist2D(A,P));
            Closest=FMath::Min(Closest,FVector::Dist2D(A,B));
            ++Count;
        }
    }
    AddInfo(FString::Printf(TEXT("Migration lanes %d samples, closest companion %.2f cm, maximum scenery deflection %.2f cm"),Count,Closest,Deflection));
    TestTrue(TEXT("Walking lanes separate both animals and avoid the cliffs"),Closest>196 && Deflection<90);
    F.Herd[16].Pos=FVector(10800,0,0);
    F.Herd[17].Pos=FVector(11100,0,0);
    F.Enemy(3).Pos=FVector(11485,0,0);
    F.Grazing[16]=3;
    F.Update(.04f,FVector::ZeroVector,false);
    TestTrue(TEXT("A companion interrupted its meal before danger reached it"),
        F.Grazing[16]==0 && F.Herd[16].Pace>220 && F.Herd[16].AttemptedStep.X<0);
    return true;
}
#endif
