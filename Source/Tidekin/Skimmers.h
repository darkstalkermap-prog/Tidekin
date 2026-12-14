#pragma once
#include "Fauna.h"
#include "Lineage.h"

struct FSkimmers
{
    static constexpr int Flocks=3, Size=4;
    FAnimalMotion Birds[Flocks*Size];
    FAnimalRig Rig;
    bool Init(USceneComponent* Root);
    static FVector Position(int Region,int Member,double Time);
    static int Nearest(const FLineage& F,float Range);
    static bool Study(FLineage& F);
    void Glide(float Time,bool Visible);
};

