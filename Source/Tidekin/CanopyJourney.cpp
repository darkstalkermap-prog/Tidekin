#include "BasinMode.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "UnrealClient.h"
#include "Misc/CommandLine.h"

void ABasinMode::CanopyJourney(APlayerController& PC,float Dt)
{
    static TArray<FKey> Held;
    static int Stage=0,Failed=0,Frame=0;
    static float Since=0,ShoreTime=0,Left=0;
    static FVector Began;
    static bool Caught=false;
    static int At=-1;
    static float Arrived=0;
    static TSet<FString> Seen;
    static const bool Film=FParse::Param(FCommandLine::Get(),TEXT("CanopyFilm"));
    Since+=Dt;
    TArray<FKey> Keys;
    auto Check=[&](bool OK,const TCHAR* Why)
    {
        if (!OK) { UE_LOG(LogTemp,Error,TEXT("CanopyJourney failed %s at stage %d"),Why,Stage); ++Failed; }
    };
    auto Next=[&](FKey K){Keys.Add(K); ++Stage; Since=0;};
    auto Capture=[](FString Name)
    {
        if (!Seen.Contains(Name))
        {
            Seen.Add(Name);
            FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/(Name+TEXT(".png")),true,false);
        }
    };
    auto& T=Climb;
    auto& F=Family;
    auto& Book=Story.Canopy;
    using C=FCanopyTrail;
    if (Clock>160 && Stage<20)
    {
        UE_LOG(LogTemp,Error,TEXT("Cloudroot stalled stage %d mode %d crown %d target %d at %s"),Stage,int(T.State),T.Current,T.Target,*T.Pos.ToString());
        Check(false,TEXT("timeout")); Stage=20;
    }
    if (Film && (Stage==9 || Stage==10) && Frame<1260 && T.Time>3.0f)
        FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/FString::Printf(TEXT("CanopyFilm/Leap%04d.png"),Frame++),true,false);
    switch (Stage)
    {
    case 0: if (Since>1.25f) Next(EKeys::Two); break;
    case 1:
        if (Since<.55f) break;
        ShoreTime=F.Time; Began=F.Kin[0].Pos;
        Next(EKeys::I); break;
    case 2:
        if (Since<1.45f) break;
        Check(T.State==C::Brief,TEXT("briefing"));
        Capture(TEXT("Cloudroot")); Next(EKeys::Enter); break;
    case 3: if (Since>.37f) Next(EKeys::P); break;
    case 4:
        if (Since<.1f) break;
        Check(T.Paused,TEXT("pause")); Left=T.Time; Next(EKeys::SpaceBar); break;
    case 5:
        if (Since<.24f) break;
        Check(T.Paused && T.Time==Left && !T.Charging,TEXT("paused actions"));
        Next(EKeys::P); break;
    case 6:
        if (Since<.34f) { Keys.Add(EKeys::A);break; }
        Check(FVector::Dist2D(T.Pos,T.Pad(0))>22,TEXT("walk on the tree"));
        Next(EKeys::BackSpace); break;
    case 7:
        if (Since<.32f) break;
        Check(T.Current==0 && T.Pos.Equals(T.Pad(0),.01),TEXT("restart"));
        Capture(TEXT("CrownPath")); Next(EKeys::SpaceBar); break;
    case 8:
        if (T.State==C::Recover && T.RecoverTime>.19f) { Caught=true; Capture(TEXT("VineCatch")); }
        if (Caught && T.State==C::Ready)
        {
            Check(T.Faults==1 && T.Current==0 && T.Pos.Equals(T.Pad(0),.01) && !Book.Seeds,TEXT("catch after early release"));
            Stage=9; Since=0;
        }
        break;
    case 9:
    {
        if (T.State==C::Nest)
        {
            if (At!=T.Current) {At=T.Current; Arrived=T.Time;}
            if (T.Time-Arrived<1.25f) break;
            Check(Book.Seeds==31 && T.Faults==1 && T.Centers>=6 && T.Growth>2.9f,TEXT("reached nest with all seeds"));
            Capture(TEXT("FernsNest")); Next(EKeys::E); break;
        }
        if (T.State==C::Ready)
        {
            if (At!=T.Current) {At=T.Current; Arrived=T.Time;}
            const float Wait=T.Time-Arrived;
            if (T.HasChoice() && !T.Gold(T.Target))
            {
                if (!Held.Contains(EKeys::Tab)) Keys.Add(EKeys::Tab);
                break;
            }
            if (Wait<(T.Gold(At) ? 1.83f : .75f))
            {
                if (Wait>1.49f && T.Gold(At))
                    Capture(At==13 ? TEXT("SpringLegs") : At==14 ? TEXT("HighForest") : At==15 ? TEXT("ClimbingPads") :
                        At==16 ? TEXT("SeedBranch") : TEXT("BalanceTail"));
                break;
            }
            if (At==0 && T.Charging && T.Charge+Dt*.48f/T.CycleTime()>=T.Optimum(F)) Capture(TEXT("SeedAim"));
            if (!T.Charging && T.Gold(T.Target) && FMath::Abs(FMath::Sin((T.Time+T.Optimum(F)*T.CycleTime())*1.57+T.Target*1.03))>.92) break;
            if (!T.Charging || T.Charge+Dt*.48f/T.CycleTime()<T.Optimum(F)) Keys.Add(EKeys::SpaceBar);
        }
        else if (T.State==C::Aloft)
        {
            const FVector Axis=(T.Pad(T.Target)-T.From).GetSafeNormal2D();
            const FVector Error=T.Pad(T.Target)-T.Mark-T.Steer;
            const double Across=Error.Dot(FVector(-Axis.Y,Axis.X,0));
            if (FMath::Abs(Across)>11.) Keys.Add(Across>0 ? EKeys::D : EKeys::A);
            if (T.Arc>.41f && T.Arc<.58f)
            {
                if (At==0) Capture(TEXT("FirstLeap"));
                if (At==15) Capture(TEXT("CrownLeap"));
                if (At==17) Capture(TEXT("TailLeap"));
            }
        }
        if (T.Faults>1){ Check(false,TEXT("repeat fall"));Stage=20; }
        break;
    }
    case 10:
        if (Since<3.58f) break;
        Check(T.State==C::Home && Book.Best>8 && Book.Best==T.Timer && T.NewBest && F.Time==ShoreTime &&
            F.Kin[0].Pos.Equals(Began,.1),TEXT("home with shore frozen"));
        Capture(TEXT("FernHome")); Next(EKeys::Enter); break;
    case 11:
        if (Since<.49f) break;
        Check(!T.Active() && F.CanopyStage==3 && Book.Count()==5 && F.Time<ShoreTime+.75f,TEXT("shore growth"));
        Capture(TEXT("ForestKin")); Next(EKeys::U); break;
    case 12:
        if (Since<1.32f) break;
        Check(Story.Page==EChapter::Studio && (!FApp::CanEverRender() || Preview.CanopyGrowth>2.9f),TEXT("studio"));
        Capture(TEXT("Cloudform")); Next(EKeys::U); break;
    case 13:
        if (Since<.33f) break;
        for (int& Rank:F.Ranks) Rank=3;
        Story.Reef.Beds=7; Story.Herd.Crest=3;
        Next(EKeys::I); break;
    case 14: if (Since>1.1f) { Capture(TEXT("CloudApex")); Next(EKeys::I); } break;
    case 15: if (Since>.21f) Next(EKeys::V); break;
    case 16:
        if (Since<1.1f) break;
        Check(Air.Active() && (!FApp::CanEverRender() || Preview.CanopyGrowth==3),TEXT("in flight"));
        Next(EKeys::V);break;
    case 17: if (Since>.31f) Next(EKeys::K); break;
    case 18:
        if (Since<1.04f) break;
        Check(Dive.Active() && (!FApp::CanEverRender() || Preview.CanopyGrowth==3),TEXT("on reef"));
        Capture(TEXT("CloudSwimmer")); Next(EKeys::K); break;
    case 19: if(Since>.2f) { Check(!Dive.Active(),TEXT("land")); Stage=20; } break;
    case 20:
        UE_LOG(LogTemp,Display,TEXT("CanopyJourney result %s at %.2fs, %d screens, %d film frames"),
            Failed ? TEXT("FAIL") : TEXT("PASS"),Clock,Seen.Num(),Frame);
        FPlatformMisc::RequestExitWithStatus(false,Failed?1:0); ++Stage; break;
    }
    auto Key=[&](FKey K,bool Press)
    {
        PC.InputKey(FInputKeyEventArgs(nullptr,FInputDeviceId::CreateFromInternalId(0),K,
            Press ? IE_Pressed : IE_Released,Press ? 1.f : 0.f,false,FPlatformTime::Cycles64()));
    };
    for (FKey K:Held) if (!Keys.Contains(K)) Key(K,false);
    for (FKey K:Keys) if (!Held.Contains(K)) Key(K,true);
    Held=MoveTemp(Keys);
}
#endif
