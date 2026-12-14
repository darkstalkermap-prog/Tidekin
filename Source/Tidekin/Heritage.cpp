#include "Heritage.h"

#include "Chronicle.h"
#include "Lineage.h"
#include "Serialization/Archive.h"

namespace
{
    constexpr const TCHAR* Young[]={
        TEXT("Pip"),TEXT("Sela"),TEXT("Kiri"),TEXT("Luma"),
        TEXT("Ori"),TEXT("Rill"),TEXT("Pela"),TEXT("Nemi"),
        TEXT("Moss"),TEXT("Tavi"),TEXT("Eli"),TEXT("Mica"),
        TEXT("Dara"),TEXT("Minn"),TEXT("Aya"),TEXT("Sol")};

    // A replacement takes the next name, as does the next generation.
    uint16 YoungId(int32 Family,int32 Generation,int32 Brood)
    {
        const uint32 Birth=uint32(Generation)-1u+uint32(Brood)+(uint32(Family)-1u)*5u;
        return static_cast<uint16>(Birth%UE_ARRAY_COUNT(Young));
    }

    uint16 AdultId(int32 Family,int32 Generation,int32 Slot)
    {
        const uint32 Seed=uint32(Family)*71u+uint32(Generation)*19u+uint32(Slot)*7u;
        // Keep the two-syllable adult names distinct from Ori and Luma.
        const uint16 Id=static_cast<uint16>(Seed%256u);
        return Id==223 || Id==247 ? Id-1 : Id;
    }

    FString KinName(uint16 Id)
    {
        const TCHAR* Head[]={TEXT("Ae"),TEXT("Ta"),TEXT("Ro"),TEXT("Ke"),TEXT("I"),TEXT("La"),TEXT("Si"),TEXT("Ve"),
            TEXT("Mo"),TEXT("No"),TEXT("Fa"),TEXT("Se"),TEXT("Ri"),TEXT("O"),TEXT("Va"),TEXT("Lu")};
        const TCHAR* Tail[]={TEXT("li"),TEXT("rin"),TEXT("ra"),TEXT("ko"),TEXT("vin"),TEXT("ris"),TEXT("ni"),TEXT("ma"),
            TEXT("tin"),TEXT("lo"),TEXT("ren"),TEXT("sha"),TEXT("rahn"),TEXT("vo"),TEXT("na"),TEXT("ri")};
        return FString(Head[(Id>>4)&15])+Tail[Id&15];
    }
}

const TCHAR* FHeritage::YoungName(int32 Family,int32 Generation,int32 Brood)
{
    return Young[YoungId(Family,Generation,Brood)];
}

FString FHeritage::FCohort::Label(int Member) const
{
    if (Member<0 || Member>=3) return {};
    const uint16 Id=Name[Member];
    // An heir and the adult who succeeds them use the same short name ID.
    // Older two-syllable IDs still decode through the coastal name table.
    if ((Member==2 || (Member==0 && Generation>1)) && Id<UE_ARRAY_COUNT(Young))
        return Young[Id];
    return KinName(Id);
}

FString FHeritage::MemberLabel(int Member) const
{
    return Rows.IsEmpty() ? FString() : Rows.Last().Label(Member);
}

int32 FHeritage::FCohort::Losses(int32 Member) const
{
    return Lost[Member][0]+Lost[Member][1]+Lost[Member][2];
}

bool FHeritage::FCohort::Valid() const
{
    if (Family<1 || Generation<1 || Year<0 || Region>6 || Origin>2 || Living>7 || Meals>3
        || Change<INDEX_NONE || Change>=FLineage::TraitCount || Lesson<INDEX_NONE || Lesson>=4
        || Speed<1 || Speed>2000 || Sense<1 || Sense>30000 || Hearing<1 || Hearing>30000)
        return false;
    for (uint16 N:Name) if (N>=256) return false;
    for (uint8 N:Ranks) if (N>3) return false;
    for (uint8 N:Skills) if (N>3) return false;
    for (int32 Member=0;Member<2;++Member)
        if (Losses(Member)>1 || ((Living&(1<<Member))!=0 && Losses(Member)>0)) return false;
    return true;
}

void FHeritage::Record(const FLineage& F,const FChronicle& S)
{
    static_assert(FLineage::TraitCount==9,"Version the family record when adding traits.");
    if (F.Generation<1 || S.Colonies<1 || S.Year<0 || F.Active<0 || F.Active>=3) return;
    if (F.LearnedSight<0 || F.LearnedSight>3) return;
    for (int32 Rank:F.Ranks) if (Rank<0 || Rank>3) return;
    const bool Same=!Rows.IsEmpty() && Rows.Last().Family==S.Colonies && Rows.Last().Generation==F.Generation;
    if (!Same)
    {
        FCohort Row;
        Row.Family=S.Colonies;
        Row.Generation=F.Generation;
        Row.Year=S.Year;
        Row.Region=static_cast<uint8>(FMath::Clamp(F.Region(F.Kin[0].Pos),0,6));
        Row.Name[0]=Row.Generation>1 ? YoungId(Row.Family,Row.Generation-1,S.Brood) : AdultId(Row.Family,Row.Generation,0);
        Row.Name[1]=AdultId(Row.Family,Row.Generation,1);
        Row.Name[2]=YoungId(Row.Family,Row.Generation,S.Brood);
        if (!Rows.IsEmpty())
        {
            const FCohort& Earlier=Rows.Last();
            if (Row.Family<Earlier.Family || (Row.Family==Earlier.Family && Row.Generation<Earlier.Generation))
                return;
            if (Earlier.Family==Row.Family && Earlier.Generation==Row.Generation-1)
            {
                // Promote the actual child. Later sibling losses must never rename this parent.
                Row.Name[0]=Earlier.Name[2];
                Rows.Last().Living|=4;
                Rows.Last().Meals=3;
            }
        }
        if (F.Generation>1 && S.Log[0]>0)
        {
            const int32 Choice=S.Log[0]/10-1;
            const int32 Teaching=S.Log[0]%10-1;
            if (Choice>=0 && Choice<F.TraitCount) Row.Change=Choice;
            if (Teaching>=0 && Teaching<4) Row.Lesson=Teaching;
        }
        if (Rows.Num()==Capacity) Rows.RemoveAt(0,1,EAllowShrinking::No);
        Rows.Add(Row);
        Cursor=Rows.Num()-1;
        Reference=FMath::Max(0,Cursor-1);
    }

    // Refresh the current family without changing its founding year, region
    // or inherited choices. Opening, saving and reloading are all idempotent.
    FCohort& Current=Rows.Last();
    Current.Origin=static_cast<uint8>(FMath::Clamp(S.Origin,0,2));
    Current.Coat=static_cast<uint8>(F.Coat);
    Current.Living=0;
    for (int32 I=0;I<3;++I)
        if (F.Kin[I].Alive() && !F.Ended && (I==2 || !Current.Losses(I))) Current.Living|=1<<I;
    Current.Meals=static_cast<uint8>(FMath::Clamp(F.Meals,0,3));
    // Death advances the brood counter before the replacement hatches.
    // Keep the fallen animal's name until a living sibling takes its place.
    if (Current.Living&4) Current.Name[2]=YoungId(Current.Family,Current.Generation,S.Brood);
    for (int I=0;I<F.TraitCount;++I) Current.Ranks[I]=static_cast<uint8>(FMath::Clamp(F.Ranks[I],0,3));
    for (int I=0;I<4;++I) Current.Skills[I]=static_cast<uint8>(FMath::Clamp(S.Arts[I],0,3));
    Current.Speed=static_cast<uint16>(FMath::RoundToInt(F.Speed()));
    Current.Sense=static_cast<uint16>(FMath::RoundToInt(F.SenseRadius()));
    Current.Hearing=static_cast<uint16>(FMath::RoundToInt(F.Hearing()));
}

void FHeritage::Loss(int Member,int Cause)
{
    if (Rows.IsEmpty() || Member<0 || Member>=3 || Cause<1 || Cause>3) return;
    FCohort& Current=Rows.Last();
    if (Member!=2 && !(Current.Living&(1<<Member))) return;
    Current.Living&=~(1<<Member);
    uint16& Total=Current.Lost[Member][Cause-1];
    if (Total<MAX_uint16) ++Total;
}

void FHeritage::Open(const FLineage& F,const FChronicle& S)
{
    Record(F,S);
    Cursor=Rows.Num()-1;
    Reference=Rows.IsEmpty() ? INDEX_NONE : FMath::Max(0,Cursor-1);
}

void FHeritage::Navigate(int Delta,bool Pin)
{
    if (Rows.IsEmpty()) return;
    Cursor=FMath::Clamp(Cursor+FMath::Clamp(Delta,-Capacity,Capacity),0,Rows.Num()-1);
    if (Pin) Reference=Cursor;
}

void FHeritage::PackCoats(FArchive& Ar)
{
    for (FCohort& Row:Rows)
    {
        Ar<<Row.Coat;
        if (Row.Coat>2) Ar.SetError();
    }
}

void FHeritage::Pack(FArchive& Ar)
{
    // Never deserialize a TArray count directly. Validate the bound before
    // allocating, then reject inconsistent entries without replacing the tree.
    int32 N=Rows.Num();
    Ar<<N;
    if (Ar.IsError() || N<0 || N>Capacity) { Ar.SetError(); return; }
    TArray<FCohort> Incoming;
    if (Ar.IsLoading()) Incoming.SetNum(N);
    auto& Data=Ar.IsLoading() ? Incoming : Rows;
    for (int32 Index=0;Index<N;++Index)
    {
        FCohort& R=Data[Index];
        Ar<<R.Family<<R.Generation<<R.Year<<R.Region<<R.Origin<<R.Living<<R.Meals;
        Ar<<R.Change<<R.Lesson;
        for (auto& Value:R.Name) Ar<<Value;
        for (auto& Value:R.Ranks) Ar<<Value;
        for (auto& Value:R.Skills) Ar<<Value;
        Ar<<R.Speed<<R.Sense<<R.Hearing;
        for (auto& Member:R.Lost) for (auto& Value:Member) Ar<<Value;
        if (Ar.IsError() || !R.Valid()) { Ar.SetError(); return; }
        if (Index)
        {
            const FCohort& Previous=Data[Index-1];
            if (R.Year<Previous.Year || R.Family<Previous.Family ||
                (R.Family==Previous.Family && R.Generation<=Previous.Generation))
            {
                Ar.SetError();
                return;
            }
        }
    }
    if (Ar.IsLoading())
    {
        Rows=MoveTemp(Incoming);
        Cursor=N-1;
        Reference=N ? FMath::Max(0,Cursor-1) : INDEX_NONE;
    }
}
