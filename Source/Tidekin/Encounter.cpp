#include "Lineage.h"
#include "BasinScenery.h"
#include "TidalWater.h"
#include "Terrain.h"

namespace
{
const FVector Homes[]={FVector::ZeroVector,FVector(0,6490,0),FVector(0,-6600,0),FVector(11000,0,0),FVector(-11000,0,0)};
}

int32 FLineage::Region(FVector P)
{
    if (P.Size2D()>=13500) return P.X>=0 ? 5 : 6;
    if (P.Size()>=9100) return P.X>=0 ? 3 : 4;
    if (P.Size()<4550) return 0;
    return P.Y>=0 ? 1 : 2;
}
const TCHAR* FLineage::RegionName(int32 I)
{
    if (I==5) return TEXT("Frostcap");
    if (I==6) return TEXT("Riverglow");
    return I==3 ? TEXT("Dawn Spires") : I==4 ? TEXT("Moonwood") : I==1 ? TEXT("Rustwood") : I==2 ? TEXT("Glass Fen") : TEXT("Silt Basin");
}
bool FLineage::WaterAt(FVector P,float Inset,float Surge)
{
    if (P.X<-15200 && Terrain::RiverDistance(P)<282.-Inset) return true;
    if (Surge>0.f) return FTidalWater::Contains(P,Surge,Inset);
    return P.Size()<800-Inset || FVector::Dist(P,Homes[2])<1050-Inset ||
        FVector::Dist(P,FVector(-2380,-6110,0))<420-Inset ||
        FVector::Dist(P,FVector(2460,-6850,0))<460-Inset;
}

const TCHAR* FLineage::TraitName(int32 I)
{
    const TCHAR* Names[]={TEXT("Long legs"),TEXT("Deep gut"),TEXT("Wide-set eyes"),TEXT("Broad jaws"),
        TEXT("Dorsal plates"),TEXT("Spring tendons"),TEXT("Sap glands"),TEXT("Webbed toes"),TEXT("Ear fans")};
    return I>=0 && I<TraitCount ? Names[I] : TEXT("Same form");
}

const TCHAR* FLineage::Price(int32 I)
{
    const TCHAR* Prices[]={TEXT("Faster stride, greater hunger"),TEXT("Food lasts longer, slower stride"),
        TEXT("Longer sense range, greater thirst"),TEXT("+10 bite damage, +2 breath cost"),
        TEXT("15% less injury, slower stride"),TEXT("Better uphill pace, longer dodge, greater thirst"),
        TEXT("Heal when feeding, greater hunger"),TEXT("Faster wading, slower on dry land"),TEXT("Hear danger sooner, greater hunger")};
    return Prices[I];
}
bool FLineage::Eligible(int32 I) const
{
    if (I==8) return Calls==7;
    return I>=0 && I<TraitCount && (I<6 || (Discovered & (1<<(I-5))));
}

int32 FLineage::HuntersKilled() const
{
    int32 Count=0;
    for (int I=0;I<Enemies;++I) if (!Enemy(I).Alive()) ++Count;
    return Count;
}

void FLineage::RenewHunters()
{
    // A new generation gives empty territories to newcomers. Approach from
    // the far side of each territory, away from the newly grown heir.
    for (int I=0;I<Enemies;++I)
    {
        FRunner& H=Enemy(I);
        State[I]=FStalker{};
        if (!H.Alive() || I==0)
        {
            H=FRunner{};
            const FVector Away=(Homes[I]-Kin[0].Pos).GetSafeNormal(.001,FVector::ForwardVector);
            H.Pos=BasinScenery::Resolve(Homes[I]+Away*(I==0 ? 2900. : 1800.),88.);
            H.Heading=(-Away).Rotation().Yaw;
        }
        H.Health=100;
    }
}

int32 FLineage::NearestThreat(float Range) const
{
    int32 Found=-1;
    for (int i=0;i<Enemies;++i)
    {
        if (!Enemy(i).Alive()) continue;
        float Gap=FVector::Dist(Enemy(i).Pos,Kin[Active].Pos);
        if (State[i].Flee<=0 && Gap<Range) { Found=i; Range=Gap; }
    }
    return Found;
}

bool FLineage::Strike()
{
    if (Paused || Draft || Ended || Swing>0 || AttackRest>0 || Dodge>0 || Breath<BiteCost()) return false;
    Guard(false);
    int Index=NearestThreat(BiteRange()+100);
    if (Index>=0) Kin[Active].Heading=(Enemy(Index).Pos-Kin[Active].Pos).Rotation().Yaw;
    Swing=.6f;
    AttackRest=.76f;
    Breath-=BiteCost();
    return true;
}

void FLineage::Guard(bool Held)
{
    Guarding=Held && !Paused && !Ended && !Draft && Swing<=0 && Dodge<=0 && Breath>1;
    if (!Guarding) GuardTime=0;
}

bool FLineage::Evade(FVector Direction)
{
    if (Paused || Draft || Ended || DodgeRest>0 || Swing>0 || Breath<DodgeCost()) return false;
    Guard(false);
    Dodge=.32f;
    DodgeRest=1.15f-.075f*Ranks[5]-(CanopyStage>=3 ? .18f : 0.f);
    Sidestep=Direction.GetSafeNormal(0.0001,-FRotator(0,Kin[Active].Heading,0).Vector());
    Breath-=DodgeCost();
    return true;
}

void FLineage::Contact(int32 Index, EResponse Event)
{
    FRunner& H=Enemy(Index);
    if (!H.Alive()) return;
    FStalker& A=State[Index];
    Responding=Index;
    Response=Event;
    if (Event==EResponse::Hit || Event==EResponse::Counter)
    {
        float Damage=Event==EResponse::Counter ? 18.f+Ranks[4]*5 : BitePower();
        if (PredatorForm==3 && Event==EResponse::Hit) Damage*=.80f;
        H.Health=FMath::Max(0.f,H.Health-Damage);
        A.Impact=.4f;
        A.Feeding=0;
        if (H.Health<=0)
        {
            ++Repelled;
            A=FStalker{};
            H.Pace=0;
            H.AttemptedStep=FVector::ZeroVector;
            Response=EResponse::Repel;
            if (Escort)
            {
                // The same territorial pair return for the next scripted raid.
                H.Health=1;
                A.Flee=4.f;
                A.Impact=.4f;
                Say(TEXT("The Bankstalker breaks off its rush"));
                return;
            }
            H.Fall=1.f;
            Food=FMath::Min(100.f,Food+24.f);
            Breath=FMath::Min(100.f,Breath+14.f);
            Say(TEXT("Bankstalker killed    /    Family fed and breath restored"));
        }
    }
}

void FLineage::Combat(float Dt)
{
    FRunner& Lead=Kin[Active];
    Response=EResponse::Quiet;
    Responding=-1;
    GuardTime=Guarding ? GuardTime+Dt : 0;
    AttackRest=FMath::Max(0.f,AttackRest-Dt);
    DodgeRest=FMath::Max(0.f,DodgeRest-Dt);
    HitFlash=FMath::Max(0.f,HitFlash-Dt);
    for (int I=0;I<Enemies;++I)
        Enemy(I).Fall=FMath::Max(0.f,Enemy(I).Fall-Dt);
    const int Nearest=NearestThreat(BiteRange()+90);
    if ((Swing>0 || Guarding) && Nearest>=0)
        Lead.Heading=FMath::FixedTurn(Lead.Heading,(Enemy(Nearest).Pos-Lead.Pos).Rotation().Yaw,780*Dt);
    if (Swing>.35f && Swing-Dt<=.35f)
    {
        if (Nearest>=0 && FVector::Dist(Lead.Pos,Enemy(Nearest).Pos)<=BiteRange())
            Contact(Nearest,EResponse::Hit);
        else Response=EResponse::Miss;
    }
    Swing=FMath::Max(0.f,Swing-Dt);
    if (Escort)
    {
        // The escort directs the territorial pair. Player actions still use shore timing.
        Dodge=FMath::Max(0.f,Dodge-Dt);
        return;
    }
    Chasing=false;
    for (int i=0;i<Enemies;++i)
    {
        FRunner& H=Enemy(i);
        FStalker& A=State[i];
        H.AttemptedStep=FVector::ZeroVector;
        if (!H.Alive())
        {
            H.Pace=0;
            A=FStalker{};
            continue;
        }
        // Keep snouts clear at rest when two animals are facing each other.
        for (int j=0;j<3;++j)
        {
            const auto& K=Kin[j];
            if (!K.Alive() || (j==Active && Dodge>0)) continue;
            const FVector Away=H.Pos-K.Pos;
            if (Away.SizeSquared()>=200.*200.) continue;
            const FVector Normal=Away.GetSafeNormal(.001,-FRotator(0,H.Heading,0).Vector());
            const double Facing=FMath::Max(0.,Normal.Dot(FRotator(0,K.Heading,0).Vector()));
            const double Front=FMath::Max(0.,-Normal.Dot(FRotator(0,H.Heading,0).Vector()));
            const double Spacing=(64.+48.*Front)+(37.+45.*Facing)*Scale(j);
            const double Push=FMath::Min(Spacing-Away.Size(),Dt*395.);
            if (Push>0) H.Pos=(H.Pos+Normal*Push).GetClampedToMaxSize(Radius);
        }
        const float Gap=FVector::Dist(H.Pos,Lead.Pos);
        A.Catch=-1;
        A.Feeding=FMath::Max(0.f,A.Feeding-Dt);
        A.Impact=FMath::Max(0.f,A.Impact-Dt);
        A.Stun=FMath::Max(0.f,A.Stun-Dt);
        A.Recovery=FMath::Max(0.f,A.Recovery-Dt);
        const double Angle=Time*.117+Generation*.19+i*1.6;
        const FVector Path=Homes[i]+FVector(FMath::Cos(Angle),FMath::Sin(Angle),0)*(i==0?1740:1500);
        auto Move=[&](FVector Goal,double MaxSpeed)
        {
            FVector D=Goal-H.Pos;
            H.Pace=FMath::Min(MaxSpeed,D.Size()*4.);
            if (H.Pace>.5f)
            {
                H.Heading=FMath::FixedTurn(H.Heading,D.Rotation().Yaw,510.f*Dt);
                H.AttemptedStep=D.GetSafeNormal()*H.Pace*Dt;
                H.Pos=(H.Pos+H.AttemptedStep).GetClampedToMaxSize(Radius);
            }
        };
        if (A.Flee>0)
        {
            A.Flee-=Dt;
            H.Health=1;
            if (A.Flee<=0) H.Health=100;
            Move(Gap<1650 ? H.Pos+(H.Pos-Lead.Pos).GetSafeNormal(.001,FVector::ForwardVector)*500. : Path,445);
            continue;
        }
        if (A.Feeding>0) { H.Pace=0; A.Hunting=false; continue; }
        if (A.Windup>0)
        {
            // An adult can step in for a nearby family member before contact.
            if (A.Target!=Active && Guarding && Breath>=8-LearnedGuard && Gap<=224 &&
                FVector::Dist(Lead.Pos,Kin[A.Target].Pos)<275 && !Wet(Lead.Pos,100))
                A.Target=Active;
            if (A.Target==Active && Guarding)
                H.Heading=FMath::FixedTurn(H.Heading,(Lead.Pos-H.Pos).Rotation().Yaw,640.f*Dt);
            A.Windup-=Dt;
            H.Pace=0;
            if (A.Windup>0) { Chasing=true; continue; }
            FRunner& K=Kin[A.Target];
            A.Recovery=1.42f;
            const bool Defending=A.Target==Active;
            const float Reach=i==1 ? 238.f : 224.f;
            if (!K.Alive() || Wet(K.Pos,100) || FVector::Dist(K.Pos,H.Pos)>Reach || (Defending && Dodge>0))
            {
                if (Defending) Contact(i,EResponse::Evade);
            }
            else if (Defending && Guarding && Breath>=8-LearnedGuard)
            {
                const bool Timed=GuardTime<=CounterWindow();
                Breath=FMath::Max(0.f,Breath-(8-LearnedGuard));
                ++Defenses;
                if (Timed)
                {
                    ++Counters;
                    A.Stun=1.8f;
                    Say(TEXT("Timed brace    /    Counter opening"));
                    Contact(i,EResponse::Counter);
                }
                else
                {
                    K.Health-=6*(1-.15f*Ranks[4]);
                    Contact(i,EResponse::Guard);
                }
            }
            else
            {
                K.Health-=(i==1 ? 42.f : 36.f)*(1-.15f*Ranks[4]);
                HitFlash=.34f;
                Contact(i,EResponse::Hurt);
                Say(Defending ? TEXT("Bitten    /    Brace or dodge the next rush") : TEXT("A relative is hurt    /    Tab to switch"));
            }
            Chasing|=H.Alive();
            continue;
        }
        int Victim=-1;
        const float SenseChange=PredatorForm==1 ? 160.f : PredatorForm==2 ? -100.f : 0.f;
        double Dist=A.Hunting ? 1620 : (HuntRange+SenseChange+(i==2?180:0))*DetectionScale;
        if (Grace<=0 && A.Stun<=0 && FVector::Dist(H.Pos,Homes[i])<3900)
        {
            for (int j=0;j<3;++j)
            {
                const auto& K=Kin[j];
                if (!K.Alive() || Wet(K.Pos,100)) continue;
                const double D=FVector::Dist(H.Pos,K.Pos);
                if (D<Dist) { Dist=D; Victim=j; }
            }
            if ((Guarding || Swing>0) && Gap<340 && !Wet(Lead.Pos,100))
            {
                Victim=Active;
                Dist=Gap;
            }
        }
        A.Hunting=Victim>=0;
        A.Target=Victim;
        Chasing |= A.Hunting;
        if (A.Stun>0 || A.Recovery>1.02f) { H.Pace=0; continue; }
        if (Victim>=0)
        {
            const FVector Toward=(Kin[Victim].Pos-H.Pos).GetSafeNormal(.01,FVector::ForwardVector);
            const float Stop=110.f+Scale(Victim)*84.f;
            if (Dist<Stop+5 && A.Recovery<=0)
            {
                A.Windup=.4f;
                H.Heading=Toward.Rotation().Yaw;
                H.Pace=0;
            }
            else Move(Kin[Victim].Pos-Toward*Stop,Pursuit(i));
        }
        else
        {
            int Prey=INDEX_NONE;
            double Distance=720.;
            for (int j=0;j<HerdSize && Grace<=0;++j)
            {
                if (!Herd[j].Alive() || Wet(Herd[j].Pos,40)) continue;
                if (FVector::Dist(Herd[j].Pos,Homes[i])>3650) continue;
                const double Separation=FVector::Dist(H.Pos,Herd[j].Pos);
                if (Separation<Distance) { Distance=Separation; Prey=j; }
            }
            if (Prey<0) Move(Path,235);
            else
            {
                // Contact is snout to shell. Requiring the two torsos to
                // overlap would make a fleeing grazer impossible to catch.
                const double Reach=114.+77.*ShellScale(Prey);
                if (Distance>Reach)
                {
                    // Lead a moving grazer. Sprinters cut across its route,
                    // trackers circle the outside of the escape direction.
                    const FVector Velocity=Herd[Prey].AttemptedStep/FMath::Max(.001f,Dt);
                    const FVector Ahead=Velocity.GetSafeNormal2D();
                    const double Approach=FMath::SmoothStep(Reach+28.,Reach+423.,Distance);
                    const FVector Side(-Ahead.Y,Ahead.X,0);
                    const double Flank=PredatorForm==1 ? (i%2 ? -125. : 125.) : 0.;
                    const double LeadTime=PredatorForm==2 ? .64 : PredatorForm==1 ? .31 : .17;
                    const FVector Cutoff=(Velocity*LeadTime+Side*Flank)*Approach;
                    Move(Herd[Prey].Pos+Cutoff.GetClampedToMaxSize2D(195.),Pursuit(i));
                }
                if (FVector::DistSquared2D(Herd[Prey].Pos,H.Pos)<=Reach*Reach)
                {
                    H.Heading=(Herd[Prey].Pos-H.Pos).Rotation().Yaw;
                    H.Pace=0;
                    Herd[Prey].Health=0;
                    A.Catch=Prey;
                    A.Feeding=4;
                    if (Response==EResponse::Quiet) Contact(i,EResponse::Hunt);
                }
            }
        }
    }
    Dodge=FMath::Max(0.f,Dodge-Dt);
}
