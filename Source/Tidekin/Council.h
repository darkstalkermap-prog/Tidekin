#pragma once

#include "CoreMinimal.h"

struct FChronicle;
struct FLineage;
class APlayerController;
class AHUD;
class USceneComponent;
class UMaterialInterface;

struct FCouncil
{
    static constexpr int32 Count=6;
    static constexpr double Shift=20.;
    // Roofs persist through a succession or a replacement family. 0 means a home.
    int32 Sites[Count]={};
    int32 Staff=0, Timber=6, Favor=0;
    bool Allied=false;
    double Elapsed=0;
    int32 Selected=0;
    FString Notice;

    void Tick(FLineage& F,FChronicle& S,float Dt);
    bool Input(APlayerController& PC,FLineage& F,FChronicle& S,float Dt);
    void Draw(AHUD& Hud,float W,float H,float K,const FLineage& F,const FChronicle& S) const;
    void Pack(FArchive& Ar);
    bool Valid() const;
    int32 Crews(int32 Level) const;
    bool Build(int32 Site,int32 Kind,int32 Level);
    bool Assign(int32 Site,int32 Level);
    bool SendGift(FChronicle& S);
    bool Barter(FChronicle& S);
    static FVector Cabin(int32 Site);
    static float Size(int32 Site);
    struct FOutput
    {
        int32 Fruit=0, Wood=0, Schools=0, Kinds=0, Banks=0;
        bool Linked() const { return Kinds==7 && Banks==3; }
    };
    FOutput Output() const;
};

struct FCouncilSites
{
    void Init(USceneComponent* Root,UMaterialInterface* Mat);
    void Show(int32 Level,const FCouncil& Council,float HeightScale,float Time);
private:
    // Registered children of the permanent shore root, never stored in a save.
    USceneComponent* Roof[6]={};
    USceneComponent* Sign[6][3]={};
    USceneComponent* Flags[6]={};
    USceneComponent* Signal[6]={};
    int32 Active[6]={};
    USceneComponent* Rotor[6]={};
    bool Treaty=false;
};

