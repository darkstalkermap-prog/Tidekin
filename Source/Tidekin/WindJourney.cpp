#include "BasinMode.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "UnrealClient.h"
#include "Misc/CommandLine.h"

void ABasinMode::WindJourney(APlayerController& PC,float Dt)
{
    static TArray<FKey> Held;
    static int Stage=0, Route=0, Failed=0, Frame=0;
    static bool Shot=false,Flown=false;
    static float Since=0, ShoreTime=0, PauseAt=0;
    static FVector Began;
    static const bool Film=FParse::Param(FCommandLine::Get(),TEXT("WindFilm"));
    Since+=Dt;
    TArray<FKey> Keys;
    auto Check=[&](bool OK,const TCHAR* Why)
    {
        if (!OK) { UE_LOG(LogTemp,Error,TEXT("WindJourney failed %s at stage %d"),Why,Stage); ++Failed; }
    };
    auto Next=[&](FKey K){Keys.Add(K); ++Stage; Since=0;};
    auto Capture=[](FString Name)
    {
        FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/Name,true,false);
    };
    auto& A=Air;
    auto& F=Family;
    auto& S=Story;
    using Flight=FWindway::EFlight;
    if (Clock>240) { Check(false,TEXT("time limit")); Stage=21; }
    switch (Stage)
    {
    case 0: if (Since>1.25f) Next(EKeys::Two); break;
    case 1:
        if (Since>.2f) Next(EKeys::V);
        break;
    case 2:
        if (Since<.25f) break;
        Check(!A.Active() && S.Page==EChapter::Shore,TEXT("must earn a trait"));
        F.Meals=3; Next(EKeys::G); break;
    case 3: if (Since>.2f) Next(EKeys::One); break;
    case 4: if (Since>.2f) Next(EKeys::Enter); break;
    case 5:
        if (Since<.3f) break;
        Check(F.Generation==2 && F.Ranks[0]==1,TEXT("heir leads"));
        ShoreTime=F.Time;
        Began=F.Kin[F.Active].Pos;
        Next(EKeys::V); break;
    case 6:
        if (Since<1.42f) break;
        Check(A.Mode==Flight::Map,TEXT("open windways"));
        Capture(TEXT("Windways.png")); Next(EKeys::Three); break;
    case 7: if (Since>.2f) Next(EKeys::Enter); break;
    case 8:
        if (Since<.2f) break;
        Check(A.Mode==Flight::Map && A.Route==2,TEXT("later course locked"));
        Next(EKeys::One); break;
    case 9: if (Since>.2f) Next(EKeys::Enter); break;
    case 10: if (Since>.8f) Next(EKeys::P); break;
    case 11:
        if (Since<.2f) break;
        Check(A.Mode==Flight::Pause,TEXT("pause"));
        PauseAt=A.Time;
        Next(EKeys::W); break;
    case 12:
        if (Since<.5f) break;
        Check(A.Time==PauseAt && A.Offset.IsNearlyZero(),TEXT("paused glide frozen"));
        Next(EKeys::P); break;
    case 13:
        if (A.Mode!=Flight::Home) { Keys.Add(EKeys::LeftShift); Keys.Add(EKeys::D); break; }
        Check(A.Hits<A.Goal() && !S.Style.Flights.Count(),TEXT("missed route gives no prize"));
        Capture(TEXT("WindRetry.png")); Next(EKeys::R); break;
    case 14:
        if (A.Mode==Flight::Map)
        {
            if (!Held.Contains(EKeys::Enter)) Keys.Add(EKeys::Enter);
            break;
        }
        if (A.Mode==Flight::Home)
        {
            if (!Flown) break;
            Check(A.Hits==A.Gates() && A.First && S.Style.Flights.Count()==Route+1,TEXT("clean run"));
            if (!Shot)
            {
                if (Route==2) Capture(TEXT("Reunion.png"));
                Shot=true; Since=0;
            }
            if (Since<.8f) break;
            if (++Route==3) Next(EKeys::Enter);
            else { Keys.Add(EKeys::Enter); Shot=false; Flown=false; }
            break;
        }
        Flown=true;
        if (Film && Route==0 && Frame<390) Capture(FString::Printf(TEXT("WindFilm/Fly%04d.png"),Frame++));
        else if (A.Next<2 && A.Time>(Route==1 ? 1.9f : Route==2 ? 1.65f : 2.8f) && !Shot)
        {
            Capture(Route==0 ? TEXT("FirstLight.png") : Route==1 ? TEXT("Saltwind.png") : TEXT("HighPass.png"));
            Shot=true;
        }
        if (A.Next>1) Shot=false;
        {
            FVector2D Gap=A.Target(A.Next)-A.Offset-A.Velocity*.125;
            if (Gap.X>44) Keys.Add(EKeys::D);
            if (Gap.X<-44) Keys.Add(EKeys::A);
            if (Gap.Y>44) Keys.Add(EKeys::W);
            if (Gap.Y<-44) Keys.Add(EKeys::S);
            if (Route==1 && A.Next<2) Keys.Add(EKeys::LeftShift);
            if (Route==2 && A.Next==3) Keys.Add(EKeys::SpaceBar);
        }
        break;
    case 15:
        Check(!A.Active() && Began.Equals(F.Kin[0].Pos,.01) && F.Time==ShoreTime && S.SecondsToCrest()==64,TEXT("return without time loss"));
        Next(EKeys::U); break;
    case 16: if (Since>.2f) Next(EKeys::Five); break;
    case 17:
        if (Since<.6f) break;
        Check(S.Style.Selection().Sunwing && !S.Style.Sunwing,TEXT("preview Sunwing"));
        Capture(TEXT("Sunwing.png")); Next(EKeys::Enter); break;
    case 18:
        if (Since<.3f) break;
        Check(S.Style.Sunwing && S.Page==EChapter::Shore && S.Style.Flights.Count()==3,TEXT("apply reward"));
        Next(EKeys::V); break;
    case 19: if (Since>1.2f) { Capture(TEXT("WindRecords.png")); Next(EKeys::V); } break;
    case 20:
        if (Since<.3f) break;
        Check(!A.Active() && S.Style.ValidAward(),TEXT("exit to shore"));
        ++Stage; break;
    case 21:
        UE_LOG(LogTemp,Display,TEXT("WindJourney result %s at %.2fs"),Failed ? TEXT("FAIL") : TEXT("PASS"),Clock);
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
