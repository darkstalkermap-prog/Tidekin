#pragma once
#include "CoreMinimal.h"

struct FLineage;
struct FChronicle;

// A suggestion never changes the highlighted trait or the succession choice.
struct FInheritanceAdvice
{
    int32 Trait=INDEX_NONE;
    FString Reason;
    static FInheritanceAdvice Suggest(const FLineage& Family,const FChronicle& Story);
};

struct FInheritancePreview
{
    FString Gain, Tradeoff, Hint;
    static FInheritancePreview Compare(const FLineage& Family,int32 Pick,int32 Coat);
};
