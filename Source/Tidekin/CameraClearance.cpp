#include "CameraClearance.h"

#include "BasinScenery.h"
#include "BodyPlan.h"
#include "Fauna.h"
#include "GroundMotion.h"
#include "Lineage.h"
#include "Nursery.h"
#include "Settlements.h"
#include "Sunburst.h"
#include "Terrain.h"

void FShorePose::Capture(FRunner& Animal,const FAnimalRig& Rig,TConstArrayView<FTransform> Local,
    const FTransform& Body,const FSunburst& Fan)
{
    Points.Reset();
    for (auto& Disk:Animal.Reach) Disk=FVector3f::ZeroVector;
    if (!Animal.Alive() || !Local.IsValidIndex(Rig.Tip) || !Local.IsValidIndex(Rig.Neck) || Rig.BindPose.Num()!=Local.Num() ||
        Rig.Ground.Parents.Num()!=Local.Num()) return;

    TArray<FTransform,TInlineAllocator<64>> Pose;
    Pose.Reserve(Local.Num());
    for (int I=0;I<Local.Num();++I)
    {
        const int Parent=Rig.Ground.Parents[I];
        Pose.Add(Parent<0 ? Local[I] : Local[I]*Pose[Parent]);
    }
    const FQuat Heading=FRotator(0,Animal.Heading,0).Quaternion();
    auto Include=[&](int Part,FVector Point,double Radius)
    {
        Points.Add({Point,Radius});
        // Expand a disk around each cluster independently. Including slope
        // and body scale here keeps the cached offsets valid after a turn.
        const FVector LocalPoint=Heading.UnrotateVector(Point-Animal.Pos);
        const FVector2D Center(LocalPoint.X,LocalPoint.Y);
        FVector3f& Disk=Animal.Reach[Part];
        const FVector2D Old(Disk.X,Disk.Y);
        const double Gap=(Center-Old).Size();
        const double R=Radius+4.; // Allow one frame of flutter before the next solve.
        if (Disk.Z<=0 || R>=Gap+Disk.Z)
            Disk=FVector3f(float(Center.X),float(Center.Y),float(R));
        else if (Gap+R>Disk.Z)
        {
            const double Next=.5*(Gap+R+Disk.Z);
            const FVector2D Shift=Old+(Center-Old)*((Next-Disk.Z)/Gap);
            Disk=FVector3f(float(Shift.X),float(Shift.Y),float(Next));
        }
    };
    const auto& Bind=Rig.BindPose;
    const double Scale=Body.GetScale3D().GetMax();
    auto Landmark=[&](int Part,int Bone,FVector Position,double Radius)
    {
        const FVector Mesh=Pose[Bone].TransformPosition(Bind[Bone].InverseTransformPosition(Position));
        Include(Part,Body.TransformPosition(Mesh),Radius*Scale);
    };
    // Branch and vane tips are the authoring coordinates from Reed12.
    // Animation includes changes to head size, cheek yaw and inherited ranks.
    for (int Bone:Rig.Gills)
    {
        if (Local[Bone].GetScale3D().Y<.08) continue;
        const double Side=FMath::Sign(Bind[Bone].GetLocation().Y);
        for (int I=0;I<4;++I)
            Landmark(Side<0 ? FRunner::LeftFan : FRunner::RightFan,Bone,
                FVector(35.8+6.02*I,Side*(45.16-4.1*I),66.7-5.4*I),3.);
    }
    for (int Bone:Rig.Sails)
    {
        if (Local[Bone].GetScale3D().Y<.08) continue;
        const double Side=FMath::Sign(Bind[Bone].GetLocation().Y);
        for (int I=0;I<=8;++I)
        {
            const double U=I/8.,Wave=FMath::Sin(UE_DOUBLE_PI*U);
            const FVector Tip(-63.-8.*Wave+36.*U*U,Side*(28.+27.*U+3.6*Wave),
                96.-40.*U+4.2*FMath::Cos(UE_DOUBLE_PI*U));
            Landmark(Side<0 ? FRunner::LeftFin : FRunner::RightFin,Bone,Tip,3.);
        }
    }
    for (const FVector& P:{FVector(-119,0,38.9),FVector(-111,0,41.91),FVector(-103,0,41.23),
        FVector(-94,0,39.91),FVector(-96,0,27.1),FVector(-111,0,30.)})
        Landmark(FRunner::Fluke,Rig.Tip,P,4.);
    Fan.Outline(Bind[Rig.Neck],Pose[Rig.Neck]*Body,[&](FVector Point,double Radius)
    {
        Include(Heading.UnrotateVector(Point-Animal.Pos).Y<0 ? FRunner::LeftFan : FRunner::RightFan,Point,Radius);
    });
}

FVector FShoreLens::Sweep(const FVector& Start,const FVector& End) const
{
    const FVector Streets=Town.Camera(Level,Start,End);
    const FVector ClearPath=BasinScenery::Camera(Start,Streets);
    return FNurserySites::Camera(Start,ClearPath,West,East);
}

FVector FShoreLens::Focus(const FVector& Leader,const FVector& Lagged) const
{
    // A switch, dodge or large turn can place the filtered target inside a
    // trunk. Starting the arm sweep there allows it to exit through the trunk.
    FVector Result=Lagged;
    if (FVector::DistSquared(Leader,Lagged)>FMath::Square(8.))
    {
        const FVector Stop=Sweep(Leader,Lagged);
        if (!Stop.Equals(Lagged,.001))
        {
            // Reserve a small gap so the next sweep has a positive entry.
            const double Length=FVector::Dist(Leader,Stop);
            Result=Leader+(Stop-Leader).GetSafeNormal()*FMath::Max(0.,Length-14.);
        }
    }
    Result.Z=FMath::Max(Result.Z,Terrain::Height(Result)+43.);
    return Result;
}

float FShoreLens::KinLift(const FLineage& Family,const FBodyPlan& Form,const FVector& Target,
    const FVector& Ahead,float Distance,float Pitch,float& Raise,const FShorePose* Poses)
{
    // Intersect each silhouette sample with the vertical plane of the orbit.
    // The upper tangent of the resulting circle gives the ray that clears
    // even the nearer side of a fan. Include slope, heading and inherited size.
    float Minimum=0;
    for (int I=0;I<3;++I)
    {
        const auto& Other=Family.Kin[I];
        const bool Leader=I==Family.Active;
        if ((Leader && !Poses) || !Other.Alive() ||
            FVector::DistSquared2D(Other.Pos,Target)>FMath::Square(double(Distance)+210.)) continue;
        const double Size=Family.Scale(I);
        const FQuat Orientation=GroundMotion::Frame(Other.Pos,Other.Heading);
        const FVector Origin=GroundMotion::Lift(Other.Pos)-Target;
        const double Rise=Form.BackHeight();
        const FVector Forward=FRotator(0,Other.Heading,0).Vector();
        const FVector Right(-Forward.Y,Forward.X,0.);
        auto Lateral=[&](const FVector& D) { return D.X*Ahead.Y-D.Y*Ahead.X; };
        auto Project=[&](const FVector& Point,double Across,double Radius)
        {
            const double Along=-Point.Dot(Ahead);
            if (Along<16. || Along>Distance+Radius+40. || Across>Radius+28.) return;
            // When changing leader the old animal starts directly beneath
            // the pivot. Ignore that short segment until the pivot clears it.
            const double Fade=FMath::SmoothStep(16.,58.,Along)*
                (1.-FMath::SmoothStep(Distance+Radius,Distance+Radius+40.,Along));
            const double D=FMath::Sqrt(Along*Along+Point.Z*Point.Z);
            const double Chord=FMath::Sqrt(FMath::Max(0.,Radius*Radius-Across*Across));
            auto Lift=[&](double Margin)
            {
                const double Tangent=FMath::Atan2(Point.Z,Along)+FMath::Asin(FMath::Min(.98,Margin/D));
                return float(Fade*FMath::Clamp(Pitch+FMath::RadiansToDegrees(Tangent),0.,65.));
            };
            const float Soft=float(1.-FMath::SmoothStep(Radius,Radius+28.,Across));
            Raise=FMath::Max(Raise,Soft*Lift(FMath::Max(.42*Radius,Chord)+4.));
            // The last 8 cm of the sample are lens padding. Ease across that
            // margin to avoid a pitch discontinuity at grazing incidence.
            Minimum=FMath::Max(Minimum,Lift(Chord)*float(1.-FMath::SmoothStep(Radius-8.,Radius,Across)));
        };
        if (Poses)
            for (const auto& Sample:Poses[I].Points)
            {
                const FVector Point=Sample.Position-Target;
                // Only a raised, outstretched fluke can reach the near
                // end of the leader's arm. Keep free orbit over its body.
                if (Leader && -Point.Dot(Ahead)<98.*Size) continue;
                Project(Point,FMath::Abs(Lateral(Point)),Sample.Radius+8.);
            }
        if (Leader) continue;
        auto Sample=[&](double X,double Y,double Z,double Width)
        {
            const FVector Point=Origin+Orientation.RotateVector(
                FVector(X,Y*Form.Width,Z*Form.Depth+Rise)*Size);
            // A steep cross-slope can tip the crest out of the orbit plane
            // while the horn base and the uphill horn still cross the ray.
            const double Upright=Lateral(Origin+(Forward*X+Right*(Y*Form.Width))*Size);
            const double Tilted=Lateral(Point);
            const double Across=Upright*Tilted<=0. ? 0. : FMath::Min(FMath::Abs(Upright),FMath::Abs(Tilted));
            Project(Point,Across,Size*Width+8.);
        };
        Sample(0,0,49,31*Form.Width);
        Sample(42,0,69,21);
        Sample(-46,0,48,18);
        if (Form.Ram>.1f) Sample(54,0,69.+30.*Form.Ram,19.);
        if (Form.Sail>.1f)
        {
            for (double Side:{-1.,1.})
            {
                Sample(5.-65.*Form.Sail,Side*(8.+20.*Form.Sail),54.+46.*Form.Sail,13.);
                Sample(5.-49.*Form.Sail,Side*(8.+39.*Form.Sail),54.+22.*Form.Sail,16.);
            }
        }
    }
    return Minimum;
}

FVector FShoreLens::Orbit(const FVector& Target,float ViewYaw,float Angle,float Distance,
    float Dt,float& Obstruction,float& Arm) const
{
    auto Probe=[&](float PitchAngle)
    {
        const FVector End=GroundMotion::SafeOrbit(Target,Target-FRotator(PitchAngle,ViewYaw,0).Vector()*Distance);
        return Sweep(Target,End);
    };
    FVector Desired=Probe(Angle);
    const float Reach=float(FVector::Dist(Desired,Target));
    const float Safe=FMath::Min(235.f,Distance-5.f);
    float Lift=0.f;
    if (Reach<Safe)
    {
        const float Flat=float(FVector::Dist2D(Target,Desired));
        const float Minimum=FMath::RadiansToDegrees(FMath::Acos(FMath::Clamp(Flat/Safe,0.f,1.f)));
        Lift=FMath::Clamp(Minimum+Angle,0.f,87.f+Angle);
    }
    const float Soft=FMath::Lerp(Obstruction,Lift,1.f-FMath::Exp(-(Lift>Obstruction?13.f:5.f)*Dt));
    Obstruction=FMath::Max(Soft,Lift*(1.f-FMath::SmoothStep(120.f,195.f,Reach)));
    if (Obstruction>.01f)
    {
        const FVector Raised=Probe(FMath::Max(-87.f,Angle-Obstruction));
        if (FVector::DistSquared(Raised,Target)>FMath::Square(115.) ||
            FVector::DistSquared(Raised,Target)>FMath::Square(double(Reach))) Desired=Raised;
    }
    // At a wall the soft spring can take several frames to rise, placing
    // the lens among the tail or wings. Enforce a minimum radius immediately
    // where the ceiling allows, then let the usual spring recover.
    constexpr float Tight=172.f;
    if (FVector::DistSquared(Desired,Target)<FMath::Square(double(Tight)))
    {
        const FVector Higher=Probe(FMath::Max(-87.f,Angle-Lift-1.f));
        if (FVector::DistSquared(Higher,Target)>FVector::DistSquared(Desired,Target))
        {
            Desired=Higher;
            Obstruction=FMath::Max(Obstruction,Lift);
        }
    }
    const float Clear=float(FVector::Dist(Target,Desired));
    Arm=FMath::Min(Clear,FMath::Lerp(Arm,Clear,1.f-FMath::Exp(-7.f*Dt)));
    const FVector Eye=Target+(Desired-Target).GetSafeNormal()*Arm;
    // Shortening a terrain-safe ray also shortens its endpoint clearance.
    // Restore lens clearance on a steep crest, rechecking roofs and arches.
    if (Eye.Z<Terrain::Height(Eye)+33.)
    {
        const FVector Raised=Sweep(Target,GroundMotion::SafeOrbit(Target,Eye));
        Arm=float(FVector::Dist(Target,Raised));
        return Raised;
    }
    return Eye;
}
