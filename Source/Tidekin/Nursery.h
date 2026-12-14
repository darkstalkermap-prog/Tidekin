#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UMaterialInterface;

// The map actor owns all registered components. The fixed stone beds are
// present from the first creature generation, including in headless play.
struct FNurserySites
{
    void Init(USceneComponent* Root, UMaterialInterface* BaseMaterial);
    void Show(int32 West, int32 East, float Time, bool Title);
    static FVector Center(int32 Site);
    static FVector Resolve(FVector Pos, float Radius);
    static FVector Camera(FVector Target, FVector Eye);
    static FVector Camera(FVector Target, FVector Eye, int32 West, int32 East);

private:
    struct FStand
    {
        USceneComponent* Foundation=nullptr;
        USceneComponent* Cradle=nullptr;
        USceneComponent* Frame=nullptr;
        USceneComponent* Pantry=nullptr;
        USceneComponent* Catcher=nullptr;
        USceneComponent* Pennant=nullptr;
        USceneComponent* Chime=nullptr;
        USceneComponent* Dew=nullptr;
        int32 Visible=INDEX_NONE;
    };
    FStand Stands[2];
};

