#include "Fauna.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Lineage.h"
#include "Misc/AutomationTest.h"
#include "Terrain.h"

namespace CloudrootTests
{
constexpr auto Flags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
const int32 Builds[][FLineage::TraitCount]={
    {},{3,0,3,0,0,3,0,0,0},{0,3,0,3,3,0,0,0,0},{0,0,0,0,0,0,3,3,3},
    {1,0,0,1,0,0,0,1,0},{3,0,0,0,0,3,3,3,3},{3,3,3,3,3,3,3,3,3}
};
bool Assemble(const FAnimalRig& Rig,TArray<FTransform>& Pose)
{
    if (Pose.Num()!=Rig.BindPose.Num() || Pose.IsEmpty()) return false;
    for (int I=0;I<Pose.Num();++I)
    {
        const int Parent=Rig.Ground.Parents[I];
        if (Parent>=0) Pose[I]=Pose[I]*Pose[Parent];
        if (!Pose[I].IsValid() || Pose[I].GetScale3D().GetMin()<=0) return false;
    }
    return true;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinBranchGrowth,"Tidekin.Sim.BranchGrowth",CloudrootTests::Flags)
bool FTidekinBranchGrowth::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Load the Reedrunner and its climbing chain"),Rig.Init(false) && Rig.BindPose.Num()>0)) return false;
    const auto* Hind=Rig.Ground.Limbs.FindByPredicate([](const FGroundLeg& Leg){return !Leg.Front;});
    if (!Hind) return false;
    for (const auto& Ranks:CloudrootTests::Builds)
    for (int Reef:{0,3})
    {
        const FBodyPlan Plan(Ranks);
        FAnimalMotion M;
        M.ReefGrowth=Reef;
        TArray<FTransform> Pose;
        Pose.SetNum(Rig.BindPose.Num());
        double Previous[4]={};
        FVector Planted=FVector::ZeroVector;
        for (int N=0;N<=36;++N)
        {
            M.CanopyGrowth=N/12.f;
            for (int I=0;I<Pose.Num();++I) Pose[I]=Rig.Idle.Pose(I,.35);
            M.Shape(Rig,Pose,Ranks,Plan,Plan,1);
            if (!CloudrootTests::Assemble(Rig,Pose)) return false;
            const double Profile[]={
                FVector::Dist(Pose[Hind->Knee].GetLocation(),Pose[Hind->Hip].GetLocation()),
                Pose[Hind->Pad].GetScale3D().X,
                Pose[Rig.Tip].GetScale3D().Y,Pose[Rig.Sails[0]].GetScale3D().Y
            };
            const int Stage[]={1,2,3,3};
            if (!N) Planted=Pose[Hind->Pad].GetLocation();
            if (!TestTrue(TEXT("The new knee folds without displacing the paw"),
                Pose[Hind->Pad].GetLocation().Equals(Planted,.002))) return false;
            for (int I=0;I<4;++I)
            {
                const double Change=Profile[I]-Previous[I];
                const bool Growing=N>(Stage[I]-1)*12 && N<=Stage[I]*12;
                if (N && !TestTrue(TEXT("Each upgrade unfolds smoothly only during its milestone"),
                    Growing ? Change>0 && Change<.5 : FMath::Abs(Change)<.001)) return false;
                Previous[I]=Profile[I];
            }
        }
        for (int Mode:{0,1})
        {
            TArray<FTransform> Baseline;
            auto Sample=[&](TArray<FTransform>& Local,float Adapt)
            {
                M.CanopyGrowth=Adapt;
                if (Mode) M.SwimPose(Rig,Local,Ranks,.5f,Reef);
                else M.GlidePose(Rig,Local,Ranks,.5f,1,1,0);
                return CloudrootTests::Assemble(Rig,Local);
            };
            if (!Sample(Baseline,0) || !Sample(Pose,3)) return false;
            for (int Bone:{Hind->Hip,Hind->Pad,Rig.Tip,Rig.Sails[0]})
                TestTrue(TEXT("Canopy growth persists when gliding and diving"),
                    Pose[Bone].GetScale3D().Size()>Baseline[Bone].GetScale3D().Size()+.01);
        }
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinBranchLeap,"Tidekin.Sim.BranchLeap",CloudrootTests::Flags)
bool FTidekinBranchLeap::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    const int Pelvis=Rig.Ground.Parents[Rig.Tail[0]];
    const auto& Bind=Rig.BindPose;
    TArray<FTransform> Pose;
    int Count=0;
    double Gap=1.e6,Error=0,Contact=0,ClearTail=1.e6,Shins=1.e6,Feet=1.e6;
    for (const auto& Ranks:CloudrootTests::Builds)
    for (int Stage:{0,1,2,3}) for (int Reef:{0,3})
    for (int Shape:{-10,10})
    {
        const FBodyPlan Plan(Ranks);
        const double Ratio=Plan.Legs/Plan.Depth;
        FAnimalMotion M;
        M.ReefGrowth=Reef;
        for (int I=0;I<=FReedStyle::Tail;++I) M.Form.Value[I]=Shape;
        double PelvicHeights[4]={};
        for (int Mode=0;Mode<4;++Mode)
        for (int N=0;N<=32;++N)
        {
            const float T=N/32.f;
            M.Phase=T;
            M.LeapPose(Rig,Pose,Ranks,T,Mode==0 ? 1.f : 0.f,Mode==1 ? T : 0.f,
                Mode==2 ? T : -1.f,Mode==3 ? 1.f-T : 0.f,Stage);
            if (!TestTrue(TEXT("Every link remains finite"),CloudrootTests::Assemble(Rig,Pose))) return false;
            if (Mode==1 && N==0) PelvicHeights[0]=Pose[Pelvis].GetLocation().Z;
            if (Mode==1 && N==32) PelvicHeights[1]=Pose[Pelvis].GetLocation().Z;
            if (Mode==2 && N==16) PelvicHeights[2]=Pose[Pelvis].GetLocation().Z;
            if (Mode==3 && N==6) PelvicHeights[3]=Pose[Pelvis].GetLocation().Z;
            for (const auto& Point:Rig.Keel)
                ClearTail=FMath::Min(ClearTail,Plan.Depth*Pose[Point.Bone].TransformPosition(Point.Local).Z);
            for (const auto& Leg:Rig.Ground.Limbs)
            {
                const double Pad=Leg.Clearance(Pose[Leg.Pad])*Plan.Depth;
                Gap=FMath::Min(Gap,Pad);
                if (Mode==1 || Mode==3 || (Mode==2 && (N==0 || N==32)))
                    Contact=FMath::Max(Contact,FMath::Abs(.62-Pad));
                if (Mode==2 && N==16 && !TestTrue(TEXT("All paws tuck in flight"),Pad>2.)) return false;
                for (int I:{Leg.Knee,Leg.Ankle,Leg.Pad})
                {
                    const int Parent=Rig.Ground.Parents[I];
                    const double Extra=Leg.Front || Stage==0 ? 1. : I==Leg.Knee ? 1.15 : I==Leg.Ankle ? 1.08 : 1.;
                    const double Target=Ratio*Extra*FVector::Dist(Bind[I].GetLocation(),Bind[Parent].GetLocation());
                    Error=FMath::Max(Error,FMath::Abs(Target-FVector::Dist(Pose[I].GetLocation(),Pose[Parent].GetLocation())));
                }
                if (!Leg.Front) continue;
                for (const auto& Rear:Rig.Ground.Limbs) if (!Rear.Front && Rear.Side==Leg.Side)
                {
                    FVector A,B;
                    FMath::SegmentDistToSegmentSafe(Pose[Leg.Knee].GetLocation(),Pose[Leg.Ankle].GetLocation(),
                        Pose[Rear.Knee].GetLocation(),Pose[Rear.Ankle].GetLocation(),A,B);
                    Shins=FMath::Min(Shins,FVector::Dist(A,B)/Ratio);
                    Feet=FMath::Min(Feet,FVector::Dist(Pose[Leg.Pad].GetLocation(),Pose[Rear.Pad].GetLocation())/Ratio);
                }
            }
            ++Count;
        }
        TestTrue(TEXT("Lower the hips before launch and again under the landing load"),
            PelvicHeights[1]+7.*Ratio<PelvicHeights[0] && PelvicHeights[2]>PelvicHeights[1]+8.*Ratio &&
            PelvicHeights[3]+5.*Ratio<PelvicHeights[0]);
    }
    AddInfo(FString::Printf(TEXT("Cloudroot %d poses, sole %.3f cm, contact error %.6f, fluke %.2f, segment error %.6f, normalized shins %.2f, paws %.2f"),
        Count,Gap,Contact,ClearTail,Error,Shins,Feet));
    TestTrue(TEXT("Crouch and impact keep the grip flat on the bark"),Gap>.59 && Contact<.01 && ClearTail>.5);
    TestTrue(TEXT("Legs stay separated and retain inherited lengths"),Error<.02 && Shins>8. && Feet>16.);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinBranchReturn,"Tidekin.Sim.BranchReturn",CloudrootTests::Flags)
bool FTidekinBranchReturn::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    TArray<FTransform> Local;
    Local.SetNum(Rig.BindPose.Num());
    int Count=0;
    double Feet=1.e6,Tail=1.e6,Web=1.e6;
    for (const auto& Ranks:CloudrootTests::Builds)
    for (float Size:{.58f,1.f}) for (int Style:{-10,10})
    for (const FVector& Place:{FVector(-9820,405,0),FVector(9440,0,0)})
    for (const auto* Clip:{&Rig.Idle,&Rig.Walk,&Rig.Run,&Rig.Action})
    {
        const FBodyPlan Plan(Ranks);
        FAnimalMotion M;
        M.CanopyGrowth=M.ReefGrowth=3;
        M.Form.Value[FReedStyle::Tail]=Style;
        for (int N=0;N<=16;++N)
        {
            const float Heading=N*22.5f;
            const FQuat Turn=GroundMotion::Frame(Place,Heading);
            const FVector Back=GroundMotion::Lift(Place)+Turn.GetUpVector()*(.52+Size*Plan.BackHeight());
            const FTransform Body(Turn,Back,FVector(1.,Plan.Width,Plan.Depth)*Size);
            for (int I=0;I<Local.Num();++I) Local[I]=Clip->Pose(I,N/16.);
            M.Shape(Rig,Local,Ranks,Plan,Plan,Size<1 ? 0 : 1);
            M.Form.Sculpt(Rig,Local);
            M.Stance.Fresh=true;
            M.Stance.Fit(Rig.Ground,Local,Body,Plan.Legs,Plan.Depth,Heading,0,1.f/60);
            Rig.ClearTail(Local,Body);
            Tail=FMath::Min(Tail,Rig.TailGap(Local,Body));
            if (!CloudrootTests::Assemble(Rig,Local)) return false;
            for (const auto& Leg:Rig.Ground.Limbs)
                Feet=FMath::Min(Feet,Leg.Clearance(Local[Leg.Pad],&Body));
            for (int I:Rig.Webs) for (int Side:{-1,1})
            {
                const FVector Edge=Rig.BindPose[I].InverseTransformVector(FVector(8.37,Side*3.6,-1.29));
                const FVector P=Body.TransformPosition(Local[I].TransformPosition(Edge));
                Web=FMath::Min(Web,P.Z-Terrain::Height(P));
            }
            ++Count;
        }
    }
    AddInfo(FString::Printf(TEXT("Cloudroot shore %d poses, pads %.3f, web %.3f, tail %.3f cm"),Count,Feet,Web,Tail));
    return TestTrue(TEXT("Combined reef and branch adaptations stay above slopes"),Feet>.49 && Web>.49 && Tail>.5);
}
#endif
