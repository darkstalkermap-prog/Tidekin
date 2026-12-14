#pragma once
#include "CoreMinimal.h"
#include "Lineage.h"

struct FReefLog
{
    int32 Beds=0;
    float Best=0;
    int Count() const { return int(FMath::CountBits(uint32(Beds)&7)); }
    bool Valid() const;
    void Pack(FArchive& Ar);
    bool Return(float Seconds);
};

struct FReefDive
{
    enum EMode { Shore, Brief, Search, Escape, Safe, Lost, Roam };
    EMode Mode=Shore;
    bool Paused=false,Record=false,Washed=false,AutoDepth=true,Guided=false,Quiet=false;
    FVector Pos=FVector(-2800,0,1180),Speed=FVector::ZeroVector;
    float Yaw=0,Tilt=-13,Heading=0,Turn=0,Pitch=0,Beat=0,Time=0,Travel=0,Surge=0;
    float Air=100,Restore=0,Resist=0,Ping=0,Grow=0,Flash=0,OldGrowth=0,Morph=0;
    FVector CameraPos=FVector::ZeroVector;
    float CameraArm=490,ViewYaw=0,Reveal=0;
    int32 Target=0,ActiveBed=-1,Visited=0,Last=-1;
    static FVector Origin() { return FVector(0,0,65000); }
    static FVector Garden(int I);
    static const TCHAR* Name(int I);
    static const TCHAR* Benefit(int I);
    static const TCHAR* Part(int Count);
    static double Bottom(FVector At);
    static constexpr float Surface=2270, OxyDepth=2040;
    static constexpr float Range=365, Limit=32;
    bool Active() const { return Mode!=Shore; }
    bool Moving() const { return Mode==Search || Mode==Escape || Mode==Roam; }
    int Season() const { return Mode==Escape ? 3 : Moving() ? int(FMath::CountBits(uint32(Visited)))%4 : 0; }
    int Near() const;
    bool Sheltered() const;
    float Breaker() const;
    void Start(const FReefLog& Log,bool Free=false);
    void Cycle();
    void Sonar();
    void Step(float Dt,FVector Input,bool Quick,bool Hold,const FLineage& F,FReefLog& Log);
    FVector Lens(float Dt);
};
