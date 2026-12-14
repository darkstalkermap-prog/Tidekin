#pragma once

#include "Lineage.h"

// The player runs a fresh shore instance for every attempt. No trial data
// belongs to the lineage or to the save format.
struct FWildTrial
{
    int32 Trait=INDEX_NONE;
    bool Proposed=true, Started=false, Finished=false, Failed=false, Found=false;
    int32 Step=0, Hits=0;
    float Elapsed=0;

    static int32 Course(int32 Pick);
    static const TCHAR* Name(int32 Pick) { return Course(Pick)==0 ? TEXT("Pond dash") : Course(Pick)==1 ? TEXT("Stand guard") : TEXT("Find food"); }
    static FVector Gate(int32 Index);
    bool Active() const { return Trait>=0 && Trait<FLineage::TraitCount; }
    void Start(FLineage& F,const FLineage& Original,int32 Pick,int32 Coat,bool UseProposed);
    void Tick(FLineage& F,float Dt);
    FVector Target(const FLineage& F) const;
    float Radius() const;
    bool Heard(const FLineage& F) const;
    void Sense(FLineage& F);
};

