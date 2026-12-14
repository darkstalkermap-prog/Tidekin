#include "Evacuation.h"
#include "BasinScenery.h"
#include "Chronicle.h"
#include "Nursery.h"
#include "Settlements.h"
#include "Components/PoseableMeshComponent.h"

namespace TideRefuge
{
// Distances between knots vary considerably. Build travel times along each
// curved track once, including slope, so a bend never changes the gait abruptly.
struct FTrail
{
    struct FPoint { FVector P; double Time; };
    TArray<FPoint> Points;
    template<int N> explicit FTrail(const FVector (&Keys)[N])
    {
        Points.Add({Keys[0],0.});
        for (int I=0;I<N-1;++I)
        {
            const FVector Start=Keys[I],End=Keys[I+1];
            const double Length=FVector::Dist2D(Start,End);
            const int Steps=FMath::CeilToInt(Length/30.);
            const FVector A=(End-Keys[FMath::Max(0,I-1)]).GetSafeNormal2D()*Length;
            const FVector B=(Keys[FMath::Min(N-1,I+2)]-Start).GetSafeNormal2D()*Length;
            for (int J=1;J<=Steps;++J)
            {
                const FVector P=FMath::CubicInterp(Start,A,End,B,double(J)/Steps);
                const FVector D=P-Points.Last().P;
                // The longer eastern path bends around the launch site. Its
                // runners open their stride so both groups clear the low ground.
                const double Speed=(Keys[0].X>0 ? 459. : 425.)*GroundMotion::GradeFactor(P,D,0);
                const double T=Points.Last().Time+D.Size2D()/Speed;
                Points.Add({P,T});
            }
        }
    }

    FVector Position(double T) const
    {
        int A=0,B=Points.Num()-1;
        while (B-A>1)
        {
            const int Mid=(A+B)/2;
            if (T<Points[Mid].Time) B=Mid;
            else A=Mid;
        }
        const double Alpha=(T-Points[A].Time)/(Points[B].Time-Points[A].Time);
        return FMath::Lerp(Points[A].P,Points[B].P,FMath::Clamp(Alpha,0.,1.));
    }

    // Give the adult time to turn and call. The smaller runner follows with a
    // shorter stride, then pulls in close as the pair slow down on the shelf.
    double Progress(double Seconds,bool Child,bool& Done) const
    {
        const double Start=Child ? 0. : .63;
        const double End=Points.Last().Time-(Child ? .63 : 0.);
        constexpr double Ramp=.63;
        const double Duration=End-Start+Ramp;
        const double T=FMath::Max(0.,Seconds-(Child ? .56 : .32));
        Done=T>=Duration;
        if (Done) return End;
        if (T<Ramp) return Start+T*T/(2.*Ramp);
        if (T>Duration-Ramp) return End-FMath::Square(Duration-T)/(2.*Ramp);
        return Start+T-.5*Ramp;
    }
};

const FTrail& Trail(int Bank)
{
    // West skirts the huts and their ramps. East threads between the
    // workshop and the observatory wing, cutting inside the nearest mill.
    static const FVector West[]={
        {-1730,-563,0},{-2010,-603,0},{-2450,-368,0},{-3040,-207,0},
        {-3940,-125,0},{-4890,-149,0},{-5450,-80,0},{-6370,-137,0}};
    static const FVector East[]={
        {815,1280,0},{1110,1235,0},{1540,1080,0},{2010,985,0},
        {2710,1080,0},{3110,1110,0},{3400,951,0},{3690,612,0},
        {4080,290,0},{4560,123,0},{5340,75,0},{6260,128,0}};
    static const FTrail Paths[]={FTrail(West),FTrail(East)};
    return Paths[Bank];
}

// Non-interactive groups yield first. Start stepping aside before meeting
// a runner. Preserve the chosen side when the player is walking head-on.
FVector KeepClear(const FLineage& F,int Level,FVector P,FVector Forward,double& Offset,
    bool Child,const FRunner* Adult,double Dt)
{
    const FVector Across(-Forward.Y,Forward.X,0);
    const float Radius=Child ? 76.f : 112.f;
    double Shift=0,Closest=1.e9;
    for (int I=0;I<3;++I)
    {
        if (!F.Kin[I].Alive()) continue;
        const FVector Gap=P-F.Kin[I].Pos;
        const double Range=Radius+100.*F.Scale(I);
        const double Lateral=Across.Dot(Gap),Along=FMath::Abs(Forward.Dot(Gap));
        if (Along>Range*2.3 || FMath::Abs(Lateral)>Range || Gap.SizeSquared2D()>=Closest) continue;
        Closest=Gap.SizeSquared2D();
        const double Sign=FMath::Abs(Offset)>33. ? FMath::Sign(Offset) : (Lateral<0 ? -1. : 1.);
        Shift=FMath::Clamp(Sign*Range-Lateral,-Range,Range)*
            (1.-FMath::SmoothStep(Range*.68,Range*2.3,Along));
    }
    Offset=FMath::Lerp(Offset,Shift,1.-FMath::Exp(-12.*Dt));
    P+=Across*Offset;
    static const FSettlement Town;
    for (int Pass=0;Pass<3;++Pass)
    {
        const FVector Start=P;
        auto Separate=[&](const FRunner& Other,double Clearance)
        {
            const FVector D=P-Other.Pos;
            if (Other.Alive() && D.SizeSquared2D()<Clearance*Clearance)
                P=Other.Pos+D.GetSafeNormal2D(1.e-6,Across)*Clearance;
        };
        for (const auto& Grazer:F.Herd) Separate(Grazer,Radius+67.);
        for (int I=0;I<F.Enemies;++I) Separate(F.Enemy(I),Radius+88.);
        if (Adult) Separate(*Adult,181.);
        for (int I=0;I<3;++I) Separate(F.Kin[I],Radius+94.*F.Scale(I));
        P=FNurserySites::Resolve(BasinScenery::Resolve(Town.Resolve(Level,P,Radius),Radius),Radius);
        if (P.Equals(Start,.001)) break;
    }
    return P;
}
}

void FEvacuation::Init(USceneComponent* Root,FAnimalRig& Rig)
{
    for (int I=0;I<4;++I)
    {
        FAnimalMotion& A=Animals[I];
        if (!A.SetUp(Root,Rig,I%2 ? 2 : 0))
        {
            UE_LOG(LogTemp,Error,TEXT("Could not create Reedrunner resident %d"),I);
            continue;
        }
        A.Form=FReedStyle::Preset(I<2 ? 2 : 1);
        A.Phase=.23f*I;
        A.Skin->SetVisibility(false);
    }
}

void FEvacuation::Update(const FAnimalRig& Rig,const FChronicle& S,const FLineage& F,float Frame,bool Hide)
{
    const bool Present=S.Level>0 && S.Page!=EChapter::Title;
    const int Zone=Present && S.Run.Active() ? S.Run.Zone : 0;
    const int Alarm=Zone ? S.Run.Warned&3 : 0;
    const bool Reset=!Present || Zone!=Route || (Zone && S.Run.Elapsed<LastElapsed);
    LastElapsed=S.Run.Elapsed;
    Route=Present ? Zone : -1;
    if (Reset)
    {
        Moving=Arrived=0;
        SinceCall[0]=SinceCall[1]=0.;
        for (double& Offset:Side) Offset=0.;
    }
    for (auto& A:Animals) if (A.Skin) A.Skin->SetVisibility(Present && !Hide);
    if (!Present || (Frame<=0 && !Reset)) return;

    Age+=Frame;
    const int Plain[FLineage::TraitCount]={};
    for (int Bank=0;Bank<2;++Bank)
    {
        const int Bit=1<<Bank;
        const auto& Path=TideRefuge::Trail(Bank);
        const bool Called=(Alarm&Bit)!=0;
        const bool Start=Called && !((Moving|Arrived)&Bit);
        double& Clock=SinceCall[Bank];
        Clock=Called ? Clock+Frame : 0.;
        bool Both=true;
        for (int J=0;J<2;++J)
        {
            const int I=2*Bank+J;
            FRunner& R=Residents[I];
            bool Done=false;
            const double T=Path.Progress(Clock,J!=0,Done);
            Both&=Done;
            const FVector P=Path.Position(T);
            const FVector Along=(Path.Position(T+.13)-Path.Position(T-.13)).GetSafeNormal2D();
            const FVector Before=R.Pos;
            R.Pos=TideRefuge::KeepClear(F,S.Level,P,Along,Side[I],J!=0,J ? &Residents[I-1] : nullptr,Frame);
            R.Pace=!Reset && Frame>0 ? FMath::Min(560.,FVector::Dist2D(R.Pos,Before)/Frame) : 0.;
            // Turn in short steps to face the youngster, then turn uphill
            // again on its alarm. Follow the actual tangent when sidestepping.
            const FVector Direction=R.Pace>50 ? R.Pos-Before : (!Called || Done) && !J ? -Along : Along;
            if (Reset) R.Heading=(!J ? -Along : Along).Rotation().Yaw;
            const float OldHeading=R.Heading;
            R.Heading=FMath::FixedTurn(OldHeading,float(Direction.Rotation().Yaw),Frame*485.f);
            if (Frame>0)
            {
                const float Pivot=FMath::Abs(FMath::FindDeltaAngleDegrees(OldHeading,R.Heading));
                R.Pace=FMath::Max(R.Pace,FMath::DegreesToRadians(Pivot)*(J ? 14.f : 21.f)/Frame);
            }
        }
        Moving=(Moving&~Bit) | (Called && !Both ? Bit : 0);
        Arrived=(Arrived&~Bit) | (Both ? Bit : 0);
        for (int J=0;J<2;++J)
        {
            const int I=2*Bank+J;
            auto& A=Animals[I];
            if (!A.Skin || Hide) continue;
            const auto& R=Residents[I];
            const FVector Other=Residents[I^1].Pos;
            if (Reset)
            {
                A.PreviousYaw=R.Heading;
                A.Stance.Fresh=true;
                A.Acting=A.Signal=A.Still=A.Gallop=A.Motion=A.Searching=A.Turn=0;
            }
            // Calling adult, then the youngster's response. Between calls
            // they can sniff the bank or look up when the player approaches.
            const bool Rest=!(Moving&Bit);
            const double Beat=FMath::Fmod(Age+Bank*3.8+(J ? 0. : 1.4),14.);
            if ((Start && !J) || (Called && J && Clock>=.39 && Clock-Frame<.39) || (Rest && Beat<Frame))
                A.Signal=float(Rig.Signal.Duration);
            A.Relaxed=Rest;
            const FVector Target=FVector::Dist2D(R.Pos,F.Kin[F.Active].Pos)<480 ? F.Kin[F.Active].Pos : Other;
            const float Yaw=FMath::FindDeltaAngleDegrees(R.Heading,float((Target-R.Pos).Rotation().Yaw));
            A.LookAtYaw=FMath::Clamp(Yaw,-29.f,29.f);
            A.Soak=FMath::FInterpConstantTo(A.Soak,F.Wet(R.Pos) || S.Climate==1 ? 1.f : 0.f,Frame,.8f);
            A.Coloration(Bank ? 1 : 2,A.Soak);
            A.Play(Rig,R,false,J ? .66f : .96f,Plain,float(Age),Frame,.37f+I*.43f);
        }
    }
}
