#include "InheritanceAdvice.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Chronicle.h"
#include "WildTrial.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto AdviceFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTraitAdvice,"Tidekin.Sim.TraitAdvice",AdviceFlags)
bool FTidekinTraitAdvice::RunTest(const FString&)
{
    FLineage F;
    FChronicle S;
    F.Draft=true;
    F.Meals=3;
    S.Memories=FChronicle::Find;
    auto Suggest=[&]() { return FInheritanceAdvice::Suggest(F,S); };
    TestTrue(TEXT("Shared meal recalls the named heir"),Suggest().Trait==2 && Suggest().Reason.Contains(S.Hatchling(F)));
    S.FarRun=5;
    TestEqual(TEXT("Running together suggests more speed"),Suggest().Trait,0);
    F.Trail=4;
    TestEqual(TEXT("Following a mountain trail"),Suggest().Trait,5);
    F.Calls=7;
    TestEqual(TEXT("Learnt three songs"),Suggest().Trait,8);
    S.Level=1;
    TestEqual(TEXT("Needs a delivery"),Suggest().Trait,3);
    F.Kin[0].Pos=FVector::ZeroVector;
    F.Discovered|=4;
    TestEqual(TEXT("Standing in water"),Suggest().Trait,7);
    F.Food=14;
    TestEqual(TEXT("Hunger takes precedence"),Suggest().Trait,1);
    S.Practice[3]=1;
    F.Kin[2].Health=52;
    TestEqual(TEXT("Bruised kin cannot choose locked glands"),Suggest().Trait,4);
    F.Discovered|=2;
    TestEqual(TEXT("Can now teach healing"),Suggest().Trait,6);
    TestTrue(TEXT("Advice cannot commit a succession"),F.Draft && F.Meals==3 && F.Generation==1 && F.Ranks[6]==0);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTraitForecast,"Tidekin.Sim.TraitForecast",AdviceFlags)
bool FTidekinTraitForecast::RunTest(const FString&)
{
    FLineage F,Trial;
    FWildTrial Session;
    F.Ranks[0]=1;
    F.Ranks[1]=1;
    F.Ranks[4]=2;
    F.Ranks[7]=1;
    F.RidgeLore=1;
    F.Patterns=3;
    F.Eyespot=true;
    F.LearnedSight=2;
    F.Active=2;
    F.Meals=1;
    for (int Pick=0;Pick<F.TraitCount;++Pick)
    {
        const auto Card=FInheritancePreview::Compare(F,Pick,2);
        Session.Start(Trial,F,Pick,2,true);
        TestTrue(TEXT("Every trait has a gain, cost and usage cue"),
            !Card.Gain.IsEmpty() && !Card.Tradeoff.IsEmpty() && !Card.Hint.IsEmpty());
        auto InCard=[&](const FString& Text) {return Card.Gain.Contains(Text) || Card.Tradeoff.Contains(Text);};
        if (Pick==0 || Pick==1 || Pick==4 || Pick==7)
            TestTrue(TEXT("Dry pace matches adult trial with coat and mountain skill"),
                InCard(FString::Printf(TEXT("to %.2f m/s"),Trial.Speed()*.01f*(1.f-.025f*Trial.Ranks[7]))));
        if (Pick==2) TestTrue(TEXT("Sight includes origin and learned skill"),
            InCard(FString::Printf(TEXT("to %.2f m"),Trial.SenseRadius()*.01)));
        if (Pick==3) TestTrue(TEXT("Bite damage is for the future adult"),
            InCard(FString::Printf(TEXT("to %.0f "),Trial.BitePower())) && InCard(TEXT("207 cm")));
        if (Pick==5) TestTrue(TEXT("Dodge spends the right breath"),
            Card.Hint.EndsWith(FString::Printf(TEXT("%.0f"),Trial.DodgeCost())));
        if (Pick==6) TestTrue(TEXT("Locked healing can still be compared"),
            Card.Gain.Contains(TEXT("8 health")) && Card.Hint.Contains(TEXT("Rustwood")));
        if (Pick==7) TestTrue(TEXT("Wading uses wet footing"),
            Card.Gain.Contains(FString::Printf(TEXT("to %.2f m/s"),Trial.Speed()*.01f*(.75f+.14f*Trial.Ranks[7]))));
        if (Pick==8) TestTrue(TEXT("Hearing includes learned skill"),
            InCard(FString::Printf(TEXT("to %.1f m"),Trial.Hearing()*.01)));
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTraitLimits,"Tidekin.Sim.TraitLimits",AdviceFlags)
bool FTidekinTraitLimits::RunTest(const FString&)
{
    FLineage F;
    FChronicle S;
    for (int& Rank:F.Ranks) Rank=3;
    F.Discovered=7;
    F.Calls=7;
    TestEqual(TEXT("No false upgrade at cap"),FInheritanceAdvice::Suggest(F,S).Trait,INDEX_NONE);
    for (int Pick=0;Pick<F.TraitCount;++Pick)
    {
        TestTrue(TEXT("No tradeoff at cap"),FInheritancePreview::Compare(F,Pick,0).Gain==TEXT("Fully evolved"));
        F.Ranks[Pick]=2;
        TestEqual(TEXT("Find last available rank"),FInheritanceAdvice::Suggest(F,S).Trait,Pick);
        F.Ranks[Pick]=3;
    }
    F.Calls=3;
    F.Ranks[8]=0;
    TestEqual(TEXT("Locked ears do not count as an upgrade"),FInheritanceAdvice::Suggest(F,S).Trait,INDEX_NONE);
    return true;
}
#endif
