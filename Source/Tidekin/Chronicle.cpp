#include "Chronicle.h"
#include "BodyPlan.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"
#include "Misc/FileHelper.h"
#include "HAL/FileManager.h"

int32 FChronicle::Total() const
{
    int N=0;
    for (int P:Population) N+=P;
    return N;
}

int32 FChronicle::Sector(const FVector& P) const
{
    return FMath::FloorToInt((P.Rotation().Yaw+382.5)/45.)%8;
}

int32 FChronicle::Seen() const
{
    return FMath::CountBits(uint32(Known));
}

FString FChronicle::Stage() const
{
    if (Won) return Shelters ? TEXT("Tidekeepers") : Stars.Complete() ? TEXT("The Long Tide") : TEXT("First orbit");
    if (Level>=3) return TEXT("Civilization");
    if (Level>0) return TEXT("Tribe");
    return TEXT("Creature");
}

int32 FChronicle::NeedFood() const
{
    return FMath::Max(1,Level+2-(Choice==1 ? 1 : 0));
}
int32 FChronicle::NeedFindings() const
{
    return FMath::Max(1,Level+1-(Choice==2 ? 1 : 0));
}

FString FChronicle::Goal(const FLineage& F) const
{
    if (!F.Kin[2].Alive())
        return FString::Printf(TEXT("E    Gather %d more fruit to hatch an heir    /    F at a cradle"),2-F.Nest);
    if (F.Plants.IsValidIndex(F.Guiding))
    {
        if (F.CanShareFind(F.Guiding)) return (Memories&Find || Rallies==3) ?
            FString::Printf(TEXT("E    Share the fruit %s found"),Hatchling(F)) :
            FString::Printf(TEXT("E    Share the fruit %s found    /    Earn a rally call"),Hatchling(F));
        if (F.Nearby()==F.Guiding) return FString::Printf(TEXT("Wait for %s to join you at the fruit"),Hatchling(F));
        return FString::Printf(TEXT("Follow %s    /    %.1f m to the fruit"),Hatchling(F),
            FVector::Dist2D(F.Kin[F.Active].Pos,F.Plants[F.Guiding].Pos)*.01);
    }
    if (Won && Stars.Complete())
    {
        if (!F.Patterns) return TEXT("T    Track Dawn Spires or Moonwood    /    Q at the flower");
        if (!Shelters) return TEXT("B    Lead your heir to safety before the Long Tide");
        if (Protected!=3) return TEXT("B    Race again    /    Call with Q to save both banks");
        if (Shelters!=3 && F.Patterns!=3) return FString::Printf(TEXT("T    Scout %s for a second escape route"),F.RegionName(F.Patterns==1 ? 4 : 3));
        return TEXT("B    Run the crossing again    /    O    Fly    /    C    Council");
    }
    if (Won) return FString::Printf(TEXT("O    Chart four worlds to predict the flood    /    %d of 4"),Stars.Count());
    if (Level==0)
    {
        if (F.Mature()) return FString::Printf(TEXT("G    Choose what %s will inherit    /    Ready to lead"),Hatchling(F));
        if (F.Generation>=2 && !F.Patterns)
            return F.Trail==3 || F.Trail==4 ?
                FString::Printf(TEXT("Lead %s to %s    /    Q at the flower to grow up"),Hatchling(F),F.RegionName(F.Trail)) :
                TEXT("T    Choose Dawn Spires or Moonwood    /    Find a flood refuge");
        if (F.Generation>=3 && !Nests[0] && !Nests[1] && Stock>=2)
            return TEXT("M    Find a nest    /    F    Weave a cradle or share fruit to grow");
        if (F.Nearby()!=INDEX_NONE)
            return FString::Printf(TEXT("E    Share this fruit with %s    /    Growth %d of 3"),Hatchling(F),F.Meals);
        if (F.Active!=2 && !F.Trail && !(Memories&Find))
            return FString::Printf(TEXT("Q    Ask %s to find fruit    /    E    Share orange fruit"),Hatchling(F));
        return FString::Printf(TEXT("Walk to orange fruit    /    E    Feed %s    %d of 3    /    Q    Sense"),Hatchling(F),F.Meals);
    }
    if (Level==4 && !F.Patterns) return TEXT("T    Track Dawn Spires or Moonwood    /    Q at the flower before launch");
    if (HelpAvailable(F)) return TEXT("J then B    Send a crew for 2 timber    /    B    Carry reeds yourself");
    if (NeedsCargo())
    {
        if (!F.Carrying) return TEXT("B    Gather a reed bundle    /    M    Map    /    Q    Track");
        const TCHAR* Site[]={TEXT(""),TEXT("West tower"),TEXT("East workshop"),TEXT("Observatory")};
        return FString::Printf(TEXT("B    Deliver to %s    /    Q    Track"),Site[Level]);
    }
    if (Level==4) return TEXT("J    Launch the survey to predict the Long Tide");
    const TCHAR* Works[]={TEXT(""),TEXT("Tide towers"),TEXT("Workshops"),TEXT("Observatory")};
    if (Stock<NeedFood())
        return FString::Printf(TEXT("%s    /    E    Gather sunfruit    %d of %d"),Works[Level],Stock,NeedFood());
    if (Findings<NeedFindings())
        return FString::Printf(TEXT("%s    /    Q    Survey different banks    %d of %d"),Works[Level],Findings,NeedFindings());
    return FString::Printf(TEXT("%s ready    /    J    Open family record"),Works[Level]);
}

void FChronicle::ApplyOrigin(FLineage& F,int32 Selection)
{
    Origin=Selection;
    F.Membrane=Selection==1;
    F.Eyespot=Selection==2;
    Page=EChapter::Shore;
    Tree.Record(F,*this);
    F.Say(Selection==1 ? TEXT("Your membrane holds water longer") : TEXT("Your eyespot widened your sensory range"));
}

void FChronicle::Survey(FLineage& F)
{
    const FVector P=F.Kin[F.Active].Pos;
    int Region=F.Region(P);
    if (!(F.Discovered&(1<<Region)))
    {
        F.Discovered |= (1<<Region);
        F.LastRegion=Region;
        if (Region>=5)
        {
            if (!F.Trail) F.Trail=Region;
            F.Say(FString::Printf(TEXT("%s   /   T    Track a new family skill"),F.RegionName(Region)));
        }
        else if (Region>=3)
        {
            if (!F.Trail) F.Trail=Region;
            F.Say(FString::Printf(TEXT("%s    /    %s"),F.RegionName(Region),F.Trail==Region ?
                TEXT("Follow the trail to a Veilwing bloom") : TEXT("T to change your trail")));
        }
        else F.Say(FString::Printf(TEXT("%s surveyed   /   %s unlocked"),F.RegionName(Region),F.TraitName(Region+5)));
        F.NoticeTime=4;
    }
    if (F.Wet(P,-50)) { if (F.NoticeTime<=3.1f) F.Say(TEXT("Leave the pool to survey a bank")); return; }
    const int Mask=1<<Sector(P);
    if (Known&Mask)
    {
        if (F.NoticeTime<=3.1f && Level>0 && Level<4 && Findings<NeedFindings())
            F.Say(TEXT("Bank already surveyed    /    Follow the shore to a new bank"));
        return;
    }
    Known|=Mask;
    ++Findings;
    if (F.Kin[2].Alive() && FVector::Dist(P,F.Kin[2].Pos)<F.SenseRadius())
        Practice[1]=FMath::Min(3,Practice[1]+1);
    if (F.NoticeTime<=3.1f) F.Say(FString::Printf(TEXT("Shore surveyed    /    %d of 8 banks known"),Seen()));
}

void FChronicle::Forage(FLineage& F,int32 Index)
{
    Stock=FMath::Min(24,Stock+(Shelters&1 ? 2 : 1));
    if (F.Kin[2].Alive() && FVector::Dist(F.Kin[2].Pos,F.Kin[F.Active].Pos)<=520)
        Practice[0]=FMath::Min(3,Practice[0]+1);
    if (F.Plants.IsValidIndex(Index))
    {
        const int Grazers=Population[Sector(F.Plants[Index].Pos)];
        F.Plants[Index].Cooldown=FMath::Clamp(31.f+Grazers*.045f+(Climate==2?12.f:0.f)-3.f*Arts[0],20.f,70.f);
    }
}

// Recompute before the first encounter after loading or changing generations as well.
static float HunterSight(const FChronicle& Story,const FLineage& F)
{
    const float Hour=Story.DayTime(F);
    return (F.Coat==2 ? .78f : 1.f)*(Story.Climate==1 ? .84f : 1.f)*((Hour>=110 && Hour<250) ? 1.15f : 1.f);
}

void FChronicle::Tick(FLineage& F, float Dt, bool Sprint, float BeforeBreath)
{
    const FVector P=F.Kin[F.Active].Pos;
    // Moonwood teaches a longer recovery stride, including during later runs.
    if (Shelters&2 && F.Breath>BeforeBreath)
        F.Breath=FMath::Min(100.f,BeforeBreath+(F.Breath-BeforeBreath)*1.25f);
    RallyRest=FMath::Max(0.f,RallyRest-Dt);
    if (Run.Active())
    {
        F.DetectionScale=HunterSight(*this,F);
        return;
    }
    CoastEvents(F,Dt);
    if (Level>0 && !F.Ended) Council.Tick(F,*this,Dt);
    F.DetectionScale=HunterSight(*this,F);
    const bool Strange=P.Size()>1900 && !(Known & (1<<Sector(P)));
    Unknown=FMath::FInterpTo(Unknown,Strange?1.f:0.f,Dt,2.f);
    if (Sprint && F.Kin[F.Active].Pace>350 && F.Kin[2].Alive() && FVector::Dist(P,F.Kin[2].Pos)<650)
    {
        FarRun+=Dt;
        Practice[2]=FMath::Min(3,FMath::FloorToInt(FarRun/2.f));
    }
    if (F.Breath>BeforeBreath) F.Breath=FMath::Min(100.f,BeforeBreath+(F.Breath-BeforeBreath)*(1+.12f*Arts[2]-.24f*Unknown));
    for (float& Lock:RestLock) Lock=FMath::Max(0.f,Lock-Dt);
    if (Climate==1 && !F.Chasing) F.Water=FMath::Min(100.f,F.Water+Dt*.32f);
    if (!F.Kin[2].Alive())
    {
        for (int& A:Practice) A=0;
        FarRun=0;
    }
    if (Climate==2) F.Water=FMath::Max(0.f,F.Water-.14f*Dt);
    if (Level>=1 && P.Size()>2100 && F.Food>20)
    {
        HungerTime+=Dt;
        if (HungerTime>=50) { HungerTime=0; Stock=FMath::Min(24,Stock+1); F.Say(TEXT("The camp harvested another fruit")); }
    }
}

void FChronicle::EvolvePatches(int32 Gen)
{
    PreviousPopulation=Total();
    Climate=(Climate+1)%4;
    for (int Step=0;Step<8;++Step)
    {
        int Migrants[8]={};
        for (int i=0;i<8;++i)
        {
            const int Capacity=230+((i+Gen)*47)%160+(Climate==1 ? 65 : Climate==2 ? -110 : 0);
            const int Shortage=FMath::Max(0,Population[i]-Capacity);
            const int Move=Shortage/8;
            Migrants[(i+1)%8]+=Move;
            Population[i]=FMath::Max(8,Population[i]+(Capacity-Population[i])/12-Move);
        }
        for (int i=0;i<8;++i) Population[i]+=Migrants[i];
    }
    // The scarcer phenotype is affected more by losing the same number of adults.
    LastWary=Wary;
    const float BoldSurvival=FMath::Max(.1f,1.f-LostBold/FMath::Max(1.f,FLineage::HerdSize*(1-Wary*.01f)));
    const float WarySurvival=FMath::Max(.1f,1.f-LostWary/FMath::Max(1.f,FLineage::HerdSize*Wary*.01f));
    const float Next=100*Wary*WarySurvival/(Wary*WarySurvival+(100-Wary)*BoldSurvival);
    const int Bias=Climate==2 ? 5 : Climate==1 ? -2 : 2;
    Wary=FMath::Clamp(Wary+FMath::Clamp(FMath::RoundToInt(Next)-Wary+Bias,-15,15),5,95);
    EvolveStalkers();
    LostBold=LostWary=0;
}

int32 FChronicle::LeapLength(int32 Knowledge) const
{
    int Sum=0;
    for (int A:Arts) Sum+=A;
    if (Knowledge>=0 && Knowledge<4 && Arts[Knowledge]<3 && Practice[Knowledge]>=2) ++Sum;
    return FMath::Min(750+250*Sum,2000);
}

void FChronicle::Advance(FLineage& F,int32 Knowledge,bool Defer)
{
    if (!F.Draft || !F.Mature() || (Trait!=F.KeepForm && !F.Eligible(Trait))) return;
    Tree.Record(F,*this);
    const bool Jump=MayLeap(F) && !Defer;
    YearsSkipped=Jump ? LeapLength(Knowledge) : 3;
    if (Knowledge<0 || Knowledge>=4 || Practice[Knowledge]<2) Knowledge=-1;
    if (Knowledge>=0)
        Arts[Knowledge]=FMath::Min(3,Arts[Knowledge]+1);
    for (int i=7;i>0;--i) Log[i]=Log[i-1];
    Log[0]=10*(1+(Trait==F.KeepForm ? F.TraitCount : Trait))+(Knowledge+1);
    for (int& V:Practice) V=0;
    FarRun=0;
    if (PendingCoat>=0 && PendingCoat<=2 && (PendingCoat==0 || (F.Patterns&(1<<(PendingCoat-1)))))
        F.Coat=PendingCoat;
    PendingCoat=-1;
    F.Commit(Trait);
    Memories=0; RallyRest=0;
    F.LearnedSight=Arts[1]; F.LearnedGuard=Arts[3];
    if (Jump) Level=FMath::Max(1,Level);
    Year+=YearsSkipped;
    EvolvePatches(F.Generation);
    F.PredatorForm=PredatorForm;
    F.WaryPercent=Wary;
    F.WildFear=400+Wary*3;
    F.HuntRange=990+Wary*2;
    F.DetectionScale=HunterSight(*this,F);
    if (!Council.Output().Schools) Known=Findings=0;
    Tree.Record(F,*this);
    Page=EChapter::Leap;
}

bool FChronicle::Build(FLineage& F,int32 Route)
{
    if (Level==0 || Won || F.Ended) return false;
    if (Level==4)
    {
        if (!F.Patterns) return false;
        Flight=0;
        Page=EChapter::Launch;
        return true;
    }
    if (!Delivered || Stock<NeedFood() || Findings<NeedFindings()) return false;
    if (Level==1 && Route!=1 && Route!=2) return false;
    Delivered=0;
    Stock-=NeedFood();
    Known=Findings=0;
    if (Level==1) Choice=Route;
    ++Level;
    Year+=Level*105;
    EvolvePatches(F.Generation);
    F.PredatorForm=PredatorForm;
    F.WaryPercent=Wary;
    F.WildFear=400+Wary*3;
    F.HuntRange=990+Wary*2;
    F.DetectionScale=HunterSight(*this,F);
    F.Say(Level==2 ? (Choice==1 ? TEXT("Shared harvest    /    Your people make each fruit go further") : TEXT("Second call    /    Fewer surveys needed")) : Level==3 ?
          TEXT("Your first industrial district is gathering power") : TEXT("Your observatory is ready for launch"));
    Page=EChapter::Shore;
    return true;
}

void FChronicle::NewKin(FLineage& F)
{
    Tree.Record(F,*this);
    ++Colonies;
    Brood=0;
    Memories=Rallies=0; RallyRest=0;
    const int32 Trials=Style.Trials;
    const FWindLog Flights=Style.Flights;
    Style=FAtelier{};
    Style.Trials=Trials;
    Style.Flights=Flights;
    LastCrest=-1;
    Delivered=0;
    for (float& C:ReedCooldown) C=0;
    F=FLineage();
    RestLock[0]=RestLock[1]=0;
    LostBold=LostWary=0;
    int Best=0;
    for (int i=1;i<8;++i) if (Population[i]>Population[Best]) Best=i;
    Population[Best]-=3;
    Population[Best]=FMath::Max(1,Population[Best]);
    F.Ranks[Best%3]=1;
    F.PredatorForm=PredatorForm;
    F.WaryPercent=Wary;
    F.WildFear=400+Wary*3;
    F.HuntRange=990+Wary*2;
    F.DetectionScale=HunterSight(*this,F);
    for (int& V:Practice) V=0;
    for (int& V:Arts) V=0;
    for (int& V:Log) V=0;
    Known=Findings=Stock=Origin=0;
    FarRun=Unknown=HungerTime=0;
    Page=EChapter::Shore;
    Tree.Record(F,*this);
    F.Say(TEXT("Another Reedrunner family inherits the basin"));
}

// Versioned snapshot with fixed array sizes for the authored basin.
void FChronicle::Pack(FArchive& Ar,FLineage& F,bool Legacy)
{
    auto Runner=[&](FRunner& R) { Ar<<R.Pos<<R.Heading<<R.Health<<R.Pace<<R.Stride; };
    for (FRunner& R:F.Kin) Runner(R);
    Runner(F.Hunter);
    for (int i=0;i<(Legacy?8:16);++i) { Runner(F.Herd[i]); Ar<<F.Grazing[i]; }
    Ar<<F.WildFear;
    for (int i=0;i<(Legacy ? 27 : F.CoastPlants);++i) Ar<<F.Plants[i].Cooldown;
    Ar<<F.Active<<F.Generation<<F.Meals<<F.Nest<<F.Time<<F.Food<<F.Water<<F.Breath<<F.Grace<<F.Chasing<<F.Ended;
    for (int i=0;i<(Legacy ? 3 : 8);++i) Ar<<F.Ranks[i];
    Ar<<Level<<Year<<YearsSkipped<<Origin<<Colonies<<Stock<<Findings<<Known<<Choice<<Climate<<Wary<<Won;
    for (int i=0;i<3;i++) Ar<<Practice[i];
    for (int i=0;i<3;i++) Ar<<Arts[i];
    for (int& V:Log) Ar<<V;
    for (int& V:Population) Ar<<V;
    Ar<<FarRun<<HungerTime<<PreviousPopulation<<F.HuntRange;
    if (!Legacy)
    {
        for (int i=0;i<2;++i) Runner(F.Outliers[i]);
        Ar<<F.Discovered<<F.Repelled<<F.Counters<<F.Defenses;
        for (int i=0;i<3;++i) { auto& A=F.State[i]; Ar<<A.Flee<<A.Recovery<<A.Stun; }
    }
    if (Ar.IsLoading())
    {
        LastWary=F.WaryPercent=Wary;
        F.PredatorForm=PredatorForm;
        F.LearnedSight=Arts[1]; F.Membrane=Origin==1; F.Eyespot=Origin==2;
        Page=EChapter::Shore;
    }
}

void FChronicle::PackJourney(FArchive& Ar,FLineage& F)
{
    Style.Pack(Ar);
    Council.Pack(Ar);
    Stars.Pack(Ar);
    Ar<<F.RidgeLore;
    for (int I=F.HighlandPlants;I<F.PlantCount;++I)
    {
        float& Rest=F.Plants[I].Cooldown;
        Ar<<Rest;
        if (!FMath::IsFinite(Rest) || Rest>70.f) Ar.SetError();
    }
    if (!Style.Valid() || !Council.Valid() || !Stars.Valid() ||
        F.RidgeLore<0 || F.RidgeLore>3 || (!Won && Stars.Scans)) Ar.SetError();
}

static FString SlotPath(const FString& Slot)
{
    return FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
}
bool FChronicle::Save(FLineage& F,const FString& Slot)
{
    if (F.Escort || Run.Active() || Page==EChapter::Title || Page==EChapter::Cell || Page==EChapter::Origin) return false;
    TArray<uint8> Bytes;
    FMemoryWriter Out(Bytes);
    Tree.Record(F,*this);
    uint32 Version=0x544B0011;
    Out<<Version;
    Pack(Out,F);
    PackCoast(Out,F);
    PackEvents(Out,F);
    PackFrontier(Out,F);
    PackJourney(Out,F);
    PackTide(Out);
    PackFamily(Out);
    Out<<Style.Trials<<F.Power<<F.PowerRest;
    Style.Flights.Pack(Out);
    uint8 Gold=Style.Sunwing;
    Out<<Gold;
    Herd.Pack(Out);
    Reef.Pack(Out);
    Canopy.Pack(Out);
    Grove.Pack(Out);
    if (FMath::Max(BestTime[0],BestTime[1])>70+2*Style.Flights.Count()) return false;
    if (Out.IsError() || !Style.ValidAward()) return false;
    uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
    Out<<Check;
    FString Path=SlotPath(Slot);
    IFileManager::Get().MakeDirectory(*FPaths::GetPath(Path),true);
    if (!FFileHelper::SaveArrayToFile(Bytes,*(Path+TEXT(".tmp")))) return false;
    if (IFileManager::Get().FileExists(*Path))
        IFileManager::Get().Copy(*(Path+TEXT(".bak")),*Path);
    return IFileManager::Get().Move(*Path,*(Path+TEXT(".tmp")),true);
}
bool FChronicle::Load(FLineage& F,const FString& Slot)
{
    for (FString Path:{SlotPath(Slot),SlotPath(Slot)+TEXT(".bak")})
    {
        TArray<uint8> B;
        if (!IFileManager::Get().FileExists(*Path) || !FFileHelper::LoadFileToArray(B,*Path) || B.Num()<12) continue;
        uint32 Version=0,Check=0;
        FMemoryReader In(B);
        In<<Version;
        if (Version<0x544B0003 || Version>0x544B0011) continue;
        FChronicle S;
        FLineage Test;
        S.Pack(In,Test,Version==0x544B0003);
        if (Version>=0x544B0005) S.PackCoast(In,Test);
        if (Version>=0x544B0006) S.PackEvents(In,Test);
        if (Version>=0x544B0007) S.PackFrontier(In,Test);
        if (Version>=0x544B0008) S.PackJourney(In,Test);
        if (Version>=0x544B0009) S.PackTide(In);
        if (Version>=0x544B000A) S.PackFamily(In);
        if (Version>=0x544B000B) In<<S.Style.Trials;
        if (Version>=0x544B000C) In<<Test.Power<<Test.PowerRest;
        if (Version>=0x544B000D)
        {
            S.Style.Flights.Pack(In);
            uint8 Gold=0;
            In<<Gold;
            if (Gold>1) continue;
            S.Style.Sunwing=(Gold==1);
        }
        if (Version>=0x544B000E) S.Herd.Pack(In);
        if (Version>=0x544B000F) S.Reef.Pack(In);
        if (Version>=0x544B0010) S.Canopy.Pack(In);
        if (Version>=0x544B0011) S.Grove.Pack(In);
        if (FMath::Max(S.BestTime[0],S.BestTime[1])>70+2*S.Style.Flights.Count()) continue;
        if (!S.Style.ValidAward() || !FMath::IsFinite(Test.Power) || !FMath::IsFinite(Test.PowerRest) ||
            Test.Power<0 || Test.Power>6 || Test.PowerRest<Test.Power || Test.PowerRest>24) continue;
        bool ValidRanks=true;
        for (int Rank:Test.Ranks) if (Rank<0 || Rank>3) ValidRanks=false;
        if (!ValidRanks || (Test.PowerRest>0 && !FBodyPlan(Test.Ranks).Full())) continue;
        In<<Check;
        if (!In.IsError() && In.AtEnd() && Check==FCrc::MemCrc32(B.GetData(),B.Num()-4)
            && Test.Active>=0 && Test.Active<3 && S.Level>=0 && S.Level<=4 && S.Climate>=0 && S.Climate<4
            && S.Nests[0]>=0 && S.Nests[0]<=3 && S.Nests[1]>=0 && S.Nests[1]<=3)
        {
            Test.Tide=FLineage::TideAt(Test.Time);
            Test.DetectionScale=HunterSight(S,Test);
            if (Version<0x544B0006 && Test.TidePhase()>=62) S.LastCrest=FMath::FloorToInt(Test.Time/120.f);
            S.Tree.Record(Test,S);
            *this=S; F=Test; return true;
        }
    }
    return false;
}



