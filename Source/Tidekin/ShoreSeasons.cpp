#include "Chronicle.h"

namespace
{
bool HasShoreSeason(const FChronicle& Story,const FLineage& F)
{
    return Story.Page==EChapter::Shore && Story.Climate>=1 && Story.Climate<=3 &&
        !Story.Run.Active() && !F.Escort && F.SurgeLimit<=0 && !F.Ended;
}
}

// Both fronts use the saved shore clock. The first warns of the mounting
// weather, the second is strongest during the high tide, then it clears.
float FChronicle::Front(const FLineage& F) const
{
    if (!HasShoreSeason(*this,F)) return 0.f;
    const float T=F.TidePhase();
    auto Pulse=[T](float Start,float Peak,float End)
    {
        return FMath::SmoothStep(Start,Peak,T)*(1.f-FMath::SmoothStep(Peak,End,T));
    };
    return .7f*Pulse(10.f,32.f,45.f)+Pulse(48.f,65.f,94.f);
}

void FChronicle::SeasonStep(FLineage& F,float Dt) const
{
    auto& Next=F.Conditions;
    Next={};
    if (Dt<=0 || F.Paused || F.Draft || !HasShoreSeason(*this,F)) return;

    const float Strength=Front(F);
    // Each restored bed protects against its own season in any discovery order.
    const bool Adapted=(Reef.Beds & (1<<(Climate-1)))!=0;
    switch (Climate)
    {
    case 1:
        Next.Wading=Adapted ? 1.08f+.12f*Strength : 1.f-.12f*Strength;
        break;
    case 2:
        // Modify ordinary thirst so membranes, coats, and sprinting still
        // matter. The chronic dry-season cost is accounted for in Tick.
        Next.Thirst=Adapted ? .88f-.13f*Strength : 1.f+.20f*Strength;
        break;
    case 3:
        Next.Headwind=Adapted ? 0.f : .18f*Strength;
        Next.Tailwind=.12f*Strength;
        break;
    }
}

float FLineage::FShoreConditions::Footspeed(FVector Input,bool InWater) const
{
    if (Tailwind<=0) return InWater ? Wading : 1.f;
    // Follow the same bearing as the leaves in FCoastWeather. Adjust stride
    // along the chosen course so waiting, dodging and steering stay precise.
    static const FVector Wind=FVector(1.,.33,0.).GetSafeNormal();
    const float Along=float(Input.GetSafeNormal2D().Dot(Wind));
    return 1.f+Along*(Along<0 ? Headwind : Tailwind);
}
