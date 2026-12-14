#pragma once

#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "GameFramework/HUD.h"
#include "Lineage.h"
#include "Fauna.h"
#include "Chronicle.h"
#include "Cell.h"
#include "Settlements.h"
#include "Nursery.h"
#include "Skimmers.h"
#include "Veilwings.h"
#include "Windrays.h"
#include "Weather.h"
#include "TidalWater.h"
#include "Evacuation.h"
#include "WildTrial.h"
#include "TrialBloom.h"
#include "WindGate.h"
#include "HerdMarker.h"
#include "Sunburst.h"
#include "ReefFloor.h"
#include "ReefLife.h"
#include "ReefBloom.h"
#include "ShoreBloom.h"
#include "CanopyForest.h"
#include "CanopyLife.h"
#include "CanopyVine.h"
#include "StarGrove.h"
#include "StarMoths.h"
#include "StarPlume.h"
#include "BasinMode.generated.h"

class ACameraActor;
class UStaticMeshComponent;

UCLASS()
class ABasinMode : public AGameModeBase
{
    GENERATED_BODY()
public:
    ABasinMode();
    virtual void BeginPlay() override;
    virtual void Tick(float DeltaSeconds) override;

    FLineage Family;
    FChronicle Story;
    FCell Microbe;
    bool HasSave=false, Confirm=false;
    FString Setback;
    int32 ResidentsSafe() const { return Neighbors.ArrivedMask(); }
    FCrossing Debrief;
    FWildTrial Trial;
    FWindway Air;
    FHerdPass Escort;
    FReefDive Dive;
    FCanopyTrail Climb;
    FStarTrail GrovePath;
    struct FTrialScore
    {
        float Time=0, Vitality=0, Food=0, Breath=0, Water=0, Range=0;
        int32 Hits=0;
        bool Counter=false;
    };
    FTrialScore Scores[2];
    bool TrialLocked=false;
    float FoundAt=0;
    float Clock=0;
    bool Demo=false, InvertLook=false, FieldNotes=false;
    float Sensitivity=1.f;
    float FieldOfView=78.f;
    bool SteadyCamera=false;
    bool OptionsOpen=false,Fullscreen=false;
    int32 WindowSize=1,MusicLevel=4;
    bool Options(APlayerController& PC);
    bool ShowHud = true;
    int PreviewTrait=0;
    float PreviewAngle=0;
    bool PreviewOriginal=false,PreviewFuture=false;
    float RevealTime=0;
    bool FromBase=false;
    int32 ParentRanks[FLineage::TraitCount]={};
    FBodyPlan AncestorPlan() const { return FBodyPlan(ParentRanks); }
    int EarlierCoat=0;
    float RevealPhase() const { return FMath::SmoothStep(.2f,FromBase ? 3.85f : 2.35f,RevealTime); }
    void RecordForm();
private:
    void BuildWorld();
    void TrailTest(APlayerController& PC,float Dt);
    void Journey(APlayerController& PC,float Dt);
    void SmokeTick(APlayerController& PC, float Dt);
    void Animate(float Dt);
    void HandleInput(APlayerController& PC, float Dt);
    ACameraActor* Eye = nullptr;
    FAnimalMotion Animals[3+FLineage::Enemies];
    FAnimalRig Rig[3];
    FAnimalMotion Grazers[FLineage::HerdSize];
    UPROPERTY() TMap<FName,TObjectPtr<class USoundWave>> Sounds;
    UPROPERTY(Transient) TObjectPtr<class USoundAttenuation> ShoreAttenuation;
    void Sound(FName Name, float Volume = .45f, int32 Emitter = INDEX_NONE);
    UPROPERTY(Transient) TObjectPtr<class UAudioComponent> Atmosphere;
    int AmbientRegion=INDEX_NONE;
    float WingLock=0;
    void HabitatAudio(float Dt);
    UPROPERTY(Transient) TObjectPtr<class UMaterialInstanceDynamic> Brush;
    void BendBrush();
    float FootTick = 0;
    FSettlement Town;
    FEvacuation Neighbors;
    FTrialBloom CourseFlowers;
    FWindGate Halos[5];
    void PilotWindway(APlayerController& PC,float Dt);
    void Soar(float Dt);
    void FoldWings();
    FHerdMarker Meadows[3];
    FSunburst Fans[4];
    FReefFloor Seabed;
    FReefLife Shoals;
    FReefBloom Gardens;
    FShoreBloom WaterFlowers;
    FStarGrove Blossoms;
    FStarMoths Lanterns;
    FStarPlume Plumes[4];
    UPROPERTY() TObjectPtr<class UPointLightComponent> StarLight;
    void StarInput(APlayerController& PC,float Dt);
    void StarJourney(APlayerController& PC,float Dt);
    void StarScene(float Dt);
    FVector StarCourse() const;
    FCanopyForest Forest;
    FCanopyLife Birds;
    FCanopyVine RescueVine;
    void CanopyInput(APlayerController& PC,float Dt);
    void CanopyScene(float Dt);
    void CanopyJourney(APlayerController& PC,float Dt);
    void ReefInput(APlayerController& PC,float Dt);
    void SwimScene(float Dt);
    void ReefJourney(APlayerController& PC,float Dt);
    void JoinHerd();
    void LeaveHerd();
    void WalkHerd(APlayerController& PC,float Dt);
    void HerdJourney(APlayerController& PC,float Dt);
    void WindJourney(APlayerController& PC,float Dt);
    struct FReturnView
    {
        float Heading, Tilt, Zoom, Steps;
        bool Hud;
    };
    FReturnView ReturnView;
    void StartTrial(bool Proposed);
    void LeaveTrial();
    void PlayTrial(APlayerController& PC,float Dt);
    void MoveOnShore(APlayerController& PC,float Dt);
    void ShoreEffects(float Dt,bool Winding,bool Tracking,int Index);
    void StrideEffects(float Dt);
    void ContactEffects();
    float AnswerDelay=0;
    float AlarmDelay=0;
    int32 PendingAlarms=0;
    void RecordMemory(FChronicle::EMemory Kind);
    void FamilyVoices(float Dt);
    FCouncilSites CouncilSites;
    FIndustry Industry;
    FTidalWater Water;
    FAnimalMotion Preview;
    EChapter TreeReturn=EChapter::Shore;
    void Inherit(int Lesson);
    FNurserySites Nurseries;
    FSkimmers Flock;
    FVeilwings Swarms;
    FWindrays Rays;
    FCoastWeather Weather;
    float ChirpLock=0, RainLock=0;
    bool HandleStory(APlayerController& PC,float Dt);
    void SaveNow(bool Message=false);
    void BeginCrossing(int Zone);
    void EndCrossing(bool Safe,const TCHAR* Reason);
    TOptional<FChronicle> CoastBefore;
    TOptional<FLineage> FamilyBefore;
    float AutoTime=0;
    UPROPERTY() TObjectPtr<class UDirectionalLightComponent> KeySun;
    UPROPERTY() TObjectPtr<class UExponentialHeightFogComponent> Haze;
    TArray<UStaticMeshComponent*> Fruits;
    UPROPERTY() TObjectPtr<class UPointLightComponent> PreviewFill;
    int32 CameraMember=INDEX_NONE;
    float CameraBlend=0.f, GradePitch=0.f, LookOver=0.f, Obstruction=0.f;
    float Yaw = 0, Pitch = -10, Boom = 415;
    float ViewYaw=0, ViewPitch=-10, Distance=415, Arm=415;
    FVector Travel=FVector::ZeroVector;
    void CameraInput(APlayerController& PC, float Dt);
    void ResetCamera();
    void Track(float Dt);
    void CameraSettings(APlayerController& PC);
    FVector Target = FVector(-1450,0,78);
};

UCLASS()
class ABasinHUD : public AHUD
{
    GENERATED_BODY()
public:
    virtual void DrawHUD() override;
    friend struct FHeritage;
    friend struct FCouncil;
    friend struct FAtelier;
    void RevealPanel(const ABasinMode& Game,float W,float H,float K);
    void StarPanel(const ABasinMode& Game,float W,float H,float K);
    void CanopyPanel(const ABasinMode& Game,float W,float H,float K);
    void ReefPanel(const ABasinMode& Game,float W,float H,float K);
    void HerdPanel(const ABasinMode& Game,float W,float H,float K);
    void FlightPanel(const ABasinMode& Game,float W,float H,float K);
    void TrialPanel(const ABasinMode& Game,float W,float H,float K);
    void DraftPanel(const ABasinMode& Game,float W,float H,float K);
    void CoastPanel(const ABasinMode& Game,float W,float H,float K);
    bool Chapter(const ABasinMode& Game,float W,float H,float K);
};


