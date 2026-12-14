#include "BasinMode.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "GameFramework/PlayerInput.h"
#include "UnrealClient.h"
#include "Misc/CommandLine.h"
#include "Terrain.h"
#include "BasinScenery.h"
#include "Camera/CameraActor.h"
#include "Components/PoseableMeshComponent.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Sound/SoundWave.h"

// Drive the same input and camera paths as a local player. Only active with -BasinSmoke.
void ABasinMode::SmokeTick(APlayerController& PC, float Dt)
{
    static int Stage = FParse::Param(FCommandLine::Get(),TEXT("FormsOnly")) ? 241 : FParse::Param(FCommandLine::Get(),TEXT("TrialsOnly")) ? 209 : 0;
    static float Elapsed = 0;
    static bool Passed = true;
    Elapsed += Dt;
    // Optional frame sequence for inspecting the actual skinned mesh throughout
    // the 27-rank replay. Use -FormsOnly -GrowthCapture -benchmark -fps=30.
    static const bool Capture=FParse::Param(FCommandLine::Get(),TEXT("GrowthCapture"));
    if (Capture && Stage==260)
    {
        static int FrameIndex=0;
        if (FrameIndex<180)
        {
            const FString FrameName=FString::Printf(TEXT("GrowthCapture/Frame%04d.png"),FrameIndex++);
            FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/FrameName,true,false);
            return;
        }
    }
    if (Elapsed < (Stage==8 || Stage==247 ? 2.8f : Stage==241 ? 1.55f : Stage==266 ? 4.07f : Stage==265 ? 1.67f : Stage==262 ? .92f : Stage==212 ? .96f : Stage==197 ? 1.5f : Stage==198 ? .76f :
        Stage==205 ? 1.8f : Stage==208 ? 1.8f : Stage==209 ? 1.48f : Stage==0 ? 5.f : Stage==1 ? 0.94f : Stage==118 ? 1.45f : Stage==130 ? .96f : Stage==132 ? 4.1f : Stage==134 ? 1.25f : Stage==136 ? .87f : Stage==138 ? .76f : Stage==140 ? .85f : Stage==142 ? .65f : Stage==147 ? .62f : Stage==164 ? .84f : Stage==166 ? .83f : Stage==169 ? .65f : Stage==171 ? .8f : Stage==177 ? 4.25f : .23f)) return;
    Elapsed = 0;
    const auto Device = FInputDeviceId::CreateFromInternalId(0);
    auto Key = [&](FKey K, bool Press)
    {
        PC.InputKey(FInputKeyEventArgs(nullptr,Device,K,Press ? IE_Pressed : IE_Released,Press ? 1.f : 0.f,false,FPlatformTime::Cycles64()));
    };
    auto Verify = [&](bool Value, const TCHAR* Name)
    {
        UE_LOG(LogTemp,Display,TEXT("BasinSmoke %s : %s"), Name, Value ? TEXT("OK") : TEXT("FAILED"));
        Passed &= Value;
    };
    auto Shot = [](FString File)
    {
        FScreenshotRequest::RequestScreenshot(FPaths::ProjectSavedDir()/File,true,false);
    };
    auto BedReady=[&](int Region,FName Track)
    {
        const USoundWave* Loop=Sounds.FindRef(Track).Get();
        return AmbientRegion==Region && Loop && Loop->bLooping;
    };
    // Build a family through actual successions, skipping only the journeys for food.
    auto Grow=[&](int Trait)
    {
        Family.Meals=3;
        Family.Draft=true;
        Family.Discovered|=6;
        Family.Calls=7;
        Story.Trait=Trait;
        RecordForm();
        Story.Advance(Family,-1);
        RevealTime=3.1f;
    };
    auto Line=[&](int First,int Second)
    {
        Story=FChronicle{};
        Family=FLineage{};
        Story.ApplyOrigin(Family,1);
        Grow(First); Grow(Second);
        Family.Meals=3;
        Story.Page=EChapter::Shore;
        ResetCamera();
    };
    switch (Stage++)
    {
    case 0:
        Verify(BedReady(0,TEXT("Marsh")) && Sounds.FindRef(TEXT("Nectar")) && Sounds.FindRef(TEXT("WingRustle")),TEXT("coastal ambience and bloom sounds loaded"));
        Shot(TEXT("Basin.png"));
        Key(EKeys::W,true);
        break;
    case 1:
        Key(EKeys::W,false);
        Verify(Family.Nearby()==0, TEXT("walk to first sunfruit"));
        Key(EKeys::E,true);
        break;
    case 2:
        Key(EKeys::E,false);
        Verify(Family.Meals==1, TEXT("share with heir"));
        Key(EKeys::Tab,true);
        Key(EKeys::Q,true);
        PC.InputKey(FInputKeyEventArgs(nullptr,Device,EKeys::MouseX,70.f,Dt,1,FPlatformTime::Cycles64()));
        PC.InputKey(FInputKeyEventArgs(nullptr,Device,EKeys::MouseY,-45.f,Dt,1,FPlatformTime::Cycles64()));
        Key(EKeys::MouseScrollDown,true);
        break;
    case 3:
        Key(EKeys::Tab,false);
        Key(EKeys::Q,false);
        Verify(Family.Active==1 && Family.SenseTime>0, TEXT("switch and sense"));
        Key(EKeys::MouseScrollDown,false);
        UE_LOG(LogTemp,Display,TEXT("BasinSmoke mouse yaw %.2f pitch %.2f boom %.1f"),ViewYaw,ViewPitch,Distance);
        Verify(ViewYaw>6 && ViewYaw<13 && ViewPitch<-13,TEXT("mouse orbit and tilt"));
        Verify(Boom==470 && Distance>445,TEXT("smooth zoom"));
        Shot(TEXT("Sense.png"));
        Key(EKeys::P,true);
        break;
    case 4:
        Verify(Family.Paused,TEXT("pause"));
        Shot(TEXT("Controls.png"));
        Key(EKeys::I,true);
        Key(EKeys::C,true);
        Key(EKeys::Up,true);
        Key(EKeys::Right,true);
        Key(EKeys::P,false);
        break;
    case 5:
        Verify(InvertLook && Sensitivity>1,TEXT("camera settings"));
        Verify(SteadyCamera && FieldOfView==83,TEXT("steady follow and field of view"));
        Key(EKeys::C,false);
        Key(EKeys::Up,false);
        Key(EKeys::I,false);
        Key(EKeys::Right,false);
        Key(EKeys::P,true);
        break;
    case 6:
        Verify(!Family.Paused,TEXT("resume"));
        Key(EKeys::P,false);
        // Finish the two remaining meals without walking the rest of the shore.
        Family.Meals = 3;
        Key(EKeys::G,true);
        break;
    case 7:
        Verify(Family.Draft,TEXT("draft"));
        Shot(TEXT("Succession.png"));
        Key(EKeys::G,false);
        Key(EKeys::One,true);
        break;
    case 8:
        Verify(Family.Generation==2 && Family.Ranks[0]==1,TEXT("succession"));
        Key(EKeys::One,false);
        Shot(TEXT("Leap.png"));
        Key(EKeys::Enter,true);
        break;
    case 9:
        Key(EKeys::Enter,false);
        Key(EKeys::J,true);
        break;
    case 10:
        Verify(Story.Page==EChapter::Journal,TEXT("journal"));
        Shot(TEXT("Record.png"));
        Key(EKeys::J,false);
        break;
    case 11:
        Story.Page=EChapter::Title;
        break;
    case 12:
        Shot(TEXT("Title.png"));
        Key(EKeys::One,true);
        break;
    case 13:
    {
        static bool Opening=false;
        if (Opening) { Microbe.Meals=9; break; }
        Opening=true;
        --Stage;
        Key(EKeys::One,false);
        Verify(Story.Page==EChapter::Cell,TEXT("microscope"));
        Shot(TEXT("Cell.png"));
        break;
    }
    case 14:
        Verify(Story.Page==EChapter::Origin,TEXT("three divisions lead to origin selection"));
        Shot(TEXT("Origin.png"));
        Key(EKeys::Two,true);
        break;
    case 15:
        Key(EKeys::Two,false);
        Verify(Story.Page==EChapter::Shore && Family.Eyespot,TEXT("founding trait"));
        Family.Hunter.Pos=Family.Kin[0].Pos+FVector(170,100,0);
        Family.Grace=4;
        Yaw=-44; Pitch=-8; Boom=280;
        break;
    case 16:
        Shot(TEXT("Close.png"));
        Story.Level=4;
        Family.Patterns=1;
        Story.Page=EChapter::Journal;
        Key(EKeys::Enter,true);
        break;
    case 17:
        Verify(Story.Page==EChapter::Launch,TEXT("lift off"));
        Key(EKeys::Enter,false);
        Shot(TEXT("Launch.png"));
        Story.Flight=7;
        break;
    case 18:
        Shot(TEXT("Flight.png"));
        Story.Flight=14.9f;
        break;
    case 19:
        Verify(Story.Page==EChapter::Orbit && Story.Won,TEXT("first orbit"));
        break;
    case 20:
        Shot(TEXT("Orbit.png"));
        Key(EKeys::Enter,true);
        break;
    case 21:
        Verify(Story.Page==EChapter::Shore && Story.Won,TEXT("continue after ending"));
        Key(EKeys::Enter,false);
        Story=FChronicle();
        Story.Page=EChapter::Shore;
        Family=FLineage();
        Family.Kin[0].Heading=87;
        Key(EKeys::R,true);
        break;
    case 22:
        Key(EKeys::R,false);
        Verify(FMath::Abs(ViewYaw-87)<1 && FMath::Abs(ViewPitch+13)<1,TEXT("recenter"));
        Family.Kin[0].Heading=0;
        Family.Kin[1].Pos=Family.Kin[0].Pos+FVector(-105,165,0);
        Family.Kin[2].Pos=Family.Kin[0].Pos+FVector(-105,-165,0);
        Family.Hunter.Pos=Family.Kin[0].Pos+FVector(197,0,0);
        Family.Hunter.Heading=180;
        ResetCamera();
        Yaw=ViewYaw=88;
        Pitch=ViewPitch=-13;
        Boom=Arm=Distance=350;
        break;
    case 23:
        Verify(Family.State[0].Windup>0 && Animals[3].Acting>0,TEXT("bankstalker animation and warning"));
        Shot(TEXT("Encounter.png"));
        Key(EKeys::RightMouseButton,true);
        break;
    case 24:
        Verify(Family.Guarding,TEXT("held brace"));
        Shot(TEXT("Brace.png"));
        break;
    case 25:
        Verify(Family.Counters==1 && Family.Kin[0].Health==100,TEXT("counter on contact"));
        Key(EKeys::RightMouseButton,false);
        Key(EKeys::LeftMouseButton,true);
        break;
    case 26:
        Key(EKeys::LeftMouseButton,false);
        Verify(Family.Swing>0 && Animals[0].Biting>0,TEXT("player bite animation"));
        Shot(TEXT("Bite.png"));
        break;
    case 27:
        Verify(Family.Hunter.Health==56,TEXT("player damage"));
        break;
    case 28:
        Key(EKeys::D,true);
        Key(EKeys::SpaceBar,true);
        break;
    case 29:
        Key(EKeys::SpaceBar,false);
        Key(EKeys::D,false);
        Verify(Family.DodgeRest>0 && Family.Kin[0].Pos.X<-1550,TEXT("camera-relative dodge"));
        Family=FLineage();
        for (auto& Kin:Family.Kin) { Kin.Pos+=FVector(1450,5040,0); Kin.Heading=90; }
        ResetCamera();
        Key(EKeys::Q,true);
        break;
    case 30:
        Key(EKeys::Q,false);
        Verify(Family.Eligible(6),TEXT("Rustwood survey"));
        Family.SenseTime=0;
        break;
    case 31:
        Shot(TEXT("Rustwood.png"));
        break;
    case 32:
        for (auto& Kin:Family.Kin) { Kin.Pos.Y=-Kin.Pos.Y-240; Kin.Heading=-90; }
        ResetCamera();
        Key(EKeys::Q,true);
        break;
    case 33:
        Key(EKeys::Q,false);
        Verify(Family.Eligible(7),TEXT("Glass Fen survey"));
        Family.SenseTime=0;
        Shot(TEXT("GlassFen.png"));
        Key(EKeys::J,true);
        break;
    case 34:
        Key(EKeys::J,false);
        Key(EKeys::V,true);
        break;
    case 35:
        Key(EKeys::V,false);
        Verify(FieldNotes && Story.Page==EChapter::Journal,TEXT("habitat journal"));
        Shot(TEXT("FieldNotes.png"));
        Key(EKeys::J,true);
        break;
    case 36:
        Key(EKeys::J,false);
        Family.Meals=3;
        Key(EKeys::G,true);
        break;
    case 37:
        Key(EKeys::G,false);
        Key(EKeys::Eight,true);
        break;
    case 38:
        Key(EKeys::Eight,false);
        if (Story.Page==EChapter::Legacy) Key(EKeys::Enter,true);
        break;
    case 39:
        Key(EKeys::Enter,false);
        Verify(Family.Ranks[7]==1 && Story.Page==EChapter::Leap,TEXT("regional inheritance"));
        Shot(TEXT("NewTrait.png"));
        break;
    case 40:
        if (FParse::Param(FCommandLine::Get(),TEXT("TidekinResume")))
        {
            Story=FChronicle();
            Family=FLineage();
            FChronicle S;
            FLineage F;
            HasSave=S.Load(F);
            Verify(HasSave,TEXT("release copy of prior save detected"));
            break;
        }
        Stage=44;
        break;
    case 41:
        Shot(TEXT("Continue.png"));
        Key(EKeys::Enter,true);
        break;
    case 42:
        Key(EKeys::Enter,false);
        Verify(Story.Page==EChapter::Shore && Family.Plants.Num()==Family.PlantCount,TEXT("continue existing family in expanded world"));
        UE_LOG(LogTemp,Display,TEXT("BasinSmoke restored generation %d, level %d"),Family.Generation,Story.Level);
        break;
    case 43:
        Shot(TEXT("Resume.png"));
        break;
    case 44:
    {
        Story=FChronicle();
        Story.Page=EChapter::Shore;
        Story.Stock=10;
        Story.Known=14;
        Story.Findings=3;
        Family=FLineage();
        Family.Grace=60;
        const auto Center=FNurserySites::Center(0);
        const auto Offset=-Center.GetSafeNormal()*270;
        for (auto& K:Family.Kin)
        {
            K.Pos=Center+Offset+FRotator(0,210,0).RotateVector(K.Pos+FVector(1450,0,0));
            K.Heading=210;
        }
        ResetCamera();
        Yaw=ViewYaw=-165;
        Pitch=ViewPitch=-15;
        Boom=Arm=Distance=460;
        break;
    }
    case 45:
        Shot(TEXT("GroundNest.png"));
        Key(EKeys::M,true);
        break;
    case 46:
        Key(EKeys::M,false);
        Verify(Story.Page==EChapter::Chart,TEXT("coast map"));
        Shot(TEXT("Coast.png"));
        break;
    case 47:
        Key(EKeys::M,true);
        break;
    case 48:
        Key(EKeys::M,false);
        Key(EKeys::F,true);
        break;
    case 49:
        Verify(Story.Page==EChapter::Roost,TEXT("nest interaction"));
        Key(EKeys::F,false);
        Shot(TEXT("NestMenu.png"));
        Key(EKeys::One,true);
        break;
    case 50: case 52:
        Key(EKeys::One,false);
        Key(EKeys::F,true);
        break;
    case 51: case 53:
        Key(EKeys::F,false);
        Key(EKeys::One,true);
        break;
    case 54:
        Key(EKeys::One,false);
        Verify(Story.Nests[0]==3 && Story.Stock==1,TEXT("all nest upgrades"));
        Shot(TEXT("Nest.png"));
        Key(EKeys::F,true);
        break;
    case 55:
        Key(EKeys::F,false);
        Key(EKeys::Two,true);
        break;
    case 56:
        Key(EKeys::Two,false);
        Verify(Story.RestLock[0]>34 && Family.Water>99 && Story.TimeOffset==90,TEXT("rest at rain catcher"));
        Family=FLineage(); Family.Grace=40; Story.TimeOffset=83;
        ResetCamera();
        break;
    case 57:
        Shot(TEXT("Dusk.png"));
        break;
    case 58:
        Story.TimeOffset=180;
        break;
    case 59:
        Shot(TEXT("Night.png"));
        break;
    case 60:
        Story.TimeOffset=0; Story.Climate=1;
        break;
    case 61:
        Shot(TEXT("Rain.png"));
        break;
    case 62:
        Story.Climate=0;
        Family.Time=4.65f;
        Yaw=ViewYaw=27;
        Family.Calls=6;
        Pitch=ViewPitch=2;
        Boom=Arm=Distance=450;
        break;
    case 63:
        Key(EKeys::Q,true);
        break;
    case 64:
        Key(EKeys::Q,false);
        Verify(Family.Eligible(8),TEXT("third flock unlocks ear fans"));
        Family.SenseTime=0;
        Shot(TEXT("Flock.png"));
        Family.Meals=3;
        Story.Practice[3]=2;
        Key(EKeys::G,true);
        break;
    case 65:
        Key(EKeys::G,false);
        Key(EKeys::Nine,true);
        break;
    case 66:
        Key(EKeys::Nine,false);
        Verify(Story.Page==EChapter::Legacy && Story.Trait==8,TEXT("choose ninth trait"));
        Shot(TEXT("Guarding.png"));
        Key(EKeys::Four,true);
        break;
    case 67:
        Key(EKeys::Four,false);
        Verify(Family.Ranks[8]==1 && Family.LearnedGuard==1 && Story.Nests[0]==3,TEXT("defense and nursery inherited"));
        break;
    case 68:
        Key(EKeys::Enter,true);
        break;
    case 69:
        Key(EKeys::Enter,false);
        Family.Meals=3;
        Key(EKeys::G,true);
        break;
    case 70:
        Key(EKeys::G,false);
        Key(EKeys::Down,true);
        Key(EKeys::LeftShift,true);
        Key(EKeys::Right,true);
        break;
    case 71:
        Verify(Family.Draft && PreviewTrait==1 && PreviewAngle>1 && PreviewOriginal && Family.Ranks[1]==0,TEXT("rotate and compare without mutation"));
        Key(EKeys::Down,false);
        Key(EKeys::Right,false);
        Key(EKeys::LeftShift,false);
        break;
    case 72:
        Key(EKeys::Enter,true);
        break;
    case 73:
        Key(EKeys::Enter,false);
        Verify(Family.Generation==3 && Family.Ranks[1]==1,TEXT("accept highlighted mutation"));
        Story.Page=EChapter::Shore;
        Family.Meals=3;
        Key(EKeys::G,true);
        break;
    case 74:
        Key(EKeys::G,false);
        Key(EKeys::Four,true);
        break;
    case 75:
        Key(EKeys::Four,false);
        Verify(Story.Page==EChapter::Forecast && Story.Level==0 && Family.Generation==3,TEXT("uncommitted leap forecast"));
        Shot(TEXT("Forecast.png"));
        Key(EKeys::Enter,true);
        break;
    case 76:
        Key(EKeys::Enter,false);
        Verify(Story.Level==1 && Family.Generation==4 && Story.Tree.Count()==4,TEXT("settlement after leap"));
        break;
    case 77:
        Key(EKeys::Enter,true);
        break;
    case 78:
        Key(EKeys::Enter,false);
        Key(EKeys::L,true);
        break;
    case 79:
        Key(EKeys::L,false);
        Verify(Story.Page==EChapter::Heritage && Story.Tree.Selected()==3,TEXT("open ancestry"));
        Key(EKeys::Left,true);
        break;
    case 80:
        Key(EKeys::Left,false);
        Key(EKeys::Enter,true);
        break;
    case 81:
        Key(EKeys::Enter,false);
        Key(EKeys::Right,true);
        break;
    case 82:
        Key(EKeys::Right,false);
        Verify(Story.Tree.Selected()==3 && Story.Tree.Pinned()==2,TEXT("compare two generations"));
        Shot(TEXT("Ancestry.png"));
        Key(EKeys::L,true);
        break;
    case 83:
        Key(EKeys::L,false);
        Story.Stock=9;
        Story.Climate=0;
        Family.Time=61.9f;
        Family.Kin[0].Pos=FVector(-1420,100,0);
        Family.Kin[0].Heading=35;
        Family.Grace=60;
        Family.SenseTime=0;
        ResetCamera();
        Pitch=ViewPitch=-32;
        Boom=Arm=Distance=685;
        break;
    case 84:
        Verify(Story.Floods==1 && Story.Stock==8 && Family.Tide>.99f,TEXT("crest reaches one exposed nest"));
        Shot(TEXT("HighTide.png"));
        Key(EKeys::M,true);
        break;
    case 85:
        Key(EKeys::M,false);
        Shot(TEXT("TideMap.png"));
        break;
    case 86:
        Key(EKeys::M,true);
        break;
    case 87:
        Key(EKeys::M,false);
        Family.Time=120;
        Family.Kin[0].Pos=FIndustry::Reeds(0)+FVector(-115,45,0);
        Family.Kin[0].Heading=-30;
        Family.NoticeTime=0;
        ResetCamera();
        break;
    case 88:
        Shot(TEXT("Reeds.png"));
        Key(EKeys::B,true);
        break;
    case 89:
        Key(EKeys::B,false);
        Verify(Family.Carrying && Story.ReedCooldown[0]>0,TEXT("reed harvest"));
        Yaw=ViewYaw=-85;
        Pitch=ViewPitch=-12;
        break;
    case 90:
        Shot(TEXT("Haul.png"));
        break;
    case 91:
        Family.Kin[0].Pos=FIndustry::Site(1)+FVector(10,231,0);
        Family.Kin[0].Heading=-90;
        ResetCamera();
        Boom=Arm=Distance=510;
        break;
    case 92:
        Key(EKeys::B,true);
        break;
    case 93:
        Key(EKeys::B,false);
        Verify(!Family.Carrying && Story.Delivered && !Story.NeedsCargo(),TEXT("worksite delivery"));
        Family.SenseTime=0;
        Shot(TEXT("Tower.png"));
        Key(EKeys::J,true);
        break;
    case 94:
        Key(EKeys::J,false);
        Shot(TEXT("Project.png"));
        break;
    case 95:
        Key(EKeys::J,true);
        break;
    case 96:
        Key(EKeys::J,false);
        Family.Food=0;
        for (auto& Member:Family.Kin) Member.Health=.05f;
        break;
    case 97:
        Verify(Family.Ended && Family.DeathCause[Family.Active]==2,TEXT("extinction and cause"));
        Shot(TEXT("Extinction.png"));
        Key(EKeys::L,true);
        break;
    case 98:
        Key(EKeys::L,false);
        Verify(Story.Page==EChapter::Heritage && Story.Tree.Count()==4,TEXT("open past after extinction"));
        Shot(TEXT("LastKin.png"));
        break;
    case 99:
        Key(EKeys::L,true);
        break;
    case 100:
        Key(EKeys::L,false);
        Key(EKeys::C,true);
        break;
    case 101:
        Key(EKeys::C,false);
        Verify(Story.Colonies==2 && Story.Tree.Count()==5 && !Family.Ended && Story.Level==1,TEXT("new family in settled world"));
        break;
    case 102:
        Story=FChronicle();
        Story.ApplyOrigin(Family,1);
        Family=FLineage(); Family.Membrane=true;
        Family.Grace=60;
        ResetCamera();
        Key(EKeys::M,true);
        break;
    case 103:
        Key(EKeys::M,false);
        Key(EKeys::T,true);
        break;
    case 104:
        Key(EKeys::T,false);
        Verify(Story.Page==EChapter::Chart && Family.Trail==3,TEXT("select Dawn Spires trail"));
        Shot(TEXT("Highlands.png"));
        Key(EKeys::M,true);
        break;
    case 105:
        Key(EKeys::M,false);
        for (auto& Member:Family.Kin) Member.Pos+=FVector(11090,0,0);
        Family.NoticeTime=0; Family.Time=13;
        ResetCamera();
        break;
    case 106:
        Verify(BedReady(3,TEXT("DawnWind")),TEXT("Dawn Spires ambience"));
        Shot(TEXT("DawnSpires.png"));
        break;
    case 107:
        for (auto& Member:Family.Kin) Member.Pos+=FVector(1060,0,0);
        ResetCamera();
        Yaw=ViewYaw=32; Pitch=ViewPitch=-10;
        Boom=Arm=Distance=329;
        break;
    case 108:
        Key(EKeys::Q,true);
        break;
    case 109:
        Key(EKeys::Q,false);
        Verify(Family.Patterns==1 && !Family.Trail && Animals[0].Signal>.45f,TEXT("study a Sunstripe and animate listening"));
        Family.SenseTime=0;
        break;
    case 110:
        Shot(TEXT("Listen.png"));
        break;
    case 111:
        Family.Water=46;
        for (auto& Member:Family.Kin) Member.Pos+=FVector(202,0,0);
        Key(EKeys::E,true);
        break;
    case 112:
        Key(EKeys::E,false);
        Verify(Family.BloomRest[0]>37 && Family.Water>98,TEXT("share nectar"));
        Key(EKeys::T,true);
        break;
    case 113:
        Key(EKeys::T,false);
        break;
    case 114:
        Key(EKeys::T,true);
        break;
    case 115:
        Key(EKeys::T,false);
        Verify(Family.Trail==4,TEXT("change trail on foot"));
        for (auto& Member:Family.Kin)
        {
            Member.Pos=FVector(-9670,0,0)-(Member.Pos-Family.Kin[0].Pos).GetClampedToMaxSize(220);
            Member.Heading=180;
        }
        Family.Kin[1].Pos=FVector(-9550,182,0);
        Family.Kin[2].Pos=FVector(-9550,-182,0);
        ResetCamera();
        Family.NoticeTime=0;
        Family.Time=16;
        break;
    case 116:
        Verify(BedReady(4,TEXT("NightGrove")),TEXT("Moonwood ambience"));
        Shot(TEXT("Moonwood.png"));
        break;
    case 117:
        for (auto& Member:Family.Kin) Member.Pos.X-=1070;
        ResetCamera();
        Yaw=ViewYaw=176;
        Pitch=ViewPitch=-4;
        Boom=Arm=Distance=318;
        Story.TimeOffset=166;
        Family.Trail=0;
        ShowHud=false;
        break;
    case 118:
        Shot(TEXT("Veilwings.png"));
        Key(EKeys::Q,true);
        break;
    case 119:
        ShowHud=true;
        Key(EKeys::Q,false);
        Verify(Family.Patterns==3 && Family.Region(Family.Kin[0].Pos)==4,TEXT("Moonfleck unlocked"));
        Family.Meals=3;
        Key(EKeys::G,true);
        break;
    case 120:
        Key(EKeys::G,false);
        Key(EKeys::V,true);
        break;
    case 121:
        Key(EKeys::V,false);
        Verify(Story.PendingCoat==1 && !Family.Coat,TEXT("preview Sunstripe"));
        Shot(TEXT("Sunstripe.png"));
        break;
    case 122:
        Key(EKeys::V,true);
        break;
    case 123:
        Key(EKeys::V,false);
        Verify(Story.PendingCoat==2 && !Family.Coat,TEXT("preview Moonfleck"));
        Shot(TEXT("Moonfleck.png"));
        Key(EKeys::Zero,true);
        break;
    case 124:
        Key(EKeys::Zero,false);
        if (Story.Page==EChapter::Legacy) Key(EKeys::Enter,true);
        break;
    case 125:
        Key(EKeys::Enter,false);
        Verify(Story.Page==EChapter::Leap && Family.Coat==2 && Family.Generation==2,TEXT("inherit highland coat"));
        Story.Page=EChapter::Shore;
        Story.TimeOffset=0;
        Family.SenseTime=0;
        Family.Grace=0;
        Family.Enemy(4).Pos=Family.Kin[0].Pos+FVector(545,0,0);
        Family.Enemy(4).Heading=180;
        ResetCamera();
        Yaw=ViewYaw=52;
        Pitch=ViewPitch=-8;
        Boom=Arm=Distance=435;
        break;
    case 126:
        Verify(Family.State[4].Hunting && Animals[7].Signal>0,TEXT("Moonwood hunter signals pursuit"));
        break;
    case 127:
        Shot(TEXT("Warning.png"));
        break;
    case 128:
    {
        Story=FChronicle();
        Family=FLineage();
        Story.ApplyOrigin(Family,1);
        Family.Grace=60;
        ShowHud=false;
        for (int I=0;I<3;++I) Family.Kin[I].Pos+=FVector(10290,0,0);
        Family.Time=19;
        ResetCamera();
        Pitch=ViewPitch=-9;
        Boom=Distance=Arm=480;
        Key(EKeys::W,true);
        break;
    }
    case 129:
        Verify(Rig[0].Graze.Frames>100 && Rig[0].Ground.Limbs.Num()==4 && Rig[1].Ground.Limbs.Num()==6 &&
            Rig[2].Ground.Limbs.Num()==4,TEXT("all three ground rigs and new scent action"));
        Verify(Brush!=nullptr,TEXT("responsive ground cover material"));
        break;
    case 130:
    {
        Key(EKeys::W,false);
        const FVector Position=Family.Kin[0].Pos;
        const auto Pose=Animals[0].Skin->GetComponentTransform();
        Verify(Position.X>9010 && Pose.GetLocation().Z>300 && Pose.GetUnitAxis(EAxis::X).Z>.20 &&
               Pose.GetUnitAxis(EAxis::Z).Dot(Terrain::Normal(Position))>.985,TEXT("climb and pitch the torso"));
        Verify(Animals[0].Stance.Lowest>-.05 && Animals[0].Stance.Lowest<3,TEXT("grounded stride on the rise"));
        Shot(TEXT("Uphill.png"));
        break;
    }
    case 131:
        Yaw=ViewYaw=-110;
        Pitch=ViewPitch=-4;
        Boom=Distance=Arm=261;
        break;
    case 132:
        Verify(Animals[0].Searching>.55f && Animals[0].Stance.Lowest>0,TEXT("sniff at rest with planted feet"));
        Shot(TEXT("Scent.png"));
        Key(EKeys::Q,true);
        break;
    case 133:
        Key(EKeys::Q,false);
        Verify(Animals[0].Signal>.4f && Animals[0].Searching<.15f,TEXT("listening interrupts sniffing"));
        for (int I=0;I<3;++I)
        {
            Family.Kin[I].Pos=FVector(10660+(I?98:0),I==0?0:I==1?-157:157,0);
            Family.Kin[I].Heading=180;
        }
        Family.SenseTime=0;
        Family.NoticeTime=0;
        ResetCamera();
        Pitch=ViewPitch=-18;
        Boom=Distance=Arm=675;
        break;
    case 134:
    {
        const FVector Lens=Eye->GetActorLocation();
        Verify(Lens.Z>Terrain::Height(Lens)+27 && Target.Z>720,TEXT("highland camera above crest"));
        Shot(TEXT("Overlook.png"));
        break;
    }
    case 135:
        for (int I=0;I<3;++I) Family.Kin[I].Pos+=FVector(-19900,0,0);
        Family.Time=90;
        ResetCamera();
        Pitch=ViewPitch=-7;
        Boom=Distance=Arm=430;
        Key(EKeys::LeftShift,true);
        Key(EKeys::W,true);
        break;
    case 136:
        Verify(Animals[0].Gallop>.8f && Animals[0].Stance.Lowest>-.05,TEXT("uphill gallop in Moonwood"));
        Shot(TEXT("Moonrise.png"));
        Key(EKeys::LeftShift,false);
        Key(EKeys::W,false);
        break;
    case 137:
        ShowHud=true;
        Family.Trail=4;
        Family.NoticeTime=0;
        Key(EKeys::M,true);
        break;
    case 138:
        Verify(Story.Page==EChapter::Chart && Terrain::Height(Family.Kin[0].Pos)>150,TEXT("map while above the basin"));
        Shot(TEXT("Contours.png"));
        Key(EKeys::M,false);
        break;
    case 139:
    {
        ShowHud=false;
        Story.Page=EChapter::Shore;
        Family.Time=18.f;
        Family.Trail=0;
        Family.Grace=45;
        // Approach the east gate with the near side of the arch behind us.
        for (int I=0;I<3;++I)
        {
            Family.Kin[I].Pos=FVector(6690+(I==1?180:I==2?-180:0),I==0?266:84,0);
            Family.Kin[I].Heading=-90;
        }
        ResetCamera();
        Pitch=ViewPitch=-7;
        Boom=Arm=Distance=675;
        break;
    }
    case 140:
    {
        const FVector Lens=Eye->GetActorLocation();
        Verify(FVector::Dist(Target,Lens)>128 && Lens.Z>Terrain::Height(Lens)+25 &&
               BasinScenery::Camera(Target,Lens).Equals(Lens,.5),TEXT("camera clears the gate and the leader"));
        break;
    }
    case 141:
    {
        for (int I=0;I<3;++I)
        {
            Family.Kin[I].Pos=FVector(9430+(I==1?157:I==2?-157:0),I==0?0:-94,0);
            Family.Kin[I].Heading=90;
        }
        auto& Shell=Family.Herd[18];
        Shell.Pos=FVector(9460,-478,0);
        Shell.Heading=-27;
        Family.Grazing[18]=7;
        Grazers[18].Acting=Rig[2].Action.Duration;
        ResetCamera();
        Pitch=ViewPitch=-3;
        Boom=Arm=Distance=745;
        break;
    }
    case 142:
        Verify(Grazers[18].Stance.Lowest>=0 && Grazers[18].Skin->GetComponentLocation().Z>300,TEXT("feeding Shellback follows the hillside"));
        Shot(TEXT("Shellback.png"));
        break;
    case 143:
        ShowHud=true;
        Family=FLineage();
        Story=FChronicle();
        Story.Page=EChapter::Shore;
        ResetCamera();
        Key(EKeys::U,true);
        break;
    case 144:
        Verify(Story.Page==EChapter::Studio && Preview.Skin->IsVisible(),TEXT("studio and full size preview"));
        Key(EKeys::U,false);
        Key(EKeys::Three,true);
        break;
    case 145:
        Key(EKeys::Three,false);
        Key(EKeys::Right,true);
        break;
    case 146:
        Key(EKeys::Right,false);
        Key(EKeys::SpaceBar,true);
        break;
    case 147:
        Key(EKeys::SpaceBar,false);
        Verify(Story.Style.Motion==1 && Story.Style.Selection().Value[0]==6 && !Story.Style.Value[0],TEXT("walk a provisional dusk form"));
        Shot(TEXT("Studio.png"));
        Key(EKeys::LeftShift,true);
        break;
    case 148:
        Verify(!Story.Style.Selection().Value[0],TEXT("compare against committed form"));
        Key(EKeys::LeftShift,false);
        Key(EKeys::Enter,true);
        break;
    case 149:
        Key(EKeys::Enter,false);
        Verify(Story.Page==EChapter::Shore && Story.Style.Value[0]==6,TEXT("studio changes passed to shore"));
        Story.Level=1;
        Story.Year=824;
        Story.Stock=12;
        Key(EKeys::C,true);
        break;
    case 150:
        Verify(Story.Page==EChapter::Council,TEXT("council open at tribe"));
        Key(EKeys::C,false);
        Key(EKeys::One,true);
        break;
    case 151:
        Key(EKeys::One,false);
        Key(EKeys::Right,true);
        break;
    case 152:
        Key(EKeys::Right,false);
        Key(EKeys::Two,true);
        break;
    case 153:
        Key(EKeys::Two,false);
        Key(EKeys::Right,true);
        break;
    case 154:
        Key(EKeys::Right,false);
        break;
    case 155:
        Key(EKeys::Right,true);
        break;
    case 156:
        Key(EKeys::Right,false);
        Key(EKeys::Three,true);
        break;
    case 157:
        Key(EKeys::Three,false);
        Key(EKeys::G,true);
        break;
    case 158:
        Key(EKeys::G,false);
        Verify(Story.Council.Output().Linked() && Story.Council.Favor==1 && Story.Stock==10,TEXT("three trades and first gift"));
        Shot(TEXT("Council.png"));
        break;
    case 159: case 161:
        Key(EKeys::G,true);
        break;
    case 160: case 162:
        Key(EKeys::G,false);
        if (Stage==163) Key(EKeys::C,true);
        break;
    case 163:
        Key(EKeys::C,false);
        Story.Council.Tick(Family,Story,20.1f);
        Verify(Story.Page==EChapter::Shore && Story.Council.Allied && Story.Findings==1,TEXT("Delta alliance activates after one shift"));
        ShowHud=false;
        Family.Time=40;
        Family.Kin[0].Pos=FVector(-1550,-925,0);
        Family.Kin[0].Heading=-150;
        ResetCamera(); Pitch=ViewPitch=-2; Boom=Arm=Distance=650;
        break;
    case 164:
        Shot(TEXT("Village.png"));
        break;
    case 165:
    case 168:
    case 170:
    {
        const bool Ice=Stage==166, Tunnel=Stage==169;
        const FVector P(Ice ? 17560 : Tunnel ? -14500 : -16340,Ice ? 0 : Tunnel ? 0 : -470,0);
        Family.Time=Ice ? 13.12f : 42.f;
        Family.Grace=60;
        for (int I=0;I<3;++I)
        {
            Family.Kin[I].Pos=P+FVector(I ? (Ice ? -150 : 150) : 0,I==0 ? 0 : I==1 ? 140 : -140,0);
            Family.Kin[I].Heading=Ice ? 0 : Tunnel ? 180 : 114;
        }
        ResetCamera(); Pitch=ViewPitch=Ice ? 4 : Tunnel ? -3 : -14;
        Boom=Arm=Distance=Ice ? 495 : Tunnel ? 305 : 548;
        break;
    }
    case 166:
        Verify(Rays.Ready() && BedReady(5,TEXT("FrostWind")) && Sounds.FindRef(TEXT("Windray")),TEXT("windray flock and summit ambience loaded"));
        Shot(TEXT("Frostcap.png"));
        Key(EKeys::Q,true);
        break;
    case 167:
        Key(EKeys::Q,false);
        Verify(Family.RidgeLore==1 && Terrain::Height(Family.Kin[0].Pos)>1100,TEXT("windray study at the summit"));
        break;
    case 169:
        Shot(TEXT("Vault.png"));
        Verify(FVector::Distance(Eye->GetActorLocation(),Target)>160,TEXT("camera passes beneath cave roof"));
        break;
    case 171:
        Verify(BedReady(6,TEXT("RiverRun")),TEXT("river ambience"));
        Shot(TEXT("Riverglow.png"));
        Key(EKeys::Q,true);
        break;
    case 172:
        Key(EKeys::Q,false);
        ShowHud=true;
        Verify(Family.RidgeLore==3,TEXT("spring route learned"));
        Story.Level=4;
        Story.Won=true;
        Story.Page=EChapter::Orbit;
        Key(EKeys::O,true);
        break;
    case 173:
        Key(EKeys::O,false);
        Verify(Story.Page==EChapter::Flight && BedReady(7,TEXT("StarSong")),TEXT("take the helm from orbit with space score"));
        Shot(TEXT("Helm.png"));
        Key(EKeys::W,true);
        break;
    case 174:
        Key(EKeys::W,false);
        Verify(Story.Stars.Velocity.Size()>1,TEXT("manual thrust"));
        Story.Stars.Target=2;
        Story.Stars.Aim();
        break;
    case 175:
        Shot(TEXT("Halcyon.png"));
        break;
    case 176:
        Story.Stars.Begin();
        Story.Stock=7;
        Key(EKeys::E,true);
        break;
    case 177:
        Key(EKeys::E,false);
        Verify(Story.Stars.Count()==1 && Story.Stock==10,TEXT("orbital survey sends provisions"));
        Shot(TEXT("Survey.png"));
        Key(EKeys::P,true);
        break;
    case 178:
        Key(EKeys::P,false);
        Verify(Story.Page==EChapter::Shore && Story.Stars.Count()==1 && Story.Council.Allied,TEXT("homecoming preserves charts and alliance"));
        break;
    case 179:
        Key(EKeys::O,true);
        break;
    case 180:
        Key(EKeys::O,false);
        Verify(Story.Page==EChapter::Flight && Story.Stars.Target==1,TEXT("resume survey at first unknown world"));
        Story.Stars.Target=2;
        Story.Stars.Position=Story.Stars.Center(2)-FVector(2850,0,0);
        Story.Stars.Aim();
        break;
    case 181:
        Shot(TEXT("Rings.png"));
        Family.Generation=4;
        Story.Stars.Scans=15;
        Story.Stars.Echoes=5;
        Family.Patterns=3;
        Key(EKeys::P,true);
        break;
    case 182:
        Key(EKeys::P,false);
        Verify(Story.Page==EChapter::Crossing && Story.SecondsToCrest()==64,TEXT("four charts and echo bonus open rescue plan"));
        Shot(TEXT("Crossing.png"));
        Key(EKeys::One,true);
        break;
    case 183:
        Key(EKeys::One,false);
        Verify(Story.Run.Active() && Story.Run.Warned==3 && Family.Trail==3,TEXT("alliance warns both banks automatically"));
        Key(EKeys::P,true);
        break;
    case 184:
        Key(EKeys::P,false);
        Verify(Family.Paused && Story.Run.Active(),TEXT("pause the storm"));
        Key(EKeys::M,true);
        break;
    case 185:
        Key(EKeys::M,false);
        Verify(!Story.Run.Active() && !Story.Shelters && !Family.Paused && Story.Page==EChapter::Crossing && Story.Council.Allied && Family.RidgeLore==3,TEXT("turning back restores family and council"));
        Key(EKeys::Two,true);
        break;
    case 186:
        Key(EKeys::Two,false);
        Verify(Story.Run.Active() && Family.Trail==4,TEXT("switch routes for retry"));
        Story.Run.Elapsed=Story.Run.Limit-.05f;
        break;
    case 187:
        Verify(!Story.Run.Active() && Story.Page==EChapter::Crossing && !Story.Protected && !Story.Shelters && Story.Stars.Complete(),TEXT("time out without losing the survey"));
        Shot(TEXT("Retry.png"));
        Key(EKeys::One,true);
        break;
    case 188:
        Key(EKeys::One,false);
        Family.Time=Story.Run.Elapsed=23.f;
        for (int I=0;I<3;++I) Family.Kin[I].Pos=FVector(8680-I*181,105-I*103,0);
        ResetCamera();
        Boom=Distance=Arm=538;
        Key(EKeys::W,true);
        break;
    case 189:
        Key(EKeys::W,false);
        Verify(Story.Run.Active() && Family.Tide>.2f && Story.Climate==1,TEXT("coast rises in storm"));
        Shot(TEXT("LongTide.png"));
        break;
    case 190:
        for (int I=0;I<3;++I) Family.Kin[I].Pos=Family.Bloom(3)-FVector(255+I*180,120-I*111,0);
        ResetCamera();
        Key(EKeys::Q,true);
        break;
    case 191:
        Key(EKeys::Q,false);
        Verify(Story.Page==EChapter::Homecoming && Story.Shelters==1 && Story.Protected==3,TEXT("successful crossing and permanent warnings"));
        Shot(TEXT("Homecoming.png"));
        Key(EKeys::Enter,true);
        break;
    case 192:
        Key(EKeys::Enter,false);
        Verify(Story.Page==EChapter::Shore && Story.Stars.Complete(),TEXT("continue after the finale"));
        break;
    case 193:
        Key(EKeys::B,true);
        break;
    case 194:
        Key(EKeys::B,false);
        Verify(Story.Page==EChapter::Crossing && Story.BestTime[0]>23,TEXT("replay with previous best"));
        Key(EKeys::P,true);
        break;
    case 195:
        Key(EKeys::P,false);
        Verify(Story.Page==EChapter::Shore && Story.Protected==3,TEXT("return to protected coast"));
        break;
    case 196:
        Story=FChronicle();
        Family=FLineage();
        Story.ApplyOrigin(Family,1);
        ResetCamera();
        Verify(Sounds.FindRef(TEXT("Hatchling")) && Sounds.FindRef(TEXT("KinBond")) &&
            Sounds.FindRef(TEXT("WestAnswer")) && Sounds.FindRef(TEXT("EastAnswer")),TEXT("four new voice cues loaded"));
        Key(EKeys::Q,true);
        break;
    case 197:
        Key(EKeys::Q,false);
        Verify(Family.Guiding==0 && Family.GuideHere && Family.Kin[2].Pos.X>-1300,TEXT("Pip leads the adult to the nearest ripe plant"));
        Shot(TEXT("FollowPip.png"));
        Key(EKeys::W,true);
        break;
    case 198:
        Key(EKeys::W,false);
        Verify(Family.CanShareFind(0),TEXT("both family members at the find"));
        Key(EKeys::E,true);
        break;
    case 199:
        Key(EKeys::E,false);
        Verify(Story.Rallies==1 && Story.Memories==1 && Family.Meals==1 && Family.Guiding==INDEX_NONE,TEXT("sharing earns a rally"));
        Key(EKeys::J,true);
        break;
    case 200:
        Key(EKeys::J,false);
        Verify(Story.Page==EChapter::Journal,TEXT("family record with first shared memory"));
        Shot(TEXT("Kinship.png"));
        Key(EKeys::J,true);
        break;
    case 201:
        Key(EKeys::J,false);
        Family.Kin[2].Health=43;
        Family.Breath=11;
        Key(EKeys::Z,true);
        break;
    case 202:
        Key(EKeys::Z,false);
        Verify(Story.Rallies==0 && Story.RallyRest>4 && Family.Breath>99 && Family.Kin[2].Health>=68,TEXT("rally restores breath and a hurt heir"));
        Story.Level=4;
        Story.Won=true;
        Story.Stars.Scans=15;
        Family.Patterns=3;
        Key(EKeys::B,true);
        break;
    case 203:
        Key(EKeys::B,false);
        Key(EKeys::Two,true);
        break;
    case 204:
        Key(EKeys::Two,false);
        Verify(Neighbors.MovingMask()==0 && Story.Run.Active() && !Story.Run.Warned,TEXT("unwarned households stay by their nests"));
        Family.Kin[0].Pos=FVector(-1580,-566,0);
        Key(EKeys::Q,true);
        break;
    case 205:
        Key(EKeys::Q,false);
        Verify(Neighbors.MovingMask()==1 && Story.Run.Warned==1,TEXT("a west call sends only the west pair uphill"));
        ShowHud=false;
        break;
    case 206:
    {
        const FVector Aim=GroundMotion::Lift((Neighbors.Lead(0)+Neighbors.Young(0))*.5)+FVector(0,0,55);
        const FVector From=Aim+FVector(-160,410,88);
        Eye->SetActorLocationAndRotation(From,(Aim-From).Rotation());
        Shot(TEXT("WestEscape.png"));
        break;
    }
    case 207:
        Family.Kin[0].Pos=FVector(850,1220,0);
        Key(EKeys::Q,true);
        break;
    case 208:
    {
        Key(EKeys::Q,false);
        Verify(Neighbors.MovingMask()==3 && Story.Run.Warned==3,TEXT("east call starts the second evacuation"));
        const FVector Aim=GroundMotion::Lift((Neighbors.Lead(1)+Neighbors.Young(1))*.5)+FVector(0,0,60);
        const FVector From=Aim+FVector(100,-430,112);
        Eye->SetActorLocationAndRotation(From,(Aim-From).Rotation());
        Shot(TEXT("EastEscape.png"));
        break;
    }
    case 209:
        if (Story.Run.Active()) EndCrossing(false,TEXT("Test finished"));
        ShowHud=true;
        Family=FLineage{};
        Story=FChronicle{};
        Story.ApplyOrigin(Family,1);
        Family.Meals=3;
        Story.Rallies=2;
        Family.Kin[2].Health=64;
        ResetCamera();
        Key(EKeys::G,true);
        break;
    case 210:
        Key(EKeys::G,false);
        Verify(Family.Draft && !Story.Style.Trials,TEXT("fresh family at the trial prompt"));
        Verify(PC.PlayerInput && !PC.PlayerInput->DebugExecBindings.ContainsByPredicate([](const FKeyBind& B)
            {return B.Key==EKeys::F1 || B.Key==EKeys::F5 || B.Key==EKeys::F9;}),
            TEXT("pause, save and load do not trigger engine diagnostics"));
        Shot(TEXT("WildTrials.png"));
        Key(EKeys::X,true);
        break;
    case 211:
        Key(EKeys::X,false);
        Verify(Trial.Active() && !Trial.Started && Trial.Proposed && Family.Ranks[0]==1,TEXT("trial waits for input with proposed legs"));
        Key(EKeys::W,true);
        Key(EKeys::LeftShift,true);
        break;
    case 212:
        Key(EKeys::W,false);
        Key(EKeys::LeftShift,false);
        Verify(Trial.Started && Family.Kin[0].Pace>390,TEXT("sprint on the course"));
        Shot(TEXT("PondDash.png"));
        Key(EKeys::P,true);
        break;
    case 213:
        Key(EKeys::P,false);
        Verify(Family.Paused,TEXT("pause field trial"));
        Key(EKeys::F5,true);
        Key(EKeys::J,true);
        Key(EKeys::Tab,true);
        Key(EKeys::P,true);
        break;
    case 214:
        Key(EKeys::P,false);
        Key(EKeys::F5,false);
        Key(EKeys::J,false);
        Key(EKeys::Tab,false);
        Key(EKeys::BackSpace,true);
        break;
    case 215:
        Key(EKeys::BackSpace,false);
        Verify(Trial.Active() && Trial.Elapsed==0 && Family.Active==0 && !Family.Paused,TEXT("clean retry after pause"));
        Key(EKeys::W,true);
        Family.Kin[0].Pos=Trial.Gate(0);
        break;
    case 216: case 217: case 220: case 221:
        Family.Kin[0].Pos=Trial.Gate(Trial.Step);
        break;
    case 218:
        Key(EKeys::W,false);
        Verify(Trial.Finished && Story.Style.Trials==1 && Scores[1].Time>0,TEXT("first trial earns one mark"));
        Key(EKeys::X,true);
        break;
    case 219:
        Key(EKeys::X,false);
        Verify(!Trial.Proposed && !Family.Ranks[0] && !Trial.Started,TEXT("swap to current form"));
        Key(EKeys::W,true);
        Family.Kin[0].Pos=Trial.Gate(0);
        break;
    case 222:
        Key(EKeys::W,false);
        Verify(Trial.Finished && Story.Style.Trials==1 && Scores[0].Time>0 && Scores[1].Time>0,TEXT("repeat gives comparison without duplicate reward"));
        Key(EKeys::G,true);
        break;
    case 223:
        Key(EKeys::G,false);
        Verify(!Trial.Active() && Family.Draft && Family.Mature() && Family.Active==0 &&
            Family.Kin[2].Health==64 && Story.Rallies==2 && Family.Time<1 && Story.Style.Trials==1 &&
            !Family.Ranks[0] && Story.Origin==1 && !FamilyBefore && !CoastBefore,TEXT("return to draft preserves family and award"));
        PreviewTrait=4;
        Key(EKeys::X,true);
        break;
    case 224:
        Key(EKeys::X,false);
        Verify(Trial.Active() && Family.Ranks[4]==1 && Family.Hunter.Alive(),TEXT("stand guard spawns practice opponent"));
        Key(EKeys::W,true);
        break;
    case 225:
        Key(EKeys::W,false);
        Family.Hunter.Pos=Family.Kin[0].Pos+FVector(195,0,0);
        Family.State[0].Windup=.39f;
        Family.State[0].Target=0;
        Family.State[0].Hunting=true;
        break;
    case 226:
        Shot(TEXT("StandGuard.png"));
        Key(EKeys::RightMouseButton,true);
        break;
    case 227:
        Key(EKeys::RightMouseButton,false);
        Verify(Trial.Finished && Family.Counters==1 && Story.Style.Trials==3,TEXT("timed brace seals guard trial"));
        Key(EKeys::G,true);
        break;
    case 228:
        Key(EKeys::G,false);
        PreviewTrait=6;
        Verify(!Family.Eligible(6) && !Family.Ranks[6],TEXT("unexplored glands remain locked"));
        Key(EKeys::X,true);
        break;
    case 229:
        Key(EKeys::X,false);
        Verify(TrialLocked && Family.Ranks[6]==1 && Family.Kin[0].Health==55,TEXT("sample a locked adaptation"));
        Key(EKeys::Q,true);
        break;
    case 230:
        Key(EKeys::Q,false);
        Verify(!Trial.Found,TEXT("scent is out of range"));
        Family.Kin[0].Pos=Trial.Target(Family)-FVector(940,0,0);
        ResetCamera();
        break;
    case 231:
        Key(EKeys::Q,true);
        break;
    case 232:
        Key(EKeys::Q,false);
        Verify(Trial.Found && FoundAt>9,TEXT("closer search reveals fruit"));
        Shot(TEXT("FindFood.png"));
        Key(EKeys::W,true);
        break;
    case 233:
        Key(EKeys::W,false);
        Family.Kin[0].Pos=Trial.Target(Family)-FVector(154,0,0);
        Key(EKeys::E,true);
        break;
    case 234:
        Key(EKeys::E,false);
        Verify(Trial.Finished && Family.Kin[0].Health==63 && Story.Style.HasTideglass(),TEXT("heal on fruit and earn Tideglass"));
        Shot(TEXT("TrialResults.png"));
        Key(EKeys::G,true);
        break;
    case 235:
        Key(EKeys::G,false);
        Verify(Family.Draft && !Family.Eligible(6) && !Family.Ranks[6] && Story.Style.HasTideglass(),TEXT("reward grants no locked anatomy"));
        Key(EKeys::Seven,true);
        break;
    case 236:
        Key(EKeys::Seven,false);
        Verify(Family.Draft && Story.Page==EChapter::Shore && Family.Generation==1,TEXT("cannot inherit a trial-only trait"));
        Key(EKeys::G,true);
        break;
    case 237:
        Key(EKeys::G,false);
        Key(EKeys::U,true);
        break;
    case 238:
        Key(EKeys::U,false);
        Key(EKeys::Four,true);
        break;
    case 239:
        Key(EKeys::Four,false);
        Verify(Story.Page==EChapter::Studio && Story.Style.Selection().Same(FReedStyle::Preset(3)),TEXT("Tideglass in creature studio"));
        Shot(TEXT("Tideglass.png"));
        Key(EKeys::Enter,true);
        break;
    case 240:
        Key(EKeys::Enter,false);
        Verify(Story.Page==EChapter::Shore && Family.Mature() && Story.Style.Same(FReedStyle::Preset(3)) &&
            Family.Ranks[6]==0 && Family.Generation==1,TEXT("only appearance changes"));
        break;
    case 241:
        Line(0,0);
        Key(EKeys::G,true);
        break;
    case 242:
        Key(EKeys::G,false);
        Key(EKeys::SpaceBar,true);
        break;
    case 243:
        Verify(PreviewFuture && Family.Draft && Family.Ranks[0]==2,TEXT("full form preview does not spend a rank"));
        Shot(TEXT("FullPreview.png"));
        Key(EKeys::One,true);
        break;
    case 244:
        Verify(Family.Draft && Family.Generation==3,TEXT("no inheritance while viewing full rank"));
        Key(EKeys::One,false);
        Key(EKeys::SpaceBar,false);
        break;
    case 245:
        Key(EKeys::One,true);
        break;
    case 246:
        Key(EKeys::One,false);
        Verify(Story.Page==EChapter::Forecast,TEXT("third generation forecast"));
        Key(EKeys::Enter,true);
        break;
    case 247:
        Key(EKeys::Enter,false);
        Verify(Story.Page==EChapter::Leap && AncestorPlan().Total==2 && Preview.Growth>.99f &&
            Family.Ranks[0]==3 && FBodyPlan(Family.Ranks).Kind==FBodyPlan::Wind,TEXT("Skysail growth complete"));
        Shot(TEXT("Skysail.png"));
        Key(EKeys::LeftShift,true);
        break;
    case 248:
        Verify(PreviewOriginal && Preview.Growth==0 && Family.Ranks[0]==3,TEXT("compare previous body after growth"));
        Shot(TEXT("Parent.png"));
        Key(EKeys::LeftShift,false);
        Key(EKeys::R,true);
        Key(EKeys::Right,true);
        break;
    case 249:
        Verify(!PreviewOriginal && Preview.Growth<.25f && PreviewAngle>0,TEXT("replay growth and rotate"));
        Key(EKeys::R,false);
        Key(EKeys::Right,false);
        Key(EKeys::Enter,true);
        break;
    case 250:
        Key(EKeys::Enter,false);
        Key(EKeys::X,true);
        break;
    case 251:
        Key(EKeys::X,false);
        Verify(Story.Page==EChapter::Shore && Family.Power>3 && Family.PowerRest>23,TEXT("use Tailwind on the shore"));
        Line(4,4); Grow(4); PreviewAngle=13.f;
        break;
    case 252:
        Verify(FBodyPlan(Family.Ranks).Kind==FBodyPlan::Stone && Preview.Growth>.99f,TEXT("Crownback shoulder plates"));
        Shot(TEXT("Crownback.png"));
        break;
    case 253:
        Line(7,7); Grow(7); PreviewAngle=-14.f;
        break;
    case 254:
        Verify(FBodyPlan(Family.Ranks).Kind==FBodyPlan::Tide && Preview.Growth>.99f,TEXT("Tidefin feet"));
        Shot(TEXT("Tidefin.png"));
        break;
    case 255:
        Line(0,3); Grow(7); PreviewAngle=12.f;
        break;
    case 256:
        Verify(FBodyPlan(Family.Ranks).Kind==FBodyPlan::Mixed && Preview.Growth>.99f,TEXT("Prismcrest hybrid"));
        Shot(TEXT("Prismcrest.png"));
        break;
    case 257:
        for (int I=0;I<FLineage::TraitCount;++I)
            while (Family.Ranks[I]<3 && Family.Generation<30) Grow(I);
        PreviewAngle=2.f;
        break;
    case 258:
        Verify(FBodyPlan(Family.Ranks).Total==27 && Family.Generation==28,TEXT("all inherited organs at maximum scale"));
        Shot(TEXT("Apex.png"));
        break;
    case 259:
        Key(EKeys::F,true);
        break;
    case 260:
        Key(EKeys::F,false);
        Verify(FromBase && (Capture ? Preview.Growth==1.f : Preview.Growth<.15f) && FBodyPlan(Preview.Ancestor).Total==0 && AncestorPlan().Total==26,
            TEXT("replay complete transformation from the original Reedrunner"));
        Key(EKeys::Enter,true);
        break;
    case 261:
        Key(EKeys::Enter,false);
        Key(EKeys::X,true);
        Key(EKeys::LeftShift,true);
        Key(EKeys::W,true);
        break;
    case 262:
        Key(EKeys::X,false);
        Verify(Family.Power>3 && Family.Breath>98,TEXT("Veil protects sprint stamina"));
        break;
    case 263:
        Verify(Family.Kin[0].Pace>200 && Family.Power>1,TEXT("evolved family sprint"));
        Shot(TEXT("ApexSprint.png"));
        Key(EKeys::LeftShift,false);
        Key(EKeys::W,false);
        break;
    case 264:
        Key(EKeys::U,true);
        break;
    case 265:
        Key(EKeys::U,false);
        Key(EKeys::F,true);
        Key(EKeys::SpaceBar,true);
        break;
    case 266:
        Key(EKeys::F,false);
        Key(EKeys::SpaceBar,false);
        Verify(Story.Page==EChapter::Studio && Preview.Growth==1.f && Story.Style.Motion==1 &&
            FBodyPlan(Family.Ranks).Total==27,TEXT("replay full growth while walking in the studio"));
        Shot(TEXT("FullGrowth.png"));
        break;
    case 267:
        UE_LOG(LogTemp,Display,TEXT("BasinSmoke result %s"), Passed ? TEXT("PASS") : TEXT("FAIL"));
        FPlatformMisc::RequestExitWithStatus(false,Passed ? 0 : 1);
        break;
    }
}
#endif



