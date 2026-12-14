#pragma once
#include "CoreMinimal.h"

class USkeletalMesh;

// World positions are derived from planar navigation coordinates. Add Height
// only once, at the boundary between simulation and presentation.
namespace GroundMotion
{
    FVector Lift(FVector P);
    FQuat Frame(FVector Position,float Heading);
    FVector SafeOrbit(FVector Focus,FVector Eye);
    float Grade(const FVector& P,const FVector& Direction);
    float GradeFactor(const FVector& P,const FVector& Direction,int Tendons);
}

struct FGroundLeg
{
    int Hip, Knee, Ankle, Pad;
    bool Front=false;
    double Side=1.;
    FVector Heel, Middle, Tip;
    // Three samples per side flank the weight pad, toe and outer claw.
    FVector Edge[6];
    double Clearance(const FTransform& Foot,const FTransform* World=nullptr) const;
};

struct FGroundRig
{
    TArray<FGroundLeg> Limbs;
    TArray<int32> Parents;
    bool Init(USkeletalMesh* Asset,bool Hunter);
};

struct FFooting
{
    struct FAnchor
    {
        FVector Pad=FVector::ZeroVector;
        bool Planted=false;
    };
    FAnchor Anchors[6];
    FVector Previous=FVector::ZeroVector;
    float LastHeading=0;
    bool Fresh=true;
    double Lowest=0, Adjustment=0;
    void Fit(const FGroundRig& Rig,TArray<FTransform>& Local,const FTransform& Body,
        float LegScale,float Depth,float Heading,float Jump,float Dt,float Track=0);
};
