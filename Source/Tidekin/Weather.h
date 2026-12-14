#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UMaterialInterface;
class UMaterialInstanceDynamic;
class UDirectionalLightComponent;
class UExponentialHeightFogComponent;
class USkyLightComponent;
class UInstancedStaticMeshComponent;
class UStaticMesh;

// One simulated second is one degree of Orra's rotation. All particle
// positions are in world centimeters and remain still when time is paused.
struct FCoastWeather
{
    void Init(USceneComponent* Root, UMaterialInterface* BaseMaterial);
    void AboveForest(UDirectionalLightComponent* Sun,UExponentialHeightFogComponent* Haze);
    void Underwater(UDirectionalLightComponent* Sun,UExponentialHeightFogComponent* Haze,int Season);
    void Update(UDirectionalLightComponent* Sun, UExponentialHeightFogComponent* Haze,
                FVector Focus, float Time, int32 Climate, bool Title, float Tide = 0.f);

private:
    struct FStream
    {
        UInstancedStaticMeshComponent* Geometry = nullptr;
        UMaterialInstanceDynamic* Tint = nullptr;
        TArray<FTransform> Poses;
        void Init(USceneComponent* Root, UStaticMesh* Shape, UMaterialInterface* Base, int32 Capacity);
        void Submit();
        void Ring(FVector Center, float Radius, float Thickness, int32 Segments);
    };

    struct FSeed
    {
        float X, Y, Phase, Rate, Width;
    };
    struct FStep
    {
        FVector Center = FVector::ZeroVector;
        float Birth = -10;
    };

    FStream Rain, Foam, Dust;
    TArray<FSeed> Seeds;
    FStep Steps[6];
    FVector LastStep = FVector::ZeroVector;
    int32 NextStep = 0, LastClimate = -1;
    float LastTime = -1.f, LastLight = -1.f, WaterLevel = 0.f;
    USkyLightComponent* Skylight = nullptr;
    UDirectionalLightComponent* Moon = nullptr;

    void Illuminate(UDirectionalLightComponent* Sun, UExponentialHeightFogComponent* Haze,
                    float Time, int32 Climate);
    void Shower(FVector Focus, FVector Lens, float Time);
    void Drift(FVector Focus, FVector Lens, float Time, int32 Climate);
    void Footfalls(FVector Focus, float Time, bool Reset);
};

