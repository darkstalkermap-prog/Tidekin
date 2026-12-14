#include "ReefDive.h"
#include "ReefFloor.h"

bool FReefLog::Valid() const
{
    return Beds>=0 && Beds<=7 && FMath::IsFinite(Best) &&
        (Best==0 || (Beds==7 && Best>=10 && Best<=3600));
}
void FReefLog::Pack(FArchive& Ar)
{
    Ar<<Beds<<Best;
    if (!Valid()) Ar.SetError();
}
bool FReefLog::Return(float Seconds)
{
    if (Beds!=7 || !FMath::IsFinite(Seconds) || Seconds<10 || Seconds>3600 || (Best>0 && Best<=Seconds)) return false;
    Best=Seconds; return true;
}
FVector FReefDive::Garden(int I)
{
    // Heights are absolute in the reef. The three axes leave space
    // between the large branching corals for a turning animal.
    static const FVector Places[]={{-680,0,895},{0,2960,1700},{3220,0,835},{-2800,0,1890}};
    return Places[FMath::Clamp(I,0,3)];
}
const TCHAR* FReefDive::Name(int I)
{
    const TCHAR* Words[]={TEXT("Rain bells"),TEXT("Ember fans"),TEXT("Storm lilies"),TEXT("The blue spring")};
    return Words[FMath::Clamp(I,0,3)];
}
const TCHAR* FReefDive::Benefit(int I)
{
    const TCHAR* Words[]={TEXT("Faster wading in rain"),TEXT("Conserve water in drought"),TEXT("Resist shore gusts"),TEXT("Unlimited reef exploration")};
    return Words[FMath::Clamp(I,0,3)];
}
const TCHAR* FReefDive::Part(int N)
{
    return N>=3 ? TEXT("Tail fluke") : N==2 ? TEXT("Webbed paddles") : N==1 ? TEXT("Gill fronds") : TEXT("Reedrunner");
}
void FReefDive::Start(const FReefLog& Log,bool Free)
{
    *this=FReefDive{};
    Grow=OldGrowth=Log.Count();
    Mode=Free && Log.Best>0 ? Roam : Search;
    Ping=1;
}
int FReefDive::Near() const
{
    if (Mode==Escape) return FVector::Dist(Pos,Garden(3))<Range ? 3 : -1;
    if (Mode!=Search) return -1;
    for (int I=0;I<3;++I) if (!(Visited&(1<<I)) && FVector::Dist(Pos,Garden(I))<Range) return I;
    return -1;
}
void FReefDive::Cycle()
{
    if (Mode!=Search || Paused) return;
    for (int I=0;I<3;++I)
    {
        Target=(Target+1)%3;
        if (!(Visited&(1<<Target))) break;
    }
    Sonar();
}
void FReefDive::Sonar()
{
    if (!Moving() || Paused) return;
    Ping=1.5f;
    if (Mode!=Roam) { Guided=true; Yaw=(Garden(Target)-Pos).Rotation().Yaw; }
}
bool FReefDive::Sheltered() const
{
    return Pos.Z<Bottom(Pos)+210.;
}
float FReefDive::Breaker() const
{
    if (Mode!=Escape) return 0;
    const float At=FMath::Fmod(Surge,6.5f);
    return FMath::SmoothStep(2.75f,3.48f,At)*(1-FMath::SmoothStep(4.62f,5.52f,At));
}
double FReefDive::Bottom(FVector P)
{
    // Sweep the animal's entire turn circle. Extending the support
    // beyond the paws keeps the paddle tips clear at a vertical bank.
    double Height=FReefFloor::Top(P);
    for (int I=0;I<12;++I)
    {
        const double Angle=UE_DOUBLE_PI*I/6.;
        Height=FMath::Max(Height,FReefFloor::Top(P+FVector(FMath::Cos(Angle)*148.,FMath::Sin(Angle)*148.,0)));
    }
    return Height+149.;
}
void FReefDive::Step(float Dt,FVector Input,bool Quick,bool Hold,const FLineage& F,FReefLog& Log)
{
    if (!Active() || Paused || Dt<=0) return;
    Time+=Dt;
    Ping=FMath::Max(0.f,Ping-Dt);
    Flash=FMath::Max(0.f,Flash-Dt);
    Morph=FMath::Max(0.f,Morph-Dt);
    Grow=FMath::Lerp(OldGrowth,float(Log.Count()),1.f-FMath::SmoothStep(0.f,1.8f,Morph));
    if (!Moving()) { Beat=FMath::FInterpTo(Beat,0.f,Dt,5.f); return; }
    Travel+=Dt;
    if (Mode==Escape) Surge+=Dt;
    const int At=Near();
    if (At!=ActiveBed) { ActiveBed=At; Restore=0; }
    const bool Attending=At>=0 && Hold;
    if (Attending) Target=At;
    const FVector To=Garden(Target)-Pos;
    if (Guided && !Attending && To.Size2D()>90.) Yaw=To.Rotation().Yaw;
    if (Mode!=Roam && AutoDepth && FMath::Abs(Input.Z)<.001 && Input.X>.05)
        Input.Z=FMath::Clamp(To.Z/480.,-.74,.74);
    // On a nearly vertical approach, let the swimmer finish changing
    // depth before it overshoots the objective and has to turn around.
    if (Guided && AutoDepth && !Attending && Input.X>.05)
        Input.X*=FMath::Clamp(To.Size2D()/285.,0.,1.);
    const FVector Local=Input.GetClampedToMaxSize(1.);
    const FVector Direction=FRotator(0,Yaw,0).RotateVector(Local);
    const bool Fast=Quick && !Attending && Direction.SizeSquared()>.04;
    const double Drive=(358.+17*F.Ranks[7]+9*F.Ranks[5]+18*FMath::Min(2,Log.Count())+
        (Log.Count()==3 ? 64. : 0.))*(Fast ? 1.56 : 1.);
    FVector Water=FVector::ZeroVector;
    if (Season()==1) Water=FVector(-52,36*FMath::Sin(Time*.88),-18);
    if (Season()==2) Water=FVector(12,32,47*FMath::Sin(.54*Time));
    if (Mode==Escape)
    {
        const double Drift=Breaker()*(Sheltered() ? .16 : 1.)*(1.-.125*F.Ranks[4]);
        Water=FVector(302*Drift,94*Drift*FMath::Sin(Surge),-21.*Drift);
    }
    const FVector Desired=Attending ? To.GetClampedToMaxSize(120.) : Direction*Drive+Water;
    Speed=FMath::Lerp(Speed,Desired,1.-FMath::Exp(-(Attending ? 12. : 6.8)*Dt));
    const FVector Before=Pos;
    Pos+=Speed*Dt;
    Pos=Pos.GetClampedToMaxSize2D(5000.);
    Pos.Z=FMath::Clamp(Pos.Z,Bottom(Pos),double(Surface));
    if (Pos.Z>=Surface || Pos.Z<=Bottom(Pos)+.01) Speed.Z=0;
    const FVector Actual=(Pos-Before)/Dt;
    const float Face=Actual.Size2D()>52 ? float(Actual.Rotation().Yaw) : Attending ? float(To.Rotation().Yaw) : Heading;
    const float TargetTurn=FMath::Clamp(FMath::FindDeltaAngleDegrees(Heading,Face)/48.f,-1.f,1.f);
    Turn=FMath::FInterpTo(Turn,TargetTurn,Dt,5.5f);
    Heading=FMath::FixedTurn(Heading,Face,Dt*177.f);
    Pitch=FMath::FInterpTo(Pitch,FMath::Clamp(float(FMath::RadiansToDegrees(FMath::Atan2(Actual.Z,FMath::Max(170.,Actual.Size2D())))),-50.f,45.f),Dt,5.75f);
    Beat=FMath::FInterpTo(Beat,FMath::Clamp(float(Actual.Size()/533.),0.f,1.f),Dt,6.f);
    if (Mode==Roam) return;
    if (Pos.Z>=OxyDepth) Air=FMath::Min(100.f,Air+Dt*38.f);
    else
    {
        const float Need=(Fast ? 4.1f : 2.45f)*(Season()==2 ? 1.28f : 1.f);
        Air-=Dt*Need/((Log.Beds ? 1.38f : 1.f)+.14f*F.Ranks[6]+.05f*F.Ranks[1]+.045f*F.Ranks[8]);
    }
    if (Air<=0 || Surge>=Limit || Travel>3599.f)
    {
        Washed=Surge>=Limit;
        Air=FMath::Max(0.f,Air);
        Mode=Lost; return;
    }
    Restore=Attending ? Restore+Dt : FMath::Max(0.f,Restore-Dt*1.6f);
    if (Restore<1.0f) return;
    Restore=0; ActiveBed=-1;
    Flash=2.85f; Last=At; Air=100;
    if (At==3)
    {
        Record=Log.Return(Travel);
        Mode=Safe;
        return;
    }
    Guided=false;
    Visited|=1<<At;
    OldGrowth=Grow;
    Log.Beds|=1<<At;
    Morph=1.8f;
    if (Visited==7) { Mode=Escape; Target=3; }
    else
    {
        double Nearest=1.e10;
        for (int I=0;I<3;++I) if (!(Visited&(1<<I)))
        {
            const double Gap=FVector::Dist(Pos,Garden(I));
            if (Gap<Nearest) { Nearest=Gap; Target=I; }
        }
    }
    Ping=1.5f;
}

// Sweep from the swimmer outwards. Retract immediately at a ridge and
// recover slowly to avoid moving through a coral head during a fast turn.
FVector FReefDive::Lens(float Dt)
{
    const FVector Axis=-FRotator(Tilt,ViewYaw-54.f*Reveal,0).Vector();
    const float Desired=490-100*Reveal;
    float Allowed=Desired;
    for (float D=35;D<=Desired+20;D+=19)
    {
        const FVector P=Pos+Axis*D;
        if (P.Z<=FReefFloor::Top(P)+45. || P.Z>=2520)
        { Allowed=FMath::Min(Allowed,FMath::Max(0.f,D-26)); break; }
    }
    CameraArm=FMath::Min(Allowed,CameraArm+480.f*Dt);
    FVector P=Pos+Axis*CameraArm;
    if (CameraArm<270)
    {
        // Look down from above the swimmer when reversing into a wall.
        const double Side=FMath::Min(1.,CameraArm/270.);
        const double Lift=FMath::Sqrt(FMath::Max(0.,1.-Side*Side));
        P.Z=FMath::Max(P.Z,Pos.Z+235.*Lift);
        P.Z=FMath::Max(P.Z,FReefFloor::Top(P)+52.);
    }
    return P;
}
