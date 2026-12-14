#include "HerdPass.h"
#include "BodyPlan.h"

bool FHerdRecord::Valid() const
{
    if (Crest<0 || Crest>3 || (!Crest && Hidden) || !FMath::IsFinite(Seconds)) return false;
    return Crest<3 ? !Hearts && Seconds==0 : Hearts>=1 && Hearts<=3 && Seconds>=12 && Seconds<=120;
}
void FHerdRecord::Pack(FArchive& Ar)
{
    uint8 Hide=Hidden;
    Ar<<Crest<<Hearts<<Seconds<<Hide;
    Hidden=Hide!=0;
    if (Hide>1 || !Valid()) Ar.SetError();
}
bool FHerdRecord::Record(int Meadows,int Calm,float Time)
{
    if (Meadows<Crest || Meadows<1 || Meadows>3) return false;
    if (Meadows==Crest && (Meadows<3 || Calm<Hearts || (Hearts==Calm && Time>=Seconds))) return false;
    FHerdRecord Next=*this;
    Next.Crest=Meadows;
    if (Meadows==3) { Next.Hearts=Calm; Next.Seconds=Time; }
    if (!Next.Valid()) return false;
    *this=Next;
    return true;
}

namespace
{
    constexpr double StartsAt=1430.;
    constexpr double Ambush[]={2340,4210,5530,7040,8300};
    void Approach(FRunner& A,FVector To,double Speed,float Dt,float Turn=385)
    {
        const FVector D=To-A.Pos;
        A.AttemptedStep=D.GetClampedToMaxSize2D(Speed*Dt);
        if (D.SizeSquared2D()>9.) A.Heading=FMath::FixedTurn(A.Heading,float(D.Rotation().Yaw),Turn*Dt);
        A.Pos+=A.AttemptedStep;
        A.Pace=A.AttemptedStep.Size2D()/Dt;
        A.Stride+=A.Pace*Dt*.053;
    }
}
FVector FHerdPass::Stop(int I)
{
    static const FVector Sites[]={{3410,65,0},{6150,-82,0},{9180,90,0}};
    return Sites[FMath::Clamp(I,0,2)];
}
const TCHAR* FHerdPass::Name(int I)
{
    return I==0 ? TEXT("Amber bank") : I==1 ? TEXT("Rustwood saddle") : TEXT("Dawn meadow");
}
bool FHerdPass::InReach(const FLineage& F) const
{
    return FVector::Dist2D(F.Kin[0].Pos,F.Herd[Calf].Pos)<=Radius(F);
}
float FHerdPass::Progress(const FLineage& F) const
{
    const double From=Meadow ? Stop(Meadow-1).X : StartsAt;
    return Meadow>=3 ? 1.f : FMath::Clamp((F.Herd[Calf].Pos.X-From)/(Stop(Meadow).X-From),0.,1.);
}
void FHerdPass::Begin(FLineage& F,const FLineage& Source)
{
    *this=FHerdPass{};
    Mode=Ready;
    FLineage Scene;
    FMemory::Memcpy(Scene.Ranks,Source.Ranks,sizeof(Scene.Ranks));
    Scene.LearnedSight=Source.LearnedSight;
    Scene.LearnedGuard=Source.LearnedGuard;
    Scene.RidgeLore=Source.RidgeLore;
    Scene.Coat=Source.Coat;
    Scene.Generation=Source.Generation;
    Scene.Escort=true;
    Scene.Kin[0].Pos=FVector(1160,-95,0);
    Scene.Kin[1].Health=Scene.Kin[2].Health=0;
    Scene.Food=Scene.Water=100;
    for (auto& Animal:Scene.Herd) Animal.Health=0;
    for (auto& Plant:Scene.Plants) Plant.Cooldown=1000;
    Scene.Herd[Calf]=FRunner{};
    Scene.Herd[Calf].Pos=FVector(StartsAt,0,0);
    for (int I=0;I<4;++I)
    {
        auto& G=Scene.Herd[Adults+I];
        G=FRunner{};
        G.Pos=FVector(StartsAt+(I<2 ? 258. : -64.),(I%2 ? 1. : -1.)*(I<2 ? 194. : 328.),0);
    }
    for (int I=0;I<F.Enemies;++I)
    {
        auto& H=Scene.Enemy(I);
        H=FRunner{};
        H.Health=I<2 ? 100 : 0;
        H.Pos=I<2 ? FVector(I ? 5240 : 2900,I ? -510 : 475,0) : FVector(0,17300+I*300,0);
        H.Heading=180;
    }
    F=MoveTemp(Scene);
}

bool FHerdPass::Call(FLineage& F)
{
    if (!Active() || Finished() || F.Paused) return false;
    if (!InReach(F)) { F.Say(TEXT("Return to Moss before calling")); return false; }
    if (Calling())
    {
        Mode=Moving;
        Alarm=0;
        Silence=0;
        F.Say(TEXT("Moss heard you. Stay close to the calf."));
        return true;
    }
    if (Silence>0) return false;
    if (!Attacking() || Rush>Window(F)) { F.Say(TEXT("Wait for the rush before calling")); return false; }
    Alarm=Window(F)+.12f;
    Silence=3.7f;
    return true;
}

void FHerdPass::Scatter(FLineage& F,bool Protected,bool Clash)
{
    if (Protected)
    {
        ++Stops;
        if (Clash) ++Duels;
        F.Say(Clash ? TEXT("The rivals turned on each other") :
            Alarm>0 ? TEXT("Your warning sent the hunter away") : TEXT("Moss is safe. Keep moving."));
    }
    else
    {
        --Calm;
        Flash=.72f;
        F.Say(TEXT("Moss panicked. Stay close and call during the rush."));
    }
    F.Chasing=false;
    for (int I=0;I<2;++I)
    {
        F.State[I]=FStalker{};
        F.State[I].Flee=1.65f;
        F.Enemy(I).Health=100;
    }
    Hold=Clash ? 1.5f : Protected ? .28f : 1.65f;
    Display=Clash ? 1.5f : 0;
    Alarm=Rush=0;
    Rival=false;
    ++Attack;
    if (Calm<=0) Mode=Lost;
}

// Both hunters have a home side of the trail. They stalk in an arc and
// race the last few metres. At the border a warning turns them on each other.
void FHerdPass::Hunters(FLineage& F,float Dt)
{
    const FVector C=F.Herd[Calf].Pos;
    if (!Attacking() && Mode==Moving && Attack<Raids && C.X>=Ambush[Attack])
    {
        Rival=Attack==4;
        Defender=(Attack==1 || Attack==3) ? 1 : 0;
        Rush=(Attack==0 ? 3.1f : Attack==3 ? 2.1f : 2.55f)+.08f*F.Ranks[2];
        F.Chasing=true;
        F.NoticeTime=0;
        for (int I=0;I<2;++I)
        {
            F.Enemy(I).Health=I ? 36 : 26;
            F.State[I]=FStalker{};
        }
    }
    const bool Contact=Attacking() && Rush<=Window(F);
    for (int I=0;I<2;++I)
    {
        auto& A=F.State[I];
        auto& H=F.Enemy(I);
        const double Side=I ? -1. : 1.;
        A.Hunting=Attacking() && (Rival || I==Defender);
        A.Impact=FMath::Max(0.f,A.Impact-Dt);
        if (A.Hunting)
        {
            const float Phase=FMath::SmoothStep(.0f,1.35f,Rush);
            const FVector Target=C+FVector(123+285*Phase,Side*(142+398*Phase),0);
            A.Windup=Rush<.44f ? Rush : 0;
            A.Target=0;
            if (A.Stun>0 || A.Flee>0 || !H.Alive()) H.Pace=0;
            else Approach(H,Target,I ? 543 : 478,Dt);
            if (FVector::DistSquared2D(H.Pos,Target)<100) H.Heading=(C-H.Pos).Rotation().Yaw;
        }
        else if (Display>.38f)
        {
            const FVector Meet=C+FVector(436,Side*144,0);
            Approach(H,Meet,520,Dt);
            H.Heading=Side>0 ? -90 : 90;
        }
        else
        {
            // The next ambusher waits in front. A beaten hunter peels away.
            const bool Next=Attack<Raids && (Attack==4 || (I==1)==(Attack==1 || Attack==3));
            const double X=Next ? FMath::Min(C.X+1470.,Ambush[Attack]+350.) : C.X+970.;
            const FVector To(X,Side*(Next ? 490. : 775.),0);
            Approach(H,To,A.Flee>0 ? 455 : Next ? 350 : 258,Dt);
            if (FVector::DistSquared2D(H.Pos,To)<100) H.Heading=(C-H.Pos).Rotation().Yaw;
        }
        A.Stun=FMath::Max(0.f,A.Stun-Dt);
        A.Flee=FMath::Max(0.f,A.Flee-Dt);
    }
    if (!Attacking()) return;
    const auto& Lead=F.Kin[0];
    auto Out=[&](int I){return F.State[I].Stun>0 || F.State[I].Flee>0 || F.Enemy(I).Health<=0;};
    if (Out(Defender) && (!Rival || Out(1))) { Scatter(F,true); return; }
    const FBodyPlan Form(F.Ranks);
    const bool Veiled=F.Power>0 && (Form.Kind==FBodyPlan::Tide || Form.Kind==FBodyPlan::Mixed);
    if (Contact && InReach(F) && (Veiled || Alarm>0))
    {
        Scatter(F,true,Rival && Alarm>0);
        return;
    }
    Rush-=Dt;
    if (Rush>0) return;
    const float Cost=31.f-3.f*F.Ranks[4]-F.LearnedGuard;
    const bool Block=F.Guarding && FVector::Dist2D(Lead.Pos,C)<380 && F.Breath>=Cost;
    if (Block)
    {
        const bool Perfect=F.GuardTime<=F.CounterWindow();
        F.Breath-=Perfect ? 0.f : Cost;
        F.Response=Perfect ? EResponse::Counter : EResponse::Guard;
        ++F.Defenses;
        if (Perfect) ++F.Counters;
    }
    Scatter(F,Block);
}

void FHerdPass::Step(FLineage& F,float Dt)
{
    if (!Active() || F.Paused || Finished() || Dt<=0) return;
    if (Mode==Moving) Time+=Dt;
    Bloom+=Dt;
    for (float* Timer : {&Alarm,&Silence,&Hold,&Display,&Flash}) *Timer=FMath::Max(0.f,*Timer-Dt);
    Hunters(F,Dt);
    if (Calm<=0 || Time>=120.f || F.Ended) { Mode=Lost; return; }
    F.Food=F.Water=100;
    auto& C=F.Herd[Calf];
    const auto& Lead=F.Kin[0];
    const FVector Goal=Stop(Meadow);
    const double Delta=Lead.Pos.X-C.Pos.X;
    // The calf keeps pace with the escort, slows when the player falls
    // behind, and will never run on to trigger an ambush without them.
    const bool Walk=Mode==Moving && InReach(F) && Hold<=0 && !Attacking();
    const float Boost=F.Power>0 && FBodyPlan(F.Ranks).Kind==FBodyPlan::Wind ? 1.29f : 1.f;
    const double Pace=FMath::Clamp(278.+Delta*.45,0.,367.)*Boost;
    Approach(C,Walk ? Goal : C.Pos,Walk ? Pace : 0,Dt);
    if (!Walk && Attacking()) C.Heading=FMath::FixedTurn(C.Heading,Defender ? -26.f : 26.f,120.f*Dt);
    for (int I=0;I<4;++I)
    {
        auto& G=F.Herd[Adults+I];
        const double Side=I%2 ? 1. : -1.;
        const double Sway=FMath::Sin(Time*.92+I*1.43);
        const double Front=Attacking() ? (I<2 ? 395. : -157.) : (I<2 ? 254. : -132.);
        FVector Aim=C.Pos+FVector(Front+32.*Sway,Side*((I<2 ? 183. : 318.)+29.*Sway),0);
        const double Gap=FVector::Dist2D(G.Pos,Aim);
        Approach(G,Aim,FMath::Min(494.,Gap*4.2),Dt);
        if (G.Pace<21) G.Heading=FMath::FixedTurn(G.Heading,Attacking() ? float(-Side*37) : 0.f,180.f*Dt);
    }
    if (Mode==Moving && !Attacking() && Hold<=0 && FVector::Dist2D(C.Pos,Goal)<92 &&
        FVector::Dist2D(Lead.Pos,Goal)<350)
    {
        ++Meadow;
        Bloom=0;
        Mode=Meadow==3 ? Home : Rest;
        F.Breath=100;
        F.Say(TEXT("Meadow reached. The herd can rest."));
    }
}
