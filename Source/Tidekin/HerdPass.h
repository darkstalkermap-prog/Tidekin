#pragma once
#include "CoreMinimal.h"
#include "Lineage.h"

// Record the furthest meadow separately from the score for a full crossing.
struct FHerdRecord
{
    int32 Crest=0, Hearts=0;
    float Seconds=0;
    bool Hidden=false;
    bool Valid() const;
    void Pack(FArchive& Ar);
    bool Record(int Meadows,int Calm,float Time);
};

struct FHerdPass
{
    enum EState { Shore, Ready, Moving, Rest, Home, Lost };
    EState Mode=Shore;
    static constexpr int Calf=0, Adults=20, Raids=5;
    int Meadow=0, Calm=3, Attack=0, Defender=0, Stops=0, Duels=0;
    float Time=0, Alarm=0, Silence=0, Rush=0, Display=0, Hold=0, Bloom=0, Flash=0;
    bool Rival=false, NewBest=false;
    bool Active() const { return Mode!=Shore; }
    bool Finished() const { return Mode==Home || Mode==Lost; }
    bool Attacking() const { return Rush>0; }
    bool Calling() const { return Mode==Ready || Mode==Rest; }
    float Grade() const { return Meadow>0 ? Meadow-1+FMath::SmoothStep(0.f,1.45f,Bloom) : 0.f; }
    float Radius(const FLineage& F) const { return 610.f+F.Ranks[8]*64; }
    float Window(const FLineage& F) const { return 1.22f+.10f*F.Ranks[2]+.06f*F.LearnedSight; }
    bool InReach(const FLineage& F) const;
    float Progress(const FLineage& F) const;
    static FVector Stop(int I);
    static const TCHAR* Name(int I);
    void Begin(FLineage& F,const FLineage& Source);
    bool Call(FLineage& F);
    void Step(FLineage& F,float Dt);
private:
    void Hunters(FLineage& F,float Dt);
    void Scatter(FLineage& F,bool Protected,bool Clash=false);
};
