#pragma once
#include "CoreMinimal.h"
#include "Lineage.h"
#include "HerdPass.h"
#include "ReefDive.h"
#include "CanopyTrail.h"
#include "StarTrail.h"
#include "Heritage.h"
#include "Industry.h"
#include "Atelier.h"
#include "Council.h"
#include "Starflight.h"

enum class EChapter : uint8 { Title, Cell, Origin, Shore, Legacy, Leap, Journal, Launch, Orbit, Chart, Roost, Heritage, Forecast, Studio, Council, Flight, Homecoming, Crossing };

// A crossing runs on a copy of the family and coast. Only successful rescues
// change the permanent record. Shore saves never contain an in-flight attempt.
struct FCrossing
{
    int32 Zone=0, Warned=0;
    float Elapsed=0, Limit=0;
    bool Active() const { return Zone==3 || Zone==4; }
    int32 NearbyBank(const FLineage& F) const;
    bool AtSafety(const FLineage& F) const;
    bool Call(FLineage& F);
};

struct FChronicle
{
    enum EMemory : int32 { Find=1, Roam=2, Protect=4 };
    int32 Memories=0, Rallies=0;
    float RallyRest=0;
    bool Remember(FLineage& F, EMemory What);
    bool Rally(FLineage& F);
    void PackFamily(FArchive& Ar);
    EChapter Page=EChapter::Title;
    FCrossing Run;
    int32 Shelters=0, Protected=0;
    float BestTime[2]={};
    int32 Brood=0;
    const TCHAR* Hatchling(const FLineage& F,int Back=0) const;
    int32 AlarmMask() const;
    int32 SecondsToCrest() const { return 58 + 3*Stars.EchoCount() + 2*Style.Flights.Count(); }
    bool SetOut(FLineage& F,int32 Zone);
    void ReturnSafe(const FCrossing& Finished);
    void PackTide(FArchive& Ar);
    bool HelpAvailable(const FLineage& F) const;
    bool RequestBundle(FLineage& F);
    bool Raise(FLineage& F,const TCHAR* How,int Amount);
    FString Purpose(const FLineage& F) const;
    FHeritage Tree;
    FAtelier Style;
    FHerdRecord Herd;
    FReefLog Reef;
    FCanopyRecord Canopy;
    FStarRecord Grove;
    float Front(const FLineage& F) const;
    void SeasonStep(FLineage& F,float Dt) const;
    FCouncil Council;
    FStarflight Stars;
    void PackJourney(FArchive& Ar,FLineage& F);
    int32 PendingLesson=-1;
    int32 Delivered=0, Floods=0, LostStock=0, LastCrest=-1;
    float ReedCooldown[3]={};
    bool NeedsCargo() const { return Level>=1 && Level<=3 && !Delivered; }
    int32 NearestReeds(const FLineage& F) const;
    FVector WorkTarget(const FLineage& F) const;
    bool Work(FLineage& F);
    void CoastEvents(FLineage& F,float Dt);
    void PackEvents(FArchive& Ar,FLineage& F);
    void PackFrontier(FArchive& Ar,FLineage& F);
    int PendingCoat=-1;
    int32 LeapLength(int32 Knowledge) const;
    bool MayLeap(const FLineage& F) const { return F.Generation%3==0 || (Level==0 && F.Generation>3); }
    int32 Level=0, Year=0, YearsSkipped=0, Trait=0, Origin=0, Colonies=1;
    int32 Stock=0, Findings=0, Known=0, Choice=0, Climate=0, Wary=25;
    int32 Practice[4]={}, Arts[4]={}, Population[8]={224,367,284,245,340,198,182,205};
    int32 Log[8]={}, PreviousPopulation=2045;
    float Flight=0, Unknown=0, SinceScan=50, FarRun=0, HungerTime=0;
    bool Won=false;
    int32 Nests[2]={}, RoostIndex=0, LastWary=25;
    float RestLock[2]={}, TimeOffset=0;
    int32 LostBold=0, LostWary=0;
    int32 Stalkers=32, PreviousStalkers=32, PredatorForm=0, PriorForm=0;
    int32 Resistance=0, LastResistance=0, LastHunts=0;
    void EvolveStalkers();
    float DayTime(const FLineage& F) const { return FMath::Fmod(F.Time+TimeOffset,360.f); }
    const TCHAR* Season() const;
    const TCHAR* Light(const FLineage& F) const;
    int32 NearestNest(const FLineage& F) const;
    static const TCHAR* NestName(int Index);
    static const TCHAR* NestStage(int Tier);
    int32 UpgradeCost(int Index) const;
    bool CanTend(const FLineage& F,int Index,int Action) const;
    bool Tend(FLineage& F,int Action);
    void ObserveDefense(FLineage& F);
    void NoteHunt(const FLineage& F,int32 Index);
    void PackCoast(FArchive& Ar,FLineage& F);
    int32 Total() const;
    int32 Sector(const FVector& P) const;
    int32 Seen() const;
    void Survey(FLineage& F);
    void Forage(FLineage& F,int32 Index);
    void Tick(FLineage& F, float Dt, bool Sprint, float BeforeBreath);
    void Advance(FLineage& F,int32 Knowledge,bool Defer=false);
    void NewKin(FLineage& F);
    void ApplyOrigin(FLineage& F,int32 Selection);
    void EvolvePatches(int32 Gen);
    bool Build(FLineage& F,int32 Route);
    int32 NeedFood() const;
    int32 NeedFindings() const;
    FString Goal(const FLineage& F) const;
    FString Stage() const;
    void Pack(FArchive& Ar,FLineage& F,bool Legacy=false);
    bool Save(FLineage& F, const FString& Slot=TEXT("Tidekin01"));
    bool Load(FLineage& F, const FString& Slot=TEXT("Tidekin01"));
};

