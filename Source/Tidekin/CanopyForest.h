#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UInstancedStaticMeshComponent;

// All positions are in trail-local centimetres. The environment offset is
// applied exactly once, on the parent of each instanced mesh.
struct FCanopyForest
{
    void Create(USceneComponent* Root);
    void Show(bool Visible,float Time,FVector Player,FVector Lens,int32 Visited);

    // The runtime meshes and the geometry checks share these coordinates.
    static FVector RimPoint(int Site,int Vertex);
    static constexpr int Segments=112;
    static double FoliageScale(FVector P,FVector Player,FVector Lens,double Reach);

private:
    struct FPlant
    {
        FVector Base;
        double Heading,Size;
        int Site;
        double Vertical=1.;
    };
    struct FLayer
    {
        UInstancedStaticMeshComponent* Mesh=nullptr;
        TArray<FPlant> Plants;
    };
    TArray<FLayer> Layers;
    TArray<FTransform> Poses;
    TArray<float> Bloom;
    float LastTime=-1;
    int32 LastSites=0;
    bool Shown=false;
};
