#pragma once
#include "CoreMinimal.h"

class AHUD;
class UCanvas;
class APlayerController;

struct FStarHelm
{
    float Turn=0, Climb=0, Thrust=0;
    bool Boost=false, Brake=false, Assist=false, Pulse=false;
};

struct FStarflight
{
    // Only the catalogue is inherited. Each sortie launches from the same transfer orbit.
    int32 Scans=0, Echoes=0;
    int32 Target=0;
    FVector Position=FVector::ZeroVector, Velocity=FVector::ZeroVector;
    double Yaw=0, Pitch=0;
    float Clock=0, Bank=0, Signal=0, Report=0, Correction=0, Engine=0;
    float EchoSweep=0, EchoTap=-1, EchoFlash=0;
    bool Assisted=false, Chart=true;
    static constexpr int Bodies=4;
    static constexpr double Limit=11600.;
    static FVector Center(int32 Index);
    static double Radius(int32 Index);
    static double Floor(int32 Index);
    static const TCHAR* Name(int32 Index);
    int32 Count() const;
    int32 EchoCount() const { return FMath::CountBits(uint32(Echoes)); }
    bool Echoed(int32 I) const { return (Echoes & (1<<I))!=0; }
    float EchoCenter() const;
    float EchoMargin() const;
    float EchoPointer() const { return Known(Target) ? EchoSweep : Signal; }
    bool InBand(float Point) const { return FMath::Abs(Point-EchoCenter())<=EchoMargin(); }
    bool Valid() const { return Scans>=0 && Scans<16 && (Echoes & ~Scans)==0; }
    bool Complete() const { return Scans==15; }
    bool Known(int32 I) const { return (Scans & (1<<I))!=0; }
    void Pack(FArchive& Ar);
    void Begin();
    void Aim();
    void Cycle(bool Unvisited=false);
    bool InRange() const;
    void Step(const FStarHelm& Helm,float Dt);
    bool Input(APlayerController& PC,float Dt);
    void Draw(AHUD& Hud,float W,float H,float K,UCanvas* Surface=nullptr) const;
};

