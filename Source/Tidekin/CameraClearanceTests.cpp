#include "CameraClearance.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BodyPlan.h"
#include "Fauna.h"
#include "GroundMotion.h"
#include "Lineage.h"
#include "Misc/AutomationTest.h"
#include "Nursery.h"
#include "Settlements.h"
#include "Sunburst.h"
#include "Terrain.h"

namespace
{
constexpr auto LensFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinFamilyLens,"Tidekin.Sim.FamilyLens",LensFlags)
bool FTidekinFamilyLens::RunTest(const FString&)
{
    FLineage Family;
    for (int& Rank:Family.Ranks) Rank=3;
    const FBodyPlan Form(Family.Ranks);
    Family.Active=2;
    Family.Kin[1].Health=0;
    // A newly selected hatchling looks back through an adult on both grades.
    // Check the ray at the transformed horn, independently of the camera's
    // tangent calculation. The old 88 cm height test left the horn in front.
    const FVector Sites[]={{-1450,0,0},{5390,0,0},{-9250,0,0},{9380,4370,0}};
    int Count=0,Lost=0;
    double Minimum=10000.;
    for (const FVector& Site:Sites)
    for (int Yaw=0;Yaw<360;Yaw+=10)
    for (int Meals:{0,1,3})
    {
        Family.Meals=Meals;
        Family.Kin[2].Pos=Site;
        const FVector Ahead=FRotator(0,Yaw,0).Vector();
        auto& Adult=Family.Kin[0];
        Adult.Pos=Site-Ahead*245.;
        Adult.Heading=float(Yaw);
        const FVector Focus=GroundMotion::Lift(Site)+FVector(0,0,Family.Scale(2)*(95.+Form.BackHeight()));
        const FQuat Frame=GroundMotion::Frame(Adult.Pos,Adult.Heading);
        const FVector Horn=GroundMotion::Lift(Adult.Pos)+Frame.RotateVector(FVector(54,0,Form.BackHeight()+99.*Form.Depth));
        const double Along=(Focus-Horn).Dot(Ahead);
        const double OldHeight=Terrain::Height(Adult.Pos)+88.;
        const double OldLift=FMath::Clamp(FMath::RadiansToDegrees(FMath::Atan2(OldHeight-Focus.Z,245.))+8.,0.,27.);
        if (Focus.Z+Along*FMath::Tan(FMath::DegreesToRadians(OldLift-5.))<Horn.Z) ++Lost;
        float Raise=0;
        const float Limit=FShoreLens::KinLift(Family,Form,Focus,Ahead,415,5,Raise);
        const double Clearance=Focus.Z+Along*FMath::Tan(FMath::DegreesToRadians(double(Limit)-5.))-Horn.Z;
        if (Clearance<7. || Raise<Limit-.001f)
        {
            AddError(FString::Printf(TEXT("Blocked horn at %s, yaw %d, meals %d, clearance %.3f"),*Site.ToString(),Yaw,Meals,Clearance));
            return false;
        }
        ++Count;
        Minimum=FMath::Min(Minimum,Clearance);
    }
    TestTrue(TEXT("Sweep includes previously obscured adults"),Lost>0);
    float Raise=0;
    Family.Kin[0].Pos=FVector(0,455,0);
    TestTrue(TEXT("An adult outside the orbit plane leaves pitch alone"),
        FShoreLens::KinLift(Family,Form,FVector(0,0,70),FVector::ForwardVector,415,-13,Raise)==0 && Raise==0);
    // The adult itself is offset from the sight line. Only the outer edge
    // of the fully grown sail lines up with the child and the lens.
    Family.Meals=0;
    Family.Kin[2].Pos=FVector::ZeroVector;
    Family.Kin[0].Pos=FVector(-245,28.*Form.Width,0);
    Family.Kin[0].Heading=0;
    const FVector Child(0,0,Family.Scale(2)*(95.+Form.BackHeight()));
    const float Lift=FShoreLens::KinLift(Family,Form,Child,FVector::ForwardVector,415,0,Raise);
    const double Top=100.*Form.Depth+Form.BackHeight();
    TestTrue(TEXT("Sail edge beside a hatchling remains below the orbit ray"),
        Child.Z+305.*FMath::Tan(FMath::DegreesToRadians(double(Lift)))>Top+8.);
    AddInfo(FString::Printf(TEXT("Family lens %d directions and ages, %d previously obscured, minimum horn clearance %.3f cm"),Count,Lost,Minimum));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWallOrbit,"Tidekin.Sim.WallOrbit",LensFlags)
bool FTidekinWallOrbit::RunTest(const FString&)
{
    const FSettlement Town;
    const FShoreLens Lens{Town,4,3,3};
    // The old target can lie inside the west stilt house on the first frame
    // after a switch. Sweep from the current leader before computing the boom.
    const FVector Cabin(-2040,-1900,0);
    double Minimum=10000.;
    int Count=0;
    for (float Height:{43.f,70.f,111.f})
    for (float Zoom:{210.f,415.f,745.f})
    for (float Rate:{15.f,30.f,60.f,120.f})
    for (int Angle=-30;Angle<=30;Angle+=5)
    {
        const FVector Aim=Cabin+FVector(-262,0,Height);
        const FVector Focus=Lens.Focus(Aim,Cabin+FVector(20,0,Height));
        if (!TestTrue(TEXT("Filtered focus stays outside the wall"),FVector::Dist2D(Focus,Cabin)>217.)) return false;
        float Obstruction=0,Arm=Zoom;
        const FVector Eye=Lens.Orbit(Focus,float(Angle),-6,Zoom,1.f/Rate,Obstruction,Arm);
        const double Reach=FVector::Dist(Eye,Focus);
        if (Reach<171. || Eye.Z<Terrain::Height(Eye)+32. || !Lens.Sweep(Focus,Eye).Equals(Eye,.5))
        {
            AddError(FString::Printf(TEXT("Wall orbit %.1f cm at %.0f Hz, angle %d, zoom %.0f"),Reach,Rate,Angle,Zoom));
            return false;
        }
        Minimum=FMath::Min(Minimum,Reach);
        ++Count;
    }
    const FVector Open(-1450,0,70);
    float Obstruction=0,Arm=415;
    const FVector Original=Open-FRotator(-13,0,0).Vector()*415.;
    TestTrue(TEXT("Open orbit retains the chosen boom and pitch"),
        Lens.Orbit(Open,0,-13,415,1.f/60,Obstruction,Arm).Equals(Original,.01));
    AddInfo(FString::Printf(TEXT("Wall orbit %d first-frame sweeps, shortest boom %.3f cm"),Count,Minimum));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinSunburstLens,"Tidekin.Sim.SunburstLens",LensFlags)
bool FTidekinSunburstLens::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Animated Reedrunner available"),Rig.Init(false))) return false;
    FLineage F;
    F.Active=2;
    F.Kin[1].Health=0;
    auto& Adult=F.Kin[0];
    const FBodyPlan Form(F.Ranks);
    FSunburst Fan;
    FShorePose Outlines[3];
    FAnimalMotion Motion;
    TArray<FTransform> Pose;
    Pose.SetNum(Rig.BindPose.Num());
    int Checked=0,Improved=0;
    for (const auto& Site:{FVector(-1450,0,0),FVector(9380,4370,0)})
    for (int N=0;N<12;++N)
    {
        Adult.Pos=Site;
        Adult.Heading=N*30.f;
        const FQuat Frame=GroundMotion::Frame(Site,Adult.Heading);
        const FTransform Body(Frame,GroundMotion::Lift(Site)+Frame.GetUpVector()*.52);
        for (int I=0;I<Pose.Num();++I) Pose[I]=Rig.Signal.Pose(I,N/12.);
        Motion.Shape(Rig,Pose,F.Ranks,Form,Form,1);
        int Count=0;
        for (int Stage:{0,1,2,3,0})
        {
            Fan.Show(Stage,N*.37f,float(N%2));
            Outlines[0].Capture(Adult,Rig,Pose,Body,Fan);
            const auto& Points=Outlines[0].Points;
            if (!TestTrue(TEXT("Both rows of blades grow and fold with the visible fan"),
                Stage==0 ? Points.Num()==6 : Points.Num()>Count)) return false;
            Count=Points.Num();
            if (Stage!=3) continue;
            const FVector Ahead=Frame.GetForwardVector().GetSafeNormal2D();
            // Center the orbit plane on each moving blade, including the
            // outermost ones when the head swings out from the shoulders.
            for (int J=6;J<Points.Num();++J)
            {
                const FVector& Tip=Points[J].Position;
                const FVector Focus=Tip+Ahead*212.-FVector(0.,0.,37.);
                float Soft=0,Base=0;
                const float Before=FShoreLens::KinLift(F,Form,Focus,Ahead,415,5,Base);
                const float Hard=FShoreLens::KinLift(F,Form,Focus,Ahead,415,5,Soft,Outlines);
                const double Height=Focus.Z+212.*FMath::Tan(FMath::DegreesToRadians(double(Hard)-5.));
                if (Height<Tip.Z+7.9 || Soft<Hard-.001f)
                {
                    AddError(FString::Printf(TEXT("Blade %d blocked the camera at frame %d"),J,N));
                    return false;
                }
                Improved+=Hard>Before+.1f;
                ++Checked;
            }
        }
    }
    AddInfo(FString::Printf(TEXT("%d moving crest rays checked, %d needed extra lift"),Checked,Improved));
    return TestTrue(TEXT("The fan requires clearance beyond the inherited head"),Improved>0);
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefFootprint,"Tidekin.Sim.ReefFootprint",LensFlags)
bool FTidekinReefFootprint::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    FLineage F;
    for (int I=0;I<F.Enemies;++I) F.Enemy(I).Health=0;
    for (auto& Grazer:F.Herd) Grazer.Health=0;
    FSettlement Town;
    FAnimalMotion Motion;
    Motion.Form.Value[FReedStyle::Tail]=10;
    FSunburst Fan;
    FShorePose View;
    TArray<FTransform> Pose;
    Pose.SetNum(Rig.BindPose.Num());
    const FVector Nest=FNurserySites::Center(0);
    int Checked=0;
    double Minimum=1.e6;
    for (int Rank:{0,3}) for (int Member:{0,2})
    {
        for (int& R:F.Ranks) R=Rank;
        const FBodyPlan Form(F.Ranks);
        for (auto& Other:F.Kin) Other.Health=0;
        F.Active=Member;
        auto& K=F.Kin[Member];
        K.Health=100;
        const float Size=F.Scale(Member);
        for (int N=0;N<36;++N)
        {
            K.Pos=Nest+FVector(162,0,0);
            K.Heading=N*10.f;
            const FVector Start=K.Pos;
            const FQuat Frame=GroundMotion::Frame(Start,K.Heading);
            const FVector Back=GroundMotion::Lift(Start)+Frame.GetUpVector()*(.52+Size*Form.BackHeight());
            const FTransform Body(Frame,Back,FVector(1.,Form.Width,Form.Depth)*Size);
            for (int I=0;I<Pose.Num();++I) Pose[I]=Rig.Run.Pose(I,N/36.);
            Motion.ReefGrowth=3;
            Motion.Shape(Rig,Pose,F.Ranks,Form,Form,Member==2 ? 0 : 1);
            Motion.Form.Sculpt(Rig,Pose);
            for (int I=0;I<Rig.Tail.Num();++I)
                Pose[Rig.Tail[I]].ConcatenateRotation(FQuat(Rig.TailUp[I],N%2 ? .22 : -.22));
            Fan.Show(3*Size,N*.25f,1);
            View.Capture(K,Rig,Pose,Body,Fan);
            if (!TestTrue(TEXT("Both sides of the face, fins and rudder are measured"),
                K.Reach[FRunner::LeftFan].Z>0 && K.Reach[FRunner::RightFan].Z>0 &&
                K.Reach[FRunner::LeftFin].Z>0 && K.Reach[FRunner::RightFin].Z>0 &&
                K.Reach[FRunner::Fluke].Z>0)) return false;
            F.ResolveBodies(Town,0,1.f/60);
            for (const auto& Point:View.Points)
            {
                const FVector Site=Point.Position+(K.Pos-Start);
                Minimum=FMath::Min(Minimum,FVector::Dist2D(Site,Nest)-135.-Point.Radius);
                ++Checked;
            }
        }
    }
    AddInfo(FString::Printf(TEXT("%d shore samples with growth, closest edge %.3f cm"),Checked,Minimum));
    return TestTrue(TEXT("Full fronds, flared crest and swaying fluke clear the nest and its rim"),Minimum>=0.);
}
#endif
