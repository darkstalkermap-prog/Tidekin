#include "BasinMode.h"
#include "Terrain.h"
#include "Engine/Canvas.h"
#include "Camera/PlayerCameraManager.h"
#include "CanvasItem.h"
#include "Styling/CoreStyle.h"
#include "Engine/Engine.h"
#include "Engine/World.h"
#include "GameFramework/PlayerController.h"

void ABasinHUD::DrawHUD()
{
    Super::DrawHUD();
    const ABasinMode* Mode = GetWorld()->GetAuthGameMode<ABasinMode>();
    if (!Mode || !Canvas) return;
    const FLineage& F = Mode->Family;
    const auto& Story=Mode->Story;
    const auto& Run=Story.Run;

    const float K = FMath::Min(Canvas->SizeX/1280.f,Canvas->SizeY/720.f);
    const float W = Canvas->SizeX/K, H = Canvas->SizeY/K, X=W/2, Y=H/2;
    if (Mode->OptionsOpen) { StarPanel(*Mode,W,H,K); return; }
    if (Mode->Climb.Active()) { CanopyPanel(*Mode,W,H,K); return; }
    if (Mode->Dive.Active()) { ReefPanel(*Mode,W,H,K); return; }
    if (Mode->Escort.Active()) { HerdPanel(*Mode,W,H,K); return; }
    if (Mode->Air.Active()) { FlightPanel(*Mode,W,H,K); return; }
    if (Mode->Trial.Active()) { TrialPanel(*Mode,W,H,K); return; }
    if (Chapter(*Mode,W,H,K)) return;
    if (!Mode->ShowHud && !F.Paused && !F.Draft && !F.Ended) return;
    const FLinearColor Ink(0.006f,0.023f,0.027f,0.82f), Pale(0.95f,0.92f,0.78f), Leaf(0.46f,0.91f,0.71f);
    const FLinearColor Sun(1,0.6f,0.19f), Lake(0.29f,0.78f,1), Warn(1,0.26f,0.16f);
    UFont* Font = GEngine->GetMediumFont();
    auto Rect = [&](float L,float T,float Width,float Height,FLinearColor C)
    {
        DrawRect(C,L*K,T*K,Width*K,Height*K);
    };
    auto Label = [&](FString S, float L,float T,float Size,FLinearColor Color,bool Center=false)
    {
        float TW,TH; GetTextSize(S,TW,TH,Font,K*Size);
        float Left = L*K - (Center ? TW*0.5f : 0);
        DrawText(S,Ink,Left+K,T*K+K,Font,K*Size);
        DrawText(S,Color,Left,T*K,Font,K*Size);
    };
    auto Banner = [&](FString S,float Top,FLinearColor Color)
    {
        float TW,TH; GetTextSize(S,TW,TH,Font,1.15f*K);
        Rect(X-TW/(2*K)-18,Top-8,TW/K+36,TH/K+16,Ink);
        Label(S,X,Top,1.15f,Color,true);
    };

    if (F.Draft && !F.Ended) { DraftPanel(*Mode,W,H,K); return; }
    if (F.Paused || F.Ended)
    {
        Rect(0,0,W,H,FLinearColor(0.002f,0.013f,0.015f,0.62f));
        auto Type=[&](FString Text,float A,float B,int Size,FLinearColor C,bool Bold=false)
        {
            auto Face=FCoreStyle::GetDefaultFontStyle(Bold ? TEXT("Bold") : TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
            FCanvasTextItem Item(FVector2D(A*K,B*K),FText::FromString(Text),Face,C);
            Item.Font=GEngine->GetMediumFont();
            Canvas->DrawItem(Item);
        };
        const FLinearColor Quiet(.56f,.66f,.64f), Panel(.006f,.017f,.02f,.96f), Row(.045f,.085f,.078f,.85f);
        const float L=X-377, T=Y-260;
        Rect(L-36,T-32,826,584,Panel);
        Rect(L-36,T-32,826,3,Leaf);
        Type(FString::Printf(TEXT("T I D E K I N      /      GENERATION   %02d"),F.Generation),L,T,14,Leaf,true);
        if (F.Ended)
        {
            const TCHAR* Reason=F.DeathCause[F.Active]==1 ? TEXT("Caught by a Bankstalker") :
                F.DeathCause[F.Active]==2 ? TEXT("Starvation") : F.DeathCause[F.Active]==3 ? TEXT("Thirst") : TEXT("The last survivor fell");
            const TCHAR* Who=F.Active==2 ? TEXT("Heir") : F.Active==1 ? TEXT("Second parent") : TEXT("First parent");
            Type(TEXT("The last Reedrunner"),L,Y-139,36,Pale,true);
            Type(FString::Printf(TEXT("%s    /    %s    /    %s"),Who,Reason,F.RegionName(F.Region(F.Kin[F.Active].Pos))),L,Y-69,19,Sun,true);
            Type(TEXT("Your family has died out. Another can inherit this world."),L,Y-6,19,Pale);
            Type(FString::Printf(TEXT("Orra    /    Year %d    /    %d grazers    /    %d Bankstalkers"),
                Mode->Story.Year,Mode->Story.Total(),Mode->Story.Stalkers),L,Y+44,17,Quiet);
            Type(TEXT("Your family tree and the settlements will remain."),L,Y+96,16,Leaf);
            Type(TEXT("C    Continue as kin       L    Ancestry       R    Title       F10    Quit"),L,T+490,17,Sun,true);
        }
        else if (Run.Active())
        {
            Type(TEXT("The Long Tide    /    Paused"),L,Y-164,30,Pale,true);
            Type(FString::Printf(TEXT("Lead %s to the flower at %s. Call with Q once you both arrive."),Story.Hatchling(F),F.RegionName(Run.Zone)),L,Y-90,17,Sun,true);
            Type(TEXT("A detour within 5 m of a nest lets you warn that bank with Q."),L,Y-45,17,Pale);
            Type(TEXT("Shift to sprint. Release Shift while moving to recover breath. R centers the camera."),L,Y+2,16,Quiet);
            Type(TEXT("Z    Spend a family call to refill breath and heal nearby kin."),L,Y+47,16,Leaf);
            Type(TEXT("Turning back restores the coast as it was before you set out."),L,Y+91,16,Leaf);
            Type(TEXT("P    Resume       M    Turn back       F10    Quit"),L,Y+178,18,Sun,true);
        }
        else
        {
            Type(FString::Printf(TEXT("%s   /   Paused"),F.RegionName(F.Region(F.Kin[F.Active].Pos))),L,T+32,29,Pale,true);
            const TCHAR* Keys[]={TEXT("WASD   /   Shift"),TEXT("Mouse   /   Wheel   /   R"),TEXT("E   /   Q"),TEXT("Tab   /   G"),
                TEXT("Left click   /   Right hold"),TEXT("Space   +   WASD"),TEXT("J   /   V in journal"),TEXT("F5   /   F9"),TEXT("H   /   F10")};
            const TCHAR* Actions[]={TEXT("Move   /   Sprint"),TEXT("Look   /   Zoom   /   Recenter"),TEXT("Eat or drink   /   Sense and survey"),
                TEXT("Switch family member   /   Pass on a trait"),TEXT("Bite   /   Brace just before impact to counter"),
                TEXT("Dodge in the direction of movement"),TEXT("Open journal   /   Habitat and trait notes"),
                TEXT("Save   /   Load last save"),TEXT("Toggle display   /   Quit to desktop")};
            for (int i=0;i<9;++i)
            {
                Type(Keys[i],L,T+86+i*31,16,Sun,true);
                Type(Actions[i],L+274,T+86+i*31,16,Pale);
            }
            Type(TEXT("M   Map     T   Trails     F   Nest     L   Ancestry     B   Reeds"),L,T+366,15,Leaf,true);
            Type(TEXT("I  Climb   K  Dive   Y  Herd   N  Crest   V  Flight   U  Studio   C  Council   O  Pilot"),L,T+384,14,Leaf,true);
            Rect(L-10,T+404,774,74,Row);
            Type(FString::Printf(TEXT("Left / Right     Sensitivity  %d%%"),FMath::RoundToInt(Mode->Sensitivity*100)),L,T+406,16,Pale,true);
            Type(FString::Printf(TEXT("I     Invert vertical look    %s"),Mode->InvertLook?TEXT("On"):TEXT("Off")),L+416,T+406,16,Pale,true);
            Type(FString::Printf(TEXT("Up / Down     Field of view   %.0f"),Mode->FieldOfView),L,T+438,16,Pale,true);
            Type(FString::Printf(TEXT("C     Steady camera    %s"),Mode->SteadyCamera?TEXT("On"):TEXT("Off")),L+416,T+438,16,Pale,true);
            Type(TEXT("P    Resume       F2    Settings       F11    Fullscreen       M    Save and exit to title"),L,T+485,16,Leaf,true);
        }
        return;
    }

    auto& Lead = F.Kin[F.Active];
    Rect(27,25,234,67,Ink);
    Rect(27,25,3,67,Leaf);
    Label(FString::Printf(TEXT("%s    /    GEN  %02d"),*FString(F.RegionName(F.Region(Lead.Pos))).ToUpper(),F.Generation),46,37,1.08f,Pale);
    Label(Run.Active() ? FString::Printf(TEXT("%s    /    %.0f%% health"),Story.Hatchling(F),F.Kin[2].Health) :
        FString::Printf(TEXT("%d kin    /    %s   %d of %d"),F.Living(),F.Kin[2].Alive() ? Story.Hatchling(F) : TEXT("Egg"),
        F.Kin[2].Alive() ? F.Meals : F.Nest, F.Kin[2].Alive() ? 3 : 2),46,63,1,Leaf);
    Rect(W-248,25,221,34,Ink);
    Label(Run.Active() ? TEXT("P   Pause     Shift   Sprint") : TEXT("P   Menu   J   Goals   M   Map"),W-138,33,1.04f,Pale,true);

    Rect(27,94,234,99,Ink);
    auto Meter = [&](const TCHAR* Name,float Value,float T,FLinearColor Color)
    {
        Label(Name,45,T,1,Pale);
        Rect(115,T+6,128,5,FLinearColor(0.14f,0.18f,0.19f));
        Rect(115,T+6,1.28f*Value,5,Value<25 ? Warn : Color);
    };
    const FString Controlled=Story.Tree.MemberLabel(F.Active);
    Meter(!Controlled.IsEmpty() ? *Controlled : F.Active==2 ? TEXT("Heir") : F.Active==1 ? TEXT("Kin II") : TEXT("Kin I"), Lead.Health,109,Leaf);
    Meter(TEXT("Food"),F.Food,135,Sun);
    Meter(TEXT("Water"),F.Water,161,Lake);
    const bool Warning=F.CrestIn()>0 && F.CrestIn()<=(Story.Level>=2 ? 35 : 20);
    if (Run.Active())
    {
        const float Remaining=Run.Limit-Run.Elapsed;
        Rect(27,195,234,60,Ink);
        Label(FString::Printf(TEXT("LONG TIDE      %.1f s"),Remaining),45,203,1.12f,Remaining<=12 ? Warn : Sun);
        Rect(45,235,198,5,Ink);
        Rect(45,235,198*Remaining/Run.Limit,5,Remaining<=12 ? Warn : Lake);
    }
    else if (Warning || F.Tide>.01f || F.SenseTime>0)
    {
        const int Exposed=2-int(FMath::CountBits(uint32(Story.AlarmMask())));
        Rect(27,195,234,Warning && Exposed ? 62 : 37,Ink);
        Label(Warning ? FString::Printf(TEXT("High tide in %ds"),F.CrestIn()) : FString(F.TideName()),45,204,1,Warning ? Sun : Lake);
        Rect(189,211,54,5,Ink);
        Rect(189,211,F.Tide*54,5,Lake);
        if (Warning && Exposed) Label(FString::Printf(TEXT("Up to %d fruit at risk"),Exposed),45,228,.96f,Sun);
    }
    if (Story.Rallies || Story.RallyRest>0)
    {
        const float Top=Run.Active() ? 257 :
            Warning && Story.AlarmMask()!=3 ? 259 : Warning || F.Tide>.01f || F.SenseTime>0 ? 234 : 195;
        Rect(27,Top,234,36,Ink);
        const FLinearColor Hue=Story.RallyRest>0 ? Pale : Leaf;
        Label(Story.RallyRest>0 ? FString::Printf(TEXT("Rally in %d s"),FMath::CeilToInt(Story.RallyRest)) :
            TEXT("Z    Rally"),45,Top+9,1.f,Hue);
        for (int I=0;I<3;++I)
        {
            const float Left=171+25*I;
            Rect(Left,Top+14,20,7,I<Story.Rallies ? Leaf : FLinearColor(.085f,.16f,.17f));
        }
    }
    const FBodyPlan Body(F.Ranks);
    if (!Mode->GrovePath.Tracking && !Run.Active() && !F.Chasing && !F.Trail && !Warning && F.SenseTime<=0)
    {
        const float Row=(F.Tide>.01f ? 234.f : 195.f)+((Story.Rallies || Story.RallyRest>0) ? 39 : 0)+
            (Body.Total ? (Story.Style.Flights.Count()<3 ? 71 : 38) : 0);
        Rect(27,Row,234,31,Ink);
        Label(FString::Printf(TEXT("Y    Herdkeepers   /   %d of 3"),Story.Herd.Crest),42,Row+6,.94f,Sun);
        Rect(27,Row+33,234,31,Ink);
        Label(FString::Printf(TEXT("K    Undertow   /   %d of 3"),Story.Reef.Count()),42,Row+39,.94f,Lake);
        Rect(27,Row+66,234,31,Ink);
        Label(FString::Printf(TEXT("I    Cloudroot   /   %d of 5"),Story.Canopy.Count()),42,Row+72,.94f,Leaf);
        Rect(27,Row+99,234,31,Ink);
        Label(Story.Grove.Blooms<3 ? FString::Printf(TEXT("Enter   Starfall   /   %d of 3"),Story.Grove.Blooms) :
            Story.Grove.Rest>0 ? FString::Printf(TEXT("Lantern call   /   %d s"),FMath::CeilToInt(Story.Grove.Rest)) :
            FString(TEXT("Enter   Lantern call")),42,Row+105,.94f,Sun);
    }
    if (Body.Total>0)
    {
        const float Base=Run.Active() ? 257 :
            Warning && Story.AlarmMask()!=3 ? 259 : Warning || F.Tide>.01f || F.SenseTime>0 ? 234 : 195;
        const float Top=Base+((Story.Rallies || Story.RallyRest>0) ? 39 : 0);
        Rect(27,Top,234,36,Ink);
        const bool Active=F.Power>0;
        const FString Info=!Body.Full() ? FString::Printf(TEXT("%s    /    %d of 3 ranks"),Body.Name(),Body.Total) :
            Active ? FString::Printf(TEXT("%s   /   %.1f s"),Body.Skill(),F.Power) :
            F.PowerRest>0 ? FString::Printf(TEXT("%s   /   %d s"),Body.Skill(),FMath::CeilToInt(F.PowerRest)) :
            FString::Printf(TEXT("X    %s    /    %s"),Body.Skill(),Body.Name());
        Label(Info,42,Top+9,.96f,Active ? Sun : F.PowerRest>0 ? Pale : Leaf);
        if (!Run.Active() && !F.Chasing && Story.Style.Flights.Count()<3)
        {
            Rect(27,Top+38,234,31,Ink);
            Label(FString::Printf(TEXT("V    Windways     /     %d of 3"),Story.Style.Flights.Count()),42,Top+44,.94f,Lake);
        }
    }
    if (!F.Trail && F.SenseTime<=0 && Story.Front(F)>.1f)
    {
        const bool Adapted=(Story.Reef.Beds & (1<<(Story.Climate-1)))!=0;
        const TCHAR* Event=Story.Climate==1 ? TEXT("Rain squall") : Story.Climate==2 ? TEXT("Heat wave") : TEXT("High winds");
        const TCHAR* Tip=Story.Climate==1 ? (Adapted ? TEXT("Faster in the shallows") : TEXT("Wading slows you")) :
            Story.Climate==2 ? (Adapted ? TEXT("Conserving water") : TEXT("Thirst rises faster")) :
            (Adapted ? TEXT("Headwind resisted") : TEXT("Turn with the wind"));
        Rect(W-248,62,221,60,Ink);
        Label(FString::Printf(TEXT("%s   /   %d%%"),Event,FMath::RoundToInt(Story.Front(F)*100)),W-230,71,1.f,Adapted ? Leaf : Sun);
        Label(Tip,W-230,94,.95f,Pale);
    }
    if (F.Trail)
    {
        const float T=F.SenseTime>0 ? (Story.NeedsCargo() ? 235 : 205) : 63;
        Rect(W-248,T,221,84,Ink);
        const FVector To=F.Destination(F.Trail)-Lead.Pos;
        const float Angle=FMath::DegreesToRadians(To.Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
        const float A=FMath::Sin(Angle),B=-FMath::Cos(Angle),U=W-220,V=T+31;
        for (int s:{-1,1})
            DrawLine((U+A*10)*K,(V+B*10)*K,(U-A*7+B*s*6)*K,(V-B*7-A*s*6)*K,Sun,2.7f*K);
        Label(F.RegionName(F.Trail),W-196,T+9,1.f,Sun);
        Label(FString::Printf(TEXT("%.0f m"),To.Size2D()/100.),W-90,T+9,1.f,Pale);
        const int Site=F.Trail-3;
        FString Hint=TEXT("T    Change trail");
        if (To.Size2D()<=630)
        {
            if (F.Trail>=5) Hint=(F.RidgeLore&(1<<(F.Trail-5))) ? TEXT("Skill learned") :
                F.Trail==5 ? TEXT("Q    Study windrays") : TEXT("Q    Learn the river");
            else if (!(F.Patterns&(1<<Site))) Hint=TEXT("Q    Study Veilwings");
            else if (F.BloomRest[Site]>0) Hint=FString::Printf(TEXT("Nectar in %ds"),FMath::CeilToInt(F.BloomRest[Site]));
            else Hint=To.Size2D()<=245 ? TEXT("E    Drink nectar") : TEXT("Approach for nectar");
        }
        if (Run.Active()) Hint=Run.AtSafety(F) ? TEXT("Q    Call your family") : TEXT("Q at the flower");
        Label(Hint,W-196,T+34,.96f,Leaf);
        const double Elevation=Terrain::Height(Lead.Pos);
        const double Climb=Terrain::Height(F.Destination(F.Trail))-Elevation;
        Label(FString::Printf(TEXT("Elevation  %.1f m    /    %+.1f m"),Elevation*.01,Climb*.01),W-230,T+57,.89f,Pale);
    }
    if (Run.Active())
    {
        for (int I=0;I<2;++I)
        {
            const float Top=151+I*38;
            const bool Safe=(Run.Warned&(1<<I))!=0;
            Rect(W-248,Top,221,36,Ink);
            const FVector Delta=FNurserySites::Center(I)-Lead.Pos;
            const float Angle=FMath::DegreesToRadians(Delta.Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
            const float U=W-220,V=Top+18,A=FMath::Sin(Angle),B=-FMath::Cos(Angle);
            if (Safe) Rect(U-4,V-4,8,8,Leaf);
            else for (int Sign:{-1,1})
                DrawLine((U+A*9)*K,(V+B*9)*K,(U-A*6+B*5*Sign)*K,(V-B*6-A*5*Sign)*K,Lake,2*K);
            Label(I ? TEXT("East") : TEXT("West"),W-196,Top+9,1.f,Pale);
            const bool Arrived=(Mode->ResidentsSafe()&(1<<I))!=0;
            Label(Safe ? (Arrived ? TEXT("Safe") : TEXT("Climbing")) : Delta.Size2D()<=500 ? TEXT("Q   Call") :
                FString::Printf(TEXT("%.0f m"),Delta.Size2D()/100.),W-121,Top+9,1.f,Safe?Leaf:Lake);
        }
    }
    if (F.Breath<99 || F.Chasing || F.Guarding)
    {
        Rect(X-82,H-36,164,6,Ink);
        Rect(X-80,H-35,F.Breath*1.6f,4,Leaf);
    }
    if ((F.Water<20 || F.Food<20) && Mode->Story.NearestNest(F)<0)
        Banner(F.Water<20 ? TEXT("Thirst    /    Return to the water") : TEXT("Hunger    /    Find sunfruit"),H-156,Warn);
    if (F.SenseTime>0)
    {
        // Orient the guide to the current view, including when moving sideways.
        Rect(W-248,66,221,Story.NeedsCargo() ? 165 : 135,Ink);
        Label(TEXT("SURVEY"),W-230,78,.97f,Leaf);
        Label(FString::Printf(TEXT("%d / 8 banks"),Mode->Story.Seen()),W-134,78,.97f,Leaf);
        auto BearingTo=[&](FVector P,int Row,const TCHAR* Place,FLinearColor Color)
        {
            const FVector Offset=P-Lead.Pos;
            const double Angle=FMath::DegreesToRadians(Offset.Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
            const float U=W-222,V=116+31*Row;
            const float A=FMath::Sin(Angle), B=-FMath::Cos(Angle);
            if (Offset.Size()>(Row==3 ? 190 : 300))
            {
                for (int Sign:{-1,1})
                    DrawLine((U+A*8)*K,(V+B*8)*K,(U-A*5+B*Sign*5)*K,(V-B*5-A*Sign*5)*K,Color,2*K);
            }
            else Rect(U-3,V-3,6,6,Color);
            Label(Place,U+22,V-8,1.f,Pale);
            Label(FString::Printf(TEXT("%.0f m"),Offset.Size()/100.),W-88,V-8,1.f,Color);
        };
        BearingTo(FVector::ZeroVector,0,TEXT("Basin pond"),Lake);
        BearingTo(FVector(0,6490,0),1,TEXT("Rustwood"),Sun);
        BearingTo(FVector(0,-6600,0),2,TEXT("Glass Fen"),Lake);
        TArray<FVector2D> Marked;
        if (F.Plants.IsValidIndex(F.Guiding))
        {
            FVector2D Reserved;
            if (PlayerOwner->ProjectWorldLocationToScreen(GroundMotion::Lift(F.Plants[F.Guiding].Pos)+FVector(0,0,125),Reserved))
                Marked.Add(Reserved/K-FVector2D(0,17));
        }
        auto Trace = [&](FVector P,FString Name,FLinearColor Color,float Height=112.f)
        {
            FVector2D Screen;
            const float D = FVector::Dist(P,Lead.Pos);
            if (D<=(Name==TEXT("Hunter") ? FMath::Max(F.SenseRadius(),F.Hearing()) : F.SenseRadius()) && PlayerOwner->ProjectWorldLocationToScreen(GroundMotion::Lift(P)+FVector(0,0,Height),Screen))
            {
                float U=Screen.X/K, V=Screen.Y/K;
                if (U<68 || U>W-68 || V<115 || V>H-130 || (V<310 && (U<326 || U>W-312))) return;
                for (auto Prior:Marked) if (FMath::Abs(Prior.X-U)<130 && FMath::Abs(Prior.Y-V)<31) return;
                Marked.Add(FVector2D(U,V));
                Rect(U-60,V-4,120,24,Ink);
                Label(FString::Printf(TEXT("%s  %.0fm"),*Name,D/100),U,V,0.94f,Color,true);
            }
        };
        if (Story.NeedsCargo())
        {
            const FVector Site=Story.WorkTarget(F);
            const TCHAR* Name=F.Carrying ? TEXT("Worksite") : TEXT("Reeds");
            BearingTo(Site,3,Name,Sun);
            Trace(Site,Name,Sun,F.Carrying ? 205 : 132);
        }
        for (int Zone=3;Zone<=4;++Zone) Trace(F.Bloom(Zone),TEXT("Nectar"),Leaf,184);
        const int Song=FSkimmers::Nearest(F,F.Hearing());
        if (Song>=0) Trace(FSkimmers::Position(F.Region(Lead.Pos),Song,F.Time),TEXT("Skimmer"),Leaf,54);
        for (int i=0;i<2;i++) Trace(FNurserySites::Center(i),Mode->Story.NestName(i),Leaf,166);
        for (const auto& P : F.Plants)
            if (P.Cooldown<=0 && (!F.Plants.IsValidIndex(F.Guiding) || &P!=&F.Plants[F.Guiding]))
                Trace(P.Pos,TEXT("Sunfruit"),Sun);
        for (const FRunner& G:F.Herd) if (G.Alive()) Trace(G.Pos,TEXT("Grazer"),Leaf);
        for (int i=0;i<F.Enemies;++i) if (F.Enemy(i).Alive()) Trace(F.Enemy(i).Pos,TEXT("Hunter"),Warn);
        Trace(FVector(0,-6600,0),TEXT("Water"),Lake);
        Trace(FVector(-2380,-6110,0),TEXT("Water"),Lake);
        Trace(FVector(2460,-6850,0),TEXT("Water"),Lake);
        Trace(FVector::ZeroVector,TEXT("Water"),Lake);
    }
    if (F.Plants.IsValidIndex(F.Guiding))
    {
        const auto& Fruit=F.Plants[F.Guiding].Pos;
        const FVector Delta=Fruit-Lead.Pos;
        const float Pulse=FMath::Sin(F.Time*5.f);
        FVector2D Screen;
        const bool InView=PlayerOwner->ProjectWorldLocationToScreen(GroundMotion::Lift(Fruit)+FVector(0,0,125),Screen) &&
            Screen.X>88*K && Screen.X<(W-88)*K && Screen.Y>112*K && Screen.Y<(H-125)*K &&
            (Screen.Y>315*K || (Screen.X>330*K && Screen.X<(W-330)*K));
        if (InView)
        {
            const float U=Screen.X/K, V=Screen.Y/K+3*Pulse;
            Rect(U-65,V-24,130,23,Ink);
            Label(FString::Printf(TEXT("%s   %.1f m"),Story.Hatchling(F),Delta.Size2D()/100.),U,V-21,.97f,Leaf,true);
            for (int Side:{-1,1}) DrawLine((U+Side*9)*K,(V+4)*K,U*K,(V+12)*K,Leaf,2.5f*K);
        }
        else
        {
            const float Angle=FMath::DegreesToRadians(Delta.Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
            const float A=FMath::Sin(Angle),B=-FMath::Cos(Angle),U=X+A*282,V=Y+B*152;
            Rect(U-16,V-16,32,32,Ink);
            for (int Side:{-1,1}) DrawLine((U+A*10)*K,(V+B*10)*K,(U-A*7+B*6*Side)*K,(V-B*7-A*6*Side)*K,Leaf,2.6f*K);
        }
    }
    const int Threat=F.NearestThreat(F.Chasing ? 2000.f : 520.f);
    if (F.HitFlash>0)
    {
        FLinearColor Tint(.84f,.08f,.03f,F.HitFlash*1.6f);
        Rect(0,0,8,H,Tint);
        Rect(W-8,0,8,H,Tint);
    }
    if (Mode->GrovePath.Tracking && !Run.Active() && (Threat<0 || Mode->GrovePath.Singing()))
    {
        StarPanel(*Mode,W,H,K);
        return;
    }
    if (Threat>=0)
    {
        const FStalker& A=F.State[Threat];
        const FRunner& Hound=F.Enemy(Threat);
        const FVector Offset=Hound.Pos-Lead.Pos;
        const float Bearing=FRotator::NormalizeAxis(Offset.Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
        const TCHAR* Direction=FMath::Abs(Bearing)>137 ? TEXT("Behind") :
            Bearing>45 ? TEXT("Right") : Bearing< -45 ? TEXT("Left") : TEXT("Ahead");
        Rect(X-177,25,354,82,Ink);
        Label(FString::Printf(TEXT("%s    /    %s   %.1fm"),F.PredatorForm?F.PredatorName(F.PredatorForm):TEXT("BANKSTALKER"),Direction,Offset.Size()/100.),X,35,1.05f,Pale,true);
        Rect(X-153,60,306,5,FLinearColor(.15f,.17f,.18f));
        Rect(X-153,60,3.06f*Hound.Health,5,Warn);
        const TCHAR* State=A.Windup>0 ? (A.Target==F.Active ? TEXT("Incoming bite") : A.Target==2 ? TEXT("Heir in danger") : TEXT("Kin in danger")) :
            A.Feeding>0 ? TEXT("Feeding") : A.Stun>0 ? TEXT("Stunned") : A.Recovery>0 ? TEXT("Recovering") : A.Hunting ? TEXT("Closing in") : TEXT("Patrolling");
        const TCHAR* Action=F.Dodge>0 ? TEXT("Dodging") : F.Guarding ? (F.Breath<8-F.LearnedGuard ? TEXT("Too tired") : TEXT("Braced")) :
            F.Swing>0 ? TEXT("Biting") : F.Breath<F.BiteCost() ? TEXT("Rest") : F.AttackRest>0 ? TEXT("Recovering") :
            Offset.Size()<=F.BiteRange() ? TEXT("In reach") : TEXT("Outside reach");
        Label(FString::Printf(TEXT("%s    /    %s"),State,Action),X,74,1.08f,A.Windup>0?Sun:Leaf,true);
        if (A.Windup>0)
        {
            Rect(X-177,103,354*(1-A.Windup/.4f),4,Sun);
            Rect(X-177+354*(1-F.CounterWindow()/.4f),100,2,7,Pale);
        }
        Banner(TEXT("Bite until health runs out   /   Left click     Brace   /   Right click     Dodge   /   Space"),H-64,Pale);
        if (F.NoticeTime>1.75f && (F.Notice.Contains(TEXT("rall")) || A.Stun>0 || F.HitFlash>0 || F.Notice.Contains(TEXT("unlocked")))) Banner(F.Notice,128,Pale);
    }
    else
    {
        if (F.Ranks[8]>0 && F.NearestThreat(F.Hearing())>=0 && !F.Chasing)
        {
            const FVector Delta=F.Enemy(F.NearestThreat(F.Hearing())).Pos-Lead.Pos;
            float Angle=FRotator::NormalizeAxis(Delta.Rotation().Yaw-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
            const TCHAR* Where=FMath::Abs(Angle)>137?TEXT("behind"):Angle>45?TEXT("right"):Angle< -45?TEXT("left"):TEXT("ahead");
            Banner(FString::Printf(TEXT("Ear fans    /    Footsteps %s   %.0f m"),Where,Delta.Size()/100.),95,Sun);
        }
        if (Run.Active())
        {
            if (F.NoticeTime>0) Banner(F.Notice,42,Pale);
            Banner(Run.AtSafety(F) ? TEXT("Q    Call your family to safety") :
                Run.NearbyBank(F)>=0 ? TEXT("Q    Warn this bank") :
                F.NearBloom(630)==Run.Zone ? TEXT("Wait for your heir to catch up") :
                FString::Printf(TEXT("Lead %s to the %s flower    /    Q    Call"),Story.Hatchling(F),F.RegionName(Run.Zone)),H-62,Sun);
            return;
        }
        Banner(Story.Goal(F),H-62,Pale);
        if (F.NoticeTime>0) Banner(F.Notice,42,Pale);
        else if (F.NearBloom(630)>0 && !(F.Patterns&(1<<(F.NearBloom(630)-3)))) Banner(TEXT("Q    Study the Veilwings"),42,Sun);
        else if (F.Region(Lead.Pos)>=5 && FVector::Dist2D(Lead.Pos,F.Destination(F.Region(Lead.Pos)))<640 &&
                 !(F.RidgeLore&(1<<(F.Region(Lead.Pos)-5))))
            Banner(Lead.Pos.X>0 ? TEXT("Q    Study the windrays") : TEXT("Q    Learn the spring route"),42,Sun);
        else if (Lead.Pos.Size2D()>F.Radius-55) Banner(TEXT("Edge of the highlands    /    M    Plan a way back"),42,Leaf);
        else if (F.Mature() && Story.Level>0 && F.SenseTime>0) Banner(TEXT("G    Next generation"),42,Leaf);
        else if (!(F.Discovered&(1<<F.Region(Lead.Pos)))) Banner(F.Region(Lead.Pos)>=5 ? TEXT("Q    Locate a new skill") : F.Region(Lead.Pos)>=3 ? TEXT("Q    Find a Veilwing bloom") : TEXT("Q    Survey this habitat for a new trait"),42,Sun);
        else if (Mode->Story.Unknown>.65f) Banner(TEXT("Unfamiliar ground    /    Q    Listen"),42,Sun);
        else if (F.Time<12 && F.Generation==1)
            Banner(F.Meals ? TEXT("Q    Sense food nearby    /    U    Shape your family") :
                TEXT("Q    Find fruit     E    Feed your heir     F2    How to play"),42,Leaf);
    }
    if (Run.Active()) return;
    const int Nest=Mode->Story.NearestNest(F);
    if (Nest>=0 && Threat<0)
        Banner(FString::Printf(TEXT("F    Tend %s"),Mode->Story.NestName(Nest)),H-149,Leaf);
    if (Story.NeedsCargo() && FVector::Dist2D(Lead.Pos,Story.WorkTarget(F))<=(F.Carrying ? 245 : 200))
        Banner(F.Carrying ? TEXT("B    Deliver reeds") : TEXT("B    Gather reeds"),H-108,Leaf);
    else if (F.Nearby()!=INDEX_NONE)
    {
        if (F.Guiding==INDEX_NONE && (Story.Level || F.Mature() || !F.Kin[2].Alive() || (F.Generation>1 && !F.Patterns)))
            Banner(TEXT("E    Share sunfruit"),H-108,Sun);
    }
    else if (F.NearBloom(245)>0)
    {
        float Rest=F.BloomRest[F.NearBloom(245)-3];
        Banner(Rest>0 ? FString::Printf(TEXT("Nectar in %ds"),FMath::CeilToInt(Rest)) : FString(TEXT("E    Drink nectar")),H-108,Leaf);
    }
    else if (F.Wet(Lead.Pos,-85)) Banner(TEXT("E    Drink"),H-108,Lake);
}


