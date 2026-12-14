#include "Chronicle.h"
#include "BasinScenery.h"
#include "Nursery.h"
#include "Serialization/Archive.h"

void FLineage::Recall()
{
    Guiding=INDEX_NONE;
    GuideTime=0;
    GuideHere=false;
}

bool FLineage::SeekFruit()
{
    Recall();
    if (Active==2 || !Kin[2].Alive() || Chasing || Ended || Paused || Draft || Carrying ||
        NearestThreat(950)>=0 || SurgeLimit>0 || FVector::Dist2D(Kin[Active].Pos,Kin[2].Pos)>625) return false;
    const FVector P=Kin[Active].Pos;
    // Prefer the fruit right by the parent. Otherwise find a ripe plant
    // within a short walk. Avoid sending a child toward a nearby predator.
    double Best=FMath::Min(1230.,double(SenseRadius()-(StarStage>0 ? 800 : 0))*.60)+(StarStage>0 ? 800. : 0.);
    for (int I=0;I<Plants.Num();++I)
    {
        const auto& Plant=Plants[I];
        if (Plant.Cooldown>0) continue;
        const double Range=FVector::Dist2D(P,Plant.Pos);
        if (Range>=Best) continue;
        bool Safe=true;
        for (int J=0;J<Enemies;++J)
            if (Enemy(J).Alive() && FVector::Dist2D(Enemy(J).Pos,Plant.Pos)<1000) { Safe=false; break; }
        for (double D=90; Safe && D<Range; D+=75)
        {
            const FVector Site=FMath::Lerp(P,Plant.Pos,D/Range);
            Safe=BasinScenery::Resolve(Site,49).Equals(Site,1.) &&
                FNurserySites::Resolve(Site,49).Equals(Site,1.);
        }
        if (Safe) { Guiding=I; Best=Range; }
    }
    if (Guiding==INDEX_NONE) return false;
    GuideTime=13;
    return true;
}

FVector FLineage::SniffPoint() const
{
    if (!Plants.IsValidIndex(Guiding)) return Kin[2].Pos;
    const FVector Fruit=Plants[Guiding].Pos;
    // Approach from the child's side, leaving the near side free for the parent.
    const FVector Out=(Fruit-Kin[Active].Pos).GetSafeNormal2D(.01,FVector::ForwardVector);
    const FVector Side(-Out.Y,Out.X,0.);
    const double Sign=(Kin[2].Pos-Fruit).Dot(Side)>0 ? 1. : -1.;
    return Fruit+Side*(Sign*(53.+38.*Scale(2)))+Out*27.;
}

bool FLineage::CanShareFind(int Index) const
{
    return Index!=INDEX_NONE && Guiding==Index && Plants.IsValidIndex(Index) &&
        Active!=2 && Kin[2].Alive() && !Chasing && Plants[Index].Cooldown<=0 &&
        FVector::Dist2D(Kin[2].Pos,Plants[Index].Pos)<185 &&
        FVector::Dist2D(Kin[Active].Pos,Plants[Index].Pos)<190;
}

void FLineage::FollowScent(float Dt)
{
    if (Guiding==INDEX_NONE) return;
    GuideTime-=Dt;
    if (GuideTime<=0 || !Plants.IsValidIndex(Guiding) || Plants[Guiding].Cooldown>0 ||
        Active==2 || !Kin[2].Alive() || Chasing || Carrying || Guarding ||
        NearestThreat(890)>=0 || FVector::Dist2D(Plants[Guiding].Pos,Kin[Active].Pos)>1380)
    {
        Recall();
        return;
    }
    GuideHere=FVector::Dist2D(Kin[2].Pos,Plants[Guiding].Pos)<161;
}

bool FChronicle::Remember(FLineage& F, EMemory What)
{
    if (Run.Active() || (Memories&What) || !F.Kin[2].Alive() || F.Living()<2 ||
        F.Ended || FVector::Dist2D(F.Kin[2].Pos,F.Kin[F.Active].Pos)>650) return false;
    Memories|=What;
    Rallies=FMath::Min(3,Rallies+1);
    const TCHAR* Moment=What==Find ? TEXT("found food with you") :
        What==Roam ? TEXT("learned a trail with you") : TEXT("learned to protect the family");
    F.Say(FString::Printf(TEXT("%s %s    /    Z    Rally   %d of 3"),Hatchling(F),Moment,Rallies));
    F.NoticeTime=4.3f;
    return true;
}

bool FChronicle::Rally(FLineage& F)
{
    if (Page!=EChapter::Shore || F.Ended || F.Draft || F.Paused) return false;
    if (Rallies<=0)
    {
        F.Say(Run.Active() ? TEXT("No calls left for this crossing") :
            TEXT("J    See how your family can earn a rally call"));
        return false;
    }
    if (RallyRest>0) { F.Say(FString::Printf(TEXT("Rest your voice for %d s"),FMath::CeilToInt(RallyRest))); return false; }
    bool Help=F.Breath<96;
    for (const auto& K:F.Kin)
        if (K.Alive() && K.Health<99.9f && FVector::Dist2D(K.Pos,F.Kin[F.Active].Pos)<=700) Help=true;
    if (!Help) { F.Say(TEXT("Save the call for injury or low breath")); return false; }
    --Rallies;
    RallyRest=6;
    F.Breath=100;
    for (auto& K:F.Kin)
        if (K.Alive() && FVector::Dist2D(K.Pos,F.Kin[F.Active].Pos)<=700)
            K.Health=FMath::Min(100.f,K.Health+25);
    F.Say(TEXT("The family rallies    /    Breath restored and nearby kin healed"));
    return true;
}

void FChronicle::PackFamily(FArchive& Ar)
{
    Ar<<Memories<<Rallies<<RallyRest;
    if (Memories<0 || Memories>7 || Rallies<0 || Rallies>3 ||
        !FMath::IsFinite(RallyRest) || RallyRest<0 || RallyRest>6) Ar.SetError();
}
