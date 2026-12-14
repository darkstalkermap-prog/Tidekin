#pragma once

#include "CoreMinimal.h"

class USceneComponent;
class UMaterialInterface;
class UStaticMeshComponent;
class UInstancedStaticMeshComponent;
class UMaterialInstanceDynamic;

// All parts are mounted on the world's root actor. The wind course alone
// decides whether the animal has crossed the inner edge of the hoop.
struct FWindGate
{
    void Init(USceneComponent* Root, UMaterialInterface* Mat);
    void Show(bool Visible,const FVector& Center,const FVector& Right,float Radius,
              float Clock,float Fade,float Pulse,bool Finish);

private:
    UStaticMeshComponent* Halo=nullptr;
    UInstancedStaticMeshComponent* Quills=nullptr;
    UInstancedStaticMeshComponent* Glints=nullptr;
    UMaterialInstanceDynamic* Dyes[4]={};
    TArray<FTransform> Fans, Spray;
    int32 LastDye=INDEX_NONE;
    bool Shown=false;
};
