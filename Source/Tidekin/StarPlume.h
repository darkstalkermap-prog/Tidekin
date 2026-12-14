#pragma once

#include "CoreMinimal.h"

class AActor;
class UInstancedStaticMeshComponent;
class UMaterialInstanceDynamic;
class UMaterialInterface;
struct FAnimalMotion;
struct FAnimalRig;

// One local frame per feeler, fin and tail ray. The growths use the same
// pose the skin will draw this frame, including ankle and tail correction.
struct FStarPlume
{
    enum EOrgan { Feeler, Fin, Lantern, Organs };
    void Build(AActor* Owner,UMaterialInterface* Material);
    void Show(const FAnimalMotion& Animal,const FAnimalRig& Rig,float Growth,float At,float Power);
    void Pose(const FAnimalRig& Rig,TConstArrayView<FTransform> Local,float Growth,float At,float Power);
    static FVector Surface(EOrgan Organ,float T,float Angle);
    TArray<FTransform> Rays[Organs];
private:
    UInstancedStaticMeshComponent* Parts[Organs]={};
    TArray<UMaterialInstanceDynamic*> Dyes;
    int32 LastLight=INDEX_NONE;
};
