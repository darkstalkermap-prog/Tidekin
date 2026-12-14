#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UInstancedStaticMeshComponent;

struct FReefLife
{
    void Create(USceneComponent* Root);
    void Show(bool Visible,FVector Player,float Time,int Season,FVector Lens);

    // Local centimeters in the dive basin. Sampling never advances the game.
    static constexpr int Schools=8, PerSchool=11, Fish=Schools*PerSchool, Bells=14;
    struct FSwimmer
    {
        FVector Point;
        FRotator Facing;
        double Size,Stroke,Alarm;
    };
    static FSwimmer Sample(int Index,FVector Player,float Time,int Season);
    static double LensScale(FVector Point,FVector Player,FVector Camera);

private:
    enum EPart { Stripe, Sunfish, Caudal, Pectoral, Hood, Streamer, Parts };
    UInstancedStaticMeshComponent* Meshes[Parts]={};
    TArray<FTransform> Instances[Parts];
    bool Shown=false;
};
