#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UInstancedStaticMeshComponent;
class UMaterialInstanceDynamic;
struct FReefDive;

// Four rooted colonies. The gap between pairs of stalks remains open for
// the swimmer, and the leaves fold away from a passing camera.
struct FReefBloom
{
    void Create(USceneComponent* Root);
    void Show(bool Visible,const FReefDive& Dive);

private:
    struct FSite
    {
        UInstancedStaticMeshComponent* Shoots=nullptr;
        UInstancedStaticMeshComponent* Crowns=nullptr;
        UInstancedStaticMeshComponent* Spores=nullptr;
        UMaterialInstanceDynamic* Vein=nullptr;
        UMaterialInstanceDynamic* Glow=nullptr;
        FVector Anchors[6];
    };
    FSite Sites[4];
    TArray<FTransform> Stems,Petals,Motes;
    bool Shown=false;
    float LastTime=-1;
};
