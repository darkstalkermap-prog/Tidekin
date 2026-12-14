#include "Lineage.h"
#include "BodyPlan.h"
#include "BasinScenery.h"
#include "GroundMotion.h"

namespace
{
void Walk(FRunner& Animal, FVector Move, float Dt)
{
    FVector Before = Animal.Pos;
    Animal.Pos = (Before + Move * Dt).GetClampedToMaxSize(FLineage::Radius);
    FVector Delta = Animal.Pos - Before;
    Animal.AttemptedStep=Delta;
    Animal.Pace = Delta.Size() / Dt;
    Animal.Stride += Delta.Size() * 0.053;
    if (Animal.Pace > 1)
        Animal.Heading = FMath::FixedTurn(Animal.Heading, Delta.Rotation().Yaw, 480.f*Dt);
}
}

FLineage::FLineage()
{
    Kin[0].Pos = FVector(-1450, 0, 0);
    Kin[1].Pos = FVector(-1470, 190, 0);
    Kin[2].Pos = FVector(-1490, -142, 0);
    Hunter.Pos = FVector(2050, -750, 0);
    Outliers[0].Pos=FVector(800,5700,0);
    Outliers[1].Pos=FVector(-1230,-7160,0);
    Outliers[2].Pos=FVector(10800,2540,0);
    Outliers[3].Pos=FVector(-10800,-2540,0);
    for (int i=0;i<16;++i)
        Herd[i].Pos=FRotator(0,i*45+12,0).Vector()*(i>=8 ? 6550 : i%2 ? 2490 : 3170);
    for (int i=16;i<HerdSize;++i)
        Herd[i].Pos=BasinScenery::Resolve(FRotator(0,((i-16)/4)*180+((i-16)%4-1.5)*13,0).Vector()*(i%2 ? 11550. : 10150.),55);
    for (int i=16;i<HerdSize;++i) Herd[i].Pos=Migration(i,0);
    Plants.Add({FVector(-1120, -100, 0)});
    Plants.Add({FVector(-950, 490, 0)});
    Plants.Add({FVector(-640, -995, 0)});
    for (int i=0; i<24; ++i)
    {
        double R = i<9 ? 1250 : (i%2 ? 2260 : 3370);
        double A = i<9 ? -2.0 + i*0.49 : i*2.4;
        Plants.Add({FVector(R*FMath::Cos(A), R*FMath::Sin(A), 0)});
    }
    for (int ring=0;ring<3;ring++)
        for (int j=0;j<18;j++)
        {
            FVector P=FRotator(0,j*20+ring*11+2,0).Vector()*(4840.+ring*1470+195*FMath::Cos(j*3.4+ring));
            if (WaterAt(P,-150)) P=FVector(0,-6600,0)+(P-FVector(0,-6600,0)).GetSafeNormal()*1280;
            Plants.Add({BasinScenery::Resolve(P,95)});
        }
    for (int ring=0;ring<2;++ring)
        for (int j=0;j<18;++j)
        {
            FVector Spot=FRotator(0,j*20+4+ring*9,0).Vector()*(ring ? 12120. : 9970.);
            Plants.Add({BasinScenery::Resolve(Spot,105)});
        }
    for (int Ring=0;Ring<2;++Ring)
        for (int I=0;I<20;++I)
        {
            const FVector P=FRotator(0,I*18+6+Ring*8,0).Vector()*(Ring ? 17610. : 14610.);
            Plants.Add({BasinScenery::Resolve(P,105)});
        }
    for (double Side:{-1.,1.})
        Plants.Add({FVector(Side*15160.,-175.,0)});
    check(Plants.Num()==PlantCount);
}

void FLineage::Say(FString Text)
{
    Notice = MoveTemp(Text);
    NoticeTime = 3.1f;
}

int32 FLineage::Living() const
{
    return int32(Kin[0].Alive()) + int32(Kin[1].Alive()) + int32(Kin[2].Alive());
}

void FLineage::Cycle()
{
    Recall();
    Swing=Dodge=0;
    Guard(false);
    for (int i=0; i<3; ++i)
    {
        Active = (Active+1)%3;
        if (Kin[Active].Alive()) return;
    }
    Ended = true;
}

int32 FLineage::Nearby() const
{
    if (Plants.IsValidIndex(Guiding) && Plants[Guiding].Cooldown<=0 &&
        FVector::Dist2D(Kin[Active].Pos,Plants[Guiding].Pos)<190) return Guiding;
    int32 Found = INDEX_NONE;
    double Range = 190;
    for (int32 i = 0; i < Plants.Num(); ++i)
    {
        if (Plants[i].Cooldown > 0) continue;
        double Dist = FVector::Dist(Plants[i].Pos, Kin[Active].Pos);
        if (Dist < Range) { Found = i; Range = Dist; }
    }
    return Found;
}

void FLineage::Interact()
{
    if (Draft || Ended || Paused) return;
    const int32 Fruit = Nearby();
    if (Fruit != INDEX_NONE)
    {
        Plants[Fruit].Cooldown = 44;
        Food = FMath::Min(100.f, Food + 31.f);
        for (FRunner& K:Kin) if (K.Alive()) K.Health=FMath::Min(100.f,K.Health+Ranks[6]*8.f);
        if (!Kin[2].Alive())
        {
            if (++Nest == 2)
            {
                Kin[2] = FRunner{};
                Kin[2].Pos = Kin[Active].Pos + FVector(0, -105, 0);
                Meals = Nest = 0;
                Say(TEXT("A new hatchling joins the family"));
            }
            else Say(TEXT("One more fruit to hatch a surviving egg"));
        }
        else if (FVector::Dist(Kin[2].Pos, Kin[Active].Pos) > 520) Say(TEXT("The young one was too far to share"));
        else if (Meals < 3)
        {
            ++Meals;
            Say(Mature() ? TEXT("Your heir has grown. Press G to pass on a trait") : TEXT("Sunfruit shared with your young"));
        }
        else Say(TEXT("The family feeds"));
    }
    else if (Wet(Kin[Active].Pos,-85))
    {
        Water = 100;
        Say(TEXT("The family drinks"));
    }
    else
        Say(TEXT("Move closer to sunfruit or the water"));
}

void FLineage::Commit(int32 Option)
{
    if (!Draft || !Mature() || (Option!=KeepForm && !Eligible(Option))) return;
    // At an anatomical cap, retain the trait and allow the generation to turn.
    if (Option!=KeepForm) Ranks[Option] = FMath::Min(3, Ranks[Option]+1);
    Recall();
    const FRunner Heir = Kin[2];
    Kin[0] = Heir;
    Kin[0].Health = 100;
    for (int i=1; i<3; ++i)
    {
        Kin[i] = Kin[0];
        Kin[i].Pos = (Heir.Pos + FVector(-70, i==1 ? 180 : -140, 0)).GetClampedToMaxSize(FLineage::Radius);
    }
    for (int i=0;i<HerdSize;++i)
    {
        Herd[i].Health=100;
        Grazing[i]=0;
    }
    Active = Meals = Nest = 0;
    Draft = false;
    Chasing = false;
    for (int i=0;i<Enemies;i++) { State[i]=FStalker{}; Enemy(i).Health=100; }
    Swing=Dodge=GuardTime=AttackRest=DodgeRest=HitFlash=0; Guard(false);
    Power=PowerRest=0;
    ++Generation;
    Food = Water = 75;
    Breath = 100;
    Grace = 6;
    Hunter.Pos = -Heir.Pos.GetSafeNormal(0.001, FVector::ForwardVector) * 2900;
    for (FFruit& Plant : Plants) Plant.Cooldown = 0;
    Say(FString::Printf(TEXT("Generation %d    /    Your heir leads a new family"), Generation));
}

// Four small herds follow the high ground as the tide rises. Their routes through
// the passes are learned corridors. They still flee, feed and avoid obstacles.
FVector FLineage::Migration(int Index,float Seconds)
{
    const bool North=Index%4<2;
    const bool Companion=Index%4==0 || Index%4==3;
    const double Phase=FMath::Fmod(double(Seconds)+(North ? 0. : 113.),240.);
    const double U=FMath::SmoothStep(0.,93.,Phase)*(1.-FMath::SmoothStep(122.,215.,Phase));
    const double Side=Index<20 ? 1. : -1.;
    const double Advance=Companion ? 235.+27.*FMath::Sin(.23*Seconds) : 0.;
    const double Lane=Companion ? 235. : 146.;
    return FVector(Side*(FMath::Lerp(11260.,17670.,U)-Advance),(North ? Lane : -Lane)+39.*FMath::Sin(.11*Seconds),0);
}

void FLineage::Update(float Dt, FVector Input, bool Sprint)
{
    const FShoreConditions Weather=Conditions;
    Conditions={};
    if (Ended || Draft || Paused || Dt <= 0) return;
    Time += Dt;
    PowerRest=FMath::Max(0.f,PowerRest-Dt);
    Power=FMath::Max(0.f,Power-Dt);
    const auto Mode=Power>0 ? FBodyPlan(Ranks).Kind : FBodyPlan::Stone;
    const float Rush=Mode==FBodyPlan::Wind ? 1.35f : 1.f;
    const bool FreeRun=Mode==FBodyPlan::Wind || Mode==FBodyPlan::Mixed;
    for (float& Rest:BloomRest) Rest=FMath::Max(0.f,Rest-Dt);
    Tide=SurgeLimit>0 ? FMath::SmoothStep(0.f,SurgeLimit,Time) : TideAt(Time);
    NoticeTime -= Dt;
    SenseTime -= Dt;
    Grace -= Dt;
    for (FFruit& Plant : Plants) Plant.Cooldown -= Dt;
    bool Running = Sprint && !Guarding && Dodge<=0 && Swing<=0 && !Input.IsNearlyZero() && (Breath > 0 || FreeRun);
    Breath = FMath::Clamp(Breath + Dt * (Guarding ? -4.f : Running ? (FreeRun ? 0.f : -15.f) : (Sprint || Dodge>0 || Swing>0) ? 0.f : 13.f), 0.f, 100.f);
    Food = FMath::Max(0.f, Food - Dt*(Coat==1 ? 1.08f : 1.f)*(0.66f + Ranks[8]*.045f + Ranks[6]*.055f + Ranks[0]*0.065f + (Running ? 0.5f : 0.f))/(1 + Ranks[1]*0.18f));
    Water = FMath::Max(0.f, Water - Dt*Weather.Thirst*(RidgeLore&2 ? .88f : 1.f)*(Coat==1 ? .80f : 1.f)*(Membrane ? .9f : 1.f)*(0.91f + Ranks[5]*.05f + Ranks[2]*0.065f + (Running ? 0.5f : 0.f)));
    FRunner& Lead = Kin[Active];
    const int Zone=Region(Lead.Pos);
    if (Zone!=LastRegion)
    {
        LastRegion=Zone;
        Say(FString::Printf(TEXT("Entering %s"),RegionName(Zone)));
    }
    const bool InWater=Wet(Lead.Pos);
    const float TravelFactor=Weather.Footspeed(Input,InWater);
    const float Footing=(InWater ? .75f+.14f*Ranks[7] : 1.f-.025f*Ranks[7])*TravelFactor;
    const float Grade=GroundMotion::GradeFactor(Lead.Pos,Input,Ranks[5]);
    const float Grip=CanopyStage>=2 && !InWater && Grade<1.f ? .5f+.5f*Grade : Grade;
    const float Pace=Speed()*Rush*LoadFactor()*Footing*Grip
        *(Running ? 1.82f : Guarding ? .34f : Swing>0 ? .45f : 1.f)*(.7f+.3f*Scale(Active));
    if (Dodge>0)
    {
        const double U=1-Dodge/.32;
        const double V=FMath::Min(1.,U+Dt/.32);
        double D=(FMath::Cos(U*PI)-FMath::Cos(V*PI))*.5*(205+32*Ranks[5]);
        Walk(Lead,Sidestep*(D/Dt),Dt);
    }
    else Walk(Lead,Input.GetClampedToMaxSize(1)*Pace,Dt);
    FollowScent(Dt);
    int Slot = 0;
    for (int i=0; i<3; ++i)
    {
        FRunner& K = Kin[i];
        if (!K.Alive()) continue;
        if (i!=Active)
        {
            FVector Offset = FRotator(0,Lead.Heading,0).RotateVector(FVector(-94, ++Slot==1 ? 157 : -157, 0));
            // Step to the side of a low camera when trailing directly between eye and leader.
            const double Behind=-Offset.Dot(SightLine);
            if (Behind>75)
            {
                const FVector Right(-SightLine.Y,SightLine.X,0);
                const double Across=Offset.Dot(Right);
                const double Current=(K.Pos-Lead.Pos).Dot(Right);
                const double Side=FMath::Abs(Across)>48 ? FMath::Sign(Across) :
                    FMath::Abs(Current)>10 ? FMath::Sign(Current) : (Slot==1 ? 1. : -1.);
                const double Room=FMath::Clamp(Across*Side,0.,120.);
                Offset+=Right*(Side*(120.-Room)*FMath::SmoothStep(75.,147.,Behind));
            }
            const bool Scouting=i==2 && Guiding!=INDEX_NONE;
            if (Scouting) Offset=(SniffPoint()-Lead.Pos).GetClampedToMaxSize2D(445.);
            FVector ToTarget = (Lead.Pos + Offset).GetClampedToMaxSize(Radius-50) - K.Pos;
            // On a switch or sudden turn, walk an arc around the new leader.
            // Taking the direct route here used to send a follower through its chest.
            const FVector Relative=K.Pos-Lead.Pos;
            const double Clearance=65.*(Scale(i)+Scale(Active));
            const FVector Out=Relative.GetSafeNormal(.001,Offset.GetSafeNormal());
            const double Along=FMath::Clamp(-Relative.Dot(ToTarget.GetSafeNormal()),0.,ToTarget.Size());
            if ((Relative+ToTarget.GetSafeNormal()*Along).Size()<Clearance && Along>1.)
            {
                const FVector Side(-Out.Y,Out.X,0);
                const double Turn=Side.Dot(ToTarget)>=0 ? 1. : -1.;
                ToTarget=Side*Turn*140.+Out*(Clearance+12.-Relative.Size());
            }
            // A favorable gust or quick wading should not strand a trailing heir.
            const float CatchUp=Speed()*Rush*FMath::Max(1.f,TravelFactor);
            FVector Step=(ToTarget*3).GetClampedToMaxSize(CatchUp*(i==2 ? 1.67 : 1.89))*Dt;
            FVector Next=Relative+Step;
            if (Next.Size()<Clearance)
                Step+=Next.GetSafeNormal(.001,Out)*(Clearance-Next.Size());
            // The lead keeps full control. Only the companion yields its position.
            for (int j=0;j<i;++j)
            {
                if (j==Active || !Kin[j].Alive()) continue;
                const double Space=49.*(Scale(i)+Scale(j));
                const FVector Separation=K.Pos+Step-Kin[j].Pos;
                if (Separation.Size()<Space)
                    Step+=Separation.GetSafeNormal(.001,Out)*(Space-Separation.Size());
            }
            Walk(K,Step/Dt,Dt);
            if (K.Pace < 5 || (Scouting && K.Pace<85))
            {
                const float Face=Scouting ? (Plants[Guiding].Pos-K.Pos).Rotation().Yaw : Lead.Heading;
                K.Heading = FMath::FixedTurn(K.Heading,Face,Scouting ? 250.f*Dt : 155.f*Dt);
            }
        }
    }

    // Each grazer represents one visible animal from a sector's population.
    HerdSong=FMath::Max(0.f,HerdSong-Dt);
    for (int i=0;!Escort && i<HerdSize;++i)
    {
        FRunner& G=Herd[i];
        if (!G.Alive()) continue;
        Grazing[i]-=Dt;
        FVector FromHunter=G.Pos-Hunter.Pos;
        for (int j=1;j<Enemies;++j)
        {
            const FVector Other=G.Pos-Enemy(j).Pos;
            if (Other.SizeSquared()<FromHunter.SizeSquared()) FromHunter=Other;
        }
        const FVector FromFamily=G.Pos-Lead.Pos;
        // A startled companion gives away a hidden hunter's position. Use
        // the actual danger for the escape direction so panic cannot spread
        // in a loop after the predator has left the herd.
        const bool Paired=i>=16 && Herd[i^1].Alive() &&
            FVector::DistSquared2D(Herd[i^1].Pos,G.Pos)<520.*520.;
        if (Paired)
        {
            const FVector Mate=Herd[i^1].Pos;
            for (int j=0;j<Enemies;++j)
            {
                if (State[j].Flee>0 || !Enemy(j).Alive()) continue;
                if (FVector::DistSquared2D(Mate,Enemy(j).Pos)<FMath::Square(WildFear*.87f))
                    FromHunter=(G.Pos-Enemy(j).Pos).GetClampedToMaxSize2D(WildFear*.8);
            }
        }
        const double Gap=FromHunter.Size();
        FVector Velocity=FVector::ZeroVector;
        const bool Wary=WaryGrazer(i);
        const float Alarm=WildFear*(Wary ? 1.28f : .84f);
        // The family earns the Shellbacks' trust. Nearby grazers answer
        // a shore survey in a loose ring. A predator always takes priority.
        if (HerdSong>0 && Gap>=Alarm && FromFamily.Size2D()<1670 && FromFamily.Size2D()>1)
        {
            const double RadiusOfRing=335.+81.*(i%3);
            const FVector Place=FromFamily.GetSafeNormal2D()*RadiusOfRing;
            Velocity=((Place-FromFamily)*1.55).GetClampedToMaxSize2D(192.);
            if (Velocity.Size2D()<22) G.Heading=FMath::FixedTurn(G.Heading,float((-FromFamily).Rotation().Yaw),220.f*Dt);
            Grazing[i]=0;
        }
        else if (Gap<Alarm || FromFamily.Size()<Alarm*.78)
        {
            FVector Away=Gap<Alarm ? FromHunter : FromFamily;
            if (G.Pos.Size()>Radius-500) Away-=G.Pos.GetSafeNormal()*Away.Size()*1.45;
            Velocity=Away.GetSafeNormal()*(Wary ? 285 : 244);
            Grazing[i]=0;
        }
        else if (Grazing[i]<=0)
        {
            double Best=1.e9;
            FFruit* Patch=nullptr;
            for (int j=3;j<Plants.Num();++j)
            {
                FFruit& Plant=Plants[j];
                if (Plant.Cooldown>0 || Plant.Pos.Size()<1660) continue;
                double D=FVector::Dist(Plant.Pos,G.Pos);
                if (D<Best) { Best=D; Patch=&Plant; }
            }
            const bool Follower=i>=16;
            if (Patch && Best<83)
            {
                Grazing[i]=7;
                Patch->Cooldown=34;
                G.Heading=(Patch->Pos-G.Pos).Rotation().Yaw;
            }
            else
            {
                const FVector Roam=FRotator(0,i*45+15*FMath::Sin(.15*Time+i),0).Vector()*(i>=16?11000.:i>=8?6800.:2700.);
                FVector Route=Follower ? Migration(i,Time) : Roam;
                if (Paired && (i%4==0 || i%4==3))
                {
                    // Let the trailing animal slow down for a feeding partner.
                    const FVector Lag=(Herd[i^1].Pos-Migration(i^1,Time)).GetClampedToMaxSize2D(395.);
                    Route+=Lag*.82;
                }
                const bool Feeding=Patch && (!Follower || (Best<335. && FVector::Dist2D(Patch->Pos,Route)<515.));
                const FVector To=(Feeding ? Patch->Pos : Route)-G.Pos;
                Velocity=To.GetClampedToMaxSize(Follower ? 153. : 88.);
            }
        }
        Walk(G,Velocity,Dt);
    }
    for (int i=0;i<3;++i) DeathCause[i]=1;
    Combat(Dt);
    for (FRunner& K : Kin)
    {
        if (K.Alive())
        {
            if (Food<=0 || Water<=0)
            {
                K.Health -= Dt*3;
                if (!K.Alive()) DeathCause[&K-Kin]=Food<=0 ? 2 : 3;
            }
            else if (Food>40 && Water>40 && Grace<=0 && !Chasing)
                K.Health = FMath::Min(100.f,K.Health+Dt*0.9f);
        }
    }
    if (!Kin[2].Alive()) Meals = 0;
    if (!Lead.Alive())
    {
        Cycle();
        if (!Ended) Say(TEXT("A life ends. The lineage continues"));
    }
}




