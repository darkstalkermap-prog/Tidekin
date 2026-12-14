#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UInstancedStaticMeshComponent;

// The canopy is a separate grove. Navigation and bird animations stay
// local to the crowns until their transforms are submitted to the scene.
struct FCanopyLife
{
    void Create(USceneComponent* Root);
    void Show(bool Visible,FVector Player,FVector Lens,float Time,int32 Visited,int Target,bool Home);

    struct FBird
    {
        FVector Feet;
        FRotator Facing;
        double Scale,Air,Beat,Turn,Nod;
    };
    struct FBloom
    {
        FVector Root;
        double Open,Scale,Pulse;
    };
    static constexpr int Chick=0, Parent=1, Guides=2, Circle=11, Flock=18;
    static FVector Nest();
    static FBird Bird(int Index,FVector Player,double Time,int Target,double Reunion);
    static FBloom Flower(int I,FVector Player,double Time,int Target,bool Harvested,double SinceLanding);
    static double Clearance(FVector Point,FVector Player,FVector Lens);

private:
    enum EPart { Chest, Face, Foot, Left, Right, Flight, Stream, Plume,
        Leaves, MintPetal, SunPetal, MintSeed, SunSeed, Parts };
    UInstancedStaticMeshComponent* Meshes[Parts]={};
    TArray<FTransform> Poses[Parts];
    double Reunion=-1,LastTime=-1;
    int32 PriorBeds=0;
    double Landed[18]={};
    bool Shown=false;
    void Pose(const FBird& B,bool Young,double Time,double Sight);
    void Plant(const FBloom& B,bool Gold,double Time,double Sight);
};
