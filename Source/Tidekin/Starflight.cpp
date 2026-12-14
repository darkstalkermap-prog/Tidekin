#include "Starflight.h"
#include "GameFramework/PlayerController.h"

namespace TideSky
{
    // Distances in survey kilometres, with interplanetary distances compressed.
    struct FBody
    {
        const TCHAR* Name;
        FVector Place;
        double Radius;
    };
    static const FBody System[]={
        {TEXT("Orra"),FVector(2710,0,0),615.},
        {TEXT("Cinder"),FVector(4140,-2310,430),328.},
        {TEXT("Halcyon"),FVector(7220,4730,570),935.},
        {TEXT("Rime"),FVector(4100,2240,-708),275.}
    };

    // A tangent to the nearest exclusion sphere lets the pilot reach the far
    // side of a planet. A fixed up vector breaks deadlock on a direct heading.
    FVector Bypass(const FVector& Position,int32 Target,FVector Desired)
    {
        double Nearest=Desired.Size();
        FVector Result=Desired.GetSafeNormal();
        for (int32 I=0;I<FStarflight::Bodies;++I)
        {
            if (I==Target) continue;
            const FVector To=FStarflight::Center(I)-Position;
            const double D=To.Size(), Az=To.Dot(Desired.GetSafeNormal());
            if (Az<=0. || Az>=Nearest) continue;
            const double Padding=FStarflight::Floor(I)+195.;
            const FVector Cross=To-Az*Desired.GetSafeNormal();
            if (Cross.SizeSquared()>Padding*Padding) continue;
            const FVector Axis=To.GetSafeNormal();
            FVector Side=Desired-Axis*Desired.Dot(Axis);
            if (Side.SizeSquared()<.1) Side=FVector::CrossProduct(Axis,FMath::Abs(Axis.Z)>.9 ? FVector::RightVector : FVector::UpVector);
            const double S=FMath::Min(1.,Padding/D);
            Result=Axis*FMath::Sqrt(1.-S*S)+Side.GetSafeNormal()*S;
            Nearest=Az;
        }
        return Result;
    }
}

FVector FStarflight::Center(int32 Index) { return TideSky::System[Index].Place; }
double FStarflight::Radius(int32 Index) { return TideSky::System[Index].Radius; }
double FStarflight::Floor(int32 Index) { return Radius(Index)*2.40; }
const TCHAR* FStarflight::Name(int32 Index) { return TideSky::System[Index].Name; }

int32 FStarflight::Count() const
{
    int32 N=0;
    for (int32 I=0;I<Bodies;++I) N+=Known(I);
    return N;
}

float FStarflight::EchoCenter() const
{
    constexpr float Peaks[Bodies]={.62f,.43f,.76f,.55f};
    return Peaks[Target];
}

float FStarflight::EchoMargin() const
{
    constexpr float Widths[Bodies]={.14f,.12f,.10f,.09f};
    return Widths[Target];
}

void FStarflight::Pack(FArchive& Ar)
{
    Ar<<Scans;
    if (Ar.IsLoading())
    {
        // The version 8 catalogue contains only the map. Version 9 reads
        // the earned echoes separately after this block.
        Echoes=0;
        if (!Valid()) Ar.SetError();
        else Begin();
    }
}

void FStarflight::Begin()
{
    const int32 Archive=Scans, Preserved=Echoes;
    *this=FStarflight{};
    Scans=Archive;
    Echoes=Preserved;
    if (Complete() && Echoes!=Scans)
        while (Target+1<Bodies && Echoed(Target)) ++Target;
    if (!Complete() && Known(0)) Cycle(true);
    Aim();
}

void FStarflight::Aim()
{
    const FRotator Bearing=(Center(Target)-Position).Rotation();
    Yaw=Bearing.Yaw;
    Pitch=Bearing.Pitch;
}

void FStarflight::Cycle(bool Unvisited)
{
    for (int32 I=0;I<Bodies;++I)
    {
        Target=(Target+1)%Bodies;
        if (!Unvisited || !Known(Target)) break;
    }
    Report=Signal=EchoSweep=EchoFlash=0;
    EchoTap=-1;
}

bool FStarflight::InRange() const
{
    const FVector Offset=Center(Target)-Position;
    return Offset.Size()<=3.34*Radius(Target) &&
        Velocity.SizeSquared()<140.*140. &&
        FRotator(Pitch,Yaw,0).Vector().Dot(Offset.GetSafeNormal())>.961;
}

void FStarflight::Step(const FStarHelm& Helm,float Dt)
{
    // Short, bounded integration steps keep steering and atmosphere contacts
    // comparable on a slow laptop and on a high-refresh desktop.
    if (Dt<=0.f) return;
    // Score the frame that the pilot actually saw, once per key press.
    // A first-pass hit belongs to the scan and commits only if it finishes.
    auto CommitEcho=[&]()
    {
        if (InBand(EchoTap))
        {
            Echoes|=1<<Target;
            EchoFlash=1.f;
        }
    };
    if (Helm.Pulse && !Echoed(Target) && EchoTap<0 && InRange())
    {
        EchoTap=EchoPointer();
        if (Known(Target)) CommitEcho();
    }
    const int32 Passes=FMath::CeilToInt(Dt*120.f);
    const float Delta=Dt/Passes;
    Assisted=Helm.Assist && !Helm.Brake;
    for (int32 Pass=0;Pass<Passes;++Pass)
    {
        Clock+=Delta;
        EchoFlash=FMath::Max(0.f,EchoFlash-Delta);
        Correction=FMath::Max(0.f,Correction-Delta);
        Report=FMath::Max(0.f,Report-Delta);
        if (Assisted && Report<=0 && Known(Target) && !Complete()) Cycle(true);

        double Turn=Helm.Turn, Lift=Helm.Climb;
        FVector Desired;
        if (Assisted)
        {
            const FVector To=Center(Target)-Position;
            const FVector Route=TideSky::Bypass(Position,Target,To);
            const FRotator Bearing=Route.Rotation();
            const double Error=FMath::FindDeltaAngleDegrees(Yaw,Bearing.Yaw);
            Turn=FMath::Clamp(Error*.075,-1.,1.);
            Lift=FMath::Clamp((Bearing.Pitch-Pitch)*.087,-1.,1.);
            const double Approach=FMath::Clamp(1.68*(To.Size()-Radius(Target)*3.08),-140.,1120.);
            const double Pointed=FMath::Max(0.,Route.Dot(FRotator(Pitch,Yaw,0).Vector()));
            Desired=Route*(Approach*Pointed);
        }
        else Desired=FRotator(Pitch,Yaw,0).Vector()*Helm.Thrust*(Helm.Boost ? 1450. : 710.);
        Yaw=FRotator::NormalizeAxis(Yaw+Turn*82.*Delta);
        Pitch=FMath::Clamp(Pitch+Lift*66.*Delta,-89.,89.);
        Bank=FMath::Lerp(Bank,float(Turn),1.f-FMath::Exp(-6.f*Delta));
        Engine=FMath::Lerp(Engine,Helm.Brake ? 0.f : float(Desired.Size()/1120.),1.f-FMath::Exp(-7.f*Delta));
        const double Response=Helm.Brake ? 9. : Assisted ? 6. : Helm.Thrust==0 ? .88 : 2.6;
        Velocity+=((Helm.Brake ? FVector::ZeroVector : Desired)-Velocity)*(1.-FMath::Exp(-Response*Delta));
        Position+=Velocity*Delta;
        // Slide along a tangential orbit instead of stopping the ship on impact.
        for (int32 I=0;I<Bodies;++I)
        {
            const FVector Outer=Position-Center(I);
            if (Outer.SizeSquared()>=FMath::Square(Floor(I))) continue;
            const FVector N=Outer.GetSafeNormal(UE_SMALL_NUMBER,FVector::UpVector);
            Position=Center(I)+N*Floor(I);
            Velocity-=N*FMath::Min(0.,N.Dot(Velocity));
            Correction=1.2f;
        }
        if (Position.SizeSquared()>Limit*Limit)
        {
            const FVector N=Position.GetSafeNormal();
            Position=N*Limit;
            Velocity-=N*FMath::Max(0.,N.Dot(Velocity));
            Correction=1.2f;
        }
        // Manual flight can survey by coasting to a stop at the same distance.
        if (!Known(Target))
        {
            Signal=FMath::Clamp(Signal+Delta*(InRange() ? .50f : -.70f),0.f,1.f);
            if (Signal<=0) EchoTap=-1;
            if (Signal<1.f) continue;
            Scans|=1<<Target;
            Report=4.20f;
            CommitEcho();
            EchoTap=-1;
        }
        // Missed windows repeat during the report and on return flights.
        // They never slow the required survey or issue provisions twice.
        if (!Echoed(Target))
        {
            EchoSweep+=Delta*.5f;
            if (!InRange() || EchoSweep>=1.f)
            {
                EchoSweep=0;
                EchoTap=-1;
            }
        }
    }
}

bool FStarflight::Input(APlayerController& PC,float Dt)
{
    if (PC.WasInputKeyJustPressed(EKeys::P)) return true;
    if (PC.WasInputKeyJustPressed(EKeys::T)) Cycle();
    if (PC.WasInputKeyJustPressed(EKeys::H)) Chart=!Chart;
    auto Key=[&](FKey K){return PC.IsInputKeyDown(K) ? 1.f : 0.f;};
    FStarHelm Helm;
    Helm.Turn=Key(EKeys::D)-Key(EKeys::A);
    Helm.Climb=Key(EKeys::Up)-Key(EKeys::Down);
    Helm.Thrust=Key(EKeys::W)-Key(EKeys::S);
    Helm.Brake=PC.IsInputKeyDown(EKeys::SpaceBar);
    Helm.Boost=PC.IsInputKeyDown(EKeys::LeftShift);
    Helm.Assist=PC.IsInputKeyDown(EKeys::E);
    Helm.Pulse=PC.WasInputKeyJustPressed(EKeys::Q);
    Step(Helm,Dt);
    return false;
}

