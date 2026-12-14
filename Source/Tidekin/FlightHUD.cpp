#include "BasinMode.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Styling/CoreStyle.h"

void ABasinHUD::FlightPanel(const ABasinMode& Game,float W,float H,float K)
{
    const auto& A=Game.Air;
    const auto& Book=Game.Story.Style.Flights;
    const TCHAR* Young[]={TEXT("Luma"),TEXT("Ripple"),TEXT("Kiri")};
    using Flight=FWindway::EFlight;
    const FLinearColor Ink(.006f,.019f,.032f,.95f), Pine(.018f,.076f,.092f), Aqua(.32f,.96f,.84f),
        Cream(.99f,.95f,.85f), Ash(.57f,.72f,.76f), Sun(1.f,.64f,.22f),Red(1.f,.42f,.3f);
    auto Box=[&](float X,float Y,float Width,float Height,FLinearColor Color)
    {
        DrawRect(Color,X*K,Y*K,Width*K,Height*K);
    };
    auto Type=[&](const FString& Text,float X,float Y,int Size,FLinearColor Color,bool Bold=false,bool Center=false)
    {
        const auto Font=FCoreStyle::GetDefaultFontStyle(Bold?TEXT("Bold"):TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(FVector2D(X*K,Y*K),FText::FromString(Text),Font,Color);
        Item.Font=GEngine->GetMediumFont();
        Item.EnableShadow(FLinearColor(0,0,0,.7f));
        Item.bCentreX=Center;
        Canvas->DrawItem(Item);
    };
    const float L=W*.045f,T=H*.5f-305,X=W*.5f;
    if (A.Mode==Flight::Map)
    {
        Box(L,T,492,610,Ink);
        Box(L,T,492,3,Aqua);
        Type(TEXT("O R R A      /      SKY RESCUE"),L+27,T+20,14,Aqua,true);
        Type(TEXT("Windways"),L+25,T+43,39,Cream,true);
        Type(FString::Printf(TEXT("Guide %s back to the windray flock."),Young[A.Route]),L+28,T+104,19,Cream);
        Type(TEXT("Fly through the rings. You can miss two per flight."),L+28,T+136,16,Ash);
        for (int I=0;I<3;++I)
        {
            const int Y=T+180+I*81;
            const bool Active=A.Route==I, Open=Book.Open(I);
            if (Active) Box(L+17,Y,458,73,Pine);
            Box(L+17,Y,3,73,Active ? Aqua : Pine);
            Type(FString::FromInt(I+1),L+33,Y+13,18,Open ? Sun : Ash,true);
            Type(A.Name(I),L+65,Y+10,20,Open ? Cream : Ash,true);
            Type(A.Place(I),L+65,Y+41,14,Ash);
            if (Book.Saved(I))
            {
                Type(FString::Printf(TEXT("%d / %d"),Book.Best[I],6+I),L+383,Y+11,17,Aqua,true);
                Type(FString::Printf(TEXT("%.2f s"),Book.Seconds[I]),L+383,Y+41,14,Cream);
            }
            else Type(Open ? FString::Printf(TEXT("%d rings"),6+I) : TEXT("Locked"),L+376,Y+13,16,Open ? Aqua : Ash,true);
        }
        Type(FString::Printf(TEXT("%d / 3 home      +%d s during the Long Tide"),Book.Count(),2*Book.Count()),L+27,T+434,17,Sun,true);
        Type(Book.Count()==3 ? TEXT("U on shore, then 5 to wear the Sunwing colors.") :
            TEXT("Bring all three home for Sunwing colors."),L+27,T+463,16,Cream);
        Box(L+18,T+509,456,49,Pine);
        Type(Book.Open(A.Route) ? TEXT("Enter     Open your sails") : FString::Printf(TEXT("Finish %s first"),A.Name(A.Route-1)),L+34,T+521,19,Aqua,true);
        Type(TEXT("1 / 2 / 3    Choose a route        V    Back to shore"),L+28,T+573,15,Ash,true);
        Box(.72f*W-243,T+511,486,99,Ink);
        Type(TEXT("A / D    Steer         W    Climb         S    Dive"),.72f*W,T+530,17,Cream,true,true);
        Type(TEXT("Space    Slow down       Shift    Race"),.72f*W,T+568,16,Aqua,true,true);
        return;
    }
    if (A.Mode==Flight::Home)
    {
        const bool Safe=A.Hits>=A.Goal();
        const float Y=H*.5f-222;
        Box(L,Y,486,444,Ink);
        Box(L,Y,486,3,Safe?Aqua:Sun);
        Type(FString::Printf(TEXT("WINDWAYS    /    %s"),*FString(A.Name(A.Route)).ToUpper()),L+27,Y+23,14,Aqua,true);
        Type(Safe ? FString::Printf(TEXT("%s is home"),Young[A.Route]) : FString(TEXT("One more flight?")),L+25,Y+51,32,Cream,true);
        Type(Safe ? A.First ? TEXT("Rescue complete    /    +2 s for the Long Tide") :
            A.Record ? TEXT("New personal best") : TEXT("Windray home safe") :
            FString::Printf(TEXT("Light %d rings. Try holding Space on the turns."),A.Goal()),L+27,Y+107,17,Sun,true);
        Box(L+20,Y+159,446,81,Pine);
        Type(FString::Printf(TEXT("%d / %d rings        %d in a row        %.2f s"),A.Hits,A.Gates(),A.Longest,A.Time),L+37,Y+173,19,Cream,true);
        Type(Book.Saved(A.Route) ? FString::Printf(TEXT("Best    %d rings in %.2f s"),Book.Best[A.Route],Book.Seconds[A.Route]) :
            TEXT("Pass more rings before racing the clock."),L+37,Y+209,15,Aqua);
        Type(Book.Count()==3 ? TEXT("Sunwing unlocked    /    U on shore, then 5") :
            FString::Printf(TEXT("Windrays home   %d of 3      /      +%d seconds"),Book.Count(),Book.Count()*2),L+27,Y+270,17,Cream,true);
        Type(TEXT("Most rings wins. Faster times break ties."),L+27,Y+301,15,Ash);
        Type(!Safe ? TEXT("Enter    Try again") : A.Route<2 ? TEXT("Enter    Next route") : TEXT("Enter    Return to shore"),L+27,Y+353,20,Aqua,true);
        Type(TEXT("R    Replay       M    Routes       V    Return to shore"),L+27,Y+399,15,Ash,true);
        return;
    }
    Box(26,26,263,102,Ink);
    Type(A.Name(A.Route),44,37,22,Cream,true);
    Type(A.Hits>=A.Goal() ? FString::Printf(TEXT("Safe    %d / %d rings     %.1f s"),A.Hits,A.Gates(),A.Time) : FString::Printf(TEXT("%d / %d to rescue       %.1f s"),A.Hits,A.Goal(),A.Time),44,72,15,Aqua,true);
    for (int I=0;I<A.Gates();++I)
        Box(44+I*29,105,23,6,I<A.Next ? (A.HitMask&(1<<I) ? Aqua : Red) : I==A.Next ? Sun : FLinearColor(.10f,.22f,.24f));
    Box(W-234,26,208,71,Ink);
    Type(TEXT("P    Pause       V    Shore"),W-217,36,15,Ash,true);
    const float Gust=A.Wind(A.Distance);
    Type(FMath::Abs(Gust)>25 ? (Gust>0 ? TEXT("Wind blowing right") : TEXT("Wind blowing left")) : TEXT("Calm air"),W-217,65,15,Cream);
    const FVector2D Gap=A.Target(A.Next)-A.Offset;
    const bool Aligned=Gap.Size()<=A.Radius();
    const TCHAR* Side=Gap.X>180 ? TEXT("Right") : Gap.X<-180 ? TEXT("Left") : TEXT("");
    const TCHAR* Height=Gap.Y>180 ? TEXT("Climb") : Gap.Y<-180 ? TEXT("Dive") : TEXT("");
    const float Metres=(A.At(A.Next)-A.Distance)*.01f;
    Box(X-157,27,314,51,Ink);
    Type(Aligned ? FString::Printf(TEXT("On course     /     %.0f m"),Metres) :
        FString::Printf(TEXT("%s   %s     /     %.0f m"),Side,Height,Metres),X,40,18,Aligned ? Aqua : Sun,true,true);
    if (A.Flash>.26f)
    {
        Box(X-89,83,178,36,Ink);
        Type(A.Chain ? FString::Printf(TEXT("%d in a row"),A.Chain) : TEXT("Missed ring"),X,90,16,A.Chain ? Aqua : Red,true,true);
    }
    Box(X-358,H-68,716,43,Ink);
    Type(TEXT("A / D   Steer        W / S   Climb or dive        Space   Slow        Shift   Race        R   Retry"),X,H-57,16,Cream,true,true);
    if (A.Mode==Flight::Pause)
    {
        Box(X-251,H*.5f-63,502,126,Ink);
        Type(TEXT("Flight paused"),X,H*.5f-42,28,Cream,true,true);
        Type(TEXT("P    Resume      M    Routes      V    Shore"),X,H*.5f+15,17,Aqua,true,true);
    }
}
