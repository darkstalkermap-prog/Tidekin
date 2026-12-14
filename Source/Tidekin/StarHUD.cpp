#include "BasinMode.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Styling/CoreStyle.h"
#include "GameFramework/PlayerController.h"
#include "Camera/PlayerCameraManager.h"
#include "GameFramework/GameUserSettings.h"
#include "Misc/ConfigCacheIni.h"

bool ABasinMode::Options(APlayerController& PC)
{
    auto Tap=[&](FKey K) { return PC.WasInputKeyJustPressed(K); };
    if (Tap(EKeys::F11) || (OptionsOpen && Tap(EKeys::F3)))
    {
        const bool TestDisplay=FParse::Param(FCommandLine::Get(),TEXT("TidekinDisplayTest")) &&
            FParse::Param(FCommandLine::Get(),TEXT("RenderOffscreen"));
        if ((!Demo || TestDisplay) && GEngine && GEngine->GetGameUserSettings())
        {
            auto& S=*GEngine->GetGameUserSettings();
            Fullscreen=Tap(EKeys::F11) && !Fullscreen;
            if (Tap(EKeys::F3)) WindowSize=(WindowSize+1)%3;
            const FIntPoint Size[]={FIntPoint(1280,720),FIntPoint(1600,900),FIntPoint(1920,1080)};
            S.SetFullscreenMode(Fullscreen ? EWindowMode::WindowedFullscreen : EWindowMode::Windowed);
            S.SetScreenResolution(Fullscreen ? S.GetDesktopResolution() : Size[WindowSize]);
            S.ApplyResolutionSettings(false);
            S.ConfirmVideoMode();
            if (Demo) return true;
            S.SaveSettings();
            GConfig->SetInt(TEXT("Tidekin.Camera"),TEXT("WindowSize"),WindowSize,GGameUserSettingsIni);
            GConfig->SetBool(TEXT("Tidekin.Camera"),TEXT("Fullscreen"),Fullscreen,GGameUserSettingsIni);
            GConfig->Flush(false,GGameUserSettingsIni);
        }
    }
    if (OptionsOpen)
    {
        if (Tap(EKeys::Escape) || Tap(EKeys::F2) || Tap(EKeys::Enter)) OptionsOpen=false;
        else
        {
            CameraSettings(PC);
            if (Tap(EKeys::F4))
            {
                MusicLevel=(MusicLevel+4)%5;
                if (!Demo)
                {
                    FApp::SetVolumeMultiplier(.25f*MusicLevel);
                    GConfig->SetInt(TEXT("Tidekin.Camera"),TEXT("MusicLevel"),MusicLevel,GGameUserSettingsIni);
                    GConfig->Flush(false,GGameUserSettingsIni);
                }
            }
        }
        return true;
    }
    if (Tap(EKeys::F2) && (Story.Page==EChapter::Title || Story.Page==EChapter::Shore) &&
        !Climb.Active() && !Air.Active() && !Dive.Active() && !Trial.Active() && !Escort.Active())
    {
        OptionsOpen=true;
        return true;
    }
    return false;
}

void ABasinHUD::StarPanel(const ABasinMode& Game,float W,float H,float K)
{
    const auto& T=Game.GrovePath;
    const auto& F=Game.Family;
    const auto& R=Game.Story.Grove;
    const float X=W*.5f;
    const FLinearColor Ink(.004f,.018f,.023f,.94f),Sea(.032f,.10f,.107f),Mist(.64f,.78f,.77f),
        Gold(1,.66f,.18f),White(.96f,.94f,.83f),Mint(.32f,1,.72f),Pink(1,.43f,.60f);
    auto Box=[&](float L,float Top,float Width,float Height,FLinearColor C){DrawRect(C,L*K,Top*K,Width*K,Height*K);};
    auto Type=[&](FString Text,float L,float Y,int Size,FLinearColor Color,bool Bold=false)
    {
        auto Font=FCoreStyle::GetDefaultFontStyle(Bold ? TEXT("Bold") : TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*.78f*K)));
        FCanvasTextItem Item(FVector2D(L*K,Y*K),FText::FromString(Text),Font,Color);
        Item.Font=GEngine->GetMediumFont();
        Canvas->DrawItem(Item);
    };
    if (Game.OptionsOpen)
    {
        Box(0,0,W,H,FLinearColor(.003f,.011f,.017f,.68f));
        const float L=X-489,U=H*.5f-279;
        Box(L,U,978,558,Ink); Box(L,U,978,3,Mint);
        Type(TEXT("T I D E K I N      /      FIELD GUIDE"),L+36,U+24,14,Mint,true);
        Type(TEXT("Your first day"),L+35,U+56,32,White,true);
        Type(TEXT("Settings"),L+538,U+56,32,White,true);
        Box(L+503,U+61,1,409,Sea);
        const TCHAR* Keys[]={TEXT("WASD   /   Shift"),TEXT("Q   then   E"),TEXT("E   in water"),TEXT("G   after three meals"),TEXT("Left click"),TEXT("Right click   /   Space"),TEXT("Enter"),TEXT("J   /   M")};
        const TCHAR* Help[]={TEXT("Move or sprint"),TEXT("Find and share fruit"),TEXT("Drink from the shallows"),TEXT("Pass a trait to your heir"),TEXT("Bite a nearby hunter"),TEXT("Brace or dodge a lunge"),TEXT("Follow a star moth"),TEXT("Goals or map")};
        for (int I=0;I<8;++I)
        {
            Type(Keys[I],L+37,U+127+I*39,16,Gold,true);
            Type(Help[I],L+243,U+127+I*39,16,White);
        }
        const TCHAR* Labels[]={TEXT("F11      Display"),TEXT("F3        Window size"),TEXT("F4        Volume"),TEXT("Left / Right     Sensitivity"),TEXT("Up / Down     View angle"),TEXT("I          Invert look"),TEXT("C         Steady camera")};
        const TCHAR* Sizes[]={TEXT("1280 x 720"),TEXT("1600 x 900"),TEXT("1920 x 1080")};
        const FString Values[]={Game.Fullscreen ? TEXT("Fullscreen") : TEXT("Windowed"),Sizes[Game.WindowSize],
            FString::Printf(TEXT("%d%%"),25*Game.MusicLevel),FString::Printf(TEXT("%d%%"),FMath::RoundToInt(100*Game.Sensitivity)),
            FString::Printf(TEXT("%.0f degrees"),Game.FieldOfView),Game.InvertLook ? TEXT("On") : TEXT("Off"),Game.SteadyCamera ? TEXT("On") : TEXT("Off")};
        for (int I=0;I<7;++I)
        {
            Type(Labels[I],L+539,U+128+I*42,16,White);
            Type(Values[I],L+815,U+128+I*42,16,Mint,true);
        }
        Type(TEXT("Keep biting until the red health bar is empty."),L+37,U+453,16,Mist);
        Type(TEXT("Changes save automatically."),L+539,U+453,16,Mist);
        Box(L+36,U+491,903,1,Sea);
        Type(TEXT("Esc     Close guide"),L+37,U+508,17,Mint,true);
        Type(TEXT("F2     Open guide on shore"),L+539,U+508,16,Mist);
        return;
    }
    const FVector P=F.Kin[F.Active].Pos;
    const FVector Aim=T.Waypoint(P)-P;
    const float Base=H-142;
    Box(X-212,22,424,66,Ink);
    Type(TEXT("S T A R F A L L"),X-192,33,14,Mint,true);
    Type(FString::Printf(TEXT("Flowers   %d / 3"),R.Blooms),X+63,32,15,Gold,true);
    Type(T.Name(T.Target),X-192,55,18,White,true);
    Type(FString::Printf(TEXT("%.1f m"),.01*FVector::Dist2D(P,T.Destination())),X+65,56,16,White);
    Box(X-299,Base,598,112,Ink); Box(X-299,Base,598,3,T.Sweet() ? Mint : Gold);
    const float Left=X-274;
    if (T.Flash>0)
    {
        Type(FString::Printf(TEXT("Evolved    /    %s"),T.Part(R.Blooms)),Left,Base+15,22,Gold,true);
        Type(T.Gift(R.Blooms),Left,Base+51,17,White);
        Type(R.Blooms==3 ? TEXT("All three groves are awake. Lead the flock back to the pond.") :
            TEXT("Your family keeps this trait. The flock protects you for 36 s."),Left,Base+80,15,Mint);
        return;
    }
    if (T.Singing())
    {
        const bool Miss=T.Answer>0 && T.Power<=0;
        Type(T.Sweet() ? TEXT("Enter    Sing now") : Miss ? TEXT("Try again when the light turns green") :
            TEXT("Tap Enter in the green band"),Left,Base+12,19,T.Sweet()?Mint:White,true);
        Type(FString::Printf(TEXT("%d / %d notes"),T.Notes,T.Needed()),X+155,Base+13,17,Gold,true);
        Box(Left,Base+54,548,12,Sea);
        Box(Left+181,Base+54,186,12,FLinearColor(.09f,.57f,.32f));
        Box(Left+273,Base+53,2,14,Gold);
        Box(Left+548*T.Phase-3,Base+48,6,24,White);
        Type(TEXT("Match each pulse. Missed notes cost nothing."),Left,Base+80,15,Mist);
    }
    else
    {
        const float A=FMath::DegreesToRadians(float(Aim.Rotation().Yaw)-PlayerOwner->PlayerCameraManager->GetCameraRotation().Yaw);
        for (int Side:{-1,1})
        {
            const float U=FMath::Sin(A),V=-FMath::Cos(A);
            DrawLine((X-251+U*17)*K,(Base+49+V*17)*K,(X-251-U*13+Side*V*16)*K,
                (Base+49-V*13-Side*U*16)*K,Gold,4*K);
        }
        Type(T.Target==3 ? TEXT("Lead the flock to your home pond") : TEXT("Follow the golden moth"),Left+69,Base+15,21,White,true);
        Type(TEXT("Hold Up arrow to follow, or steer with WASD"),Left+69,Base+51,16,Mint,true);
        Type(T.Target==3 ? TEXT("Enter   Lantern call      Backspace   Hide trail") :
            TEXT("Enter   Face the moth      Backspace   Hide trail"),Left+69,Base+79,15,Mist);
    }
}
