#include "WildTrial.h"

int32 FWildTrial::Course(int32 Pick)
{
    switch (Pick)
    {
    case 0: case 1: case 5: case 7: return 0;
    case 3: case 4: return 1;
    case 2: case 6: case 8: return 2;
    default: return INDEX_NONE;
    }
}

FVector FWildTrial::Gate(int32 Index)
{
    // Enter at the west bank, swing through the shallows, then cut back
    // toward the eastern arch. Each center is clear of both nest sites.
    static const FVector Sites[]={{-850,0,0},{350,415,0},{2260,0,0}};
    return Sites[FMath::Clamp(Index,0,2)];
}

void FWildTrial::Start(FLineage& F,const FLineage& Original,int32 Pick,int32 Coat,bool UseProposed)
{
    *this=FWildTrial{};
    if (Course(Pick)==INDEX_NONE) return;
    Trait=Pick;
    Proposed=UseProposed;

    // Start both runners rested at low tide. Only heritable characteristics
    // carry over. A locked anatomy is safe to try without unlocking it.
    FLineage Runner;
    for (int I=0;I<FLineage::TraitCount;++I) Runner.Ranks[I]=Original.Ranks[I];
    if (Proposed) Runner.Ranks[Pick]=FMath::Min(3,Runner.Ranks[Pick]+1);
    Runner.Eyespot=Original.Eyespot;
    Runner.Membrane=Original.Membrane;
    Runner.LearnedGuard=Original.LearnedGuard;
    Runner.LearnedSight=Original.LearnedSight;
    Runner.RidgeLore=Original.RidgeLore;
    Runner.Patterns=Original.Patterns;
    Runner.Coat=Proposed && (Coat==0 || (Coat==1 && (Runner.Patterns&1)) ||
        (Coat==2 && (Runner.Patterns&2))) ? Coat : Original.Coat;
    Runner.DetectionScale=Runner.Coat==2 ? .78f : 1.f;
    Runner.Food=Runner.Water=100;
    Runner.Kin[1].Health=Runner.Kin[2].Health=0;
    for (auto& Grazer:Runner.Herd) Grazer.Health=0;
    // Feeding pauses a predator's patrol. Zero health alone does not
    // prevent attacks. Remove every off-course hunter from sight as well.
    for (int I=0;I<FLineage::Enemies;++I)
    {
        Runner.State[I].Feeding=100000.f;
        Runner.Enemy(I).Health=0;
        Runner.Enemy(I).Pos=FVector(0,17500+I*240,0);
    }
    for (auto& Plant:Runner.Plants) Plant.Cooldown=100000.f;
    switch (Course(Pick))
    {
    case 0:
        Runner.Kin[0].Pos=FVector(-2300,0,0);
        break;
    case 1:
        Runner.Kin[0].Pos=FVector(-2350,0,0);
        Runner.Hunter.Pos=FVector(-1650,0,0);
        Runner.Hunter.Heading=180;
        Runner.Hunter.Health=100;
        Runner.State[0].Feeding=0;
        break;
    case 2:
        // One ripe fruit. Set the injury and suppress ambient healing so
        // the result reflects the inherited glands even for a slow walk.
        Runner.Plants[0].Cooldown=0;
        Runner.Kin[0].Pos=Runner.Plants[0].Pos-FVector(1800,0,0);
        Runner.Kin[0].Health=55;
        Runner.Grace=100000.f;
        Runner.Hunter.Pos=Runner.Kin[0].Pos+FVector(1300,1370,0);
        Runner.Hunter.Heading=135;
        Runner.Hunter.Health=100;
        break;
    }
    F=MoveTemp(Runner);
}

FVector FWildTrial::Target(const FLineage& F) const
{
    switch (Course(Trait))
    {
    case 0: return Gate(Step);
    case 1: return F.Hunter.Pos;
    case 2: return F.Plants[0].Pos;
    default: return FVector::ZeroVector;
    }
}

float FWildTrial::Radius() const
{
    return Course(Trait)==0 ? 260.f : 190.f;
}

bool FWildTrial::Heard(const FLineage& F) const
{
    return Active() && F.Hunter.Alive() && FVector::Dist2D(F.Kin[0].Pos,F.Hunter.Pos)<F.Hearing();
}

void FWildTrial::Sense(FLineage& F)
{
    if (Course(Trait)!=2 || Finished || F.Ended || F.Paused) return;
    F.SenseTime=5;
    const double Distance=FVector::Dist2D(F.Kin[0].Pos,Target(F));
    if (Distance<=F.SenseRadius()) Found=true;
    F.Say(Found ? FString(TEXT("Scent found    /    E    Eat at the orange fruit")) :
        FString::Printf(TEXT("Move %.1f m closer and try Q again"),FMath::Max(.1,(Distance-F.SenseRadius())*.01)));
}

void FWildTrial::Tick(FLineage& F,float Dt)
{
    if (!Active() || !Started || Finished || F.Paused || Dt<=0) return;
    Elapsed+=Dt;
    if (F.Ended || !F.Kin[0].Alive())
    {
        Failed=Finished=true;
        return;
    }
    switch (Course(Trait))
    {
    case 0:
        if (FVector::Dist2D(F.Kin[0].Pos,Gate(Step))<=Radius())
            Finished=(++Step==3);
        break;
    case 1:
        if (F.Response==EResponse::Hit || (F.Response==EResponse::Repel && !F.Counters)) ++Hits;
        Finished=F.Counters>0 || F.Repelled>0;
        break;
    case 2:
        // FLineage::Interact sets the real cooldown and applies any healing.
        // Replace the shore's spare-egg hint for this solitary runner.
        if (Found && F.Plants[0].Cooldown>0)
        {
            Finished=true;
            F.Say(TEXT("Sunfruit eaten"));
        }
        break;
    }
}
