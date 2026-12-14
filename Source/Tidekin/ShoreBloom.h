#pragma once

#include "CoreMinimal.h"

class UInstancedStaticMeshComponent;
class USceneComponent;
class UMaterialInstanceDynamic;
struct FLineage;

struct FShoreBloom
{
    void Create(USceneComponent* Root);
    void Show(bool Visible,int32 Beds,const FLineage& F,FVector Eye,int32 Climate=0,float Front=0);

private:
    UInstancedStaticMeshComponent* Stands[3]={};
    UMaterialInstanceDynamic* Pollen[3]={};
    TArray<FTransform> Poses;
};
