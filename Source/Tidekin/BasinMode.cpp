#include "BasinMode.h"
#include "GameFramework/GameUserSettings.h"
#include "Kismet/GameplayStatics.h"
#include "Sound/SoundWave.h"
#include "UnrealClient.h"
#include "Misc/ConfigCacheIni.h"
#include "Misc/App.h"
#include "Misc/CommandLine.h"
#include "BasinScenery.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/PointLightComponent.h"
#include "Components/ExponentialHeightFogComponent.h"
#include "Components/SkyAtmosphereComponent.h"
#include "Components/SkyLightComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Engine/World.h"
#include "GameFramework/PlayerController.h"
#include "Kismet/KismetSystemLibrary.h"
#include "Materials/MaterialInstanceDynamic.h"

ABasinMode::ABasinMode()
{
    PrimaryActorTick.bCanEverTick = true;
    PrimaryActorTick.bStartWithTickEnabled = true;
    DefaultPawnClass = nullptr;
    HUDClass = ABasinHUD::StaticClass();
}

void ABasinMode::BeginPlay()
{
    Super::BeginPlay();
    Demo=FParse::Param(FCommandLine::Get(),TEXT("BasinSmoke"));
    if (FParse::Param(FCommandLine::Get(),TEXT("TidekinJourney"))) Demo=true;
    else if (Demo) { Story.Page=EChapter::Shore; Story.Tree.Record(Family,Story); }
    else
    {
        FChronicle Previous;
        FLineage Old;
        HasSave=Previous.Load(Old);
    }
    if (!Demo)
    {
        GConfig->GetFloat(TEXT("Tidekin.Camera"),TEXT("Sensitivity"),Sensitivity,GGameUserSettingsIni);
        GConfig->GetBool(TEXT("Tidekin.Camera"),TEXT("InvertY"),InvertLook,GGameUserSettingsIni);
        GConfig->GetBool(TEXT("Tidekin.Camera"),TEXT("SteadyCamera"),SteadyCamera,GGameUserSettingsIni);
        GConfig->GetFloat(TEXT("Tidekin.Camera"),TEXT("FieldOfView"),FieldOfView,GGameUserSettingsIni);
        FieldOfView=FMath::Clamp(FieldOfView,58.f,98.f);
        Sensitivity=FMath::Clamp(Sensitivity,.2f,2.5f);
        GConfig->GetInt(TEXT("Tidekin.Camera"),TEXT("MusicLevel"),MusicLevel,GGameUserSettingsIni);
        GConfig->GetInt(TEXT("Tidekin.Camera"),TEXT("WindowSize"),WindowSize,GGameUserSettingsIni);
        GConfig->GetBool(TEXT("Tidekin.Camera"),TEXT("Fullscreen"),Fullscreen,GGameUserSettingsIni);
        WindowSize=FMath::Clamp(WindowSize,0,2);
        MusicLevel=FMath::Clamp(MusicLevel,0,4);
        FApp::SetVolumeMultiplier(MusicLevel*.25f);
        if (GEngine && GEngine->GetGameUserSettings() && (Fullscreen || WindowSize!=1))
        {
            auto& User=*GEngine->GetGameUserSettings();
            const FIntPoint Sizes[]={FIntPoint(1280,720),FIntPoint(1600,900),FIntPoint(1920,1080)};
            User.SetFullscreenMode(Fullscreen ? EWindowMode::WindowedFullscreen : EWindowMode::Windowed);
            User.SetScreenResolution(Fullscreen ? User.GetDesktopResolution() : Sizes[WindowSize]);
            User.ApplyResolutionSettings(false);
        }
    }
    BuildWorld();
    Eye = GetWorld()->SpawnActor<ACameraActor>();
    Eye->GetCameraComponent()->SetFieldOfView(78);
    Eye->GetCameraComponent()->bConstrainAspectRatio = false;
    Animate(0);
    if (auto* PC = GetWorld()->GetFirstPlayerController())
    {
        PC->bAutoManageActiveCameraTarget = false;
        PC->SetViewTarget(Eye);
        PC->SetInputMode(FInputModeGameOnly());
    }
}

void ABasinMode::BuildWorld()
{
    AActor* Land = GetWorld()->SpawnActor<AActor>();
    USceneComponent* Root = NewObject<USceneComponent>(Land);
    Land->SetRootComponent(Root);
    Root->SetMobility(EComponentMobility::Static);
    Root->RegisterComponent();
    auto* Sun = NewObject<UDirectionalLightComponent>(Land);
    KeySun=Sun;
    Sun->SetMobility(EComponentMobility::Movable);
    Sun->SetWorldRotation(FRotator(-33,48,0));
    Sun->SetIntensity(4.35f);
    Sun->SetForwardShadingPriority(2);
    Sun->SetLightColor(FLinearColor(1.f,0.86f,0.68f));
    Sun->SetAtmosphereSunLight(true);
    Sun->SetDynamicShadowDistanceMovableLight(7500);
    Sun->RegisterComponent();
    auto* SkyLightLayer = NewObject<USkyAtmosphereComponent>(Land);
    SkyLightLayer->RegisterComponent();
    auto* Mist = NewObject<UExponentialHeightFogComponent>(Land);
    Haze=Mist;
    Mist->SetFogDensity(0.028f);
    Mist->SetStartDistance(1050);
    Mist->SetFogInscatteringColor(FLinearColor(0.48f,0.63f,0.68f));
    Mist->RegisterComponent();
    auto* Sky = NewObject<USkyLightComponent>(Land);
    Sky->SetMobility(EComponentMobility::Movable);
    Sky->SetIntensity(1.17f);
    Sky->RegisterComponent();

    auto* Mat = LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Basin/M_Wild.M_Wild"));
    check(Mat);
    BasinScenery::Build(Land, Mat);
    if (FApp::CanEverRender())
    {
        auto* Grass=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Brush07.M_Brush07"));
        if (!Grass) UE_LOG(LogTemp,Fatal,TEXT("Missing plant material. Run Brush.cmd."));
        Brush=UMaterialInstanceDynamic::Create(Grass,Land);
        int Groups=0;
        for (auto* Part:Land->GetComponentsByTag(UInstancedStaticMeshComponent::StaticClass(),TEXT("SoftPlants")))
        {
            CastChecked<UInstancedStaticMeshComponent>(Part)->SetMaterial(0,Brush);
            ++Groups;
        }
        UE_LOG(LogTemp,Display,TEXT("Bending ground cover on %d foliage groups"),Groups);
    }
    if (!Rig[0].Init(false) || !Rig[1].Init(true) || !Rig[2].Init(false,true))
    {
        UE_LOG(LogTemp, Fatal, TEXT("Missing animation data. Restore the Basin assets using Wild.cmd"));
    }
    for (int i=0;i<3+FLineage::Enemies;++i) Animals[i].SetUp(Root,Rig[i>=3],FMath::Min(i,3));
    for (int i=0;i<FLineage::HerdSize;++i) Grazers[i].SetUp(Root,Rig[2],4+i);
    auto* Bulb=LoadObject<UStaticMesh>(nullptr,TEXT("/Game/Basin/Habitat/Sunfruit.Sunfruit"));
    auto* Leaf=LoadObject<UStaticMesh>(nullptr,TEXT("/Game/Basin/Habitat/Sunleaf.Sunleaf"));
    for (const FFruit& Plant : Family.Plants)
    {
        for (auto* Mesh : {Bulb,Leaf})
        {
            auto* Part=NewObject<UStaticMeshComponent>(Land);
            Part->SetupAttachment(Root);
            Part->SetStaticMesh(Mesh);
            Part->SetRelativeLocationAndRotation(GroundMotion::Lift(Plant.Pos),GroundMotion::Frame(Plant.Pos,Plant.Pos.Y));
            Part->SetCollisionEnabled(ECollisionEnabled::NoCollision);
            Part->RegisterComponent();
            if (Mesh==Bulb) Fruits.Add(Part);
        }
    }
    for (FString Name : {TEXT("Hatchling"),TEXT("KinBond"),TEXT("WestAnswer"),TEXT("EastAnswer"),TEXT("Windray"),TEXT("FrostWind"),TEXT("RiverRun"),TEXT("StarSong"),TEXT("Marsh"),TEXT("DawnWind"),TEXT("NightGrove"),TEXT("Nectar"),TEXT("WingRustle"),TEXT("Pad"),TEXT("Wade"),TEXT("Forage"),TEXT("Call"),TEXT("Focus"),TEXT("Snarl"),TEXT("Inherit"),TEXT("Bite"),TEXT("Deflect"),TEXT("Evade"),TEXT("Hurt"),TEXT("SkimmerSong"),TEXT("Rainfall"),TEXT("Weave")})
        Sounds.Add(FName(Name),LoadObject<USoundWave>(nullptr,*(TEXT("/Game/Basin/")+Name+TEXT(".")+Name)));
    CourseFlowers.Init(Root,Mat);
    for (auto& Hoop:Halos) Hoop.Init(Root,Mat);
    Town.Init(Root,Mat);
    CouncilSites.Init(Root,Mat);
    Neighbors.Init(Root,Rig[0]);
    Nurseries.Init(Root,Mat);
    Weather.Init(Root,Mat);
    Industry.Init(Root,Mat);
    Water.Init(Root,Mat);
    Preview.SetUp(Root,Rig[0],0);
    if (FApp::CanEverRender())
    {
        for (auto& Stop:Meadows) Stop.Create(Root);
        for (int I=0;I<3;++I) Fans[I].Create(Animals[I].Skin);
        Fans[3].Create(Preview.Skin);
        Seabed.Create(Root);
        Shoals.Create(Root);
        Gardens.Create(Root);
        WaterFlowers.Create(Root);
        Forest.Create(Root);
        Birds.Create(Root);
        RescueVine.Create(Root);
        Blossoms.Build(Land,Mat);
        Lanterns.Build(Land,Mat);
        for (auto& Ornament:Plumes) Ornament.Build(Land,Mat);
        StarLight=NewObject<UPointLightComponent>(Land);
        StarLight->SetMobility(EComponentMobility::Movable);
        StarLight->SetLightColor(FLinearColor(.28f,.92f,1.f));
        StarLight->SetAttenuationRadius(410);
        StarLight->SetCastShadows(false);
        StarLight->SetVisibility(false);
        StarLight->RegisterComponent();
    }
    PreviewFill=NewObject<UPointLightComponent>(Land);
    PreviewFill->SetMobility(EComponentMobility::Movable);
    PreviewFill->SetWorldLocation(FVector(-1320,228,192));
    PreviewFill->SetIntensity(5400.f);
    PreviewFill->SetLightColor(FLinearColor(.81f,.94f,1.f));
    PreviewFill->SetAttenuationRadius(460);
    PreviewFill->SetCastShadows(false);
    PreviewFill->SetVisibility(false);
    PreviewFill->RegisterComponent();
    if (!Rays.Init(Root,Mat)) UE_LOG(LogTemp,Fatal,TEXT("Missing windray geometry"));
    if (!Swarms.Init(Root,Mat)) UE_LOG(LogTemp,Fatal,TEXT("Missing Veilwing assets. Import the frontier with Wild.cmd."));
    if (!Flock.Init(Root)) UE_LOG(LogTemp,Fatal,TEXT("Missing Sunskimmer clips. Import the coast with Wild.cmd."));
    Sky->RecaptureSky();
}

void ABasinMode::HandleInput(APlayerController& PC, float Dt)
{
    auto Tap = [&](FKey Key){ return PC.WasInputKeyJustPressed(Key); };
    auto Down = [&](FKey Key){ return PC.IsInputKeyDown(Key); };
    auto& F = Family;
    if (Tap(EKeys::F10))
    {
        if ((Story.Page==EChapter::Shore && !F.Draft) || Story.Page==EChapter::Council || Story.Page==EChapter::Flight) SaveNow();
        UKismetSystemLibrary::QuitGame(this,&PC,EQuitPreference::Quit,false);
        return;
    }
    if (Options(PC)) return;
    if (Climb.Active()) { CanopyInput(PC,Dt); return; }
    if (Dive.Active()) { ReefInput(PC,Dt); return; }
    if (Escort.Active()) { WalkHerd(PC,Dt); return; }
    if (Trial.Active()) { PlayTrial(PC,Dt); return; }
    if (Air.Active()) { PilotWindway(PC,Dt); return; }
    if (HandleStory(PC,Dt)) return;
    if (Tap(EKeys::H)) ShowHud = !ShowHud;
    if (F.Ended)
    {
        if (Tap(EKeys::C)) { Story.NewKin(F); ResetCamera(); SaveNow(); }
        if (Tap(EKeys::R))
        {
            F = FLineage(); Story=FChronicle();
            ResetCamera();
        }
        return;
    }
    if (F.Draft)
    {
        const FKey Choices[]={EKeys::One,EKeys::Two,EKeys::Three,EKeys::Four,
            EKeys::Five,EKeys::Six,EKeys::Seven,EKeys::Eight,EKeys::Nine};
        if (Tap(EKeys::Up)) PreviewTrait=(PreviewTrait+F.TraitCount-1)%F.TraitCount;
        if (Tap(EKeys::Down)) PreviewTrait=(PreviewTrait+1)%F.TraitCount;
        PreviewAngle=FMath::UnwindDegrees(PreviewAngle+(int(Down(EKeys::Right))-int(Down(EKeys::Left)))*Dt*92);
        PreviewOriginal=Down(EKeys::LeftShift) || Down(EKeys::RightShift);
        if (Tap(EKeys::V)) Story.PendingCoat=F.NextCoat(Story.PendingCoat);
        PreviewFuture=Down(EKeys::SpaceBar) && !PreviewOriginal;
        if (Tap(EKeys::X) && !PreviewFuture) { StartTrial(true); return; }
        if (PreviewFuture && !Tap(EKeys::G)) return;
        int Pick=Tap(EKeys::Enter) ? PreviewTrait : -1;
        for (int i=0;i<F.TraitCount;++i) if (Tap(Choices[i])) Pick=i;
        if (Tap(EKeys::Zero)) Pick=F.KeepForm;
        if (Pick>=0) PreviewTrait=Pick;
        if (Pick==F.KeepForm || F.Eligible(Pick))
        {
            Story.Trait=Pick;
            if (Story.Practice[0]>=2 || Story.Practice[1]>=2 || Story.Practice[2]>=2 || Story.Practice[3]>=2)
                Story.Page=EChapter::Legacy;
            else
            {
                Inherit(-1);
            }
        }
        else if (Tap(EKeys::G)) { Story.PendingCoat=-1; F.Draft=false; }
        return;
    }
    if (Tap(EKeys::P) || Tap(EKeys::F1))
    {
        F.Paused = !F.Paused;
        if (F.Paused) SaveNow();
    }
    if (F.Paused) { CameraSettings(PC); return; }
    if (!Story.Run.Active() && Tap(EKeys::T))
    {
        F.NextTrail();
        F.Say(F.Trail ? FString::Printf(TEXT("Tracking %s    /    T    Change trail"),F.RegionName(F.Trail)) : FString(TEXT("Trail cleared")));
    }
    if (Tap(EKeys::Tab))
    {
        F.Cycle();
        Travel=FVector::ZeroVector;
        Sound(TEXT("Call"));
        Story.Tree.Record(F,Story);
        F.Say(FString::Printf(TEXT("Leading as %s    /    %s"),*Story.Tree.MemberLabel(F.Active),
            F.Active==2 ? TEXT("Heir") : TEXT("Parent")));
    }
    if (Tap(EKeys::X) && F.Awaken())
    {
        for (int I=0;I<3;++I) if (F.Kin[I].Alive()) Animals[I].Signal=Rig[0].Signal.Duration;
        Sound(FBodyPlan(F.Ranks).Kind==FBodyPlan::Stone ? TEXT("Call") : TEXT("Inherit"),.54f);
    }
    if (Tap(EKeys::Z) && Story.Rally(F))
    {
        for (int I=0;I<3;++I)
            if (F.Kin[I].Alive() && FVector::Dist2D(F.Kin[I].Pos,F.Kin[F.Active].Pos)<=700)
                Animals[I].Signal=Rig[0].Signal.Duration;
        Sound(TEXT("KinBond"),.48f);
        SaveNow();
    }
    if (!Story.Run.Active() && Tap(EKeys::B) && Story.Work(F)) { Sound(TEXT("Weave")); SaveNow(); }
    if (Tap(EKeys::E) && F.Swing<=0 && F.Dodge<=0 && !F.Guarding)
    {
        if (F.NearBloom(245)>=0 && F.Nearby()==INDEX_NONE)
        {
            if (F.DrinkNectar())
            {
                Animals[F.Active].Acting=Rig[0].Action.Duration;
                Sound(TEXT("Nectar"));
                SaveNow();
            }
        }
        else
        {
            const int32 TargetPlant=F.Nearby();
            FRunner& Leader=F.Kin[F.Active];
            if (TargetPlant>=0 || F.Wet(Leader.Pos,-85))
            {
                if (TargetPlant>=0) Leader.Heading=(F.Plants[TargetPlant].Pos-Leader.Pos).Rotation().Yaw;
                Animals[F.Active].Acting=Rig[0].Action.Duration;
                Sound(TargetPlant>=0 ? TEXT("Forage") : TEXT("Wade"));
            }
            const bool Together=F.CanShareFind(TargetPlant);
            const int Previous=F.Meals;
            const bool Hatched=F.Kin[2].Alive();
            F.Interact();
            if (TargetPlant>=0)
            {
                Story.Forage(F,TargetPlant);
                if (F.Meals>Previous && !Story.Run.Active())
                    F.Say(F.Mature() ? FString::Printf(TEXT("%s can lead the family    /    G    Choose a trait"),Story.Hatchling(F)) :
                        FString::Printf(TEXT("%s ate beside you    /    Growth %d of 3"),Story.Hatchling(F),F.Meals));
                if (!Hatched && F.Kin[2].Alive())
                {
                    Story.Tree.Record(F,Story);
                    F.Say(FString::Printf(TEXT("%s has hatched"),Story.Hatchling(F)));
                    AnswerDelay=.32f;
                }
                if (Together)
                {
                    Animals[2].Acting=Rig[0].Action.Duration;
                    RecordMemory(FChronicle::Find);
                }
                F.Recall();
            }
        }
    }
    if (Story.Run.Active() && Tap(EKeys::Q))
    {
        const int OldMask=Story.Run.Warned;
        Animals[F.Active].Signal=Rig[0].Signal.Duration;
        if (Story.Run.Call(F)) { EndCrossing(true,TEXT("")); return; }
        Sound(TEXT("Call"));
        if (OldMask!=Story.Run.Warned)
        {
            PendingAlarms|=Story.Run.Warned&~OldMask;
            AlarmDelay=.28f;
        }
    }
    else if (Tap(EKeys::Q))
    {
        F.SenseTime=5;
        if (!F.Guarding && F.Swing<=0) Animals[F.Active].Signal=Rig[0].Signal.Duration;
        const int KnownRegions=F.Discovered;
        Story.Survey(F);
        if (Story.Herd.Crest) F.HerdSong=2.f+1.4f*Story.Herd.Crest;
        const bool Identified=FSkimmers::Study(F);
        if (Identified && KnownRegions!=F.Discovered)
        {
            const int Zone=F.Region(F.Kin[F.Active].Pos);
            F.Say(FString::Printf(TEXT("%s   /   %s and %s"),F.RegionName(Zone),F.TraitName(Zone+5),
                F.Calls==7 ? TEXT("ear fans unlocked") : TEXT("Sunskimmer call learned")));
            F.NoticeTime=5;
        }
        if (F.StudyRidge())
        {
            Sound(TEXT("Inherit"));
            RecordMemory(FChronicle::Roam);
            SaveNow();
        }
        else if (F.StudyWings())
        {
            if (!Story.Raise(F,TEXT("found a refuge"),3))
                F.Say(FString::Printf(TEXT("%s refuge found    /    V at succession for a new coat"),F.RegionName(F.Region(F.Kin[F.Active].Pos))));
            RecordMemory(FChronicle::Roam);
            Sound(TEXT("Inherit")); SaveNow();
        }
        else if (F.NearBloom(630)>0)
        {
            RecordMemory(FChronicle::Roam);
            Sound(TEXT("Focus"));
        }
        else
        {
            Sound(Identified ? TEXT("SkimmerSong") : TEXT("Focus"));
            if (!F.Trail && !Story.NeedsCargo() && !F.Guarding && F.SeekFruit())
            {
                AnswerDelay=.26f;
                if (!Identified && KnownRegions==F.Discovered && F.NoticeTime<=3.1f)
                    F.Say(FString::Printf(TEXT("%s caught a scent    /    Follow to the fruit"),Story.Hatchling(F)));
            }
        }
        if (Identified) ChirpLock=12;
    }
    ChirpLock-=Dt;
    RainLock-=Dt;
    if (ChirpLock<=0 && FSkimmers::Nearest(F,F.Hearing())>=0)
    {
        Sound(TEXT("SkimmerSong"),.145f);
        ChirpLock=13;
    }
    if (Story.Climate==1 && RainLock<=0)
    {
        Sound(TEXT("Rainfall"),.23f);
        RainLock=5.8f;
    }
    if (!Story.Run.Active() && Tap(EKeys::G))
    {
        if (F.Mature())
        {
            F.Draft=true;
            PreviewAngle=0; PreviewOriginal=PreviewFuture=false; PreviewTrait=0; Story.PendingCoat=F.Coat;
            return;
        }
        F.Say(Story.Goal(F));
    }
    F.CanopyStage=Story.Canopy.Stage();
    F.StarStage=Story.Grove.Blooms;
    if (!Story.Run.Active()) StarInput(PC,Dt);
    else if (GrovePath.Tracking) GrovePath.Reset(Story.Grove);
    MoveOnShore(PC,Dt);
    const bool AtFruit=F.GuideHere;
    const bool WasChased=F.Chasing;
    const float Prior=F.Breath;
    bool Winding[FLineage::Enemies], Tracking[FLineage::Enemies];
    for (int i=0;i<F.Enemies;++i)
    {
        Winding[i]=F.State[i].Windup>0;
        Tracking[i]=F.State[i].Hunting;
    }
    bool Alive[3]={F.Kin[0].Alive(),F.Kin[1].Alive(),F.Kin[2].Alive()};
    F.SightLine=(ViewPitch>-32 && !F.Chasing) ? FRotator(0,ViewYaw,0).Vector() : FVector::ZeroVector;
    Story.SeasonStep(F,Dt);
    F.Update(Dt,Travel,Down(EKeys::LeftShift));
    F.ResolveBodies(Town,Story.Level,Dt);
    if (!AtFruit && F.GuideHere) AnswerDelay=.12f;
    FamilyVoices(Dt);
    if (Story.Run.Active())
    {
        auto& Run=Story.Run;
        Run.Elapsed+=Dt;
        if (F.Ended || !F.Kin[2].Alive()) { EndCrossing(false,TEXT("Your heir fell. Try a different path or brace nearby to intercept bites.")); return; }
        if (Run.Elapsed>=Run.Limit) { EndCrossing(false,TEXT("The tide arrived first. Raise cradles or catch more echoes for a head start.")); return; }
    }
    for (int i=0;i<3;++i)
        if (Alive[i] && !F.Kin[i].Alive()) Story.Tree.Loss(i,F.DeathCause[i]);
    if (Alive[2] && !F.Kin[2].Alive())
    {
        F.Say(FString::Printf(TEXT("%s is gone. Gather two fruit to hatch a sibling."),Story.Hatchling(F)));
        ++Story.Brood;
        F.Recall();
        AnswerDelay=0;
    }
    if (F.Ended) Story.Tree.Record(F,Story);
    for (int i=0;i<F.Enemies;++i)
    {
        ShoreEffects(Dt,Winding[i],Tracking[i],i);
    }
    for (int i=0;i<FLineage::HerdSize;++i)
    {
        if (F.Grazing[i]==7) Grazers[i].Acting=Rig[2].Action.Duration;
    }
    for (const auto& Predator:F.State)
        if (Predator.Catch>=0) Story.NoteHunt(F,Predator.Catch);
    ContactEffects();
    Story.ObserveDefense(F);
    if (F.Response==EResponse::Counter || F.Response==EResponse::Repel)
    {
        const FString Result=F.Notice;
        Story.Raise(F,TEXT("learned from the fight"),1);
        RecordMemory(FChronicle::Protect);
        if (F.Response==EResponse::Repel) { F.Say(Result); SaveNow(); }
    }
    Story.Tick(F,Dt,Down(EKeys::LeftShift),Prior);
    AutoTime+=Dt;
    if (AutoTime>=45 || F.Ended) SaveNow();
    if (F.Chasing && !WasChased) Sound(TEXT("Snarl"));
    StrideEffects(Dt);
}

void ABasinMode::Animate(float Dt)
{
    if (Climb.Active()) { CanopyScene(Dt); return; }
    if (Dive.Active()) { SwimScene(Dt); return; }
    if (Air.Active()) { Soar(Dt); return; }
    for (int I=0;I<3;++I)
    {
        const bool Done=I<Escort.Meadow;
        Meadows[I].Show(Escort.Active() && (Done || I==Escort.Meadow),FHerdPass::Stop(I),Family.Time,
            Done ? 1.f : Escort.Active() ? Escort.Progress(Family) : 0.f,Done);
    }
    const auto& F = Family;
    const FBodyPlan Anatomy(F.Ranks);
    const double Length=Anatomy.Legs;
    const bool Title=Story.Page==EChapter::Title;
    const bool Running=Story.Page==EChapter::Shore && !F.Paused && !F.Draft && !F.Ended;
    const float Frame=(Running || Title) && !Trial.Finished ? Dt : 0;
    const bool Reveal=Trial.Active() && !Trial.Finished && (Trial.Course(Trial.Trait)==0 || Trial.Found);
    CourseFlowers.Update(Reveal,Reveal ? Trial.Target(F) : FVector::ZeroVector,Trial.Radius(),F.Time,Trial.Course(Trial.Trait));
    Town.Show(Title ? 0 : Story.Level,Story.Won ? 16.f : Story.Flight,F.Time+Story.Flight,Length);
    CouncilSites.Show(Title ? 0 : Story.Level,Story.Council,Length,F.Time);
    const bool Studio=Story.Page==EChapter::Studio;
    const bool Evolving=Story.Page==EChapter::Leap;
    const float Crest=Story.Herd.Hidden ? 0.f : Story.Herd.Crest;
    const float Stage=Escort.Active() ? FMath::Max(Crest,Escort.Grade()) : Crest;
    const bool Study=Studio || Evolving || (F.Draft && Story.Page==EChapter::Shore && !F.Ended);
    if (Title || Study || Story.Page==EChapter::Launch) WaterFlowers.Show(false,0,F,FVector::ZeroVector);
    auto& Lens=Eye->GetCameraComponent()->PostProcessSettings;
    Lens.bOverride_DepthOfFieldFocalDistance=Study;
    Lens.bOverride_DepthOfFieldSensorWidth=Study;
    Lens.bOverride_DepthOfFieldFstop=Study;
    Lens.bOverride_DepthOfFieldMinFstop=Study;
    Neighbors.Update(Rig[0],Story,F,Frame,Title || Study || Story.Page==EChapter::Launch);
    const FRunner& Lead=F.Kin[F.Active];
    const float Size=F.Scale(F.Active);
    const FVector Back=GroundMotion::Lift(Lead.Pos)+FVector(0,0,Size*(Anatomy.BackHeight()+51*(Anatomy.Depth-1)));
    Industry.Show(Story.Level,Story.Choice,Story.Delivered,Story.ReedCooldown,F.Carrying,
        Back,Lead.Heading,Size,F.Time,Title || Study);
    Water.Show(Study ? 0.f : F.Tide,Title ? Clock : F.Time,Title);
    Weather.Update(KeySun,Haze,GroundMotion::Lift(Lead.Pos),F.Time+Story.TimeOffset,Story.Climate,Title || Study,Study ? 0.f : F.Tide);
    Nurseries.Show(Story.Nests[0],Story.Nests[1],F.Time,Title);
    Flock.Glide(F.Time,!Title && !Study && Story.Page!=EChapter::Launch);
    Rays.Update(F.Time,!Title && !Study && Story.Page!=EChapter::Launch);
    Swarms.Update(F,!Title && !Study && Story.Page!=EChapter::Launch);
    Eye->GetCameraComponent()->SetFieldOfView(Title ? 55.f : Story.Page==EChapter::Launch ? 78.f : FieldOfView);
    const int Plain[FLineage::TraitCount]={};
    // Let attention shift to a nearby bloom, companion or danger without turning the feet.
    auto Glance=[](const FRunner& Observer,const FVector& Target)->float
    {
        const FVector Diff=Target-Observer.Pos;
        const float Angle=FMath::FindDeltaAngleDegrees(Observer.Heading,float(Diff.Rotation().Yaw));
        const float Weight=1.f-FMath::SmoothStep(75.f,120.f,FMath::Abs(Angle));
        return FMath::Clamp(Angle,-26.f,26.f)*Weight;
    };
    const int Bloom=F.NearBloom(820);
    int Threat=INDEX_NONE;
    double Closest=1160.;
    for (int i=0;i<F.Enemies;++i)
    {
        const double Range=FVector::Dist2D(Lead.Pos,F.Enemy(i).Pos);
        if (Range<Closest && F.Enemy(i).Alive()) { Threat=i; Closest=Range; }
    }
    for (int i=0;i<3;++i)
    {
        auto& A=Animals[i];
        const bool Active=i==F.Active && !Title;
        A.LookAtYaw=Title ? 0.f :
            Threat>=0 ? Glance(F.Kin[i],F.Enemy(Threat).Pos) :
            Bloom>=0 ? Glance(F.Kin[i],F.Bloom(Bloom)) :
            !Active ? Glance(F.Kin[i],Lead.Pos) : 0.f;
        if (i==2 && F.Plants.IsValidIndex(F.Guiding) && Threat<0)
            A.LookAtYaw=Glance(F.Kin[i],F.Plants[F.Guiding].Pos);
        A.Relaxed=Running && !F.Chasing && Threat<0 && !F.Wet(F.Kin[i].Pos) && !F.Carrying;
        A.Biting=Active ? F.Swing : 0;
        A.Dodging=Active ? F.Dodge : 0;
        A.Bracing=FMath::FInterpTo(A.Bracing,Active && F.Guarding ? 1.f : 0.f,Frame,23.f);
        const bool Drenched=F.Wet(F.Kin[i].Pos) || Story.Climate==1;
        A.Soak=FMath::FInterpConstantTo(A.Soak,Drenched ? 1.f : 0.f,Frame,Drenched ? 1.7f : .105f);
        A.Power=F.Power;
        A.Tuck=0;
        // Swing the rudder to one side of a hunter closing from behind.
        if (Threat>=0 && !Title && !Study)
        {
            const FVector Gap=FRotator(0,F.Kin[i].Heading,0).UnrotateVector(F.Enemy(Threat).Pos-F.Kin[i].Pos);
            if (Gap.X<0 && FMath::Abs(Gap.Y)<114.)
                A.Tuck=(Gap.Y<0?-1.f:1.f)*(1.f-FMath::SmoothStep(163.f,295.f,float(Gap.Size2D())));
        }
        A.Singing=Title || Study || Trial.Active() || Escort.Active() || Story.Run.Active() ? 0.f : GrovePath.Voice*(Active ? 1.f : .62f);
        A.CanopyGrowth=Title ? 0.f : float(Story.Canopy.Stage());
        A.ReefGrowth=Title ? 0.f : float(Story.Reef.Count());
        A.Style(Title ? nullptr : &Story.Style);
        A.Coloration(Title ? 0 : F.Coat,Title ? 0.f : A.Soak);
        A.Play(Rig[0],F.Kin[i],false,F.Scale(i),F.Ranks,Title ? Clock : F.Time,Frame,i*.61f);
    }
    for (int i=0;i<3;++i)
        Fans[i].Show(Title || Study || !F.Kin[i].Alive() ? 0.f : Stage*(i==2 ? F.Scale(i) : 1.f),
            F.Time,FMath::Clamp(Animals[i].Signal*2.f,0.f,1.f));
    for (int i=0;i<F.Enemies;++i)
    {
        auto& A=Animals[3+i];
        A.PredatorForm=F.Escort ? (i==1 ? 2 : 1) : F.PredatorForm;
        A.Threat=F.State[i].Windup>0 || (F.Escort && Escort.Display>0) ? 1.f :
            F.State[i].Hunting ? .82f : F.State[i].Feeding>0 ? .18f : 0.f;
        const int Prey=F.State[i].Target;
        A.LookAtYaw=!Title && F.State[i].Hunting && Prey>=0 && Prey<3 && F.Kin[Prey].Alive() ? Glance(F.Enemy(i),F.Kin[Prey].Pos) : 0.f;
        A.Recoil=F.State[i].Windup>0 ? 0.f : F.State[i].Impact;
        A.Play(Rig[1],F.Enemy(i),true,1.36f,Plain,F.Time,Frame,(i+3)*.61f);
    }
    for (int i=0;i<FLineage::HerdSize;++i)
    {
        const bool Alarm=F.Escort ? Escort.Attacking() : F.Herd[i].Pace>180;
        Grazers[i].Watch=Alarm ? 1.f : F.Escort && Escort.Calling() ? .6f : F.HerdSong>0 ? .4f : 0.f;
        Grazers[i].LookAtYaw=F.Escort && Escort.Attacking() ? Glance(F.Herd[i],F.Enemy(Escort.Defender).Pos) :
            F.Escort || F.HerdSong>0 ? Glance(F.Herd[i],Lead.Pos) : 0.f;
        Grazers[i].Play(Rig[2],F.Herd[i],false,F.ShellScale(i),Plain,F.Time,Frame,i*.27f);
    }
    for (int i=0; i<Fruits.Num(); ++i)
        Fruits[i]->SetVisibility(!Study && F.Plants[i].Cooldown<=0,true);
    if (Preview.Skin) Preview.Skin->SetVisibility(Study);
    PreviewFill->SetVisibility(Study);
    if (!Study) Fans[3].Show(0,Clock,0);
    if (Study)
    {
        for (auto& A:Animals) if (A.Skin) A.Skin->SetVisibility(false,true);
        for (auto& A:Grazers) if (A.Skin) A.Skin->SetVisibility(false,true);
        FRunner Model;
        Model.Pos=FVector(-1450,0,0);
        // Look out over the pond, keeping village silhouettes and the nest
        // out of the space occupied by newly grown sails and horns.
        const FRotator Surround(0,112,0);
        Model.Heading=Surround.Yaw+(Studio ? Story.Style.Angle : PreviewAngle);
        PreviewFill->SetWorldLocation(Model.Pos+Surround.RotateVector(FVector(130,228,192)));
        if (Studio) Model.Pace=Story.Style.Pace();
        if (Evolving) Model.Pace=140.f*FMath::SmoothStep(.77f,1.f,RevealPhase());
        int Ranks[FLineage::TraitCount];
        FMemory::Memcpy(Ranks,F.Ranks,sizeof(Ranks));
        if (!Studio && !Evolving && !PreviewOriginal)
            Ranks[PreviewTrait]=PreviewFuture ? 3 : FMath::Min(3,F.Ranks[PreviewTrait]+1);
        const FBodyPlan Projected(Ranks);
        // The complete transformation is cosmetic. It never writes the family's
        // inherited ranks, coat or ability timers into the replay.
        if (Evolving && (!FromBase || PreviewOriginal)) FMemory::Memcpy(Preview.Ancestor,ParentRanks,sizeof(ParentRanks));
        else FMemory::Memzero(Preview.Ancestor);
        Preview.Growth=Evolving ? (PreviewOriginal ? 0.f : RevealPhase()) : Studio ? Story.Style.Growth() : 1.f;
        const float CallAt=FromBase ? 2.85f : 1.4f;
        if (Evolving && RevealTime>=CallAt && RevealTime-Dt<CallAt && !PreviewOriginal)
            Preview.Signal=Rig[0].Signal.Duration;
        if (!Evolving || PreviewOriginal) Preview.Signal=0;
        Preview.Power=Evolving && Projected.Full() && Preview.Growth>.9f ? FMath::Max(0.f,CallAt+2.4f-RevealTime) : 0.f;
        Preview.CanopyGrowth=Story.Canopy.Stage()*((Studio || (Evolving && FromBase)) ? Preview.Growth : 1.f);
        Preview.ReefGrowth=Story.Reef.Count()*((Studio || (Evolving && FromBase)) ? Preview.Growth : 1.f);
        Preview.Style(&Story.Style);
        Preview.Coloration(Evolving ? (Preview.Growth<.55f ? (FromBase && !PreviewOriginal ? 0 : EarlierCoat) : F.Coat) :
            Studio || PreviewOriginal ? F.Coat : Story.PendingCoat);
        Preview.Play(Rig[0],Model,false,1.f,Ranks,Clock,Dt,0);
        Fans[3].Show(Crest*((Studio || (Evolving && FromBase)) ? Preview.Growth : 1.f),
            Clock,FMath::Clamp(2.f*Preview.Signal,0.f,1.f));
        int Width=0,Height=0;
        if (auto* Controller=GetWorld()->GetFirstPlayerController()) Controller->GetViewportSize(Width,Height);
        const double Extra=Height>0 ? FMath::Max(1.,9.*Width/(16.*Height)) : 1.;
        const double Tangent=.50952545*Extra;
        Eye->GetCameraComponent()->SetFieldOfView(2*FMath::RadiansToDegrees(FMath::Atan(Tangent)));
        const float Rise=Projected.BackHeight()+19*(Projected.Depth-1);
        const FVector Aim=Model.Pos+Surround.RotateVector(FVector(-13,0,(Evolving?46:43)+Rise*.78f+
            FMath::Max(0.f,FMath::Max(Projected.Ram,Projected.Sail)-.3f)*7));
        const FVector Offset=Surround.RotateVector(Evolving ? FVector(158,436,58) : FVector(247,564,64));
        const FVector Location=Aim+Offset;
        FRotator Angle=(-Offset).Rotation();
        Angle.Yaw-=FMath::RadiansToDegrees(FMath::Atan((Evolving?.399:.441)*Tangent));
        Lens.DepthOfFieldFocalDistance=.975*Offset.Size();
        Lens.DepthOfFieldSensorWidth=71*Extra;
        Lens.DepthOfFieldMinFstop=1.2f;
        Lens.DepthOfFieldFstop=1.4f;
        Eye->SetActorLocationAndRotation(Location,Angle);
        return;
    }
    if (Title)
    {
        for (int i=1;i<3+F.Enemies;++i) if (Animals[i].Skin) Animals[i].Skin->SetVisibility(false,true);
        if (Animals[0].Skin)
        {
            Animals[0].Skin->SetVisibility(true);
            Animals[0].Skin->SetWorldLocationAndRotation(FVector(-1450,0,1),FRotator(0,0,0));
        }
        FVector Location=FVector(-1450,0,0)+FVector(204+FMath::Sin(Clock*.17)*12,144,70);
        FVector Aim=FVector(-1450,0,0)+FVector(0,42,50);
        Eye->SetActorLocationAndRotation(Location,(Aim-Location).Rotation());
        return;
    }
    if (Story.Page==EChapter::Launch)
    {
        double Alpha=Story.Flight/15.;
        FVector LookAt(2450,0,270+30000*Alpha*Alpha);
        FVector Cam(-850+Alpha*2900,-740-Alpha*1450,160+Alpha*Alpha*25500);
        Eye->SetActorLocationAndRotation(Cam,(LookAt-Cam).Rotation());
        return;
    }
    Track(Dt);
    WaterFlowers.Show(!Trial.Active() && !Escort.Active() && Story.Reef.Beds!=0,Story.Reef.Beds,F,Eye->GetActorLocation(),Story.Climate,Story.Front(F));
    if (Escort.Mode==FHerdPass::Home)
    {
        // Arc down to eye level as Moss turns, with clear space for the
        // results on the left. Keep collision sweeps on the entire approach.
        const float Ease=SteadyCamera ? 1.f : FMath::SmoothStep(0.f,1.62f,Escort.Bloom);
        const FVector Calf=GroundMotion::Lift(F.Herd[0].Pos);
        const FVector Hero=GroundMotion::Lift(Lead.Pos);
        const FVector Focus=(Hero+Calf)*.5+FVector(0,0,58+.55*Anatomy.BackHeight());
        const double Turn=(Calf-Hero).Rotation().Yaw-94.;
        const double Gap=FVector::Dist2D(Hero,Calf);
        const float Range=FMath::Clamp(float(Gap+220.),365.f,620.f);
        const double Heading=ViewYaw+Ease*FMath::FindDeltaAngleDegrees(double(ViewYaw),Turn);
        const FVector Aim=FMath::Lerp(Target,Focus,double(Ease));
        const FVector End=Aim-FRotator(FMath::Lerp(ViewPitch,-9.f,Ease),Heading,0).Vector()*
            FMath::Lerp(Arm,Range,Ease);
        const FVector Place=BasinScenery::Camera(Aim,End);
        auto Facing=(Aim-Place).Rotation();
        Facing.Yaw-=13.*Ease;
        Eye->GetCameraComponent()->SetFieldOfView(FMath::Lerp(FieldOfView,62.f,Ease));
        Eye->SetActorLocationAndRotation(Place,Facing);
    }
}

void ABasinMode::BendBrush()
{
    const bool Inspect=Story.Page==EChapter::Title || Story.Page==EChapter::Studio || Story.Page==EChapter::Leap || Family.Draft;
    const FVector Off(50000.,50000.,0.);
    auto Set=[&](FName Key,const FVector& P)
    {
        Brush->SetVectorParameterValue(Key,FLinearColor(float(P.X),float(P.Y),float(P.Z),1.f));
    };
    const FName Names[]={TEXT("KinA"),TEXT("KinB"),TEXT("KinC")};
    const FVector Leader=Family.Kin[Family.Active].Pos;
    for (int I=0;I<3;++I)
    {
        const auto& K=Family.Kin[I];
        Set(Names[I],Inspect ? (I==0 ? FVector(-1450,0,0) : Off) : K.Alive() ? GroundMotion::Lift(K.Pos) : Off);
    }
    auto Closest=[&](int Count,auto Member)
    {
        double Range=2400.*2400.;
        FVector Where=Off;
        if (Inspect) return Where;
        for (int I=0;I<Count;++I)
        {
            const FRunner& Animal=Member(I);
            const double Dist=FVector::DistSquared2D(Animal.Pos,Leader);
            if (Animal.Alive() && Dist<Range)
            {
                Range=Dist;
                Where=GroundMotion::Lift(Animal.Pos);
            }
        }
        return Where;
    };
    Set(TEXT("Predator"),Closest(Family.Enemies,[&](int I)->const FRunner& { return Family.Enemy(I); }));
    Set(TEXT("Grazer"),Closest(Family.HerdSize,[&](int I)->const FRunner& { return Family.Herd[I]; }));
    const FVector Lens=Eye->GetActorLocation();
    const FVector UnderEye=GroundMotion::Lift(FVector(Lens.X,Lens.Y,0));
    Set(TEXT("Lens"),Lens.Z-UnderEye.Z>165 ? Off : UnderEye);
}

void ABasinMode::Tick(float DeltaSeconds)
{
    Super::Tick(DeltaSeconds);
    auto* PC = GetWorld()->GetFirstPlayerController();
    if (!PC || !Eye) return;
    const float Dt = FMath::Min(0.08f, DeltaSeconds);
    Clock+=Dt;
    HandleInput(*PC,Dt);
    Animate(OptionsOpen ? 0.f : Dt);
    if (StarLight) StarScene(OptionsOpen ? 0.f : Dt);
    HabitatAudio(Dt);
    if (Brush) BendBrush();
#if WITH_DEV_AUTOMATION_TESTS
    static const bool Smoke = FParse::Param(FCommandLine::Get(),TEXT("BasinSmoke"));
    if (Demo && FParse::Param(FCommandLine::Get(),TEXT("StarJourney"))) StarJourney(*PC,Dt);
    else if (Demo && FParse::Param(FCommandLine::Get(),TEXT("CanopyJourney"))) CanopyJourney(*PC,Dt);
    else if (Demo && FParse::Param(FCommandLine::Get(),TEXT("ReefJourney"))) ReefJourney(*PC,Dt);
    else if (Demo && FParse::Param(FCommandLine::Get(),TEXT("HerdJourney"))) HerdJourney(*PC,Dt);
    else if (Demo && FParse::Param(FCommandLine::Get(),TEXT("WindJourney"))) WindJourney(*PC,Dt);
    else if (Smoke) SmokeTick(*PC, Dt);
    else if (Demo && FParse::Param(FCommandLine::Get(),TEXT("TidekinTrail"))) TrailTest(*PC,Dt);
    else if (Demo) Journey(*PC,Dt);
#endif
}


void ABasinMode::MoveOnShore(APlayerController& PC,float Dt)
{
    auto& F=Family;
    auto Tap=[&](FKey Key){return PC.WasInputKeyJustPressed(Key);};
    auto Down=[&](FKey Key){return PC.IsInputKeyDown(Key);};
    CameraInput(PC,Dt);
    const FVector Input(Down(EKeys::W)-Down(EKeys::S),Down(EKeys::D)-Down(EKeys::A),0);
    FVector Direction=FRotator(0,ViewYaw,0).RotateVector(Input.GetSafeNormal());
    if (GrovePath.Tracking && !Story.Run.Active() && !Trial.Active() && !Escort.Active() && Input.IsZero() && Down(EKeys::Up))
    {
        Direction=StarCourse();
        if (!Direction.IsNearlyZero())
        {
            const float Aim=Direction.Rotation().Yaw;
            Yaw=FRotator::NormalizeAxis(Yaw+FMath::FindDeltaAngleDegrees(Yaw,Aim)*(1.f-FMath::Exp(-5.f*Dt)));
        }
    }
    Travel=FMath::Lerp(Travel,Direction,1.-FMath::Exp(-(Input.IsZero()?27.:18.)*Dt));
    if (Travel.SizeSquared()<.0001) Travel=FVector::ZeroVector;
    F.Guard(Down(EKeys::RightMouseButton));
    if (Tap(EKeys::SpaceBar) && F.Evade(Direction)) Sound(TEXT("Evade"));
    if (Tap(EKeys::LeftMouseButton) && F.Strike())
        Animals[F.Active].Acting=0;
}

void ABasinMode::StrideEffects(float Dt)
{
    auto& F=Family;
    auto& Runner=F.Kin[F.Active];
    FootTick+=Runner.Pace*Dt;
    if (FootTick>78)
    {
        FootTick=0;
        Sound(F.Wet(Runner.Pos) ? TEXT("Wade") : TEXT("Pad"),.22f);
    }
}

void ABasinMode::ContactEffects()
{
    auto& F=Family;
    switch (F.Response)
    {
    case EResponse::Hurt: Sound(TEXT("Hurt"),.66f); break;
    case EResponse::Hit: case EResponse::Repel: Sound(TEXT("Hurt"),.39f); break;
    case EResponse::Guard: case EResponse::Counter: Sound(TEXT("Deflect"),.62f); break;
    case EResponse::Miss: Sound(TEXT("Evade"),.24f); break;
    default: break;
    }
}

void ABasinMode::ShoreEffects(float Dt,bool Winding,bool Tracking,int i)
{
    auto& F=Family;
    if (F.State[i].Hunting && !Tracking && F.State[i].Windup<=0)
        Animals[3+i].Signal=Rig[1].Signal.Duration;
    if ((!Winding && F.State[i].Windup>0) || F.State[i].Catch>=0)
    {
        Animals[3+i].Acting=Rig[1].Action.Duration+Dt;
        if (F.State[i].Windup>0) Sound(TEXT("Bite"),.55f,i);
    }
}
