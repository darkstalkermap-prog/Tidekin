#pragma once
#include "CoreMinimal.h"

// Derive both the silhouette and the active ability from actual inherited ranks.
// A new rank adds anatomy even when other traits are already at their limits.
struct FBodyPlan
{
    enum EKind : int32 { Wind, Stone, Tide, Mixed };
    int32 Marks[3]={};
    int32 Total=0;
    EKind Kind=Mixed;
    float Legs=1, Width=1, Depth=1;
    float Sail=.015f, Ram=.015f, Shield=.015f, Gill=.015f, Web=.015f;
    explicit FBodyPlan(const int32* Ranks);
    static EKind Group(int32 Trait)
    {
        return Trait==0 || Trait==2 || Trait==5 ? Wind : Trait>=6 ? Tide : Stone;
    }
    bool Full() const { return Total>=3; }
    const TCHAR* Name() const;
    const TCHAR* Skill() const;
    const TCHAR* Effect() const;
    static const TCHAR* Change(int32 Trait);
    static FBodyPlan Forecast(const int32* Ranks,int32 Pick,bool Future=false);
    float BackHeight() const { return (Legs-Depth)*43.f; }
};
