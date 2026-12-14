#include "Windway.h"

bool FWindLog::Valid() const
{
    for (int I=0;I<3;++I)
    {
        if (Best[I]<0 || Best[I]>6+I || !FMath::IsFinite(Seconds[I])) return false;
        if (Best[I]==0) { if (Seconds[I]!=0) return false; }
        else if (!Saved(I) || !Open(I) || Seconds[I]<8 || Seconds[I]>120) return false;
    }
    return true;
}

void FWindLog::Pack(FArchive& Ar)
{
    for (int I=0;I<3;++I) Ar<<Best[I]<<Seconds[I];
    if (!Valid()) Ar.SetError();
}

const TCHAR* FWindway::Name(int I)
{
    return I==0 ? TEXT("First light") : I==1 ? TEXT("Saltwind") : TEXT("The high pass");
}
const TCHAR* FWindway::Place(int I)
{
    return I==0 ? TEXT("Over the pond to Dawn Spires") : I==1 ? TEXT("Between the lagoons of Glass Fen") :
        TEXT("From Frostcap across the forest");
}
FVector2D FWindway::Target(int I) const
{
    static const FVector2D Turns[][8]={
        {{0,0},{690,120},{620,-465},{-250,-465},{-825,160},{0,380},{},{}},
        {{-385,-80},{480,-380},{1000,280},{115,620},{-960,-120},{-680,-550},{320,180},{}},
        {{175,305},{-850,-280},{125,-615},{1030,310},{240,650},{-960,130},{-180,-615},{740,110}}
    };
    return Turns[Route][FMath::Clamp(I,0,Gates()-1)];
}
FVector FWindway::Forward() const
{
    return Route==0 ? FVector(1,0,0) : Route==1 ? FVector(0,-1,0) : FVector(-.96,.28,0);
}
FVector FWindway::Center(float Along) const
{
    const FVector Origin=Route==0 ? FVector(-12100,0,0) : Route==1 ?
        FVector(0,12650,0) : FVector(15700,-1700,0);
    // Broad currents follow the obstacle profile at the edges of the
    // playable corridor. Leave space under even the deepest allowed dive.
    auto Flow=[Along](double Begin,double End){ return FMath::SmoothStep(Begin,End,double(Along)); };
    const double Altitude=Route==0 ? 2700.+1900.*(1.-Flow(3600,11500))+2650.*Flow(13700,23400) :
        Route==1 ? 2510.+2060.*(1.-Flow(3650,11200))+2170.*Flow(17100,23900) :
        2840.+2580.*(1.-Flow(5000,12800))+1700.*Flow(19200,24900);
    return FVector(Origin.X,Origin.Y,Altitude)+Forward()*Along;
}
FVector FWindway::Gate(int I) const
{
    const auto Aim=Target(I);
    return Center(At(I))+Right()*Aim.X+FVector::UpVector*Aim.Y;
}
FVector FWindway::Position() const
{
    return Center(Distance)+Right()*Offset.X+FVector::UpVector*Offset.Y;
}
FRotator FWindway::Attitude() const
{
    const auto Slope=Center(Distance+50)-Center(Distance);
    return FRotator(Slope.Rotation().Pitch+Climb*19.,Forward().Rotation().Yaw+Bank*16.,Bank*40.);
}
float FWindway::Wind(float Along) const
{
    if (Route==0) return 0;
    const float Beat=Along/Spacing();
    return DriftScale*(Route==1 ? 88.f : 140.f)*FMath::Sin(Beat*2.8f+.9f);
}

void FWindway::Choose(int Course)
{
    *this=FWindway{};
    Route=FMath::Clamp(Course,0,2);
    Mode=EFlight::Map;
}
void FWindway::Start(const FBodyPlan& Body)
{
    Choose(Route);
    Mode=EFlight::Flying;
    Speed=870+Route*80;
    Steer=560+Body.Marks[FBodyPlan::Wind]*17;
    Rise=500+Body.Marks[FBodyPlan::Tide]*16;
    DriftScale=1.f-.065f*Body.Marks[FBodyPlan::Stone];
}
void FWindway::Advance(float Dt,FVector2D Input,bool Hurry,bool Brake)
{
    if (Mode!=EFlight::Flying || Dt<=0) return;
    const double Rate=Brake ? .59 : Hurry ? 1.48 : 1.;
    const double TargetSpeed=(870+Route*80)*Rate;
    const double Damping=8.+(Brake ? 6. : 0.);
    Input=Input.GetClampedToMaxSize(1.);
    // Substeps evaluate the actual crossing of each hoop, including the final
    // fraction of a frame. A fast pass cannot skip or count a gate twice.
    while (Dt>0 && Next<Gates())
    {
        float Step=FMath::Min(Dt,1.f/120);
        Speed=FMath::Lerp(double(Speed),TargetSpeed,1.-FMath::Exp(-4.*Step));
        const float Left=At(Next)-Distance;
        const bool Cross=Left<=Step*Speed;
        if (Cross) Step=Left/Speed;
        const FVector2D TargetVelocity(Input.X*Steer+Wind(Distance),Input.Y*Rise);
        Velocity=FMath::Lerp(Velocity,TargetVelocity,1.-FMath::Exp(-Damping*Step));
        Offset+=Velocity*Step;
        for (int I=0;I<2;++I)
        {
            const double Limit=I ? 950. : 1750.;
            if (FMath::Abs(Offset[I])>Limit)
            {
                Offset[I]=FMath::Clamp(Offset[I],-Limit,Limit);
                Velocity[I]=0;
            }
        }
        const float Response=1.f-FMath::Exp(-7.f*Step);
        Bank=FMath::Lerp(Bank,float(FMath::Clamp(Velocity.X/Steer,-1.,1.)),Response);
        Climb=FMath::Lerp(Climb,float(Velocity.Y/Rise),Response);
        Distance=Cross ? At(Next) : Distance+Speed*Step;
        Flash=FMath::Max(0.f,Flash-Step);
        Time+=Step;
        Dt-=Step;
        if (Cross)
        {
            const bool Hit=(Offset-Target(Next)).SizeSquared()<=FMath::Square(Radius());
            if (Hit)
            {
                HitMask|=1<<Next;
                ++Hits;
                Longest=FMath::Max(Longest,++Chain);
            }
            else Chain=0;
            ++Next;
            Flash=1.f;
            if (Next==Gates()) Mode=EFlight::Home;
        }
    }
}
void FWindway::Complete(FWindLog& Book)
{
    if (Mode!=EFlight::Home || Hits<Goal() || !Book.Open(Route)) return;
    First=!Book.Saved(Route);
    Record=Hits>Book.Best[Route] || (Hits==Book.Best[Route] && Time<Book.Seconds[Route]);
    if (Record)
    {
        Book.Best[Route]=Hits;
        Book.Seconds[Route]=Time;
    }
}
