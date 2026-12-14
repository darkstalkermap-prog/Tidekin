#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UInstancedStaticMeshComponent;
class UMaterialInstanceDynamic;

// A visual landmark only. The escort owns progress and arrival decisions.
// Call Create once with the basin root, then Show with world XY and seconds.
struct FHerdMarker
{
    void Create(USceneComponent* Root);
    void Show(bool Visible,FVector Point,float Time,float Progress,bool Safe);

private:
    enum { Clumps=4, Stems=Clumps*3, RimCount=48 };
    UInstancedStaticMeshComponent* Spikes=nullptr;
    UInstancedStaticMeshComponent* Petals=nullptr;
    UInstancedStaticMeshComponent* Pollen=nullptr;
    UMaterialInstanceDynamic* Gleam=nullptr;
    UMaterialInstanceDynamic* Dust=nullptr;
    TArray<FTransform> StalkPoses,PetalPoses,Motes;
    FVector Anchors[Stems],Rim[RimCount];
    FVector Center=FVector::ZeroVector;
    float LastTime=-1,LastProgress=0,OpenedAt=0,StartProgress=0;
    int32 LastTint=INDEX_NONE;
    bool Shown=false,Completed=false;
};
