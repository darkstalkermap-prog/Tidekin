#include "Chronicle.h"
#include "Serialization/Archive.h"

// A small tide leaves an exposed shelf before the higher surge.
// Only simulation time moves the shoreline. Menus and nest rests cannot skip a crest.
float FLineage::TideAt(float Seconds)
{
    const float T=FMath::Fmod(Seconds,120.f);
    if (T<38) return .52f*FMath::SmoothStep(26.f,38.f,T);
    if (T<46) return .52f-.32f*FMath::SmoothStep(38.f,46.f,T);
    if (T<62) return .20f+.8f*FMath::SmoothStep(46.f,62.f,T);
    return 1-FMath::SmoothStep(67.f,85.f,T);
}
const TCHAR* FLineage::TideName() const
{
    float T=TidePhase();
    if (T<26 || T>=85) return TEXT("Low tide");
    if (T<38) return TEXT("First tide");
    if (T<46) return TEXT("First ebb");
    if (T<62) return TEXT("Rising tide");
    if (T<67) return TEXT("High tide");
    return TEXT("Falling tide");
}
float FLineage::LoadFactor() const
{
    if (!Carrying) return 1.f;
    bool Help=false;
    for (int i=0;i<2;++i)
        if (Active!=i && Kin[i].Alive() && FVector::Dist2D(Kin[Active].Pos,Kin[i].Pos)<430) Help=true;
    return FMath::Min(1.f,.74f+(Help?.12f:0.f)+.04f*Ranks[3]);
}

int32 FChronicle::NearestReeds(const FLineage& F) const
{
    int Best=INDEX_NONE;
    double Distance=1.e20;
    for (int I=0;I<3;++I)
    {
        if (ReedCooldown[I]>0) continue;
        double D=FVector::DistSquared2D(F.Kin[F.Active].Pos,FIndustry::Reeds(I));
        if (D<Distance) { Distance=D; Best=I; }
    }
    return Best;
}
FVector FChronicle::WorkTarget(const FLineage& F) const
{
    if (!NeedsCargo()) return FVector::ZeroVector;
    if (F.Carrying) return FIndustry::Site(Level);
    int I=NearestReeds(F);
    return I>=0 ? FIndustry::Reeds(I) : FVector::ZeroVector;
}
bool FChronicle::Work(FLineage& F)
{
    if (Page!=EChapter::Shore || F.Ended || F.Paused || F.Draft || F.Guarding || F.Swing>0 || F.Dodge>0) return false;
    if (!NeedsCargo()) { F.Say(Level==0 ? TEXT("Found a tribe to gather reeds") : Goal(F)); return false; }
    const int Patch=NearestReeds(F);
    if (!F.Carrying && Patch<0) { F.Say(TEXT("The reeds are regrowing")); return false; }
    if (FVector::Dist2D(WorkTarget(F),F.Kin[F.Active].Pos)>(F.Carrying ? 245 : 200))
    {
        F.SenseTime=5;
        F.Say(F.Carrying ? TEXT("Move closer to the worksite") : TEXT("Move closer to a reed bed"));
        return false;
    }
    if (F.Carrying)
    {
        F.Carrying=false; Delivered=1;
        F.Say(TEXT("Reeds delivered    /    J    Check the project"));
    }
    else
    {
        F.Carrying=true;
        ReedCooldown[Patch]=24;
        F.SenseTime=7;
        F.Say(TEXT("Bundle secured    /    B    Deliver at the marked site"));
    }
    return true;
}
void FChronicle::CoastEvents(FLineage& F,float Dt)
{
    for (float& Lock:ReedCooldown) Lock=FMath::Max(0.f,Lock-Dt);
    if (Run.Active() || Dt<=0 || F.Ended || F.Paused || F.Draft) return;
    const float T=F.TidePhase();
    // Track the cycle instead of subtracting a small frame dt from the
    // rounded clock. At high frame rates that can charge one crest twice.
    const int Cycle=FMath::FloorToInt(F.Time/120.f);
    if (T>=62 && T<67 && Cycle!=LastCrest)
    {
        LastCrest=Cycle;
        ++Floods;
        const int Lost=FMath::Min(Stock,2-int(FMath::CountBits(uint32(AlarmMask()))));
        Stock-=Lost;
        LostStock+=Lost;
        if (Lost) F.Say(FString::Printf(TEXT("High tide took %d stored fruit    /    F    Raise the ground nests"),Lost));
        else if (Protected && AlarmMask()==3) F.Say(TEXT("Your warning reached both banks. Every fruit stayed dry."));
        else if (Nests[0] && Nests[1]) F.Say(TEXT("The raised nests kept your stores dry"));
    }
}
void FChronicle::PackEvents(FArchive& Ar,FLineage& F)
{
    Ar<<F.Carrying<<Delivered<<Floods<<LostStock<<LastCrest;
    for (int& Cause:F.DeathCause) Ar<<Cause;
    for (float& Lock:ReedCooldown)
    {
        Ar<<Lock;
        if (!FMath::IsFinite(Lock) || Lock<0 || Lock>24) { Ar.SetError(); return; }
    }
    if (Delivered<0 || Delivered>1 || (F.Carrying && !NeedsCargo()) ||
        (Delivered && (Level<1 || Level>3)) || Floods<0 || LostStock<0) { Ar.SetError(); return; }
    Ar<<Stalkers<<PreviousStalkers<<PredatorForm<<PriorForm<<Resistance<<LastResistance<<LastHunts;
    if (Stalkers<8 || Stalkers>64 || PreviousStalkers<8 || PreviousStalkers>64 ||
        PredatorForm<0 || PredatorForm>3 || PriorForm<0 || PriorForm>3 ||
        Resistance<0 || LastResistance<0 || LastHunts<0) { Ar.SetError(); return; }
    if (Ar.IsLoading()) F.PredatorForm=PredatorForm;
    Tree.Pack(Ar);
}
