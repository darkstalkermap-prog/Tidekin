#pragma once

#include "Math/Vector.h"

class AActor;
class UMaterialInterface;

namespace BasinScenery
{
    // Distances are in centimeters. Static placement is available before Build.
    constexpr float RadiusLimit = 19200.f;
    void Build(AActor* Owner, UMaterialInterface* BaseMaterial);
    FVector Resolve(FVector Pos, float Radius);
    FVector Camera(FVector Target, FVector Eye);
}

