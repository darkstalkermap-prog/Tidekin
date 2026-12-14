#include "BasinMode.h"
#include "Terrain.h"
#include "Camera/PlayerCameraManager.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "GameFramework/PlayerController.h"
#include "Styling/CoreStyle.h"

void ABasinHUD::CanopyPanel(const ABasinMode& Game,float W,float H,float K)
{
    using C=FCanopyTrail;
    const auto& T=Game.Climb;
    const auto& F=Game.Family;
    const auto& Log=Game.Story.Canopy;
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
    const bool Home=T.State==C::Home, Nest=T.State==C::Nest;
    if (T.State==C::Brief || Home)
    {
        const float L=43,Y=H*.5f-292;
        Box(L,Y,468,584,Ink);
        Box(L,Y,468,4,Home ? Gold : Mint);
        Type(TEXT("O R R A     /     THE HIGH FOREST"),L+29,Y+28,15,Mint,true);
        Type(Home ? TEXT("Together again") : TEXT("Cloudroot"),L+27,Y+55,38,Ivory,true);
        if (Home)
        {
            Type(TEXT("The flock heard you. Fern is home."),L+29,Y+119,19,Gold,true);
            Type(FString::Printf(TEXT("%.1f seconds     /     %s"),T.Timer,T.NewBest ? TEXT("New best") : TEXT("Rescue complete")),L+29,Y+160,18,Mint,true);
            Type(FString::Printf(TEXT("Center landings   %d     /     Vine catches   %d"),T.Centers,T.Faults),L+29,Y+192,16,Ivory);
            Type(FString::Printf(TEXT("Best time   %.1f s     /     Best aim   %d of 12"),Log.Best,Log.Clean),L+29,Y+222,16,Mist);
        }
        else
        {
            Type(TEXT("Help Fern find her flock."),L+29,Y+115,20,Gold,true);
            Type(TEXT("Leap across twelve crowns and call from the nest."),L+29,Y+151,16,Ivory);
            Type(TEXT("Take the broad green route or collect golden seeds"),L+29,Y+184,16,Ivory);
            Type(TEXT("on smaller crowns to change your family."),L+29,Y+208,16,Ivory);
        }
        Box(L+30,Y+263,406,1,Shade);
        Type(FString::Printf(TEXT("GOLDEN SEEDS     %d / 5"),Log.Count()),L+30,Y+279,16,Gold,true);
        for (int I=1;I<=3;++I)
        {
            const bool Done=Log.Stage()>=I;
            Type(FString::Printf(TEXT("%d    %s"),I*2-1,C::Part(I)),L+30,Y+287+I*31,16,Done ? Mint : Ivory,true);
            Type(C::Gift(I),L+209,Y+287+I*31,15,Done ? Mint : Mist);
        }
        Box(L+30,Y+427,406,1,Shade);
        Type(Home ? TEXT("Find all five seeds or aim for a faster rescue.") :
            TEXT("Hold Space. Release in the green band."),L+29,Y+445,17,Mint,true);
        Type(Home ? TEXT("Your family keeps every new adaptation.") :
            TEXT("Tab   Switch route      WASD   Move or steer"),L+29,Y+476,16,Ivory);
        Box(L+29,Y+520,254,42,Shade);
        Type(Home ? TEXT("Backspace    Climb again") : TEXT("Enter    Begin climb"),L+44,Y+530,17,Mint,true);
        Type(TEXT("I    Shore"),L+335,Y+530,17,Ivory,true);
        return;
    }
    if (T.Paused)
    {
        Box(X-225,H*.5f-105,450,210,Ink);
        Type(TEXT("Climb paused"),X-195,H*.5f-80,28,Ivory,true);
        Type(TEXT("P    Resume         Backspace    Restart"),X-195,H*.5f-19,17,Mint,true);
        Type(TEXT("I    Return to shore"),X-195,H*.5f+19,17,Ivory);
        Type(TEXT("Every new seed stays in the family."),X-195,H*.5f+57,16,Mist);
        return;
    }
    if (Nest)
    {
        Box(X-225,H-113,450,70,Ink);
        Type(TEXT("E    Call Fern's flock"),X-191,H-96,23,Gold,true);
        Type(TEXT("I    Shore"),X+110,H-91,16,Mist);
        return;
    }
    const bool Air=T.State==C::Aloft, Rewind=T.State==C::Recover;
    const bool Special=C::Gold(T.Target),Fork=T.HasChoice();
    const auto Accent=Special ? Gold : Mint;
    const bool Kept=Special && (Log.Seeds&(1<<(T.Target-C::Goal-1)))!=0;
    const float Opt=T.Optimum(F), Spread=T.Window(F);
    const float Loose=FMath::Clamp(Opt-Spread,0.f,1.f),Tight=FMath::Clamp(Opt+Spread,0.f,1.f);
    const bool Sweet=Spread>.001f && T.Charge>=Loose && T.Charge<=Tight;
    const bool Good=FVector::Dist2D(T.Mark+T.Steer,C::Pad(T.Target))<=T.SafeRadius();
    FVector2D Hero;
    const bool MaskBody=Air && PlayerOwner->ProjectWorldLocationToScreen(C::Origin()+T.Pos+FVector(0,0,60),Hero,true);
    if (MaskBody) Hero/=K;
    auto ProjectPoint=[&](FVector P,FVector2D& At)
    {
        if (!PlayerOwner->ProjectWorldLocationToScreen(C::Origin()+P,At,true)) return false;
        At/=K;
        if (MaskBody && FMath::Abs(At.X-Hero.X)<86 && FMath::Abs(At.Y-Hero.Y)<101) return false;
        return At.X>=18 && At.X<=W-18 && At.Y>116 && At.Y<H-164;
    };
    if (!Rewind)
    {
        const FVector Aim=C::Pad(T.Target)+FVector(0,0,6);
        // A world-space landing circle helps judge height and distance.
        FVector2D Last=FVector2D::ZeroVector;
        bool Was=false;
        for (int I=0;I<=64;++I)
        {
            const float A=I*UE_PI/32;
            FVector2D P;
            const bool Ok=ProjectPoint(Aim+FVector(FMath::Cos(A),FMath::Sin(A),0)*T.SafeRadius(),P);
            if (Ok && Was && I%8!=0)
                DrawLine(Last.X*K,Last.Y*K,P.X*K,P.Y*K,Accent,1.8f*K);
            if (Ok) Last=P;
            Was=Ok;
        }
        if (T.Charging || Air)
        {
            const FVector Point=Air ? T.Mark+T.Steer : T.Aim(F,T.Charge);
            const auto Color=(Air ? Good : Sweet) ? Mint : Flame;
            if (!Air)
            {
                for (int I=3;I<=18;++I)
                {
                    FVector2D A;
                    if (ProjectPoint(T.Flight(I/18.f,Point),A)) Box(A.X-2,A.Y-2,4,4,Color);
                }
            }
            FVector2D P;
            if (ProjectPoint(Point+FVector(0,0,9),P))
            {
                for (int Side:{-1,1})
                for (int Up:{-1,1})
                    DrawLine(P.X*K,(P.Y+Up*9)*K,(P.X+Side*9)*K,P.Y*K,Color,2.5f*K);
            }
        }
    }
    const int Level=C::Level(T.Current);
    Box(29,27,257,77,Ink);
    Type(FString::Printf(TEXT("CLOUDROOT     %d / 12"),Level),48,40,18,Mint,true);
    for (int I=0;I<12;++I) Box(48+I*18,78,15,6,I<Level ? Mint : Shade);
    Box(W-292,27,263,77,Ink);
    Type(FString::Printf(TEXT("SEEDS    %d / 5"),Log.Count()),W-271,40,16,Gold,true);
    Type(FString::Printf(TEXT("%.1f s"),T.Timer),W-114,40,16,Ivory);
    Type(FString::Printf(TEXT("Centers   %d      /      Streak   %d"),T.Centers,T.Chain),W-271,71,15,Mist);
    Box(X-213,27,426,77,Ink);
    Type(T.Target==C::Goal ? TEXT("Fern's nest") : Special ? (Kept ? TEXT("Seed collected") : TEXT("Golden seed")) :
        TEXT("Broad crown"),X-190,39,19,Accent,true);
    Type(FString::Printf(TEXT("%.1f m"),FVector::Dist2D(T.Pos,C::Pad(T.Target))*.01),X+105,41,17,Ivory,true);
    Type(Air ? TEXT("WASD    Adjust your landing") : Fork ? (Special ? TEXT("Tab    Switch to the broad crown") :
        TEXT("Tab    Take the gold path")) : TEXT("Follow the flock toward the nest"),X-190,71,16,Ivory);
    const float Base=H-150;
    if (T.Flash>0 && !T.Miss && !T.Charging)
    {
        Box(X-213,111,426,62,Ink);
        const bool Grow=T.Taken && Log.Count()%2;
        Type(Grow ? FString::Printf(TEXT("Growing    /    %s"),C::Part(Log.Stage())) :
            T.Taken ? TEXT("Golden seed secured") : T.Perfect ? TEXT("Center landing") : TEXT("Safe landing"),X-188,119,18,T.Taken ? Gold : Mint,true);
        Type(Grow ? C::Gift(Log.Stage()) : T.Taken ? TEXT("One more seed for the next adaptation") :
            FString::Printf(TEXT("Height    %.1f m above the first crown"),T.Pos.Z*.01),X-188,144,15,Ivory);
    }
    Box(X-251,Base,502,87,Ink);
    if (Air || Rewind)
    {
        Type(Rewind ? TEXT("Caught by a vine") : Good ? TEXT("On target") : TEXT("Steer toward the circle"),
            X-229,Base+14,20,Rewind || !Good ? Gold : Mint,true);
        Type(Rewind ? TEXT("Try again from the last tree. Your seeds are safe.") :
            T.Arc>.60f ? TEXT("Landing") : TEXT("W / S    Forward or back       A / D    Sideways"),X-229,Base+49,16,Ivory);
    }
    else
    {
        const auto Clue=(T.Miss && T.Flash>0 && !T.Charging) ? TEXT("Try again    /    Aim for green") :
            Opt-Spread>1 ? TEXT("Walk closer to the edge") :
            Spread<.001f ? TEXT("Strong gust    /    Wait for green") :
            !T.Charging ? TEXT("Hold Space    /    Release in green") :
            Sweet ? TEXT("Release Space now") : T.Charge<Loose ? TEXT("Hold a little longer") : TEXT("Too far   /   Wait for the return");
        Type(Clue,X-229,Base+11,18,Sweet ? Mint : Ivory,true);
        Box(X-227,Base+50,454,14,Shade);
        if (Tight>Loose) Box(X-227+454*Loose,Base+50,454*(Tight-Loose),14,FLinearColor(.12f,.66f,.34f));
        if (Opt>0 && Opt<1) Box(X-228+454*Opt,Base+49,3,16,Gold);
        Box(X-230+454*T.Charge,Base+44,6,26,Ivory);
    }
    Box(X-394,H-55,788,35,Ink);
    Type(TEXT("WASD    Move      Mouse    Look      Q    Face target      P    Pause      I    Return to shore"),X-374,H-47,15,Mist,true);
}
