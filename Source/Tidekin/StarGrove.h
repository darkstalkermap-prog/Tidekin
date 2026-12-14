#pragma once

#include "CoreMinimal.h"

class AActor;
class UInstancedStaticMeshComponent;
class UMaterialInstanceDynamic;
class UMaterialInterface;
class UPointLightComponent;
class UPoseableMeshComponent;

struct FStarGrove
{
    void Build(AActor* Owner,UMaterialInterface* Material);
    void Show(bool Visible,FVector Player,FVector Lens,float Time,int Mask,int Active,float Power);

    // Both the scenery and the headless layout checks use these roots.
    struct FRoot
    {
        FVector Base;
        double Width,Height,Heading,Phase,Reach;
        bool Orchid,Tall,Centerpiece;
    };
    static TConstArrayView<FRoot> Roots(int Site);
    static double Clearance(const FRoot& Plant,FVector Walker,FVector Lens);
    static double Unfurl(double Growth,double Delay,double Response,bool Tall);

private:
    enum ELayer { Stalk, Star, Wing, Throat, Heart, Pollen, Count };
    struct FSite
    {
        UInstancedStaticMeshComponent* Layer[Count]={};
        UMaterialInstanceDynamic* Nectar=nullptr;
        UPointLightComponent* Light=nullptr;
        float LastFrame=-1.f;
        bool Shown=false;
    };
    FSite Gardens[3];
    TArray<FTransform> Poses[Count];
    TArray<TWeakObjectPtr<UPoseableMeshComponent>> Animals;
    float Open[3]={};
    float LastTime=-1.f;
    int32 LastMask=0;
};
