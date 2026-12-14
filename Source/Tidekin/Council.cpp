#include "Council.h"
#include "Chronicle.h"
#include "GameFramework/PlayerController.h"
#include "Serialization/Archive.h"

FVector FCouncil::Cabin(int32 Site)
{
    // Same order as the homes in Settlements.cpp. West 1..3, then East 1..3.
    static const FVector Homes[]={{-2040,-1900,0},{-2790,-1040,0},{-2760,-2210,0},
        {1380,2350,0},{2200,1550,0},{2030,2480,0}};
    return Homes[Site];
}

float FCouncil::Size(int32 Site)
{
    static constexpr float Sizes[]={.94f,1.1f,.81f,1.13f,.97f,.87f};
    return Sizes[Site];
}

int32 FCouncil::Crews(int32 Level) const
{
    return Level<=0 ? 0 : FMath::Min(6,2+FMath::Min(Level,3)+int32(Allied));
}

bool FCouncil::Build(int32 Site,int32 Kind,int32 Level)
{
    if (Level<1 || Site<0 || Site>=Count || Kind<1 || Kind>3) return false;
    if (Sites[Site]==Kind) { Notice=TEXT("Already built here. Use Space to change the crew."); return false; }
    if (Timber<2) { Notice=TEXT("Need 2 timber. Gather driftwood each shift on shore."); return false; }
    Timber-=2;
    Sites[Site]=Kind;
    if (FMath::CountBits(uint32(Staff))<Crews(Level)) Staff|=1<<Site;
    Notice=(Staff&(1<<Site)) ? TEXT("Built and staffed. Return to shore to work.") :
        TEXT("Built. Move a crew here with Space to begin work.");
    return true;
}

bool FCouncil::Assign(int32 Site,int32 Level)
{
    if (Level<1 || Site<0 || Site>=Count) return false;
    if (!Sites[Site]) { Notice=TEXT("Choose a building first."); return false; }
    if (!(Staff&(1<<Site)) && FMath::CountBits(uint32(Staff))>=Crews(Level))
    {
        Notice=TEXT("No idle crews. Release one at another house.");
        return false;
    }
    Staff^=1<<Site;
    Notice=(Staff&(1<<Site)) ? TEXT("Crew assigned.") : TEXT("Crew released. Choose another house to assign them.");
    return true;
}

bool FCouncil::SendGift(FChronicle& S)
{
    if (S.Level<1 || Favor>=3) { Notice=TEXT("The Delta clan already trusts you."); return false; }
    if (S.Stock<2) { Notice=TEXT("Need 2 stored fruit. Gather or grow more on shore."); return false; }
    S.Stock-=2;
    ++Favor;
    Notice=Favor==1 ? TEXT("Delta scouts accept the gift and offer trade.") :
        Favor==2 ? TEXT("Their speaker visits the western huts.") :
        TEXT("Full trust. Work all trades across both banks for a shift.");
    return true;
}

bool FCouncil::Barter(FChronicle& S)
{
    if (S.Level<1 || !Favor) { Notice=TEXT("Send a gift to open trade."); return false; }
    if (Timber<2) { Notice=TEXT("The Delta clan needs 2 timber."); return false; }
    if (S.Stock>20) { Notice=TEXT("Leave room for 4 fruit in the stores."); return false; }
    if (!Allied) --Favor;
    Timber-=2;
    S.Stock+=4;
    Notice=Allied ? TEXT("Allied rafts deliver 4 fruit.") : TEXT("The clan lends 4 fruit. You spend one favor.");
    return true;
}

FCouncil::FOutput FCouncil::Output() const
{
    FOutput Yield;
    for (int I=0;I<Count;++I)
    {
        const int Job=Sites[I];
        if (!Job) continue;
        Yield.Wood=FMath::Max(1,Yield.Wood); // One communal driftwood, even with idle crews.
        if (!(Staff&(1<<I))) continue;
        Yield.Kinds|=1<<(Job-1);
        Yield.Banks|=I<3 ? 1 : 2;
        if (Job==1) Yield.Fruit+=I<3 ? 2 : 1;
        if (Job==2) Yield.Wood+=I>=3 ? 2 : 1;
        if (Job==3) ++Yield.Schools;
    }
    return Yield;
}

void FCouncil::Tick(FLineage& F,FChronicle& S,float Dt)
{
    if (S.Level<1 || S.Page!=EChapter::Shore || F.Ended || F.Paused || F.Draft ||
        !FMath::IsFinite(Dt) || Dt<=0) return;
    const FOutput Y=Output();
    if (!Y.Wood) return;
    // Advance only on shore. Bound a bad frame without skipping normal multi-shift updates.
    Elapsed+=FMath::Min(Dt,600.f);
    while (Elapsed>=Shift)
    {
        Elapsed-=Shift;
        Timber=FMath::Min(24,Timber+Y.Wood);
        S.Stock=FMath::Min(24,S.Stock+Y.Fruit);
        // Student surveys count as real mapped banks, but never teach a juvenile
        // by proxy or grant the region-specific traits acquired in person.
        for (int I=0;I<Count;++I)
        {
            if (Sites[I]!=3 || !(Staff&(1<<I))) continue;
            const int First=S.Sector(Cabin(I));
            for (int D=0;D<8;++D)
            {
                const int Mask=1<<((First+D)%8);
                if (S.Known&Mask) continue;
                S.Known|=Mask;
                ++S.Findings;
                break;
            }
        }
        if (!Allied && Favor==3 && Y.Linked())
        {
            Allied=true;
            F.Say(TEXT("Delta alliance    /    A new crew and supplies each shift"));
            F.NoticeTime=5;
        }
        if (Allied)
        {
            F.Food=FMath::Min(100.f,F.Food+8.f);
            F.Water=FMath::Min(100.f,F.Water+8.f);
        }
    }
}

bool FCouncil::Input(APlayerController& PC,FLineage&,FChronicle& S,float)
{
    auto Key=[&](FKey K){return PC.WasInputKeyJustPressed(K);};
    if (Key(EKeys::P) || Key(EKeys::C)) { Notice.Reset(); return true; }
    const int Step=int(Key(EKeys::Right) || Key(EKeys::D))-int(Key(EKeys::Left) || Key(EKeys::A));
    if (Step) { Selected=(Selected+Count+Step)%Count; Notice.Reset(); }
    const int Kind=Key(EKeys::One)?1:Key(EKeys::Two)?2:Key(EKeys::Three)?3:0;
    if (Kind) Build(Selected,Kind,S.Level);
    else if (Key(EKeys::SpaceBar)) Assign(Selected,S.Level);
    else if (Key(EKeys::G)) SendGift(S);
    else if (Key(EKeys::T)) Barter(S);
    return false;
}

void FCouncil::Pack(FArchive& Ar)
{
    for (int32& Home:Sites) Ar<<Home;
    Ar<<Staff<<Timber<<Favor<<Allied<<Elapsed;
    if (!Valid()) Ar.SetError();
    if (Ar.IsLoading()) { Selected=0; Notice.Reset(); }
}

bool FCouncil::Valid() const
{
    if (Staff<0 || Staff>=64 || Timber<0 || Timber>24 || Favor<0 || Favor>3 ||
        (Allied && Favor!=3) || !FMath::IsFinite(Elapsed) || Elapsed<0 || Elapsed>=Shift) return false;
    for (int I=0;I<Count;++I)
        if (Sites[I]<0 || Sites[I]>3 || ((Staff&(1<<I)) && !Sites[I])) return false;
    return true;
}
