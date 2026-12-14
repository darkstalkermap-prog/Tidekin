#include "BasinMode.h"
#include "Terrain.h"
#include "Camera/PlayerCameraManager.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "GameFramework/PlayerController.h"
#include "Styling/CoreStyle.h"

void ABasinHUD::ReefPanel(const ABasinMode& Game,float W,float H,float K)
{
    const auto& D=Game.Dive;
    const auto& Log=Game.Story.Reef;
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
    const bool Home=D.Mode==FReefDive::Safe, Lost=D.Mode==FReefDive::Lost, Free=D.Mode==FReefDive::Roam;
    const bool Run=D.Mode==FReefDive::Escape;
    if (!D.Moving())
    {
        const float L=49,T=H*.5f-292;
        Box(L,T,488,584,Ink);
        Box(L,T,488,4,Lost ? Flame : Home ? Gold : Mint);
        Type(TEXT("O R R A      /      THE DROWNED GARDENS"),L+30,T+27,14,Mint,true);
        Type(Home ? TEXT("Reef restored") : Lost ? (D.Washed ? TEXT("Swept away") : TEXT("Out of air")) :
            TEXT("Undertow"),L+28,T+53,39,Ivory,true);
        if (Home)
        {
            Type(FString::Printf(TEXT("%.1f seconds      /      %s"),D.Travel,D.Record ? TEXT("New best") : TEXT("Safe return")),L+30,T+118,20,Gold,true);
            Type(TEXT("The current settles. Swim freely without an air limit."),L+30,T+154,16,Ivory);
        }
        else if (Lost)
        {
            Type(TEXT("Your family and its adaptations are safe."),L+30,T+118,18,Gold,true);
            Type(D.Washed ? TEXT("Stay low to slip beneath the surge. Sprint home.") :
                TEXT("Hold Space to refill your air near the surface."),L+30,T+154,16,Ivory);
        }
        else
        {
            Type(TEXT("Restore three gardens in any order."),L+30,T+115,19,Gold,true);
            Type(TEXT("Each one changes your body and protects your kin."),L+30,T+149,16,Ivory);
            Type(TEXT("Then race back to the blue spring in 32 seconds."),L+30,T+175,16,Ivory);
        }
        Box(L+30,T+217,428,1,Shade);
        for (int I=0;I<3;++I)
        {
            const float Y=T+239+I*36;
            const bool Kept=(Log.Beds&(1<<I))!=0;
            Box(L+31,Y+6,9,9,Kept ? Mint : Shade);
            Type(D.Name(I),L+54,Y,17,Kept ? Mint : Ivory,true);
            Type(D.Benefit(I),L+210,Y,16,Mist);
        }
        Box(L+30,T+355,428,1,Shade);
        Type(TEXT("Q   Face the garden      Tab   Choose another"),L+30,T+375,16,Aqua,true);
        Type(TEXT("W   Swim forward       Hold E   Restore or return"),L+30,T+405,16,Ivory);
        Type(TEXT("Space   Rise for air       Ctrl   Dive       Shift   Sprint"),L+30,T+435,16,Ivory);
        Type(Log.Best>0 ? FString::Printf(TEXT("F    Free swim        /        Best    %.1f s"),Log.Best) :
            TEXT("New growth stays with your family on shore."),L+30,T+478,16,Log.Best>0 ? Gold : Mint,true);
        Box(L+30,T+519,238,42,Shade);
        Type((Home || Lost) ? TEXT("Backspace    Try again") : TEXT("Enter    Dive in"),L+49,T+529,18,Mint,true);
        Type(TEXT("K    Shore"),L+337,T+529,18,Ivory,true);
        return;
    }
    if (D.Paused)
    {
        Box(X-234,H*.5f-123,468,246,Ink);
        Type(TEXT("Dive paused"),X-200,H*.5f-93,28,Ivory,true);
        Type(TEXT("P    Resume        Backspace    Restart"),X-200,H*.5f-30,19,Mint,true);
        Type(TEXT("K    Return to the coast"),X-200,H*.5f+14,19,Ivory);
        Type(TEXT("Restored gardens stay with your family."),X-200,H*.5f+66,16,Mist);
        return;
    }
    if (D.Quiet && (Free || (D.Air>25 && !Run && D.Near()<0))) return;
    const bool Refill=D.Pos.Z>=D.OxyDepth, Low=D.Air<30;
    const FLinearColor Breath=Low && !Refill ? Flame : Refill ? Mint : Aqua;
    Box(30,28,244,77,Ink);
    Type(Free ? TEXT("FREE SWIM") : FString::Printf(TEXT("AIR     %d%%"),FMath::CeilToInt(D.Air)),48,42,18,Breath,true);
    Type(FString::Printf(TEXT("%.1f m"),(D.Surface-D.Pos.Z)*.01),184,43,16,Mist);
    if (!Free) Meter(48,77,208,D.Air*.01f,Breath);
    else Type(TEXT("No air limit"),48,73,15,Mist);
    if (!Free)
    {
        const int Count=FMath::CountBits(uint32(D.Visited));
        Box(W-274,28,244,77,Ink);
        const TCHAR* Season[]={TEXT("Still water"),TEXT("Cold current"),TEXT("Warm upwelling"),TEXT("Surge")};
        Type(FString::Printf(TEXT("%s    /    %.1f s"),Season[D.Season()],Run ? D.Limit-D.Surge : D.Travel),
            W-256,41,16,Run ? Flame : Ivory,true);
        if (Run) Meter(W-256,77,208,1-D.Surge/D.Limit,Flame);
        else for (int I=0;I<3;++I) Box(W-256+I*71,77,65,6,I<Count ? Mint : Shade);
        const int Near=D.Near(),Goal=Near>=0 ? Near : D.Target;
        const FVector To=D.Garden(Goal)-D.Pos;
        const float Yaw=FMath::FindDeltaAngleDegrees(D.Yaw,float(To.Rotation().Yaw));
        const bool Aim=FMath::Abs(Yaw)>12 && To.Size2D()>160;
        const float A=FMath::DegreesToRadians(Yaw);
        const float DX=FMath::Sin(A),DY=-FMath::Cos(A),U=X-159,V=63;
        const FLinearColor Beacon=Run ? Aqua : Gold;
        Box(X-191,28,382,77,Ink);
        if (Near>=0)
        {
            Type(Near==3 ? TEXT("Hold E    Return to the spring") :
                FString::Printf(TEXT("Hold E    Restore %s"),D.Name(Goal)),X-163,41,18,Mint,true);
            Meter(X-163,78,326,D.Restore,Mint);
        }
        else
        {
            for (int I:{-1,1})
                DrawLine((U+DX*12)*K,(V+DY*12)*K,(U-9*DX+DY*I*8)*K,(V-9*DY-DX*I*8)*K,Beacon,3*K);
            Type(FString::Printf(TEXT("%s     /     %.0f m"),D.Name(Goal),To.Size()*.01),X-129,38,19,Beacon,true);
            Type(Aim ? TEXT("Q    Face the current target") : FMath::Abs(To.Z)>230 ?
                FString::Printf(TEXT("%s    %.1f m %s"),D.AutoDepth ? TEXT("W   Follow") : To.Z>0 ? TEXT("Space   Rise") :
                    TEXT("Ctrl   Dive"),FMath::Abs(To.Z)*.01,To.Z>0 ? TEXT("above") : TEXT("below")) :
                D.Guided ? TEXT("W    Follow     /     Mouse to turn") : TEXT("W    Swim ahead"),X-129,69,15,Ivory);
        }
        if (Low || (Refill && D.Air<100))
        {
            Box(30,109,244,36,Ink);
            Type(Refill ? TEXT("Refilling air") : TEXT("Hold Space for air"),48,116,16,Breath,true);
        }
        if (D.Flash>0 && D.Last>=0)
        {
            Box(X-191,117,382,66,Ink);
            const bool New=D.OldGrowth<Log.Count();
            Type(New ? FString::Printf(TEXT("Growing    /    %s"),D.Part(Log.Count())) : TEXT("Garden restored"),
                X-163,126,18,Mint,true);
            Type(D.Benefit(D.Last),X-163,153,16,Ivory);
        }
        else if (Run || D.Season()==2)
        {
            Box(X-191,115,382,37,Ink);
            Type(!Run ? TEXT("Warm water uses air faster") : D.Sheltered() ? TEXT("Sheltered from the current") :
                D.Breaker()>.1f ? TEXT("Strong current    /    Ctrl to dive") : TEXT("Stay low to avoid the next wave"),
                X-165,122,16,Run && !D.Sheltered() ? Gold : Mint,true);
        }
    }
    const float B=H-66;
    Box(X-559,B,1118,42,Ink);
    Type(TEXT("WASD    Swim     Mouse    Look     Shift    Sprint     Space    Rise     Ctrl    Dive"),X-538,B+11,15,Ivory,true);
    Type(Free ? TEXT("Explore the reef") : D.AutoDepth ? TEXT("R    Auto depth on") : TEXT("R    Manual depth"),X+52,B+11,15,Mint,true);
    Type(Free || Run ? TEXT("H    Hide HUD      P    Pause      K    Shore") : TEXT("Tab    Target     P    Pause     K    Shore"),X+207,B+11,15,Mist,true);
}
