#pragma once

#include "CoreMinimal.h"

struct FChronicle;
struct FLineage;
class ABasinHUD;
class ABasinMode;

// Entries are ordered by the birth of each cohort. Menu navigation is transient.
struct FHeritage
{
    static constexpr int32 Capacity=64;
    static const TCHAR* YoungName(int32 Family,int32 Generation,int32 Brood);
    FString MemberLabel(int Member) const;
    void Record(const FLineage& F,const FChronicle& S);
    void Loss(int Member,int Cause);
    void Pack(FArchive& Ar);
    void PackCoats(FArchive& Ar);
    void Open(const FLineage& F,const FChronicle& S);
    void Navigate(int Delta,bool Pin);
    void Draw(ABasinHUD& HUD,const ABasinMode& Game,float W,float H,float K) const;

    int32 Count() const { return Rows.Num(); }
    int32 Selected() const { return Cursor; }
    int32 Pinned() const { return Reference; }

private:
#if WITH_DEV_AUTOMATION_TESTS
    friend class FTidekinHeritageTest;
    friend class FTidekinHeritageNames;
    friend class FTidekinHeritageArchiveTest;
#endif
    struct FCohort
    {
        int32 Family=1,Generation=1,Year=0;
        uint8 Region=0,Origin=0,Coat=0,Living=7,Meals=0;
        int32 Change=-1,Lesson=-1;
        // Short, stable display names. The successful heir becomes the first parent.
        uint16 Name[3]={};
        uint8 Ranks[9]={},Skills[4]={};
        uint16 Speed=0,Sense=0,Hearing=0;
        // Rows are adult one, adult two and all their offspring. Columns are
        // predation, starvation and dehydration. A brood may lose several heirs.
        uint16 Lost[3][3]={};
        FString Label(int Member) const;
        int32 Losses(int32 Member) const;
        bool Valid() const;
    };

    TArray<FCohort> Rows;
    int32 Cursor=INDEX_NONE, Reference=INDEX_NONE;
};
