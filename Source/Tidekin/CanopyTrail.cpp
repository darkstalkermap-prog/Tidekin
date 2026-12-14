#include "CanopyTrail.h"

FVector FCanopyTrail::Pad(int I)
{
    static const FVector Pads[Count]={
        {-6500,0,0},{-5410,0,160},{-4380,520,410},{-3270,1010,670},{-2160,400,810},
        {-1060,140,1150},{0,-450,1480},{1080,-1050,1580},{2170,-1220,1890},
        {3260,-830,2140},{4330,-610,2360},{5400,120,2620},{6760,400,2940},
        {-5410,1060,355},{-3270,-160,790},{-1060,-970,1260},{2170,-20,2070},{4330,510,2505}};
    return Pads[FMath::Clamp(I,0,Count-1)];
}
double FCanopyTrail::Radius(int I)
{
    static const double Widths[Count]={471,448,420,441,405,425,428,407,398,425,384,436,547,335,317,310,315,304};
    return Widths[FMath::Clamp(I,0,Count-1)];
}
int FCanopyTrail::Level(int I)
{
    static constexpr int Levels[]={1,3,5,8,10};
    return Gold(I) ? Levels[FMath::Clamp(I-13,0,4)] : I;
}
int FCanopyTrail::Fork(int L)
{
    for (int I=Goal+1;I<Count;++I) if (Level(I)==L) return I;
    return INDEX_NONE;
}

bool FCanopyRecord::Valid() const
{
    return Seeds>=0 && Seeds<=31 && FMath::IsFinite(Best) && Clean>=0 && Clean<=12 &&
        ((Best==0 && Clean==0) || (Best>=8 && Best<=86400));
}
void FCanopyRecord::Pack(FArchive& Ar)
{
    Ar<<Seeds<<Best<<Clean;
    if (!Valid()) Ar.SetError();
}
bool FCanopyRecord::Arrive(float Seconds,int Centers)
{
    if (!FMath::IsFinite(Seconds) || Seconds<8 || Seconds>86400 || Centers<0 || Centers>12) return false;
    const bool Faster=Best<=0 || Seconds<Best;
    if (Faster) Best=Seconds;
    Clean=FMath::Max(Clean,Centers);
    return Faster;
}

const TCHAR* FCanopyTrail::Part(int Stage)
{
    return Stage>=3 ? TEXT("Balance tail") : Stage==2 ? TEXT("Climbing pads") :
        Stage==1 ? TEXT("Spring legs") : TEXT("Reedrunner");
}
const TCHAR* FCanopyTrail::Gift(int Stage)
{
    return Stage>=3 ? TEXT("Shorter dodge recovery") : Stage==2 ? TEXT("Faster uphill travel") :
        Stage==1 ? TEXT("Dodging uses less breath") : TEXT("Take a gold path to evolve");
}
void FCanopyTrail::Start(const FCanopyRecord& Book,bool Briefing)
{
    *this=FCanopyTrail{};
    Growth=StartGrowth=Book.Stage();
    State=Briefing ? Brief : Ready;
}
void FCanopyTrail::Choose()
{
    if (State!=Ready || Paused || Charging || !HasChoice()) return;
    Target=Gold(Target) ? Level(Target) : Fork(Level(Target));
    Angle=0;
}
double FCanopyTrail::Gap() const { return FVector::Dist2D(Pos,Pad(Target)); }
double FCanopyTrail::Reach(const FLineage& F) const
{
    const double Height=Pad(Target).Z-Pos.Z;
    return 1980.+85.*FMath::Min(1.f,Growth)+35*F.Ranks[0]+25*F.Ranks[5]-Height*.18;
}
double FCanopyTrail::SafeRadius() const
{
    // Keep room behind all four paws and for the landing compression.
    return Radius(Target)-149.+19.*FMath::Clamp(Growth-1.f,0.f,1.f);
}
float FCanopyTrail::CycleTime() const
{
    return Gold(Target) ? 1.14f : 1.36f;
}
double FCanopyTrail::Wind(const FLineage& F) const
{
    const double Peak=Gold(Target) ? 159. : Level(Target)<=2 ? 20. : 114.;
    return Peak*FMath::Sin(Time*1.57+Target*1.03)*(1.-.3*FMath::Max(0.f,Growth-2.f)-.06*F.Ranks[2]);
}
float FCanopyTrail::Optimum(const FLineage& F) const
{
    return float((Gap()-200.)/(Reach(F)-200.));
}
float FCanopyTrail::Window(const FLineage& F) const
{
    const double R=SafeRadius(),W=Wind(F);
    return float(FMath::Sqrt(FMath::Max(0.,R*R-W*W))/(Reach(F)-200.));
}
FVector FCanopyTrail::Aim(const FLineage& F,float Power) const
{
    const FVector Ahead=(Pad(Target)-Pos).GetSafeNormal2D();
    const FVector Side(-Ahead.Y,Ahead.X,0);
    FVector Point=Pos+Ahead*(200.+(Reach(F)-200.)*Power)+Side*Wind(F);
    Point.Z=Pad(Target).Z;
    return Point;
}
FVector FCanopyTrail::Flight(float T,FVector End) const
{
    const FVector StartPos=State==Aloft ? From : Pos;
    const double H=285.+FVector::Dist2D(Pad(Target),StartPos)*.097;
    return FMath::Lerp(StartPos,End,double(T))+FVector(0,0,4.*T*(1.-T)*H);
}

void FCanopyTrail::Step(float Dt,FVector Input,bool Jump,bool Call,const FLineage& F,FCanopyRecord& Book)
{
    if (Paused || !Active() || Dt<=0) return;
    Time+=Dt;
    Flash=FMath::Max(0.f,Flash-Dt);
    Morph=FMath::Max(0.f,Morph-Dt);
    Growth=FMath::Lerp(StartGrowth,float(Book.Stage()),1-FMath::SmoothStep(0.f,1.35f,Morph));
    Land=FMath::Max(0.f,Land-Dt/.44f);
    if (State==Brief || State==Home) { Beat+=Dt; return; }
    if (State==Nest)
    {
        Facing=FMath::FixedTurn(Facing,-30.f,Dt*140);
        if (Call)
        {
            State=Home;
            NewBest=Book.Arrive(Timer,Centers);
            Beat=0;
        }
        return;
    }
    if (Timer>0 || Jump || Input.SizeSquared()>.001) Timer=FMath::Min(86400.f,Timer+Dt);
    if (State==Recover)
    {
        // The vine catches the animal over open air. Swing back to the
        // last secure crown instead of passing through the trunk on a fall.
        RecoverTime+=Dt;
        const double U=FMath::Min(1.,RecoverTime/.81);
        const double Travel=FMath::SmoothStep(0.,1.,U);
        Pos=FMath::Lerp(Mark,From,Travel);
        // Pull away from the destination lip before lowering the cradle.
        Pos.Z=FMath::Lerp(Mark.Z,From.Z,Travel*Travel*Travel)+110.*FMath::Sin(U*UE_DOUBLE_PI);
        Arc=.61f+.39f*float(U);
        if (U>=1)
        {
            State=Ready; Pos=From; Land=1; Arc=-1; Flash=1.65f;
            Load=Hold=Charge=0;
        }
        return;
    }
    if (State==Aloft)
    {
        Arc=FMath::Min(1.f,Arc+Dt/Duration);
        const FVector Axis=(Pad(Target)-From).GetSafeNormal2D();
        const FVector Side(-Axis.Y,Axis.X,0);
        Facing=FMath::FixedTurn(Facing,float(Axis.Rotation().Yaw),Dt*290.f);
        // Give the player a little over half the jump to correct a weak
        // spring or a gust. Commit before the feet open for landing.
        if (Arc<=.60f)
        {
            Steer+=(Axis*Input.X+Side*Input.Y)*Dt*294.;
            Steer=Steer.GetClampedToMaxSize(162.);
        }
        const FVector Predicted=Mark+Steer;
        const FVector Delta=Predicted-Pad(Target);
        const bool Safe=Delta.Size2D()<=SafeRadius();
        const double T=FMath::SmoothStep(.58,1.,double(Arc));
        // Settle on the wide inner disk. The final step is toward the
        // nest, which keeps the approach lane clear for its returning parent.
        const FVector GoalPoint=Pad(Target)+(Target==Goal ? FVector::ZeroVector : Delta*.34);
        const FVector End=FMath::Lerp(Pad(Target)+Delta.GetClampedToMaxSize2D(SafeRadius()),GoalPoint,T);
        Pos=Flight(Arc,End);
        if (!Safe && Arc>=.61f)
        {
            State=Recover; Mark=Pos; RecoverTime=0; Chain=0; Miss=true;
            ++Faults;
            return;
        }
        if (Arc<1.f) return;
        Arc=-1; Land=1; Current=Target; Miss=false;
        Visited|=1<<Current;
        Perfect=Delta.Size2D()<=SafeRadius()*.5;
        if (Perfect) { ++Chain; ++Centers; } else Chain=0;
        const int Seed=Gold(Current) ? (1<<(Current-Goal-1)) : 0;
        Taken=Seed && !(Book.Seeds&Seed);
        StartGrowth=Growth;
        Book.Seeds|=Seed;
        Flash=Taken ? 2.7f : 1.25f;
        Morph=1.35f;
        State=Current==Goal ? Nest : Ready;
        if (State==Ready) Target=Level(Current)+1;
        Angle=0;
        return;
    }
    if (State!=Ready) return;
    const bool Released=Charging && !Jump;
    Charging=Jump;
    if (Jump || Released)
    {
        Pace=0;
        Velocity=FVector::ZeroVector;
        if (Jump)
        {
            Hold+=Dt;
            Charge=1.f-FMath::Abs(1.f-FMath::Fmod(Hold/CycleTime(),2.f));
            Load=FMath::FInterpTo(Load,.37f+.63f*Charge,Dt,12.f);
        }
        if (Released)
        {
            From=Pos;
            Mark=Aim(F,Charge);
            Duration=float(FMath::Sqrt(8.*(285.+Gap()*.097)/2600.));
            Arc=0;
            State=Aloft; Hold=Charge=Load=0; Steer=FVector::ZeroVector;
            Flash=0; Miss=false; Angle=0;
        }
    }
    else
    {
        const FVector AimDir=FRotator(0,View,0).RotateVector(Input.GetClampedToMaxSize(1.));
        Velocity=FMath::Lerp(Velocity,AimDir*300.,1.-FMath::Exp(-13.*Dt));
        const FVector Offset=Pos+Velocity*Dt-Pad(Current);
        const FVector Old=Pos;
        Pos=Pad(Current)+Offset.GetClampedToMaxSize2D(Radius(Current)-165.);
        Pace=FMath::Clamp(float(FVector::Dist(Old,Pos)/Dt/300.),0.f,1.f);
    }
    const float Heading=Velocity.Size2D()>64 ? float(Velocity.Rotation().Yaw) : float((Pad(Target)-Pos).Rotation().Yaw);
    Facing=FMath::FixedTurn(Facing,Heading,Dt*238.f);
}
bool FCanopyTrail::Obstructed(FVector P,double Margin)
{
    for (int I=0;I<Count;++I)
    {
        const FVector Top=Pad(I);
        if (P.Z<Top.Z+Margin && FVector::DistSquared2D(P,Top)<FMath::Square(Radius(I)+Margin)) return true;
    }
    return false;
}
FVector FCanopyTrail::Camera(float Dt,bool Steady)
{
    const float Yaw=State==Nest || State==Home ? -30.f :
        float((Pad(Target)-(State==Aloft || State==Recover ? From : Pos)).Rotation().Yaw);
    const float DesiredYaw=Yaw+Angle;
    View=FMath::FixedTurn(View,DesiredYaw,FMath::Min(171.f,10.f+FMath::Abs(FMath::FindDeltaAngleDegrees(View,DesiredYaw))*6.f)*Dt);
    const float Show=Steady || State!=Ready || Charging || Pace>.01f || !Taken ? 0.f :
        FMath::SmoothStep(.1f,.86f,Flash)*(1.f-FMath::SmoothStep(1.9f,2.7f,Flash));
    Reveal=FMath::FInterpTo(Reveal,Show,Dt,9.f);
    // Tilt toward tall takeoffs. Ease around one shoulder to expose the
    // landing point and the unfolding legs, then return behind the animal.
    const float Rise=float(Pad(Target).Z-(State==Ready ? Pos.Z : From.Z));
    const float High=FMath::Clamp((Rise-160.f)*.043f,0.f,12.f);
    const float Air=Arc<0.f || Steady ? 0.f : FMath::Square(FMath::Sin(Arc*UE_PI));
    AutoTilt=FMath::FInterpTo(AutoTilt,High*(1.f-Air)-5.f*Air,Dt,10.f);
    const float Tilt=FMath::Clamp(Pitch+AutoTilt,-45.f,-4.f);
    const FVector EyeDir=-FRotator(Tilt,View-46*Reveal-18*Air,0).Vector();
    const FVector Center=Pos+FVector(0,0,91);
    float Allowed=595-66*Reveal;
    for (float D=34;D<Allowed+29;D+=22)
    {
        if (Obstructed(Center+EyeDir*D,48.)) { Allowed=FMath::Min(Allowed,FMath::Max(0.f,D-32)); break; }
    }
    CameraArm=FMath::Min(Allowed,CameraArm+Dt*530);
    FVector Lens=Center+EyeDir*CameraArm;
    if (CameraArm<320.f)
    {
        Lens.Z=FMath::Max(Lens.Z,Center.Z+FMath::Sqrt(320.*320.-CameraArm*CameraArm));
        while (Obstructed(Lens,55.)) Lens.Z+=24.;
    }
    return Lens;
}
