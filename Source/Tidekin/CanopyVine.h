#pragma once
#include "CoreMinimal.h"

class USceneComponent;
class UInstancedStaticMeshComponent;
struct FCanopyTrail;

// The safety vine belongs to the departure crown and releases on return.
struct FCanopyVine
{
    void Create(USceneComponent* Root);
    void Show(bool Visible,const FCanopyTrail& Trail,FVector Lens);

private:
    UInstancedStaticMeshComponent* Stem=nullptr;
    UInstancedStaticMeshComponent* Leaves=nullptr;
    TArray<FTransform> Links,Fronds;
    bool Shown=false;
};
