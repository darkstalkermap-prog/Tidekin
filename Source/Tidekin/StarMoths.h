#pragma once

#include "CoreMinimal.h"

class AActor;
class UInstancedStaticMeshComponent;
class UMaterialInterface;
class UPoseableMeshComponent;

struct FStarMoths
{
    void Build(AActor* Owner,UMaterialInterface* Material);
    void Show(bool Visible,FVector Player,FVector Lens,FVector Goal,float Time,float Dt,int Mask,int Active,float Power);

    // Positions are world centimeters, with Player and Goal on the ground.
    // The signed age of a bloom starts at zero when its grove awakens.
    struct FFlight
    {
        FVector Point=FVector::ZeroVector;
        FRotator Facing=FRotator::ZeroRotator;
        double Size=0,Beat=0,Sweep=0;
    };
    static constexpr int PerGrove=12;
    static FFlight Guide(FVector Player,FVector Lens,FVector Goal,double Time,int Active,double Power,double Celebration);
    static FFlight Swarm(int Grove,int Member,FVector Player,double Time,double Age);
    static double Sight(FVector Point,FVector Player,FVector Lens);

private:
    enum EPart { Body,LeftFore,RightFore,LeftHind,RightHind,Tail,
        Dancer,Mist,Apricot,Orchid,Grains,Count };
    UInstancedStaticMeshComponent* Parts[Count]={};
    TArray<FTransform> Poses[Count];
    TArray<TWeakObjectPtr<UPoseableMeshComponent>> Animals;
    FFlight Leader;
    FVector LastPlayer=FVector::ZeroVector;
    double Born[3]={},PreviousTime=-1.,Victory=-1.,Retreat=-1.;
    int PreviousMask=0,LastActive=-1;
    void Pose(const FFlight& Moth,int Grove,double Time,double Energy);
    void Follow(const FFlight& Aim,float Dt);
};
