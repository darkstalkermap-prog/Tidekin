#pragma once
#include "CoreMinimal.h"

class USceneComponent;
class UStaticMeshComponent;
class UMaterialInterface;

struct FWindrays
{
    static constexpr int Flock=3, Sections=7, Ribbons=8;
    struct FRay
    {
        UStaticMeshComponent* Torso=nullptr;
        UStaticMeshComponent* Wing[2][Sections]={};
        UStaticMeshComponent* Tail[Ribbons]={};
    };
    FRay Animals[Flock];
    bool Init(USceneComponent* Root,UMaterialInterface* Dye);
    bool Ready() const { return bReady; }
    static FVector Flight(int Index,float Time);
    void Update(float Time,bool Visible,const struct FWindway* Escort=nullptr);
private:
    bool bReady=false;
    bool bShown=true, FlyingWithFamily=false;
};
