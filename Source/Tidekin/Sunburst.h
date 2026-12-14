#pragma once

#include "CoreMinimal.h"

class UPoseableMeshComponent;
class UInstancedStaticMeshComponent;
class UMaterialInstanceDynamic;

// The living fan follows the Reedrunner's upper neck. One batched component
// carries the primary blades and the shorter row of protective coverts.
struct FSunburst
{
    void Create(UPoseableMeshComponent* Parent);
    void Show(float Growth,float Time,float Flare);
    void Outline(const FTransform& Bind,const FTransform& Neck,TFunctionRef<void(FVector,double)> Probe) const;

private:
    UInstancedStaticMeshComponent* Plumes=nullptr;
    UMaterialInstanceDynamic* Gold=nullptr;
    TArray<FTransform> Poses;
    int32 LightStep=INDEX_NONE;
    bool Visible=false;
};
