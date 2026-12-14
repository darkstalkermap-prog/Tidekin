#pragma once
#include "Fauna.h"
#include "Lineage.h"

struct FChronicle;

// Presentation only. Residents have no hit boxes and never displace the player.
// Returned positions are planar centimeters, like the other shore animals.
struct FEvacuation
{
    void Init(USceneComponent* Root,FAnimalRig& Rig);
    void Update(const FAnimalRig& Rig,const FChronicle& S,const FLineage& F,float Frame,bool Hide);
    int32 MovingMask() const { return Moving; }
    int32 ArrivedMask() const { return Arrived; }
    FVector Lead(int Bank) const { return Residents[Bank*2].Pos; }
    FVector Young(int Bank) const { return Residents[Bank*2+1].Pos; }
private:
    FAnimalMotion Animals[4];
    FRunner Residents[4];
    double Side[4]={},Age=0,SinceCall[2]={};
    int32 Moving=0,Arrived=0,Route=-1;
    float LastElapsed=0;
};
