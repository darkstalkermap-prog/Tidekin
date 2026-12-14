#include "BasinMode.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "UnrealClient.h"
#include "Misc/CommandLine.h"

void ABasinMode::HerdJourney(APlayerController& PC,float Dt)
{
    static TArray<FKey> Held;
    static int Stage=0,Failed=0,Frame=0;
    static float Since=0,ShoreTime=0,Left=0;
    static FVector Began;
    static bool Retry=false;
    static TSet<FString> Seen;
    static const bool Film=FParse::Param(FCommandLine::Get(),TEXT("HerdFilm"));
    Since+=Dt;
    TArray<FKey> Keys;
    auto Check=[&](bool OK,const TCHAR* Why)
    {
        if (!OK) { UE_LOG(LogTemp,Error,TEXT("HerdJourney failed %s at stage %d"),Why,Stage); ++Failed; }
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
    auto& E=Escort;
    auto& F=Family;
    if (Clock>178 && Stage!=15)
    {
        UE_LOG(LogTemp,Error,TEXT("Escort stuck meadow %d attack %d at %s calf %s"),E.Meadow,E.Attack,
            *F.Kin[0].Pos.ToString(),*F.Herd[0].Pos.ToString());
        Check(false,TEXT("timeout")); Stage=15;
    }
    switch (Stage)
    {
    case 0: if (Since>1.25f) Next(EKeys::Two); break;
    case 1:
        if (Since<.6f) break;
        ShoreTime=F.Time; Began=F.Kin[0].Pos;
        Next(EKeys::Y); break;
    case 2:
        if (Since<1.15f) break;
        Check(F.Escort && E.Mode==FHerdPass::Ready,TEXT("open migration"));
        Capture(TEXT("Herdkeepers")); Next(EKeys::Q); break;
    case 3: if (Since>.6f) Next(EKeys::P); break;
    case 4:
        if (Since<.18f) break;
        Check(F.Paused,TEXT("pause"));
        Left=E.Time; Next(EKeys::W); break;
    case 5:
        if (Since<.33f) break;
        Check(F.Paused && E.Time==Left,TEXT("clock frozen"));
        Next(EKeys::P); break;
    case 6:
    {
        if (E.Mode==FHerdPass::Lost)
        {
            Check(!Retry && E.Calm==0 && E.Meadow==1 && CoastBefore->Herd.Crest==1,TEXT("partial reward"));
            if (Retry) {Stage=15; break;}
            Capture(TEXT("HerdRetry")); Retry=true; Next(EKeys::BackSpace); break;
        }
        if (E.Mode==FHerdPass::Ready)
        {
            if (!Held.Contains(EKeys::Q)) Keys.Add(EKeys::Q);
            break;
        }
        if (E.Mode==FHerdPass::Home)
        {
            if (E.Bloom<2.65f) break;
            Check(E.Stops==5 && E.Calm==3 && E.Duels==1 && E.Meadow==3 && F.Defenses==1 &&
                CoastBefore->Herd.Crest==3 && CoastBefore->Herd.Hearts==3,TEXT("safe herd"));
            Capture(TEXT("HerdHome")); Stage=8; Since=0; break;
        }
        const FVector C=F.Herd[0].Pos;
        const FVector D=C-F.Kin[0].Pos;
        if (D.X>153) Keys.Add(EKeys::W);
        if (D.X<40) Keys.Add(EKeys::S);
        if (F.Kin[0].Pos.Y<-123) Keys.Add(EKeys::D);
        if (F.Kin[0].Pos.Y>-96) Keys.Add(EKeys::A);
        if (E.Mode==FHerdPass::Rest && E.Bloom>1.6f)
        {
            if (Retry) Capture(E.Meadow==1 ? TEXT("FirstCrest") : TEXT("SecondCrest"));
            if (!Held.Contains(EKeys::Q)) Keys.Add(EKeys::Q);
        }
        if (Retry)
        {
            if (E.Attack==0 && C.X>1940) Capture(TEXT("ShellbackTrail"));
            if (E.Attack==1 && E.Rush>0 && E.Rush<.83f) Capture(TEXT("HerdBrace"));
            if (E.Attack==1 && E.Rush>0 && E.Rush<.97f) Keys.Add(EKeys::RightMouseButton);
            else if (E.Attacking() && E.Rush<.59f && !Held.Contains(EKeys::Q)) Keys.Add(EKeys::Q);
            if (E.Attack==3 && E.Rush>0 && E.Rush<1.05f) Capture(TEXT("HerdCall"));
            if (E.Attack==4 && E.Rush>0 && E.Rush<1.03f) Capture(TEXT("DoubleRush"));
            if (E.Display>0 && E.Display<.74f) Capture(TEXT("Rivalry"));
            if (Film && C.X>6110 && E.Mode==FHerdPass::Moving && Frame<420)
                FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/FString::Printf(TEXT("HerdFilm/Run%04d.png"),Frame++),true,false);
        }
        break;
    }
    case 7:
        if (Since<.25f) break;
        Check(E.Mode==FHerdPass::Ready && Story.Herd.Crest==1,TEXT("checkpoint survives retry"));
        Stage=6; break;
    case 8: if (Since>.25f) Next(EKeys::Enter); break;
    case 9:
        Check(!E.Active() && !F.Escort && Began.Equals(F.Kin[0].Pos,.01) && F.Time==ShoreTime &&
            Story.Herd.Crest==3 && Story.Herd.Valid(),TEXT("restore coast"));
        Next(EKeys::N); break;
    case 10:
        Check(Story.Herd.Hidden,TEXT("fold crest"));
        if (Since>.2f) Next(EKeys::N); break;
    case 11:
        Check(!Story.Herd.Hidden,TEXT("open crest"));
        Next(EKeys::Q); break;
    case 12:
        if (Since<.49f) break;
        Check(F.HerdSong>4,TEXT("shore song"));
        Next(EKeys::U); break;
    case 13:
        if (Since<1.1f) break;
        Check(Story.Page==EChapter::Studio,TEXT("visit studio"));
        Capture(TEXT("Sunburst")); Next(EKeys::U); break;
    case 14:
        if (Since<.2f) break;
        Check(Story.Page==EChapter::Shore,TEXT("return to coast"));
        // A final staged studio check exercises the tallest possible body
        // and the new crest together, independent of the gameplay segment.
        for (int& Rank:F.Ranks) Rank=3;
        Keys.Add(EKeys::U); Stage=16; Since=0; break;
    case 16:
        if (Since<.68f) { Keys.Add(EKeys::E); break; }
        if (Since<1.32f) break;
        Capture(TEXT("SunburstApex")); Stage=15; break;
    case 15:
        UE_LOG(LogTemp,Display,TEXT("HerdJourney result %s at %.2fs, %d screens, %d film frames"),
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
