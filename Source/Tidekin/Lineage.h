#pragma once
#include "CoreMinimal.h"

struct FSettlement;

struct FRunner
{
    FVector Pos = FVector::ZeroVector;
    float Heading = 0, Health = 100, Pace = 0, Stride = 0;
    FVector AttemptedStep=FVector::ZeroVector; // Transient, for pace correction after contact.
    // Last posed outline in the animal's heading frame, in world cm.
    // Each disk stores a horizontal center and radius. Never serialized.
    enum { LeftFan, RightFan, LeftFin, RightFin, Fluke, Extensions };
    FVector3f Reach[Extensions]={FVector3f::ZeroVector,FVector3f::ZeroVector,FVector3f::ZeroVector,
        FVector3f::ZeroVector,FVector3f::ZeroVector};
    float Fall=0; // Transient predator collapse. Health alone persists across saves.
    bool Alive() const { return Health > 0; }
};

struct FFruit
{
    FVector Pos;
    float Cooldown = 0;
};

struct FStalker
{
    float Windup=0, Recovery=0, Stun=0, Flee=0, Impact=0;
    int32 Target=-1, Catch=-1;
    float Feeding=0;
    bool Hunting=false;
};

enum class EResponse : uint8 { Quiet, Miss, Hit, Repel, Guard, Counter, Evade, Hurt, Hunt };

struct FLineage
{
    static constexpr int KeepForm=-2;
    static constexpr int HerdSize=24, Enemies=5, TraitCount=9;
    static constexpr double Radius=19200;
    FRunner Kin[3], Hunter, Outliers[Enemies-1];
    FRunner Herd[HerdSize];
    TArray<FFruit> Plants;
    FStalker State[Enemies];
    float Grazing[HerdSize]={};
    float DetectionScale=1;
    float WildFear=480;
    bool Escort=false;
    float HerdSong=0;
    int32 StarStage=0;
    int32 CanopyStage=0; // Derived from the family record on each shore step.
    int32 DeathCause[3]={};
    int32 Active=0, Generation=1, Meals=0, Nest=0;
    bool Membrane=false, Eyespot=false;
    static constexpr int CoastPlants=81, HighlandPlants=117, PlantCount=159;
    int32 Patterns=0, Coat=0, Trail=0;
    int32 RidgeLore=0;
    void NextTrail() { Trail=Trail<3 ? 3 : Trail>=6 ? 0 : Trail+1; }
    static FVector Destination(int Zone) { return Zone>=5 ? FVector(Zone==5 ? 17900 : -16600,0,0) : Bloom(Zone); }
    bool StudyRidge();
    float BloomRest[2]={};
    static FVector Bloom(int Region) { return FVector(Region==3 ? 11100 : -11100,0,0); }
    static const TCHAR* CoatName(int Choice);
    int NextCoat(int Choice) const;
    bool StudyWings();
    bool DrinkNectar();
    int NearBloom(float Range) const;
    // A young runner will lead a short, safe search, then wait by ripe fruit.
    // Navigation is transient. Only the family's shared memories are saved.
    int32 Guiding=INDEX_NONE;
    float GuideTime=0;
    bool GuideHere=false;
    bool SeekFruit();
    bool CanShareFind(int Index) const;
    void Recall();
    void FollowScent(float Dt);
    FVector SniffPoint() const;
    int32 PredatorForm=0;
    static const TCHAR* PredatorName(int32 Form);
    static const TCHAR* PredatorEffect(int32 Form);
    float Pursuit(int32 Index) const;
    int32 LearnedSight=0, LearnedGuard=0, Calls=0, WaryPercent=25;
    static FVector Migration(int Index,float Seconds);
    static float ShellScale(int Index) { return .63f+.016f*Index; }
    bool WaryGrazer(int Index) const { return ((Index*7+Generation*3)%HerdSize)*100+50 < WaryPercent*HerdSize; }
    float CounterWindow() const { return .28f+.025f*LearnedGuard; }
    float Hearing() const { return 1500+Ranks[8]*550+LearnedSight*80; }
    float HuntRange=990;
    int32 Ranks[TraitCount]={};
    float Tide=0, SurgeLimit=0;
    // Set only by the open shore and consumed by the next movement step.
    // Trials use the same locomotion with neutral conditions.
    struct FShoreConditions
    {
        float Wading=1, Thirst=1, Headwind=0, Tailwind=0;
        float Footspeed(FVector Input,bool InWater) const;
    };
    FShoreConditions Conditions;
    bool Carrying=false;
    float Time=0, Food=68, Water=72, Breath=100, Grace=0;
    float NoticeTime=0, SenseTime=0;
    bool Draft=false, Ended=false, Chasing=false, Paused=false;
    FString Notice;
    int32 Discovered=1, Repelled=0, Counters=0, Defenses=0, LastRegion=0;
    float Swing=0, AttackRest=0, Dodge=0, DodgeRest=0, GuardTime=0, HitFlash=0;
    FVector SightLine=FVector::ZeroVector;
    FVector Sidestep=FVector::ZeroVector;
    bool Guarding=false;
    EResponse Response=EResponse::Quiet;
    int32 Responding=-1;
    FLineage();
    static int32 Region(FVector P);
    static const TCHAR* RegionName(int32 Index);
    static bool WaterAt(FVector P,float Inset=0,float Surge=0);
    bool Wet(FVector P,float Inset=0) const { return WaterAt(P,Inset,Tide); }
    static float TideAt(float Seconds);
    float TidePhase() const { return FMath::Fmod(Time,120.f); }
    int CrestIn() const { return FMath::CeilToInt(FMath::Fmod(182.f-TidePhase(),120.f)); }
    const TCHAR* TideName() const;
    float LoadFactor() const;
    static const TCHAR* TraitName(int32 Index);
    static const TCHAR* Price(int32 Index);
    bool Eligible(int32 Option) const;
    FRunner& Enemy(int32 I) { return I==0 ? Hunter : Outliers[I-1]; }
    const FRunner& Enemy(int32 I) const { return I==0 ? Hunter : Outliers[I-1]; }
    int32 HuntersKilled() const;
    void RenewHunters();
    int32 NearestThreat(float Range=1000) const;
    float Power=0, PowerRest=0;
    bool Awaken();
    bool Strike();
    bool Evade(FVector Direction);
    void Guard(bool Held);
    void Combat(float Dt);
    void Contact(int32 Index, EResponse Event);
    void Update(float Dt, FVector Input, bool Sprint);
    void ResolveBodies(const FSettlement& Town,int32 Level,float Dt);
    void Interact();
    void Cycle();
    void Commit(int32 Option);
    void Say(FString Text);
    int32 Nearby() const;
    int32 Living() const;
    bool Mature() const { return Kin[2].Alive() && Meals == 3; }
    float SenseRadius() const { return 1500 + (StarStage>=1 ? 800 : 0) + Ranks[2]*375 + (Eyespot ? 240 : 0) + 125*LearnedSight; }
    float Scale(int32 Index) const { return Index == 2 ? 0.58f + 0.14f * Meals : 1.f; }
    float StrideSpeed(int Pattern,int ExtraRank=0) const
    {
        const float Base=310.f + 28.f*(Ranks[0]+ExtraRank) - 12.f*Ranks[1] - 10.f*Ranks[4];
        return Base*(Pattern==2 ? .94f : 1.f)*(RidgeLore&1 ? 1.075f : 1.f);
    }
    float Speed() const { return StrideSpeed(Coat); }
    float BitePower() const { return (26+10*Ranks[3])*Scale(Active); }
    float BiteRange() const { return 117.f+Scale(Active)*(83.f+7.f*Ranks[3]); }
    float BiteCost() const { return 16+2*Ranks[3]; }
    float DodgeCost() const { return 24-3*Ranks[5]-(CanopyStage>0 ? 4 : 0); }
};

