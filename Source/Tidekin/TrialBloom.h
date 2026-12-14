#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UMaterialInterface;
class UInstancedStaticMeshComponent;

// Visual only. The trial owns the world-space target and its acceptance radius.
struct FTrialBloom
{
    void Init(USceneComponent* Root, UMaterialInterface* Mat);
    void Update(bool Visible, FVector Center, float Radius, float Time, int Course);

private:
    struct FLayer
    {
        UInstancedStaticMeshComponent* Mesh = nullptr;
        TArray<FTransform> Poses;
        void Place(FVector A, FVector B, double Width, double Depth);
        void Draw();
    };
    enum { Stem, Leaf, Amber, Nectar, Layers };
    FLayer Parts[Layers];
    bool Shown=false;
    FVector LastCenter=FVector::ZeroVector;
    int LastCourse=INDEX_NONE;
    float LastRadius=0, LastTime=-1;
};
