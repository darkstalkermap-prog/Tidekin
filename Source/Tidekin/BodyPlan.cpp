#include "BodyPlan.h"
#include "Lineage.h"

FBodyPlan::FBodyPlan(const int32* R)
{
    static_assert(FLineage::TraitCount==9);
    for (int I=0;I<FLineage::TraitCount;++I)
    {
        const int N=FMath::Clamp(R[I],0,3);
        Total+=N;
        Marks[Group(I)]+=N;
    }
    const int Most=FMath::Max3(Marks[0],Marks[1],Marks[2]);
    int Leaders=0;
    for (int I=0;I<3;++I)
        if (Marks[I]==Most) { Kind=EKind(I); ++Leaders; }
    if (Leaders!=1) Kind=Mixed;

    // Mixed families keep the organs they earned. When the third rank
    // arrives, a dominant system blossoms or several develop together.
    auto Develop=[&](EKind Branch,float Affinity)
    {
        if (!Marks[Branch]) return .015f;
        const float Base=Marks[Branch]==1 ? .42f : Marks[Branch]==2 ? .71f : .92f;
        const float Growth=Full() ? Kind==Branch ? .24f : Kind==Mixed ? .16f : 0.f : 0.f;
        return FMath::Min(1.f,Base+Growth+Affinity);
    };
    Sail=Develop(Wind,R[0]*.035f+R[5]*.05f);
    Ram=Develop(Stone,R[3]*.064f);
    Shield=Develop(Stone,R[4]*.068f);
    Gill=Develop(Tide,R[8]*.055f);
    Web=Marks[Tide] ? FMath::Min(1.f,.42f+.19f*R[7]+.10f*Marks[Tide]+(Full()?.1f:0.f)) : .015f;
    Legs=1.f+.145f*R[0]+.015f*R[5];
    Depth=1.f+.048f*R[1];
    Width=1.f+.034f*R[2]+.043f*R[1]+.018f*R[4];
}

FBodyPlan FBodyPlan::Forecast(const int32* Ranks,int32 Pick,bool Future)
{
    int32 Model[FLineage::TraitCount];
    FMemory::Memcpy(Model,Ranks,sizeof(Model));
    if (Pick>=0 && Pick<FLineage::TraitCount)
        Model[Pick]=Future ? 3 : FMath::Min(3,Model[Pick]+1);
    return FBodyPlan(Model);
}

const TCHAR* FBodyPlan::Name() const
{
    if (!Total) return TEXT("Reedrunner");
    return Kind==Wind ? TEXT("Skysail") : Kind==Stone ? TEXT("Crownback") :
        Kind==Tide ? TEXT("Tidefin") : TEXT("Prismcrest");
}
const TCHAR* FBodyPlan::Skill() const
{
    return Kind==Wind ? TEXT("Tailwind") : Kind==Stone ? TEXT("Bellow") :
        Kind==Tide ? TEXT("Spring song") : TEXT("Veil");
}
const TCHAR* FBodyPlan::Effect() const
{
    return Kind==Wind ? TEXT("Run 35% faster for 4 s. Sprint without tiring.") :
        Kind==Stone ? TEXT("Stun hunters within 9 m for 4 s.") :
        Kind==Tide ? TEXT("Refill water. Hide your scent for 6 s.") :
        TEXT("Hide your scent and sprint freely for 4 s.");
}
const TCHAR* FBodyPlan::Change(int32 Trait)
{
    static const TCHAR* Names[]={
        TEXT("Longer limbs and swept sails"), TEXT("Deeper ribs and a plated mantle"),
        TEXT("A wider skull and raised sails"), TEXT("A broader jaw and curled horns"),
        TEXT("Layered shoulder armor and tall spines"), TEXT("Longer hocks and swept sails"),
        TEXT("Gill fronds and a wider tail"), TEXT("Webbed feet and a wider paddle"),
        TEXT("Large ear fans and sensory fronds")};
    return Trait>=0 && Trait<FLineage::TraitCount ? Names[Trait] : TEXT("Family form retained");
}

bool FLineage::Awaken()
{
    if (Ended || Draft || Paused || !Kin[Active].Alive()) return false;
    const FBodyPlan Body(Ranks);
    if (!Body.Full()) { Say(TEXT("Inherit three trait ranks to discover a new ability")); return false; }
    if (PowerRest>0) { Say(FString::Printf(TEXT("%s ready in %d s"),Body.Skill(),FMath::CeilToInt(PowerRest))); return false; }
    if (Body.Kind==FBodyPlan::Stone)
    {
        int Stunned=0;
        for (int I=0;I<Enemies;++I)
        {
            auto& A=State[I];
            if (!Enemy(I).Alive() || A.Flee>0 || FVector::DistSquared2D(Enemy(I).Pos,Kin[Active].Pos)>900.*900.) continue;
            ++Stunned;
            A.Stun=4; A.Windup=0; A.Feeding=0; A.Hunting=false;
            A.Impact=.4f;
        }
        if (!Stunned) { Say(TEXT("Bellow    /    Wait for a hunter within 9 m")); return false; }
        Say(FString::Printf(TEXT("Bellow    /    %d stunned for 4 seconds"),Stunned));
    }
    else Say(FString::Printf(TEXT("%s    /    %s"),Body.Skill(),Body.Effect()));
    Power=Body.Kind==FBodyPlan::Tide ? 6.f : 4.f;
    PowerRest=24.f;
    if (Body.Kind==FBodyPlan::Tide) Water=100;
    if (Body.Kind==FBodyPlan::Tide || Body.Kind==FBodyPlan::Mixed)
        Grace=FMath::Max(Grace,Power);
    return true;
}

