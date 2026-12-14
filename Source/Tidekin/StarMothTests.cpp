#include "StarMoths.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "StarTrail.h"
#include "Terrain.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto StarMothFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarGuideTest,"Tidekin.Sim.StarGuide",StarMothFlags)
bool FTidekinStarGuideTest::RunTest(const FString&)
{
    using M=FStarMoths;
    const FVector Feet(-1450,0,Terrain::Height(FVector(-1450,0,0)));
    const FVector Lens=Feet+FVector(-520,0,226);
    const FVector Goal=Feet+FVector(1700,0,0);
    const auto B=M::Guide(Feet,Lens,Goal,0,0,0,-1);
    TestTrue(TEXT("Guide leads from a visible shoulder"),B.Point.X>Feet.X+225. &&
        FMath::Abs(B.Point.Y-Feet.Y)>110. && M::Sight(B.Point,Feet,Lens)>.96);
    TestTrue(TEXT("Inactive guide is absent"),M::Guide(Feet,Lens,Goal,0,-1,0,-1).Size==0.);
    TestTrue(TEXT("Companion flies alongside the family"),
        M::Guide(Feet,Lens,Goal,0,3,0,-1).Point.Y>Feet.Y+180.);
    TestTrue(TEXT("A moth passing through the lens or the player's head disappears"),
        M::Sight(Lens,Feet,Lens)==0. && M::Sight(Feet+FVector(0,0,92),Feet,Lens)==0.);
    for (int S:{-1,1})
    {
        const auto Turn=M::Guide(Feet,Lens,Feet+FVector(0,S*1500,0),1,1,0,-1.);
        TestTrue(TEXT("A turn cues the correct side"),(Turn.Point.Y-Feet.Y)*S>160.);
    }
    for (int Site=0;Site<3;++Site)
    {
        FVector At=FStarTrail::Site(Site);
        At.Z=Terrain::Height(At);
        const FVector Approach=At-FVector(0,324,0);
        const FVector Eye=Approach+FVector(0,-488,210);
        bool Safe=true;
        for (int I=0;I<160;++I)
        {
            const auto Step=M::Guide(Approach,Eye,At,I*.05,Site,.8,-1);
            Safe &= !Step.Point.ContainsNaN() && !Step.Facing.ContainsNaN();
            Safe &= FVector::Dist2D(Step.Point,At)<135. && Step.Point.Z>=Terrain::Height(Step.Point)+130.;
        }
        TestTrue(TEXT("Ritual loops remain above the ground and over the site"),Safe);
        TestTrue(TEXT("Completing a grove holds the loop before returning"),
            FVector::Dist2D(M::Guide(Approach,Eye,At,1.,3,0.,.58).Point,At)<135.);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarSwarmTest,"Tidekin.Sim.StarSwarm",StarMothFlags)
bool FTidekinStarSwarmTest::RunTest(const FString&)
{
    using M=FStarMoths;
    for (int Site=0;Site<3;++Site)
    {
        const FVector Core=FStarTrail::Site(Site);
        const FVector Player=Core-FVector(0,1100,0);
        int Early=0,Full=0;
        bool Safe=true;
        for (int I=0;I<M::PerGrove;++I)
        {
            Safe &= M::Swarm(Site,I,Player,1.,0.).Size==0.;
            if (M::Swarm(Site,I,Player,1.,.60).Size>.001) ++Early;
            if (M::Swarm(Site,I,Player,1.,4.).Size>.20) ++Full;
            for (int J=0;J<=60;++J)
            {
                const auto B=M::Swarm(Site,I,Player,19.+J*.17,61.);
                Safe &= !B.Point.ContainsNaN() && !B.Facing.ContainsNaN() && B.Size<.5;
                Safe &= B.Point.Z>=Terrain::Height(B.Point)+95. && FVector::Dist2D(B.Point,Core)<605.;
            }
        }
        TestTrue(TEXT("New moths emerge in sequence"),Early>0 && Early<M::PerGrove);
        TestEqual(TEXT("A restored grove keeps its full swarm"),Full,M::PerGrove);
        TestTrue(TEXT("Persistent moths stay with their own grove and clear its ground"),Safe);
    }
    return true;
}
#endif
