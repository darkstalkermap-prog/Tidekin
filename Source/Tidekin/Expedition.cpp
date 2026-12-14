#include "Chronicle.h"
#include "Serialization/Archive.h"

const TCHAR* FLineage::CoatName(int Choice)
{
    if (Choice==1) return TEXT("Sunstripe");
    if (Choice==2) return TEXT("Moonfleck");
    return TEXT("Reed green");
}

int FLineage::NextCoat(int Choice) const
{
    do Choice=(Choice+1)%3;
    while (Choice && !(Patterns&(1<<(Choice-1))));
    return Choice;
}

int FLineage::NearBloom(float Range) const
{
    const FVector P=Kin[Active].Pos;
    const int Zone=P.X>0 ? 3 : 4;
    return FVector::DistSquared2D(P,Bloom(Zone))<=Range*Range ? Zone : INDEX_NONE;
}
bool FLineage::StudyWings()
{
    const int Zone=NearBloom(630);
    if (Zone<0 || Ended || Draft || Paused) return false;
    const int Bit=1<<(Zone-3);
    if (Patterns&Bit) return false;
    Discovered|=1<<Zone;
    Patterns|=Bit;
    Say(FString::Printf(TEXT("%s studied    /    V    Choose %s at succession"),RegionName(Zone),CoatName(Zone-2)));
    NoticeTime=5;
    if (Trail==Zone) Trail=0;
    return true;
}
bool FLineage::StudyRidge()
{
    const auto& P=Kin[Active].Pos;
    const int Zone=Region(P);
    if (Zone<5 || Ended || Draft || Paused || FVector::Dist2D(P,Destination(Zone))>640.) return false;
    const int Bit=1<<(Zone-5);
    if (RidgeLore&Bit) return false;
    RidgeLore|=Bit;
    Discovered|=1<<Zone;
    if (Trail==Zone) Trail=0;
    Breath=Water=100;
    Food=FMath::Min(100.f,Food+35);
    Say(Zone==5 ? TEXT("Studied the windrays    /    Family pace +7.5%") :
                  TEXT("Learned the spring route    /    Family water lasts longer"));
    NoticeTime=5;
    return true;
}

bool FLineage::DrinkNectar()
{
    const int Zone=NearBloom(245);
    if (Zone<0 || Ended || Draft || Paused || Guarding || Swing>0 || Dodge>0) return false;
    float& Lock=BloomRest[Zone-3];
    if (Lock>0)
    {
        Say(FString::Printf(TEXT("The bloom refills in %ds"),FMath::CeilToInt(Lock)));
        return false;
    }
    Lock=38;
    Water=100;
    Food=FMath::Min(100.f,Food+21);
    Breath=100;
    for (auto& K:Kin) if (K.Alive() && FVector::Dist2D(K.Pos,Bloom(Zone))<600)
        K.Health=FMath::Min(100.f,K.Health+16);
    Say(TEXT("Nectar shared    /    Water and breath restored"));
    return true;
}

// New population entries live after the fixed 0.5 record so older slots
// still initialize every new herd member, hunting range and plant safely.
void FChronicle::PackFrontier(FArchive& Ar,FLineage& F)
{
    auto Animal=[&](FRunner& R){ Ar<<R.Pos<<R.Heading<<R.Health<<R.Pace<<R.Stride; };
    for (int i=16;i<F.HerdSize;++i)
    {
        Animal(F.Herd[i]); Ar<<F.Grazing[i];
    }
    for (int i=3;i<F.Enemies;++i)
    {
        Animal(F.Enemy(i));
        auto& State=F.State[i];
        Ar<<State.Flee<<State.Recovery<<State.Stun<<State.Feeding;
    }
    for (int i=F.CoastPlants;i<F.HighlandPlants;++i) Ar<<F.Plants[i].Cooldown;
    Ar<<F.Patterns<<F.Coat<<F.Trail;
    Tree.PackCoats(Ar);
    for (float& T:F.BloomRest)
    {
        Ar<<T;
        if (!FMath::IsFinite(T) || T<0 || T>38) Ar.SetError();
    }
    if (F.Patterns<0 || F.Patterns>3 || F.Coat<0 || F.Coat>2 ||
        (F.Coat && !(F.Patterns&(1<<(F.Coat-1)))) ||
        (F.Trail && (F.Trail<3 || F.Trail>6))) Ar.SetError();
}
