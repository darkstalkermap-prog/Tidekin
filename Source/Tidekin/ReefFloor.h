#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UInstancedStaticMeshComponent;
class UMaterialInstanceDynamic;

// Height, Top and the simulation all use local reef coordinates in cm.
// Rendering alone adds the 650 m world offset. Queries work without Create.
struct FReefFloor
{
    static constexpr int Cell=50;
    static double Height(FVector P);
    static double Top(FVector P);
    void Create(USceneComponent* Root);
    void Show(bool Visible,float Time,int Season);

private:
    TArray<UInstancedStaticMeshComponent*> Layers;
    UInstancedStaticMeshComponent* Kelp=nullptr;
    UInstancedStaticMeshComponent* Anemones=nullptr;
    UInstancedStaticMeshComponent* Sparks=nullptr;
    UMaterialInstanceDynamic* SparkDye=nullptr;
    TArray<FTransform> Poses;
    bool Shown=false;
    float LastTime=-1.f;
    int LastSeason=INDEX_NONE;
};
