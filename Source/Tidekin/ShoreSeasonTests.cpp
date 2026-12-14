#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto ShoreSeasonFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinShoreFronts,"Tidekin.Sim.ShoreFronts",ShoreSeasonFlags)
bool FTidekinShoreFronts::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    S.Page=EChapter::Shore;
    F.Time=65;
    TestEqual(TEXT("Mild winds have no front"),S.Front(F),0.f);
    S.Climate=1;
    auto At=[&](float Seconds){F.Time=Seconds; return S.Front(F);};
    TestEqual(TEXT("First front warns of high tide"),At(32),.7f);
    TestEqual(TEXT("A lull separates fronts"),At(46),0.f);
    TestEqual(TEXT("Second front is strongest"),At(65),1.f);
    TestEqual(TEXT("Weather clears before low tide ends"),At(100),0.f);

    bool Smooth=true;
    float Last=At(0);
    for (int I=1;I<=1200;++I)
    {
        const float T=I*.1f;
        const float Strength=At(T);
        Smooth &= Strength>=0 && Strength<=1 && FMath::Abs(Last-Strength)<.013f
            && FMath::IsNearlyEqual(Strength,At(T+120.f),.00001f);
        Last=Strength;
    }
    TestTrue(TEXT("Strength changes smoothly and repeats with the saved tide phase"),Smooth);

    F.Time=65;
    S.Climate=2;
    S.Reef.Beds=2;
    auto Cost=[&](float Dt=.05f){S.SeasonStep(F,Dt); return F.Conditions.Thirst;};
    F.Trail=3;
    TestEqual(TEXT("Tracking a shore destination keeps the season active"),Cost(),.75f);
    S.Run.Zone=4;
    TestEqual(TEXT("A crossing clears pending season effects"),Cost(),1.f);
    S.Run.Zone=0;
    F.Escort=true;
    TestEqual(TEXT("Meadow escorts use neutral conditions"),Cost(),1.f);
    F.Escort=false;
    S.Page=EChapter::Studio;
    TestEqual(TEXT("Weather does not affect a preview"),Cost(),1.f);
    S.Page=EChapter::Shore;
    F.Paused=true;
    TestEqual(TEXT("No weather step during pause"),Cost(),1.f);
    F.Paused=false;
    TestEqual(TEXT("No weather step on zero time"),Cost(0),1.f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinShoreAdaptations,"Tidekin.Sim.ShoreAdaptations",ShoreSeasonFlags)
bool FTidekinShoreAdaptations::RunTest(const FString&)
{
    FChronicle S;
    FLineage Base;
    S.Page=EChapter::Shore;
    Base.Time=65;
    Base.Water=14;
    Base.Ranks[7]=2;
    Base.Membrane=true;
    const FVector Wind=FVector(1,.33,0).GetSafeNormal();
    const FVector Across(-Wind.Y,Wind.X,0);
    const FVector Pool(0,0,0),Dry(-5200,0,0);
    constexpr float Dt=.05f;
    // Compare actual displacement and water debit with the same coat,
    // slope, tide and traits. The per-season baseline in Tick is separate.
    struct FResult { double Distance; float Spent; };
    auto Step=[&](int Climate,int Beds,FVector Position,FVector Direction)
    {
        FLineage F=Base;
        F.Kin[0].Pos=Position;
        S.Climate=Climate;
        S.Reef.Beds=Beds;
        S.SeasonStep(F,Dt);
        F.Update(Dt,Direction,false);
        return FResult{FVector::Dist(F.Kin[0].Pos,Position),Base.Water-F.Water};
    };
    const auto Wade=Step(0,0,Pool,Wind);
    const auto Run=Step(0,0,Dry,Wind);
    const auto Return=Step(0,0,Dry,-Wind);
    const auto Cross=Step(0,0,Dry,Across);
    TestTrue(TEXT("Baseline movement and thirst are nonzero"),Wade.Distance>0 && Run.Distance>0 && Run.Spent>0);
    for (int Beds=0;Beds<8;++Beds)
    {
        const auto Rain=Step(1,Beds,Pool,Wind);
        const auto DryRain=Step(1,Beds,Dry,Wind);
        const auto Heat=Step(2,Beds,Dry,Wind);
        const auto Headwind=Step(3,Beds,Dry,-Wind);
        const auto Tailwind=Step(3,Beds,Dry,Wind);
        const auto Crosswind=Step(3,Beds,Dry,Across);
        TestTrue(TEXT("Rain bells change wet travel only"),
            FMath::IsNearlyEqual(Rain.Distance,Wade.Distance*((Beds&1) ? 1.2 : .88),.001) &&
            FMath::IsNearlyEqual(DryRain.Distance,Run.Distance,.001));
        TestTrue(TEXT("Ember fans conserve water in drought"),
            FMath::IsNearlyEqual(Heat.Spent,Run.Spent*((Beds&2) ? .75f : 1.2f),.00001f));
        TestTrue(TEXT("Storm lilies block headwinds without losing tailwinds"),
            FMath::IsNearlyEqual(Headwind.Distance,Return.Distance*((Beds&4) ? 1. : .82),.001) &&
            FMath::IsNearlyEqual(Tailwind.Distance,Run.Distance*1.12,.001) &&
            FMath::IsNearlyEqual(Crosswind.Distance,Cross.Distance,.001));
    }
    TestEqual(TEXT("Gusts never move a stationary player"),Step(3,0,Dry,FVector::ZeroVector).Distance,0.);
    S.Climate=2;
    S.Reef.Beds=2;
    S.SeasonStep(Base,Dt);
    Base.Update(Dt,FVector::ZeroVector,false);
    const float Before=Base.Water;
    Base.Update(Dt,FVector::ZeroVector,false);
    TestTrue(TEXT("An isolated trial step cannot inherit shore conditions"),
        FMath::IsNearlyEqual(Before-Base.Water,Run.Spent,.00001f));
    return true;
}
#endif
