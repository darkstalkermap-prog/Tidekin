#include "Starflight.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"

namespace TideSkyTests
{
    constexpr EAutomationTestFlags Flags=EAutomationTestFlags::EditorContext |
        EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext |
        EAutomationTestFlags::ProductFilter;
    bool Safe(const FStarflight& S)
    {
        if (!S.Valid() || S.Position.ContainsNaN() || S.Velocity.ContainsNaN() ||
            S.Position.Size()>S.Limit+.01 || FMath::Abs(S.Pitch)>89.01) return false;
        for (int I=0;I<S.Bodies;++I)
            if ((S.Position-S.Center(I)).Size()<S.Floor(I)-.01) return false;
        return true;
    }
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarsRoute,"Tidekin.Sim.StarSurvey",TideSkyTests::Flags)
bool FTidekinStarsRoute::RunTest(const FString&)
{
    FStarHelm Helm;
    Helm.Assist=true;
    for (int Fps : {15,30,60,120})
    {
        FStarflight S;
        S.Begin();
        int Records=0;
        float First=0;
        bool Safe=true;
        for (int Frame=0;Frame<48*Fps && !S.Complete();++Frame)
        {
            int Before=S.Count();
            S.Step(Helm,1.f/Fps);
            Safe&=TideSkyTests::Safe(S);
            if (S.Count()>Before)
            {
                if (!Records) First=S.Clock;
                Records++;
                TestTrue(TEXT("Ship surveyed at slow speed inside range"),S.InRange());
            }
        }
        AddInfo(FString::Printf(TEXT("Sky atlas at %d Hz, first %.2fs, %d worlds in %.2fs"),Fps,First,Records,S.Clock));
        TestTrue(TEXT("Assisted route visits four bodies within a minute"),S.Complete() && Records==4);
        TestTrue(TEXT("Reach first survey promptly"),First>0 && First<8.f);
        TestTrue(TEXT("Safe atmospheric clearance throughout"),Safe);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarsManual,"Tidekin.Sim.StarHelm",TideSkyTests::Flags)
bool FTidekinStarsManual::RunTest(const FString&)
{
    FStarflight S;
    FStarHelm Helm;
    Helm.Thrust=1;
    Helm.Boost=true;
    for (int Frame=0;Frame<360;++Frame) S.Step(Helm,1.f/60.f);
    TestTrue(TEXT("Thrust cannot breach a planet"),TideSkyTests::Safe(S) && S.Correction>0);
    TestTrue(TEXT("Manual approach can scan"),S.Known(0));
    S.Cycle();
    TestEqual(TEXT("Manual navigation advances to moon"),S.Target,1);
    Helm.Turn=1; Helm.Climb=.5f;
    S.Step(Helm,.25f);
    TestTrue(TEXT("Bank and pitch respond"),S.Yaw>12. && S.Pitch>4. && S.Bank>.4f);
    const double Speed=S.Velocity.Size();
    Helm=FStarHelm{};
    S.Step(Helm,.2f);
    TestTrue(TEXT("Momentum persists without thrust"),S.Velocity.Size()>Speed*.5 && S.Velocity.Size()<Speed);
    Helm.Brake=true;
    S.Step(Helm,1.f);
    TestTrue(TEXT("Decelerate to hover"),S.Velocity.Size()<.25);
    S.Position=FVector(-11500,0,0);
    S.Pitch=S.Yaw=0;
    Helm.Brake=false;
    Helm.Thrust=-1;
    S.Step(Helm,2.f);
    TestTrue(TEXT("Outer boundary also redirects thrust"),S.Correction>0 && TideSkyTests::Safe(S));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarArchive,"Tidekin.Sim.StarArchive",TideSkyTests::Flags)
bool FTidekinStarArchive::RunTest(const FString&)
{
    for (int32 Mask=0;Mask<16;++Mask)
    {
        FStarflight A,B;
        A.Scans=Mask;
        TArray<uint8> Bytes;
        FMemoryWriter Writer(Bytes);
        A.Pack(Writer);
        FMemoryReader Reader(Bytes);
        B.Pack(Reader);
        TestTrue(TEXT("Only discoveries persisted"),Bytes.Num()==4 && B.Scans==Mask && !Reader.IsError());
        TestTrue(TEXT("Relaunch points at first unknown body"),B.Complete() || !B.Known(B.Target));
    }
    int32 Mask=17;
    TArray<uint8> Invalid;
    FMemoryWriter Writer(Invalid);
    Writer<<Mask;
    FMemoryReader Reader(Invalid);
    FStarflight Bad;
    Bad.Pack(Reader);
    TestTrue(TEXT("Impossible discoveries rejected"),Reader.IsError() && !Bad.Valid());
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinEchoTrial,"Tidekin.Sim.EchoTiming",TideSkyTests::Flags)
bool FTidekinEchoTrial::RunTest(const FString&)
{
    for (int Fps : {15,30,60,120})
    {
        FStarflight Timing,Passive;
        Timing.Begin(); Passive.Begin();
        FStarHelm Helm;
        Helm.Assist=true;
        int Presses=0;
        bool InSync=true;
        for (int Frame=0;Frame<48*Fps && !Timing.Complete();++Frame)
        {
            Helm.Pulse=false;
            Passive.Step(Helm,1.f/Fps);
            if (!Timing.Known(Timing.Target) && Timing.EchoTap<0 && Timing.InRange() &&
                Timing.Signal>=Timing.EchoCenter())
            {
                Helm.Pulse=true;
                ++Presses;
            }
            Timing.Step(Helm,1.f/Fps);
            InSync&=Timing.Valid() && Timing.Scans==Passive.Scans && Timing.Target==Passive.Target;
        }
        TestTrue(TEXT("No extra piloting required for a full survey"),Passive.Complete() && Passive.Echoes==0);
        TestTrue(TEXT("Each first-pass pulse lands at the displayed time"),Presses==4 && Timing.EchoCount()==4);
        TestTrue(TEXT("Echoes never delay or skip a scan"),InSync);
        Timing.Begin();
        TestTrue(TEXT("New sortie retains all four echoes"),Timing.Valid() && Timing.Echoes==15);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinEchoRetry,"Tidekin.Sim.EchoRecovery",TideSkyTests::Flags)
bool FTidekinEchoRetry::RunTest(const FString&)
{
    FStarflight S;
    S.Position=S.Center(0)-FVector(3*S.Radius(0),0,0);
    S.Aim();
    FStarHelm Helm;
    S.Step(Helm,.23f);
    Helm.Pulse=true;
    S.Step(Helm,.01f);
    TestTrue(TEXT("Early press marked before the band"),S.EchoTap>=0 && !S.InBand(S.EchoTap));
    Helm.Pulse=false;
    S.Step(Helm,1.f);
    Helm.Pulse=true;
    S.Step(Helm,.01f);
    Helm.Pulse=false;
    S.Step(Helm,.85f);
    TestTrue(TEXT("Second tap cannot override the first. Map still credited"),S.Scans==1 && !S.Echoes && S.EchoTap<0);
    S.Step(Helm,1.1f);
    Helm.Pulse=true;
    S.Step(Helm,.01f);
    TestTrue(TEXT("Retry in the report earns one echo without a second scan"),S.Echoes==1 && S.Scans==1 && S.Report>0);
    S.Scans=15;
    S.Begin();
    TestTrue(TEXT("Postgame relaunch points to missing echo"),S.Target==1 && S.Echoes==1 && S.EchoTap<0);
    Helm.Assist=true;
    bool Approach=false;
    for (int Frame=0;Frame<30*20 && !S.Echoed(1);++Frame)
    {
        Helm.Pulse=S.InRange() && S.InBand(S.EchoPointer());
        Approach|=Helm.Pulse;
        S.Step(Helm,1.f/30);
    }
    TestTrue(TEXT("Assisted revisit grants the missing echo"),Approach && S.Echoes==3 && S.Scans==15);
    S.Scans=1;
    TestFalse(TEXT("An echo without its chart is invalid"),S.Valid());

    FStarflight Interrupted;
    Interrupted.Position=Interrupted.Center(0)-FVector(3*Interrupted.Radius(0),0,0);
    Interrupted.Aim();
    Helm=FStarHelm{};
    Interrupted.Step(Helm,1.24f);
    Helm.Pulse=true;
    Interrupted.Step(Helm,.05f);
    TestTrue(TEXT("First pulse waits for the survey"),Interrupted.InBand(Interrupted.EchoTap) && !Interrupted.Echoes);
    Interrupted.Cycle();
    TestTrue(TEXT("Switching targets cancels unfinished echoes"),Interrupted.EchoTap<0 && Interrupted.Signal==0 && !Interrupted.Echoes);
    return true;
}
#endif

