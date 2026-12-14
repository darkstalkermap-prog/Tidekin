#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UMaterialInterface;

// All coordinates are in basin space. Queries are also available to a
// headless journey before any of the presentation components are created.
struct FIndustry
{
    void Init(USceneComponent* Root, UMaterialInterface* BaseMaterial);
    void Show(int Level, int Choice, int Delivered, const float* Cooldowns, bool Carrying,
              FVector Carrier, float Heading, float Scale, float Time, bool Title);
    static FVector Site(int Level);
    static FVector Reeds(int Index);

private:
    // Registered scene components are owned by the basin actor.
    struct FStation
    {
        USceneComponent* Works = nullptr;
        USceneComponent* Motion = nullptr;
        USceneComponent* Rushes = nullptr;
    };
    FStation Stations[3];
    USceneComponent* Rack = nullptr;
    USceneComponent* Supply = nullptr;
    USceneComponent* Standard[3] = {};
    USceneComponent* Pack = nullptr;
};
