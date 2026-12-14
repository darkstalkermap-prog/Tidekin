#include "BasinMode.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "UnrealClient.h"
#include "Engine/Engine.h"
#include "GameFramework/GameUserSettings.h"

void ABasinMode::StarJourney(APlayerController& PC,float Dt)
{
    static TArray<FKey> Held;
    static int Stage=0,Errors=0;
    static float Since=0,Freeze=0;
    static TSet<FString> Seen;
    static bool Miss=false,Near=false;
    TArray<FKey> Keys;
    auto Advance=[&](FKey K){Keys.Add(K); Since=0; ++Stage;};
    auto Check=[&](bool Condition,const TCHAR* Detail)
    {
        if (!Condition) { ++Errors; UE_LOG(LogTemp,Error,TEXT("StarJourney failed at %d %s"),Stage,Detail); }
    };
    auto Capture=[](FString Name)
    {
        if (!Seen.Contains(Name))
        {
            Seen.Add(Name);
            FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/(Name+TEXT(".png")),true,false);
        }
    };
    auto& T=GrovePath;
    auto& F=Family;
    auto& Record=Story.Grove;
    const FVector Pos=F.Kin[F.Active].Pos;
    Since+=Dt;
    if (Clock>161 && Stage<14)
    {
        UE_LOG(LogTemp,Error,TEXT("StarJourney timeout at %d site %d pos %s health %.1f"),Stage,T.Target,*Pos.ToString(),F.Kin[F.Active].Health);
        Stage=14; ++Errors;
    }
    switch (Stage)
    {
    case 0: if (Since>1.15f) Advance(EKeys::F2); break;
    case 1:
        if (Since<.5f) break;
        Check(OptionsOpen,TEXT("settings open"));
        if (FParse::Param(FCommandLine::Get(),TEXT("TidekinDisplayTest")) &&
            FParse::Param(FCommandLine::Get(),TEXT("RenderOffscreen")))
        {
            static int DisplayStep=0;
            static const bool OriginalCamera=SteadyCamera;
            static const int OriginalVolume=MusicLevel;
            auto* User=GEngine->GetGameUserSettings();
            Since=0;
            switch (DisplayStep++)
            {
            case 0: Keys.Add(EKeys::F11); break;
            case 1:
                Check(Fullscreen && User && User->GetFullscreenMode()==EWindowMode::WindowedFullscreen,TEXT("enter fullscreen"));
                Keys.Add(EKeys::F4); Keys.Add(EKeys::C); break;
            case 2:
                Check(SteadyCamera!=OriginalCamera && MusicLevel!=OriginalVolume,TEXT("sound and camera"));
                Keys.Add(EKeys::F3); break;
            case 3:
                Check(!Fullscreen && WindowSize==2 && User && User->GetFullscreenMode()==EWindowMode::Windowed &&
                    User->GetScreenResolution()==FIntPoint(1920,1080),TEXT("back to windowed"));
                UE_LOG(LogTemp,Display,TEXT("Display check result %s"),Errors ? TEXT("FAIL") : TEXT("PASS"));
                FPlatformMisc::RequestExitWithStatus(false,Errors?1:0); ++Stage; break;
            }
            break;
        }
        Capture(TEXT("FieldGuide")); Advance(EKeys::Escape); break;
    case 2: if (Since>.2f) {Check(!OptionsOpen,TEXT("close")); Advance(EKeys::Two);} break;
    case 3: if (Since>.75f) Advance(EKeys::Enter); break;
    case 4:
        if (Since<1.1f) break;
        Check(T.Tracking,TEXT("moth appears")); Capture(TEXT("Starfall")); Advance(EKeys::P); break;
    case 5:
        Check(F.Paused,TEXT("paused")); Freeze=F.Time; Advance(EKeys::Up);break;
    case 6:
        if (Since<.23f) break;
        Check(F.Time==Freeze,TEXT("pause holds")); Advance(EKeys::P); break;
    case 7:
    {
        if (!T.Tracking)
        {
            Check(Record.Blooms==3 && F.Living()==3 && Record.Centers>=6 && Miss,TEXT("all three groves and family returned"));
            Stage=8; Since=0; break;
        }
        if (T.Flash>0)
        {
            if (T.Flash<2.23f) Capture(Record.Blooms==1 ? TEXT("StarFeelers") : Record.Blooms==2 ? TEXT("AmberFins") : TEXT("LanternPlume"));
            break;
        }
        if (T.Singing())
        {
            if (!Miss && T.Phase<.2f) {Keys.Add(EKeys::Enter); Miss=true;break;}
            if (T.Phase>=.47f && T.Phase<.61f && !Held.Contains(EKeys::Enter) && T.Answer<.01f)
            {
                if (!Near) { Capture(TEXT("EchoNote")); Near=true; }
                Keys.Add(EKeys::Enter);
            }
            if (T.Target==2 && T.Notes==2 && T.Voice>.5f) Capture(TEXT("MothSong"));
        }
        else
        {
            Keys.Add(EKeys::Up);
            if (T.Target==0 && Pos.Y>950.) Capture(TEXT("Dewbell"));
            if (T.Target==1 && Pos.Y>5100.) Capture(TEXT("AmberWood"));
            if (T.Target==2 && Pos.Y>9000.) Capture(TEXT("StarGrove"));
            if (T.Target==3 && Pos.Y<4000.) Capture(TEXT("MothsHome"));
        }
        break;
    }
    case 8: if (Since>.75f) Advance(EKeys::Enter); break;
    case 9:
        if (Since<.28f) break;
        Check(Record.Rest>22 && F.Grace>5,TEXT("lantern call")); Capture(TEXT("LanternCall")); Advance(EKeys::U); break;
    case 10:
        if (Since<1.12f) break;
        Check(Story.Page==EChapter::Studio && F.StarStage==3,TEXT("studio")); Capture(TEXT("StarStudio")); Advance(EKeys::U); break;
    case 11: if (Since>.22f) Advance(EKeys::I); break;
    case 12: if (Since>1.f) {Check(Climb.Active(),TEXT("cloudroot"));Capture(TEXT("StarCrown"));Advance(EKeys::I);} break;
    case 13: if (Since>.31f) { Stage=14; } break;
    case 14:
        UE_LOG(LogTemp,Display,TEXT("StarJourney result %s at %.2fs, %d screens"),Errors ? TEXT("FAIL") : TEXT("PASS"),Clock,Seen.Num());
        FPlatformMisc::RequestExitWithStatus(false,Errors?1:0); ++Stage; break;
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
