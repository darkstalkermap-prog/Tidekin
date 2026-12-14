#pragma once
#include "CoreMinimal.h"

class AActor;

namespace Highlands
{
    struct FFootprint
    {
        FVector Base;
        double Radius, Height;
    };
    const TArray<FFootprint>& Obstacles();
    void Build(AActor* Owner);
}
