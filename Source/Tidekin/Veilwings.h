#pragma once
#include "Fauna.h"
#include "Lineage.h"

class UMaterialInterface;
struct FVeilwings
{
    static constexpr int Swarm=4;
    FAnimalRig Rig;
    FAnimalMotion Moths[2*Swarm];
    class UPointLightComponent* Heart[2]={};
    class UInstancedStaticMeshComponent* Pollen[2]={};
    bool Init(USceneComponent* Root,UMaterialInterface* Dye);
    static FVector Flight(int Region,int Index,float Time);
    void Update(const FLineage& F,bool Visible);
};
