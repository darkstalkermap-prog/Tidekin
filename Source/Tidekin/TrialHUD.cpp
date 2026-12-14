#include "BasinMode.h"
#include "Camera/PlayerCameraManager.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "GameFramework/PlayerController.h"
#include "Styling/CoreStyle.h"

void ABasinHUD::TrialPanel(const ABasinMode& Game,float W,float H,float K)
{
    const auto& F=Game.Family;
    const auto& Trial=Game.Trial;
    const auto& Style=Game.Story.Style;
    const auto& Lead=F.Kin[0];
    const int Pick=Trial.Trait,Course=Trial.Course(Pick);
    const float X=W*.5f,Y=H*.5f;
    const FLinearColor Ink(.005f,.018f,.024f,.93f),Shade(.03f,.085f,.087f,.97f),Mint(.44f,.94f,.73f),
        Gold(1,.64f,.20f),Ivory(1,.95f,.87f),Mist(.64f,.75f,.76f),Flame(1,.32f,.19f),Aqua(.32f,.78f,1);
    const auto Accent=Trial.Proposed ? Gold : Mint;
    auto Box=[&](float L,float Top,float Width,float Height,FLinearColor Color)
    {
        DrawRect(Color,L*K,Top*K,Width*K,Height*K);
    };
    auto Type=[&](FString Text,float L,float Top,int Size,FLinearColor Color,bool Bold=false)
    {
        auto Face=FCoreStyle::GetDefaultFontStyle(Bold ? TEXT("Bold") : TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(FVector2D(L*K,Top*K),FText::FromString(Text),Face,Color);
        Item.Font=GEngine->GetMediumFont();
        Canvas->DrawItem(Item);
    };
    auto Bar=[&](float Left,float Top,float Width,float Value,FLinearColor Color)
    {
        Box(Left,Top,Width,5,Shade);
        Box(Left,Top,Width*FMath::Clamp(Value*.01f,0.f,1.f),5,Color);
    };
    auto Count=[&]() {return int(FMath::CountBits(uint32(Style.Trials)));};
    const TCHAR* Title=Trial.Name(Pick);
    const TCHAR* Variant=Trial.Proposed ? Game.TrialLocked ? TEXT("LOCKED PREVIEW") : TEXT("PROPOSED") : TEXT("CURRENT");
    const TCHAR* Switch=Trial.Proposed ? TEXT("X    Try current body") : TEXT("X    Try proposed body");
    const int Rank=F.Ranks[Pick];
    Box(24,24,296,112,Ink);
    Box(24,24,4,112,Accent);
    Type(FString::Printf(TEXT("WILD TRIALS    /    %s"),Variant),43,39,13,Accent,true);
    Type(FString::Printf(TEXT("%s    %d / 3"),F.TraitName(Pick),Rank),42,65,21,Ivory,true);
    Type(F.CoatName(F.Coat),43,101,15,Mist);
    Box(W-320,24,296,112,Ink);
    Type(Title,W-301,37,21,Ivory,true);
    Type(FString::Printf(TEXT("%.2f s"),Trial.Elapsed),W-128,41,16,Accent,true);
    Type(TEXT("Breath"),W-301,72,15,Mist);
    Bar(W-213,81,170,F.Breath,Mint);
    Type(Course==0 ? TEXT("Food") : TEXT("Health"),W-301,100,15,Mist);
    Bar(W-213,109,170,Course==0 ? F.Food : Lead.Health,Course==0 ? Gold : Flame);

    Box(X-400,H-69,800,46,Ink);
    Type(Switch,X-377,H-56,16,Accent,true);
    Type(TEXT("Backspace    Retry"),X-128,H-56,16,Ivory,true);
    Type(TEXT("G    Back to inheritance"),X+155,H-56,16,Mint,true);

    if (Trial.Finished)
    {
        const float L=X-363,T=Y-180;
        Box(L,T,726,356,Ink);
        Box(L,T,726,4,Trial.Failed ? Flame : Mint);
        Type(Trial.Failed ? TEXT("Try again with a different approach") :
            Course==0 ? TEXT("Across the pond") : Course==2 ? TEXT("Sunfruit found") :
            F.Counters ? TEXT("Perfect counter") : TEXT("Bankstalker driven off"),L+28,T+21,28,Ivory,true);
        Type(Trial.Failed ? TEXT("Your family is safe. Your practice run ends here.") :
             TEXT("Last successful run with each body. Your family is safe on shore."),L+29,T+68,16,Mist);
        const TCHAR* Columns[][4]={
            {TEXT("Time"),TEXT("Food left"),TEXT("Water left"),TEXT("Breath")},
            {TEXT("Time"),TEXT("Health"),TEXT("Bites landed"),TEXT("Counter")},
            {TEXT("Time"),TEXT("Health"),TEXT("Found at"),TEXT("Water left")}};
        Type(TEXT("Body"),L+30,T+113,15,Mint,true);
        for (int I=0;I<4;++I) Type(Columns[Course][I],L+197+I*129,T+113,15,Mint,true);
        for (int I=0;I<2;++I)
        {
            const float V=T+144+I*46;
            const auto& S=Game.Scores[I];
            const bool Here=I==int(Trial.Proposed);
            if (Here) Box(L+15,V,696,44,Shade);
            Type(I ? TEXT("Proposed") : TEXT("Current"),L+30,V+10,17,I ? Gold : Mint,true);
            if (!S.Time)
            {
                Type(Here ? TEXT("Try again") : TEXT("Press X to try this body"),L+197,V+11,16,Mist);
                continue;
            }
            Type(FString::Printf(TEXT("%.2f s"),S.Time),L+197,V+10,17,Ivory,true);
            Type(FString::Printf(TEXT("%.1f"),Course==0 ? S.Food : S.Vitality),L+326,V+10,17,Ivory);
            Type(Course==1 ? FString::FromInt(S.Hits) : Course==0 ? FString::Printf(TEXT("%.1f"),S.Water) : FString::Printf(TEXT("%.1f m"),S.Range),L+455,V+10,17,Ivory);
            Type(Course==1 ? FString(S.Counter ? TEXT("Yes") : TEXT("No")) : FString::Printf(TEXT("%.1f"),Course==0 ? S.Breath : S.Water),L+584,V+10,17,Ivory);
        }
        Type(F.Price(Pick),L+30,T+250,16,Ivory);
        Box(L+16,T+292,694,47,Shade);
        Type(Style.HasTideglass() ? FString(TEXT("Tideglass unlocked     /     On shore, press U then 4 to try it")) :
            FString::Printf(TEXT("Tideglass    %d / 3      Finish one run in each trial to unlock the look"),Count()),L+31,T+304,16,Gold,true);
        return;
    }
    if (F.Paused)
    {
        Box(X-206,Y-45,412,90,Ink);
        Type(TEXT("Trial paused     /     P    Resume"),X-164,Y-13,20,Mint,true);
        return;
    }
    const FVector Delta=Trial.Target(F)-Lead.Pos;
    const double Distance=Delta.Size2D()*.01;
    auto AngleTo=[&](FVector D){return FMath::DegreesToRadians(D.Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);};
    const double Angle=AngleTo(Delta);
    const float A=FMath::Sin(Angle),B=-FMath::Cos(Angle);
    const float U=X-181,V=63;
    Box(X-218,24,436,82,Ink);
    for (int Side:{-1,1})
        DrawLine((U+A*16)*K,(V+B*16)*K,(U-A*10+B*10*Side)*K,(V-B*10-A*10*Side)*K,Accent,3.7f*K);
    FString TitleLine,Status,Task;
    if (Course==0)
    {
        TitleLine=FString::Printf(TEXT("Gate %d of 3      %.1f m"),Trial.Step+1,Distance);
        Status=FString::Printf(TEXT("%s     /     %.2f m/s     /     %.1f food"),F.Wet(Lead.Pos) ? TEXT("Wading") : TEXT("Dry land"),Lead.Pace*.01,F.Food);
        Task=TEXT("Run between the gold flowers. Hold Shift to sprint and release to recover.");
    }
    else if (Course==1)
    {
        const auto& Enemy=F.State[0];
        TitleLine=FString::Printf(TEXT("Bankstalker      %.1f m"),Distance);
        Status=Enemy.Windup>0 ? (Enemy.Windup<=F.CounterWindow() ? TEXT("Brace now!") : TEXT("Wait for the gold mark")) :
            F.Guarding ? TEXT("Bracing   /   Release to counter") :
            Distance<=F.BiteRange()*.01 ? TEXT("In reach    /    Left click to bite") : TEXT("Close in or wait for the rush");
        Bar(X-140,93,332,F.Hunter.Health,Flame);
        if (Enemy.Windup>0)
        {
            const float Mark=332*(1-F.CounterWindow()/.4f);
            Box(X-140,92,332*(1-Enemy.Windup/.4f),7,Gold);
            Box(X-140+Mark,89,3,13,Ivory);
        }
        Task=TEXT("Hold right click as the bite passes the mark to counter, or bite until it retreats.");
    }
    else
    {
        TitleLine=FString::Printf(TEXT("%s     %.1f m"),Trial.Found ? TEXT("Orange fruit") : TEXT("Search area"),Distance);
        Status=FString::Printf(TEXT("Sense    %.1f m      /      Health    %.0f"),F.SenseRadius()*.01,Lead.Health);
        Task=Trial.Found ? TEXT("Follow the golden petals. Press E at the fruit to eat.") :
            TEXT("Press Q to catch the scent. Move closer and listen again if it is out of range.");
        if (F.Ranks[8] && Trial.Heard(F))
        {
            const FVector Offset=F.Hunter.Pos-Lead.Pos;
            const double Bearing=FMath::UnwindRadians(AngleTo(Offset));
            const TCHAR* Where=FMath::Abs(Bearing)>2.35 ? TEXT("behind") : Bearing>.67 ? TEXT("right") : Bearing<-.67 ? TEXT("left") : TEXT("ahead");
            Box(W-320,142,296,39,Ink);
            Type(FString::Printf(TEXT("Ear fans    /    %s   %.1f m"),Where,Offset.Size2D()*.01),W-300,151,15,Aqua,true);
        }
        if (F.NoticeTime>0) Task=F.Notice;
    }
    Type(TitleLine,X-139,34,19,Ivory,true);
    Type(Status,X-139,65,15,Accent,true);
    Box(X-400,H-139,800,63,Ink);
    Type(Task,X-377,H-130,16,Ivory,true);
    Type(Trial.Started ? TEXT("P    Pause         Space    Dodge         Your family is safe on shore") :
        TEXT("WASD    Move to begin         P    Pause         No time limit"),X-377,H-102,14,Mist);
}
