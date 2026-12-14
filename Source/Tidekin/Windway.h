#pragma once
#include "CoreMinimal.h"
#include "BodyPlan.h"

// The three records belong to the coast. A single glide is transient.
struct FWindLog
{
    int32 Best[3]={};
    float Seconds[3]={};
    bool Saved(int I) const { return I>=0 && I<3 && Best[I]>=4+I; }
    int Count() const { return int(Saved(0))+int(Saved(1))+int(Saved(2)); }
    bool Open(int I) const { return I>=0 && I<3 && (!I || Saved(I-1)); }
    void Pack(FArchive& Ar);
    bool Valid() const;
};

struct FWindway
{
    enum class EFlight : uint8 { Off, Map, Flying, Pause, Home };
    EFlight Mode=EFlight::Off;
    int32 Route=0, Next=0, Hits=0, HitMask=0, Chain=0, Longest=0;
    float Distance=0, Speed=0, Time=0, DisplayTime=0, Flash=0;
    float DriftScale=1.f;
    bool Record=false, First=false;
    FVector2D Offset=FVector2D::ZeroVector, Velocity=FVector2D::ZeroVector;
    float Bank=0, Climb=0, Steer=0, Rise=0;
    static const TCHAR* Name(int Index);
    static const TCHAR* Place(int Index);
    bool Active() const { return Mode!=EFlight::Off; }
    int Gates() const { return 6+Route; }
    int Goal() const { return Gates()-2; }
    float Radius() const { return 405-Route*45; }
    float Spacing() const { return 4100-450*Route; }
    float At(int Gate) const { return Spacing()*(Gate+1); }
    float Length() const { return At(Gates()-1); }
    FVector2D Target(int Gate) const;
    FVector Forward() const;
    FVector Right() const { return FVector::UpVector.Cross(Forward()); }
    FVector Center(float Along) const;
    FVector Gate(int Index) const;
    FVector Position() const;
    FRotator Attitude() const;
    float Wind(float Along) const;
    void Choose(int Course);
    void Start(const FBodyPlan& Body);
    void Advance(float Dt,FVector2D Input,bool Hurry,bool Brake);
    void Complete(FWindLog& Book);
};

