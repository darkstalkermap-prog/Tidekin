#include "Chronicle.h"
#include "Nursery.h"

const TCHAR* FChronicle::Season() const
{
    const TCHAR* Names[]={TEXT("Mild winds"),TEXT("Rain season"),TEXT("Drought"),TEXT("High winds")};
    return Names[Climate];
}
const TCHAR* FChronicle::Light(const FLineage& F) const
{
    const float T=DayTime(F);
    if (T>=65 && T<110) return TEXT("Dusk");
    if (T>=110 && T<250) return TEXT("Night");
    if (T>=250 && T<295) return TEXT("Dawn");
    return TEXT("Day");
}
int32 FChronicle::NearestNest(const FLineage& F) const
{
    for (int i=0;i<2;i++)
        if (FVector::Dist2D(F.Kin[F.Active].Pos,FNurserySites::Center(i))<=320) return i;
    return INDEX_NONE;
}
const TCHAR* FChronicle::NestName(int I)
{
    return I==0 ? TEXT("West nest") : TEXT("East nest");
}
const TCHAR* FChronicle::NestStage(int Tier)
{
    const TCHAR* Names[]={TEXT("Ground nest"),TEXT("Woven cradle"),TEXT("Fruit store"),TEXT("Rain catcher")};
    return Names[FMath::Clamp(Tier,0,3)];
}
int32 FChronicle::UpgradeCost(int I) const
{
    return Nests[I]<3 ? 2+Nests[I]-(Choice==1 ? 1 : 0) : 0;
}
bool FChronicle::CanTend(const FLineage& F,int I,int Action) const
{
    if (I<0 || I>1 || F.Draft || F.Ended || F.Chasing || F.Swing>0 || F.Dodge>0 ||
        NearestNest(F)!=I || F.NearestThreat(480)>=0) return false;
    if (Action==1) return Nests[I]<3 && Stock>=UpgradeCost(I);
    if (Action==2) return Nests[I]>=1 && RestLock[I]<=0 && (Nests[I]>=2 || Stock>=1);
    if (Action==3) return Nests[I]>=1 && !F.Kin[2].Alive() && Stock>=1;
    return false;
}
bool FChronicle::Tend(FLineage& F,int Action)
{
    const int I=RoostIndex;
    if (Page!=EChapter::Roost || !CanTend(F,I,Action)) return false;
    if (Action==1)
    {
        Stock-=UpgradeCost(I);
        ++Nests[I];
        F.Say(FString::Printf(TEXT("%s    /    %s built"),NestName(I),NestStage(Nests[I])));
        if (Nests[I]==1) Raise(F,TEXT("helped weave a cradle"),3);
    }
    else if (Action==2)
    {
        if (Nests[I]<2) --Stock;
        F.Food=FMath::Min(100.f,F.Food+35);
        F.Breath=100;
        if (Nests[I]>=3) F.Water=100;
        else F.Water=FMath::Max(1.f,F.Water-6);
        for (auto& Member:F.Kin)
            if (Member.Alive() && FVector::Dist(Member.Pos,FNurserySites::Center(I))<=720)
                Member.Health=FMath::Min(100.f,Member.Health+40);
        F.Grace=FMath::Max(F.Grace,6.f);
        RestLock[I]=35;
        TimeOffset=FMath::Fmod(TimeOffset+90,360.f);
        F.Say(FString::Printf(TEXT("%s    /    Your family wakes at the nest"),Light(F)));
    }
    else
    {
        --Stock;
        F.Kin[2]=FRunner{};
        const auto Direction=(F.Kin[F.Active].Pos-FNurserySites::Center(I)).GetSafeNormal2D();
        F.Kin[2].Pos=F.Kin[F.Active].Pos+FVector(-Direction.Y,Direction.X,0)*124.;
        F.Kin[2].Heading=F.Kin[F.Active].Heading;
        F.Meals=F.Nest=0;
        FarRun=0;
        for (int& V:Practice) V=0;
        F.Say(FString::Printf(TEXT("%s hatches in the cradle"),Hatchling(F)));
    }
    Page=EChapter::Shore;
    return true;
}
void FChronicle::ObserveDefense(FLineage& F)
{
    if (F.Response==EResponse::Counter || F.Response==EResponse::Repel) ++Resistance;
    if (F.Response!=EResponse::Counter && F.Response!=EResponse::Guard &&
        !(F.Response==EResponse::Repel && F.Guarding)) return;
    if (F.Active==2 || !F.Kin[2].Alive() || FVector::Dist(F.Kin[2].Pos,F.Kin[F.Active].Pos)>650) return;
    Practice[3]=FMath::Min(3,Practice[3]+1);
    if (Practice[3]==2) F.Say(TEXT("Your heir has learned to brace"));
}
void FChronicle::NoteHunt(const FLineage& F,int32 Index)
{
    if (Index<0 || Index>=F.HerdSize) return;
    int& Count=Population[Sector(F.Herd[Index].Pos)];
    Count=FMath::Max(0,Count-1);
    if (F.WaryGrazer(Index)) ++LostWary;
    else ++LostBold;
}
// Keep the 0.2 and 0.3 byte layouts unchanged in Pack. Append new fields here.
void FChronicle::PackCoast(FArchive& Ar,FLineage& F)
{
    Ar<<Practice[3]<<Arts[3]<<F.Calls<<F.Ranks[8]<<TimeOffset<<LastWary<<LostBold<<LostWary;
    for (int i=0;i<2;i++) Ar<<Nests[i]<<RestLock[i];
    for (int i=0;i<3;++i) Ar<<F.State[i].Feeding;
    if (Ar.IsLoading()) F.LearnedGuard=Arts[3];
}

