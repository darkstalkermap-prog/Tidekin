#pragma once
#include "CoreMinimal.h"
class USceneComponent;
class UMaterialInterface;

// The actor that owns Root owns the registered components for the life of the map.
struct FSettlement
{
    void Init(USceneComponent* Root, UMaterialInterface* BaseMaterial);
    void Show(int32 Level, float Flight, float Time, float HeightScale);
    FVector Resolve(int32 Level, FVector Position, float Radius) const;
    FVector Camera(int32 Level, FVector Target, FVector Eye) const;
private:
    float ShelterHeight = 1.f;
    USceneComponent* Layers[6] = {};
    int32 LastLevel = INDEX_NONE;
    bool bVehicle = false;
    bool bBurn = false;
};
