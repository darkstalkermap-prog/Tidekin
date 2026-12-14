#pragma once
#include "CoreMinimal.h"
#include "Lineage.h"

struct FCanopyRecord
{
    int32 Seeds=0;
    float Best=0;
    int32 Clean=0;
    int Count() const { return int(FMath::CountBits(uint32(Seeds)&31)); }
    int Stage() const { return (Count()+1)/2; }
    bool Valid() const;
    void Pack(FArchive& Ar);
    bool Arrive(float Seconds,int Centers);
};

struct FCanopyTrail
{
    static constexpr int Count=18,Goal=12;
    static FVector Pad(int I);
    static double Radius(int I);
    static FVector Origin() { return FVector(0,0,32000); }
    static bool Gold(int I) { return I>Goal; }
    static int Level(int I);
    static int Fork(int Level);
    static const TCHAR* Part(int Stage);
    static const TCHAR* Gift(int Stage);
    enum EState { Inactive,Brief,Ready,Aloft,Recover,Nest,Home };
    EState State=Inactive;
    bool Active() const { return State!=Inactive; }
    bool Paused=false,Charging=false,NewBest=false,Taken=false,Perfect=false,Miss=false;
    int Current=0,Target=1,Visited=1,Faults=0,Centers=0,Chain=0;
    float Time=0,Timer=0,Angle=0,Pitch=-16,View=0,Facing=0,Pace=0;
    float Hold=0,Charge=0,Load=0,Arc=-1,Duration=1,Land=0,RecoverTime=0,Flash=0;
    float Growth=0,StartGrowth=0,Morph=0,Beat=0,CameraArm=595;
    float AutoTilt=0,Reveal=0;
    FVector Pos=Pad(0),From=FVector::ZeroVector,Velocity=FVector::ZeroVector;
    FVector Mark=FVector::ZeroVector,Steer=FVector::ZeroVector;
    void Start(const FCanopyRecord& Book,bool Briefing=false);
    void Choose();
    bool HasChoice() const { return Level(Current)<Goal && Fork(Level(Current)+1)!=INDEX_NONE; }
    double Gap() const;
    double Reach(const FLineage& F) const;
    double SafeRadius() const;
    double Wind(const FLineage& F) const;
    float Optimum(const FLineage& F) const;
    float Window(const FLineage& F) const;
    float CycleTime() const;
    FVector Aim(const FLineage& F,float Power) const;
    FVector Flight(float T,FVector Aim) const;
    void Step(float Dt,FVector Input,bool Jump,bool Call,const FLineage& F,FCanopyRecord& Book);
    static bool Obstructed(FVector P,double Margin);
    FVector Camera(float Dt,bool Steady);
};
