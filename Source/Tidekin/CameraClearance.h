#pragma once
#include "CoreMinimal.h"

struct FSettlement;
struct FLineage;
struct FBodyPlan;
struct FRunner;
struct FAnimalRig;
struct FSunburst;

// Sample the current local pose before Unreal refreshes the component bones.
// The camera uses world-space samples and spacing retains only five disks.
struct FShorePose
{
    struct FPoint { FVector Position; double Radius; };
    TArray<FPoint,TInlineAllocator<128>> Points;
    void Capture(FRunner& Animal,const FAnimalRig& Rig,TConstArrayView<FTransform> Local,
        const FTransform& Body,const FSunburst& Fan);
};

// The same scenery sweeps must apply to the focus during a family switch,
// the orbit itself, and any recovery from a blocked arm.
struct FShoreLens
{
    const FSettlement& Town;
    int Level,West,East;
    FVector Sweep(const FVector& Start,const FVector& End) const;
    FVector Focus(const FVector& Leader,const FVector& Lagged) const;
    FVector Orbit(const FVector& Target,float ViewYaw,float Angle,float Distance,
        float Dt,float& Obstruction,float& Arm) const;

    // Degrees of pitch correction around the player's horizontal heading.
    // Raise starts early and eases. The returned minimum protects the view
    // during a fast pivot or a low frame rate.
    static float KinLift(const FLineage& Family,const FBodyPlan& Form,const FVector& Target,
        const FVector& Ahead,float Distance,float Pitch,float& Raise,const FShorePose* Poses=nullptr);
};
