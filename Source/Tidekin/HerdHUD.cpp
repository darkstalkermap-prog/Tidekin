#include "BasinMode.h"
#include "Terrain.h"
#include "Camera/PlayerCameraManager.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "GameFramework/PlayerController.h"
#include "Styling/CoreStyle.h"

void ABasinHUD::HerdPanel(const ABasinMode& Game,float W,float H,float K)
{
    const auto& F=Game.Family;
    const auto& E=Game.Escort;
    const auto& Book=Game.Story.Herd;
    const auto& Lead=F.Kin[0];
    const auto& Calf=F.Herd[E.Calf];
    const float X=W*.5f;
    const FLinearColor Ink(.005f,.018f,.024f,.91f),Shade(.03f,.085f,.087f,.97f),Mint(.44f,.94f,.73f),
        Gold(1,.64f,.20f),Ivory(1,.95f,.87f),Mist(.64f,.75f,.76f),Flame(1,.32f,.19f),Aqua(.32f,.78f,1);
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
    auto Meter=[&](float L,float T,float Width,float Value,FLinearColor Color)
    {
        Box(L,T,Width,6,Shade);
        if (Value>0) Box(L,T,Width*FMath::Min(Value,1.f),6,Color);
    };
    auto Arrow=[&](FVector Point,float L,float T,FLinearColor Color)
    {
        const double A=FMath::DegreesToRadians((Point-Lead.Pos).Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
        const float DX=FMath::Sin(A),DY=-FMath::Cos(A);
        for (int I:{-1,1})
            DrawLine((L+DX*10)*K,(T+DY*10)*K,(L-7*DX+DY*I*7)*K,(T-7*DY-DX*I*7)*K,Color,2.8f*K);
    };
    const bool Brief=E.Mode==FHerdPass::Ready;
    const bool Lost=E.Mode==FHerdPass::Lost;
    const bool Home=E.Mode==FHerdPass::Home;
    const bool Rest=E.Mode==FHerdPass::Rest;
    const bool Near=E.InReach(F);
    const float Gap=FVector::Dist2D(Lead.Pos,Calf.Pos)*.01;
    const FVector Goal=E.Stop(E.Meadow);
    const FBodyPlan Form(F.Ranks);
    const auto Tone=E.Calm<2 ? Flame : Mint;
    if (Brief || F.Paused || E.Finished())
    {
        const float L=32,T=H*.5f-218;
        const auto Edge=Lost ? Flame : Home ? Gold : Mint;
        Box(L,T,403,436,Ink);
        Box(L,T,403,4,Edge);
        Type(TEXT("H E R D K E E P E R S     /     ORRA"),L+26,T+26,14,Edge,true);
        Type(F.Paused ? TEXT("Migration paused") : Brief ? TEXT("Walk with Moss") :
            Home ? TEXT("Moss is home") : E.Calm<=0 ? TEXT("The herd scattered") : TEXT("The pass closed"),
            L+24,T+60,29,Ivory,true);
        if (F.Paused || Brief)
        {
            Type(TEXT("Guide a Shellback calf to three meadows."),L+26,T+115,16,Ivory);
            Type(TEXT("Keep the herd close as the hunters circle."),L+26,T+142,16,Ivory);
            Type(TEXT("WASD     Walk beside Moss"),L+26,T+191,17,Mint,true);
            Type(TEXT("Q             Call during a rush"),L+26,T+223,17,Mint,true);
            Type(TEXT("RMB        Brace next to the calf"),L+26,T+255,17,Mint,true);
            Type(FString::Printf(TEXT("Sunburst crest      %d / 3 meadows"),Book.Crest),L+26,T+304,16,Gold,true);
        }
        else
        {
            Type(FString::Printf(TEXT("%d / 3 meadows      %.1f s"),E.Meadow,E.Time),L+26,T+118,18,Edge,true);
            Type(FString::Printf(TEXT("Calm     %d / 3       Rushes stopped     %d / 5"),E.Calm,E.Stops),L+26,T+154,16,Ivory);
            if (Home)
            {
                Type(E.NewBest ? TEXT("New best crossing") : TEXT("Herd together"),L+26,T+198,20,Gold,true);
                const bool Best=E.NewBest || !Book.Hearts;
                Type(FString::Printf(TEXT("Best     %d calm     /     %.2f s"),Best ? E.Calm : Book.Hearts,
                    Best ? E.Time : Book.Seconds),L+26,T+235,16,Mist);
                Type(TEXT("Sunburst fully grown. On shore, use Q"),L+26,T+282,16,Mint);
                Type(TEXT("to call wild herds and N to fold the crest."),L+26,T+307,16,Mint);
            }
            else
            {
                Type(TEXT("Stay beside Moss when the hunter turns."),L+26,T+213,16,Mist);
                Type(TEXT("Press Q when the warning turns gold."),L+26,T+242,16,Mist);
                Type(TEXT("Your family keeps each crest you earned."),L+26,T+297,16,Gold);
            }
        }
        Box(L+26,T+349,350,1,Shade);
        Type(F.Paused ? TEXT("P    Resume") : Brief ? TEXT("Q    Call the herd") : TEXT("Enter    Return to shore"),
            L+26,T+366,19,Edge,true);
        Type(E.Finished() ? TEXT("Backspace    Walk again") : TEXT("Y    Leave the herd"),L+26,T+402,15,Mist);
        return;
    }

    Box(24,23,277,108,Ink);
    Type(TEXT("MOSS    /    CALM"),43,38,14,Tone,true);
    Type(FString::Printf(TEXT("%.1f m"),Gap),204,38,15,Near ? Ivory : Flame,true);
    Arrow(Calf.Pos,269,49,Near ? Mint : Flame);
    for (int I=0;I<3;++I) Box(43+I*81,66,74,8,I<E.Calm ? Tone : Shade);
    Type(TEXT("Breath"),43,90,16,Mist);
    Meter(117,99,159,F.Breath*.01f,F.Breath<31 ? Flame : Aqua);
    Box(W-300,23,276,108,Ink);
    Type(TEXT("MEADOWS"),W-281,38,14,Gold,true);
    Type(FString::Printf(TEXT("%d / 3"),E.Meadow),W-162,38,15,Mint,true);
    Type(FString::Printf(TEXT("%.0f s"),120-E.Time),W-92,38,15,E.Time>102 ? Flame : Mist);
    for (int I=0;I<3;++I) Meter(W-280+I*81,67,74,I<E.Meadow ? 1.f : I==E.Meadow ? E.Progress(F) : 0.f,Gold);
    Type(Rest ? E.Name(E.Meadow-1) : E.Name(E.Meadow),W-280,89,16,Ivory,true);
    if (!Rest)
    {
        Arrow(Goal,W-65,99,Gold);
        Type(FString::Printf(TEXT("%.0fm"),FVector::Dist2D(Lead.Pos,Goal)*.01),W-123,90,15,Mist);
    }

    // Place a small gold chevron above the calf, leaving the animal visible.
    const FVector Point=GroundMotion::Lift(Calf.Pos)+FVector(0,0,86);
    const auto Cam=PlayerOwner->PlayerCameraManager;
    if ((Point-Cam->GetCameraLocation()).Dot(Cam->GetCameraRotation().Vector())>0)
    {
        const FVector Marker=Project(Point);
        if (Marker.X>30*K && Marker.X<(W-30)*K && Marker.Y>144*K && Marker.Y<(H-114)*K)
            for (int I:{-1,1}) DrawLine(Marker.X,Marker.Y,Marker.X+I*8*K,Marker.Y-7*K,Gold,3*K);
    }
    const bool Now=E.Attacking() && E.Rush<=E.Window(F);
    const bool Blocking=F.Guarding && Gap<3.8f && F.Breath>=31-3*F.Ranks[4]-F.LearnedGuard;
    if (E.Attacking())
    {
        const auto Hue=Now ? Gold : Flame;
        Box(X-248,23,496,94,Ink);
        Type(E.Rival ? TEXT("RIVAL HUNTERS") : E.Defender ? TEXT("SPRINTER") : TEXT("TRACKER"),X-229,36,15,Hue,true);
        Type(FString::Printf(TEXT("%.1f s"),E.Rush),X+163,36,15,Hue,true);
        Meter(X-229,63,457,E.Rush/3.1f,Hue);
        Type(!Near ? TEXT("Get closer to Moss") : Blocking ? TEXT("Brace held    /    Stay close") :
            Now ? E.Rival ? TEXT("Q    Turn the rivals against each other") : TEXT("Q    Call now!") :
            TEXT("Wait for the rush"),X-229,79,19,Ivory,true);
    }
    else
    {
        const FString Guide=!Near ? TEXT("Follow the arrow back to Moss") :
            E.Display>0 ? TEXT("The rivals clash!") :
            Rest ? TEXT("Q    Lead the herd onward") :
            E.Progress(F)>.935f ? TEXT("Step inside the golden flowers") :
            Lead.Pos.X+390<Calf.Pos.X ? TEXT("Move closer to Moss") :
            Lead.Pos.X>Calf.Pos.X+335 ? TEXT("Wait for Moss") : TEXT("Walk beside Moss");
        Box(X-206,23,412,56,Ink);
        Type(Guide,X-185,39,19,Rest ? Gold : Near ? Mint : Flame,true);
    }
    if (F.NoticeTime>0 && !E.Attacking())
    {
        Box(X-252,H-127,504,42,Ink);
        Type(F.Notice,X-233,H-116,16,E.Flash>0 ? Flame : Ivory,true);
    }
    if (Form.Full())
    {
        Box(24,135,277,39,Ink);
        Type(F.PowerRest>0 ? FString::Printf(TEXT("%s   /   %.0f s"),Form.Skill(),F.PowerRest) :
            FString::Printf(TEXT("X    %s"),Form.Skill()),43,145,16,Aqua,true);
    }
    Box(X-477,H-72,954,49,Ink);
    Type(TEXT("WASD   Move"),X-455,H-58,16,Ivory,true);
    Type(TEXT("Q   Call"),X-302,H-58,16,Gold,true);
    Type(TEXT("RMB   Brace"),X-185,H-58,16,Mint,true);
    Type(TEXT("LMB   Bite"),X-30,H-58,16,Ivory,true);
    Type(TEXT("Shift   Run"),X+112,H-58,16,Ivory,true);
    Type(TEXT("P   Pause"),X+254,H-58,16,Ivory,true);
    Type(TEXT("Y   Shore"),X+375,H-58,16,Ivory,true);
}
