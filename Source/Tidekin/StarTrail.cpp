#include "StarTrail.h"
#include "BasinScenery.h"

bool FStarRecord::Valid() const
{
    return Blooms>=0 && Blooms<=3 && Centers>=0 && Centers<=Blooms*(Blooms+3)/2 &&
        FMath::IsFinite(Rest) && Rest>=0 && Rest<=(Blooms==3 ? 24.f : 0.f);
}
void FStarRecord::Pack(FArchive& Ar)
{
    Ar<<Blooms<<Centers<<Rest;
    if (!Valid()) Ar.SetError();
}
FVector FStarTrail::Site(int I)
{
    const FVector Sites[]={{-1520,2650,0},{0,7100,0},{0,11100,0}};
    return Sites[FMath::Clamp(I,0,2)];
}
const TCHAR* FStarTrail::Name(int I)
{
    static const TCHAR* Names[]={TEXT("Dewbell"),TEXT("Amber bower"),TEXT("Starfall Grove"),TEXT("Home pond")};
    return Names[FMath::Clamp(I,0,3)];
}
const TCHAR* FStarTrail::Part(int N)
{
    return N==1 ? TEXT("Star feelers") : N==2 ? TEXT("Amber fins") : TEXT("Lantern plume");
}
const TCHAR* FStarTrail::Gift(int N)
{
    return N==1 ? TEXT("Q senses fruit 8 meters farther") : N==2 ? TEXT("Sprinting costs 25% less breath") : TEXT("Enter calls the flock to drive hunters away");
}
void FStarTrail::Reset(const FStarRecord& R)
{
    *this=FStarTrail{};
    Growth=float(R.Blooms);
}
FVector FStarTrail::Destination() const { return Target==3 ? FVector(-1450,0,0) : Site(Target); }
FVector FStarTrail::Waypoint(FVector P) const
{
    const bool Back=Target==3;
    if (Back && P.Y>4660) return FVector(0,FMath::Max(4310.,P.Y-1700.),0);
    if (Back && P.Y>2960) return Site(0);
    if (Target>0 && !Back && P.Y<4000) return FVector(0,4330,0);
    return Destination();
}
void FStarTrail::Step(float Dt,FLineage& F,FStarRecord& R,bool Press,bool LeaveTrack)
{
    if (F.Paused || F.Ended || F.Draft || Dt<=0) return;
    Event=Quiet;
    R.Rest=FMath::Max(0.f,R.Rest-Dt);
    Voice=FMath::Max(0.f,Voice-1.85f*Dt);
    Power=FMath::Max(0.f,Power-1.14f*Dt);
    Flash=FMath::Max(0.f,Flash-Dt);
    Answer=FMath::Max(0.f,Answer-Dt);
    Growth=FMath::FInterpConstantTo(Growth,float(R.Blooms),Dt,.71f);
    const auto Pos=F.Kin[F.Active].Pos;
    if (LeaveTrack && Tracking)
    {
        Reset(R); Event=Leave; return;
    }
    if (Press && R.Blooms==3)
    {
        if (R.Rest>0) { Event=Wait; return; }
        R.Rest=24; Voice=Power=1; Event=Call;
        F.Grace=FMath::Max(F.Grace,6.f);
        F.SenseTime=FMath::Max(F.SenseTime,6.f);
        for (int I=0;I<F.Enemies;++I)
            if (FVector::Dist2D(F.Enemy(I).Pos,Pos)<1850 && F.Enemy(I).Alive())
            {
                auto& S=F.State[I];
                S.Windup=0; S.Hunting=false; S.Stun=FMath::Max(S.Stun,1.25f);
                S.Recovery=FMath::Max(S.Recovery,2.2f);
            }
        return;
    }
    if (!Tracking)
    {
        if (!Press) return;
        Tracking=true; Event=Start; F.Trail=0;
        F.Recall(); Target=R.Blooms; Voice=1;
        return;
    }
    Target=R.Blooms;
    const bool Close=FVector::Dist2D(Pos,Destination())<=Radius;
    if (Close!=InRange)
    {
        InRange=Close;
        Phase=0;
        if (Close) Event=Near;
    }
    if (Target==3)
    {
        if (Close) { Tracking=false; Event=Home; Voice=Power=1; }
        return;
    }
    if (!Close)
    {
        if (Press) Event=Start;
        return;
    }
    Phase=FMath::Fmod(Phase+Dt/Period(),1.f);
    if (!Press || Flash>2.55f || Answer>.44f) return;
    Voice=1;
    Answer=.68f;
    if (!Sweet()) { Event=Miss; Answer=.43f; return; }
    Power=1; Event=Hit;
    if (FMath::Abs(Phase-.5f)<.075f) ++Hits;
    ++Notes;
    if (Notes<Needed()) return;
    ++R.Blooms;
    R.Centers+=Hits;
    Target=R.Blooms;
    Flash=3.85f; Phase=0; Notes=Hits=0; InRange=false;
    F.Food=FMath::Min(100.f,F.Food+29);
    F.Water=FMath::Min(100.f,F.Water+47);
    F.Breath=100;
    F.Grace=FMath::Max(F.Grace,36.f);
    for (auto& K:F.Kin) if (K.Alive()) K.Health=FMath::Min(100.f,K.Health+20.f);
    Event=Bloom;
}
