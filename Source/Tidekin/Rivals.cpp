#include "Chronicle.h"

// The animals in sight represent populations. The last brood's hunting
// successes and losses determine the pressure on the next generation.
void FChronicle::EvolveStalkers()
{
    PreviousStalkers=Stalkers;
    PriorForm=PredatorForm;
    LastHunts=LostBold+LostWary;
    LastResistance=Resistance;
    Resistance=0;
    const int Capacity=FMath::Clamp(Total()/65+FMath::Min(LastHunts,6)-FMath::Min(LastResistance,6),8,64);
    Stalkers+=FMath::Clamp(Capacity-Stalkers,-5,5);
    if (LastResistance>=2) PredatorForm=3;
    else if (Climate==2 || Total()<1800) PredatorForm=1;
    else if (Wary>=35 || LastHunts>=3) PredatorForm=2;
    else PredatorForm=0;
}

const TCHAR* FLineage::PredatorName(int32 Form)
{
    const TCHAR* Names[]={TEXT("Common"),TEXT("Tracker"),TEXT("Sprinter"),TEXT("Thick hide")};
    return Names[FMath::Clamp(Form,0,3)];
}
const TCHAR* FLineage::PredatorEffect(int32 Form)
{
    const TCHAR* Effects[]={TEXT("Familiar pace and senses"),TEXT("Longer scent range, slower pursuit"),
        TEXT("Faster pursuit, shorter scent range"),TEXT("Resists bites, vulnerable to counters")};
    return Effects[FMath::Clamp(Form,0,3)];
}
float FLineage::Pursuit(int32 Index) const
{
    float Base=Index==2 ? 392.f : 365.f;
    return Base+(PredatorForm==2 ? 32 : PredatorForm==1 ? -15 : PredatorForm==3 ? -25 : 0);
}
