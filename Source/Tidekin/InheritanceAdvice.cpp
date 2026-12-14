#include "InheritanceAdvice.h"
#include "Chronicle.h"

FInheritanceAdvice FInheritanceAdvice::Suggest(const FLineage& F,const FChronicle& S)
{
    auto CanGrow=[&](int I) { return F.Eligible(I) && F.Ranks[I]<3; };
    // Immediate needs first, then what this heir has actually witnessed.
    bool Hurt=false;
    for (const auto& K:F.Kin) if (K.Alive() && K.Health<75) Hurt=true;
    if (Hurt && CanGrow(6))
        return {6,TEXT("A relative is hurt. Fruit could heal your family.")};
    if ((F.Chasing || S.Practice[3] || S.Resistance) && CanGrow(4))
        return {4,S.Practice[3] ? TEXT("Your heir saw a brace. Plates strengthen counters.") :
            TEXT("A hunter challenged you. Soften the next bite.")};
    if (F.Food<35 && CanGrow(1))
        return {1,FString::Printf(TEXT("Food fell to %.0f. Make each meal last longer."),F.Food)};
    if (F.Wet(F.Kin[F.Active].Pos) && CanGrow(7))
        return {7,TEXT("You are wading. Cross the shallows faster.")};
    if (S.NeedsCargo() && CanGrow(3))
        return {3,TEXT("Your project needs reeds. Carry them faster.")};
    if (CanGrow(8) && !F.Ranks[8])
        return {8,TEXT("You know all three calls. Listen for hunters.")};
    if ((F.Trail>=3 || F.Kin[F.Active].Pos.Size2D()>9100.) && CanGrow(5))
        return {5,TEXT("On a highland trek, keep your pace uphill.")};
    if (S.FarRun>=2 && CanGrow(0))
        return {0,FString::Printf(TEXT("You ran together for %.0f s. Gain speed."),S.FarRun)};
    if (S.Practice[1]>=2 && CanGrow(2))
        return {2,TEXT("Your heir watched you survey. Spot food farther out.")};
    if ((S.Memories & FChronicle::Find) && S.Brood==0 && CanGrow(2))
        return {2,FString::Printf(TEXT("%s found food with you. Spot fruit farther out."),S.Hatchling(F))};
    if (S.Practice[0]>=2 && CanGrow(1))
        return {1,TEXT("You shared several meals. Make each one last.")};

    // Late in a lineage only a few options may still be able to improve.
    static const TCHAR* const Reasons[]={
        TEXT("Reach the next refuge faster on foot."),
        TEXT("Stay away from the fruit groves for longer."),
        TEXT("Use Q to spot ripe fruit farther away."),
        TEXT("Deal more damage with each bite."),
        TEXT("Take less damage when a hunter catches you."),
        TEXT("Climb faster on your way to high ground."),
        TEXT("Help injured family recover by eating fruit."),
        TEXT("Keep moving when the tide covers your path."),
        TEXT("Hear approaching hunters from farther away.")};
    for (int I=0;I<F.TraitCount;++I)
        if (CanGrow(I)) return {I,Reasons[I]};
    return {INDEX_NONE,TEXT("All available traits are full. Press 0 to keep this body.")};
}

FInheritancePreview FInheritancePreview::Compare(const FLineage& F,int32 Pick,int32 Coat)
{
    check(Pick>=0 && Pick<F.TraitCount);
    const int Rank=F.Ranks[Pick], Next=FMath::Min(Rank+1,3), Step=Next-Rank;
    // Adult, level ground, no cargo. Compare both the proposed coat and body.
    // No assumption about the skill that the player might teach afterwards.
    FLineage Heir=F;
    Heir.Active=0;
    const float Power=Heir.BitePower(), Reach=Heir.BiteRange();
    Heir.Ranks[Pick]=Next;
    if (Coat==0 || (Coat==1 && (F.Patterns&1)) || (Coat==2 && (F.Patterns&2)))
        Heir.Coat=Coat;
    const float Before=F.Speed()*.01f, After=Heir.Speed()*.01f;
    const float Dry=Before*(1-.025f*F.Ranks[7]);
    const float NewDry=After*(1-.025f*Heir.Ranks[7]);
    auto DryPace=[&]() { return FString::Printf(TEXT("Dry walk    %.2f to %.2f m/s"),Dry,NewDry); };
    FInheritancePreview P;
    switch (Pick)
    {
    case 0:
        P.Gain=DryPace();
        P.Tradeoff=TEXT("A longer stride takes more food.");
        P.Hint=TEXT("Try sprinting to the opposite bank with Shift.");
        break;
    case 1:
        P.Gain=FString::Printf(TEXT("Meal duration    +%.0f%% while walking"),100.f*.18f*Step/(1+.18f*Rank));
        P.Tradeoff=DryPace();
        P.Hint=TEXT("Food duration compares bodies in the same coat.");
        break;
    case 2:
        P.Gain=FString::Printf(TEXT("Sight with Q    %.2f to %.2f m"),F.SenseRadius()*.01,Heir.SenseRadius()*.01);
        P.Tradeoff=TEXT("Wider vision increases thirst.");
        P.Hint=TEXT("Look for sunfruit and hunters ahead.");
        break;
    case 3:
        P.Gain=FString::Printf(TEXT("Bite power    %.0f to %.0f     /     Reach    %.0f to %.0f cm"),
            Power,Heir.BitePower(),Reach,Heir.BiteRange());
        P.Tradeoff=FString::Printf(TEXT("Breath per bite    %.0f to %.0f"),F.BiteCost(),Heir.BiteCost());
        P.Hint=TEXT("Thick hides absorb 20% of bite damage.");
        break;
    case 4:
        P.Gain=FString::Printf(TEXT("Bite protection    %d%% to %d%%"),15*Rank,15*Next);
        P.Tradeoff=DryPace();
        P.Hint=FString::Printf(TEXT("Timed counter damage    %d to %d"),18+Rank*5,18+Next*5);
        break;
    case 5:
        P.Gain=FString::Printf(TEXT("Dodge    %.2f to %.2f m"),2.05+.32*Rank,2.05+.32*Next);
        P.Tradeoff=TEXT("Climb faster, but drink more often.");
        P.Hint=FString::Printf(TEXT("Breath per dodge    %.0f to %.0f"),F.DodgeCost(),Heir.DodgeCost());
        break;
    case 6:
        P.Gain=FString::Printf(TEXT("Healing per fruit    %d to %d health"),8*Rank,8*Next);
        P.Tradeoff=TEXT("Making sap takes extra food.");
        P.Hint=TEXT("A meal heals every living family member.");
        break;
    case 7:
        P.Gain=FString::Printf(TEXT("Wading    %.2f to %.2f m/s"),Before*(.75+.14*Rank),After*(.75+.14*Next));
        P.Tradeoff=DryPace();
        P.Hint=TEXT("Head into the shallows to escape a hunter.");
        break;
    default:
        P.Gain=FString::Printf(TEXT("Hearing    %.1f to %.1f m"),F.Hearing()*.01,Heir.Hearing()*.01);
        P.Tradeoff=TEXT("Larger ears increase hunger.");
        P.Hint=TEXT("Listen for the direction of nearby footsteps.");
        break;
    }
    if (!F.Eligible(Pick))
        P.Hint=Pick==8 ? FString(TEXT("Unlock with Q near all three Sunskimmer flocks.")) :
            FString::Printf(TEXT("Unlock with Q on dry land in %s."),F.RegionName(Pick-5));
    else if (!Step)
    {
        P.Gain=TEXT("Fully evolved");
        P.Tradeoff=TEXT("This choice keeps your current body.");
        P.Hint=TEXT("You can still pass on a coat or teach a skill.");
    }
    return P;
}
