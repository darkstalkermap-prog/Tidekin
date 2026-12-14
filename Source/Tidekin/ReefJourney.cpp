#include "BasinMode.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "UnrealClient.h"
#include "Misc/CommandLine.h"

void ABasinMode::ReefJourney(APlayerController& PC,float Dt)
{
    static TArray<FKey> Held;
    static int Stage=0,Failed=0,Frame=0;
    static float Since=0,ShoreTime=0,Left=0;
    static FVector Began;
    static float NextPing=0;
    static TSet<FString> Seen;
    static const bool Film=FParse::Param(FCommandLine::Get(),TEXT("ReefFilm"));
    Since+=Dt;
    TArray<FKey> Keys;
    auto Check=[&](bool OK,const TCHAR* Why)
    {
        if (!OK) { UE_LOG(LogTemp,Error,TEXT("ReefJourney failed %s at stage %d"),Why,Stage); ++Failed; }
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
    auto& D=Dive;
    auto& F=Family;
    auto& Book=Story.Reef;
    if (Clock>130 && Stage<20)
    {
        UE_LOG(LogTemp,Error,TEXT("Reef stalled stage %d mode %d at %s target %d air %.2f"),Stage,int(D.Mode),*D.Pos.ToString(),D.Target,D.Air);
        Check(false,TEXT("timeout")); Stage=20;
    }
    switch (Stage)
    {
    case 0: if (Since>1.25f) Next(EKeys::Two); break;
    case 1:
        if (Since<.6f) break;
        ShoreTime=F.Time; Began=F.Kin[0].Pos;
        Next(EKeys::K); break;
    case 2:
        if (Since<1.25f) break;
        Check(D.Mode==FReefDive::Brief,TEXT("dive briefing"));
        Capture(TEXT("Undertow")); Next(EKeys::Enter); break;
    case 3: if (Since>.42f) Next(EKeys::P); break;
    case 4:
        if (Since<.1f) break;
        Check(D.Paused,TEXT("dive paused"));
        Left=D.Travel; Next(EKeys::W); break;
    case 5:
        if (Since<.25f) break;
        Check(D.Paused && D.Travel==Left,TEXT("paused clock"));
        Next(EKeys::P); break;
    case 6:
        if (D.Pos.Z>=D.OxyDepth && D.Air>=99.95f) { Capture(TEXT("ReefSurface")); Next(EKeys::BackSpace); }
        else {Keys.Add(EKeys::SpaceBar); Keys.Add(EKeys::LeftShift);}
        break;
    case 7:
        if (Since<.3f) break;
        Check(D.Mode==FReefDive::Search && D.Visited==0 && D.Air<100,TEXT("restart"));
        Next(EKeys::Tab); break;
    case 8:
        if (Since<.3f) break;
        Check(D.Target==1,TEXT("choose garden"));
        Next(EKeys::BackSpace); break;
    case 9:
    {
        if (D.Mode==FReefDive::Lost) { Check(false,TEXT("failed to return")); Stage=20; break; }
        if (D.Mode==FReefDive::Safe)
        {
            if (D.Flash>1.42f) break;
            Capture(TEXT("SpringHome"));
            Check(Book.Beds==7 && Book.Best==D.Travel && D.Record && D.Surge<D.Limit && D.Travel>10,TEXT("blue spring"));
            Check(F.Time==ShoreTime && F.Kin[0].Pos.Equals(Began,.1),TEXT("shore stayed still"));
            Next(EKeys::Enter); break;
        }
        if (Film && D.Travel>.45f && Frame<1080)
            FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/FString::Printf(TEXT("ReefFilm/Dive%04d.png"),Frame++),true,false);
        if (D.Flash>.85f)
        {
            if (D.Flash<1.13f)
                Capture(Book.Count()==1 ? TEXT("GillFronds") : Book.Count()==2 ? TEXT("Paddles") : TEXT("TailFluke"));
            break;
        }
        if (D.Mode==FReefDive::Escape && D.Surge>4.1 && D.Surge<4.8) Capture(TEXT("Breakers"));
        if (D.Visited==0 && D.Travel>1.6 && D.Travel<2.5) Capture(TEXT("FirstDive"));
        if (D.Visited==1 && D.Flash<=0 && D.Travel>10.7 && D.Travel<11.6) Capture(TEXT("ReefCurrent"));
        if (D.Near()>=0)
        {
            Keys.Add(EKeys::E);
            if (D.Visited==0 && D.Restore>.4f) Capture(TEXT("RainBells"));
            break;
        }
        const auto To=D.Garden(D.Target)-D.Pos;
        const float Angle=FMath::Abs(FMath::FindDeltaAngleDegrees(D.Yaw,float(To.Rotation().Yaw)));
        if (D.Travel>NextPing && Angle>3 && !Held.Contains(EKeys::Q)) {Keys.Add(EKeys::Q); NextPing=D.Travel+.6f;}
        if (To.Size2D()>91.) Keys.Add(EKeys::W);
        if (To.Size2D()<360 && FMath::Abs(To.Z)>145.) Keys.Add(To.Z>0 ? EKeys::SpaceBar : EKeys::LeftControl);
        if (To.Size()>1060.) Keys.Add(EKeys::LeftShift);
        break;
    }
    case 10:
        if (Since<.33f) break;
        Check(!D.Active() && F.Time<ShoreTime+.6f && Book.Beds==7,TEXT("resume shore"));
        Next(EKeys::K); break;
    case 11: if (Since>.28f) Next(EKeys::F); break;
    case 12:
        if (Since<1.38f) {Keys.Add(EKeys::W); Keys.Add(EKeys::LeftControl); break;}
        if (Since<2.15f) {Keys.Add(EKeys::Right); Keys.Add(EKeys::Down); break;}
        if (Since<2.65f) break;
        Check(D.Mode==FReefDive::Roam && D.Air==100 && D.Visited==0 && D.Grow==3,TEXT("unlocked free swim"));
        Capture(TEXT("ReefRoam")); Next(EKeys::K); break;
    case 13: if (Since>.5f) Next(EKeys::U); break;
    case 14:
        if (Since<1.2f) break;
        Check(Story.Page==EChapter::Studio && Book.Count()==3,TEXT("shore anatomy"));
        Capture(TEXT("TideFins")); Next(EKeys::U); break;
    case 15:
        if (Since<.25f) break;
        // Stage the most demanding pose after the unmodified playthrough.
        for (int& Rank:F.Ranks) Rank=3;
        Story.Herd.Crest=3;
        Story.Climate=1;
        F.Time=32.f;
        ++Stage; Since=0; break;
    case 16:
        if (Since<.45f) break;
        Check(Story.Front(F)>.6f,TEXT("shore squall"));
        Capture(TEXT("RainSquall")); Next(EKeys::U); break;
    case 17:
        if (Since<.73f) {Keys.Add(EKeys::E);break;}
        if (Since<1.31f) break;
        Capture(TEXT("ReefApex")); Next(EKeys::U); break;
    case 18:
        if (Since>.25f) Next(EKeys::V);
        break;
    case 19:
        if (Since<1.35f) break;
        Check(Air.Active() && Book.Count()==3 && (!FApp::CanEverRender() || Preview.ReefGrowth==3),TEXT("keep reef growth in flight"));
        Capture(TEXT("ReefFlight")); Next(EKeys::V); break;
    case 20:
        UE_LOG(LogTemp,Display,TEXT("ReefJourney result %s at %.2fs, %d screens, %d film frames"),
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
