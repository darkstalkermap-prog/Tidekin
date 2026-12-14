#pragma once
#include "CoreMinimal.h"
#include "Lineage.h"

struct FStarRecord
{
    int32 Blooms=0;
    int32 Centers=0;
    float Rest=0;
    int Mask() const { return (1<<FMath::Clamp(Blooms,0,3))-1; }
    bool Valid() const;
    void Pack(FArchive& Ar);
};
struct FStarTrail
{
    static FVector Site(int I);
    static const TCHAR* Name(int I);
    static const TCHAR* Part(int N);
    static const TCHAR* Gift(int N);
    static constexpr double Radius=535.;
    bool Tracking=false;
    int Target=-1,Notes=0;
    float Phase=0,Voice=0,Flash=0,Power=0,Growth=0;
    float Answer=0;
    bool InRange=false;
    enum EEvent { Quiet, Start, Hit, Near, Bloom, Miss, Call, Home, Leave, Wait };
    EEvent Event=Quiet;
    int Hits=0;
    float Period() const { return 1.72f-.20f*FMath::Clamp(Target,0,2); }
    int Needed() const { return FMath::Clamp(Target+2,2,4); }
    bool Sweet() const { return FMath::Abs(Phase-.5f)<=.17f; }
    bool Singing() const { return Tracking && InRange && Target>=0 && Target<3; }
    FVector Waypoint(FVector P) const;
    FVector Destination() const;
    void Step(float Dt,FLineage& F,FStarRecord& Record,bool Press,bool LeaveTrack);
    void Reset(const FStarRecord& Record);
};