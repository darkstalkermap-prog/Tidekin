#pragma once

#include "CoreMinimal.h"
#include "UObject/StrongObjectPtr.h"
#include "Engine/Texture2D.h"

class AHUD;


// A small closed tide pool in microscope space. Coordinates are independent of resolution.
struct FCell
{
    void Update(float Dt, FVector2D Input, bool Sprint);
    void Draw(AHUD& Hud,float W,float H,float K) const;

    void SwimTest(FVector2D& Input,bool& Sprint) const;
    int32 Gifts() const { return FMath::CountBits(SeedMask); }
    int32 Meals=0;
private:
    friend class FTidekinCellTest;
    friend class FTidekinCellSeedsTest;
    struct FTendril
    {
        FVector2D Center, Home;
        FVector2D Aim = FVector2D(1,0);
        float Cooldown = 0, Windup = 0, Rush = 0;
    };
    FTendril Hunters[3] = {
        {FVector2D(235,-5),FVector2D(235,-5)},
        {FVector2D(-270,92),FVector2D(-270,92)},
        {FVector2D(67,-167),FVector2D(67,-167)}
    };
    FVector2D Pos = FVector2D(-130,20);
    FVector2D Velocity = FVector2D::ZeroVector;
    FVector2D Forward = FVector2D(1,0);
    float Energy=1, Time=0, Hurt=0, Split=0, Bloom=0;
    uint32 SeedMask=0;
    float SeedFlash=0;
    bool LostMeal=false;
    int32 Eaten=0, Last=0;
    bool Exhausted=false, Boost=false;
    mutable TStrongObjectPtr<UTexture2D> Brush;
    mutable TStrongObjectPtr<UTexture2D> Bed;
    FVector2D Morsel(int32 Index) const;
    FVector2D BlueSeed() const;
    bool HasSeed() const { return (SeedMask & (1u<<Stage()))!=0; }
    int32 Stage() const { return FMath::Min(2,Meals/3); }
};



