#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UMaterialInterface;
class UInstancedStaticMeshComponent;
class UStaticMesh;

// The game supplies normalized tide and simulation time, including rests.
// All meshes belong to the basin actor and are created once on entering play.
struct FTidalWater
{
    void Init(USceneComponent* Root, UMaterialInterface* BaseMaterial);
    void Show(float Tide, float Time, bool Title);

    // Surface in world centimeters, including the original pools at ebb.
    static float SurfaceHeight(FVector Point, float Tide);
    static bool Contains(FVector Point,float Tide,float Inset);

private:
    struct FBatch
    {
        UInstancedStaticMeshComponent* Mesh = nullptr;
        TArray<FTransform> Poses;
        void Init(USceneComponent* Root, UStaticMesh* Shape, int32 Capacity);
        void Submit();
    };

    FBatch Basin, Fen, Breakers, Glints, Driftwood, Lilies;
    TArray<FTransform> LilyBeds;
    float LastTime = -1, LastTide = -1;
};
