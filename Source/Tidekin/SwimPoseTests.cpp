#include "Fauna.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Engine/SkeletalMesh.h"
#include "Lineage.h"
#include "Misc/AutomationTest.h"
#include "Terrain.h"

namespace
{
constexpr auto SwimChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

const int32 Swimmers[][FLineage::TraitCount]={
    {},{3,0,3,0,0,3,0,0,0},{0,3,0,3,3,0,0,0,0},{0,0,0,0,0,0,3,3,3},
    {1,0,0,1,0,0,0,1,0},{3,0,0,0,0,3,3,3,3},{3,3,3,3,3,3,3,3,3}
};
bool SwimSpace(const FAnimalRig& Rig,TArray<FTransform>& Pose)
{
    if (Pose.Num()!=Rig.Ground.Parents.Num()) return false;
    for (int I=0;I<Pose.Num();++I)
    {
        const int Parent=Rig.Ground.Parents[I];
        if (Parent>=0) Pose[I]=Pose[I]*Pose[Parent];
        if (!Pose[I].IsValid() || Pose[I].GetScale3D().GetMin()<=0.) return false;
    }
    return true;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefGrowth,"Tidekin.Sim.ReefGrowth",SwimChecks)
bool FTidekinReefGrowth::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Gills, fins and all four web bones"),Rig.Init(false) &&
        Rig.Gills.Num()==2 && Rig.Sails.Num()==2 && Rig.Webs.Num()==4)) return false;
    for (const auto& Ranks:Swimmers)
    {
        FAnimalMotion M;
        const FBodyPlan Plan(Ranks);
        const int Bones[]={Rig.Gills[0],Rig.Webs[2],Rig.Tip,Rig.Sails[1]};
        const int Stages[]={1,2,3,3};
        const int Axes[]={1,1,2,1};
        TArray<FTransform> Pose;
        Pose.SetNum(Rig.Ground.Parents.Num());
        double Dry[4]={},Wet[4]={},Initial[4]={};
        for (int N=0;N<=24;++N)
        {
            const float Level=N/8.f;
            for (int I=0;I<Pose.Num();++I) Pose[I]=Rig.Idle.Pose(I,0.);
            M.ReefGrowth=Level;
            M.Shape(Rig,Pose,Ranks,Plan,Plan,1);
            M.Form.Sculpt(Rig,Pose);
            double Bank[4];
            for (int I=0;I<4;++I) Bank[I]=Pose[Bones[I]].GetScale3D()[Axes[I]];
            M.SwimPose(Rig,Pose,Ranks,0.f,Level);
            for (int I=0;I<4;++I)
            {
                const double Dive=Pose[Bones[I]].GetScale3D()[Axes[I]];
                if (N==0) Initial[I]=Bank[I];
                const bool Growing=N>(Stages[I]-1)*8 && N<=Stages[I]*8;
                if (N && Growing)
                {
                    if (!TestTrue(TEXT("Each organ unfolds smoothly at its milestone"),
                        Bank[I]>Dry[I] && Dive>Wet[I] && Dive-Wet[I]<.22 && Dive>=Bank[I])) return false;
                }
                else if (N)
                {
                    if (!TestTrue(TEXT("Later milestones preserve earlier structures"),
                        FMath::IsNearlyEqual(Bank[I],Dry[I],1.e-6) && FMath::IsNearlyEqual(Dive,Wet[I],1.e-6))) return false;
                }
                Dry[I]=Bank[I];
                Wet[I]=Dive;
            }
        }
        for (int I=0;I<4;++I)
            TestTrue(TEXT("Inherited traits remain visible with additional growth in water"),
                Wet[I]>Dry[I] && Dry[I]>Initial[I]);
        if (!Plan.Total)
        {
            TestTrue(TEXT("A founder can grow every structure"),
                Dry[0]>.5 && Dry[1]>.8 && Wet[0]>1 && Wet[1]>1 && Wet[2]>1.8 && Wet[3]>1.);
        }
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinSwimCycle,"Tidekin.Sim.SwimCycle",SwimChecks)
bool FTidekinSwimCycle::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    for (int Rate:{15,30,60,120})
    {
        FAnimalMotion M;
        for (int I=0;I<Rate*2;++I) M.Stroke(1.f/Rate,1,1,-1);
        const float Expected=FMath::Frac(.72f+1.13f*(2.f-(1.f-FMath::Exp(-12.f))/6.f));
        TestTrue(TEXT("Cadence integrates the same kick across frame rates"),
            FMath::Abs(Expected-M.StrokePhase)<.0001f && M.StrokeTurn>.99f && M.StrokeRise<-.99f);
        const float Held=M.StrokePhase;
        M.Stroke(0,0,-1,1);
        TestEqual(TEXT("Pause holds the current pose"),M.StrokePhase,Held);
    }

    TArray<FTransform> A,B;
    FAnimalMotion M;
    M.SwimPose(Rig,A,Swimmers[0],0,3);
    M.Stroke(.43f,0,0,0);
    M.SwimPose(Rig,B,Swimmers[0],.43f,3);
    TestTrue(TEXT("Gill breathing, a soft kick and tail wave continue at rest"),
        !A[Rig.Gills[0]].Equals(B[Rig.Gills[0]]) && !A[Rig.Feet[0]].Equals(B[Rig.Feet[0]]) &&
        !A[Rig.Tip].Equals(B[Rig.Tip]));
    M.StrokeForce=1;
    M.StrokePhase=0;
    M.SwimPose(Rig,A,Swimmers[0],0,3);
    M.StrokePhase=.5f;
    M.SwimPose(Rig,B,Swimmers[0],0,3);
    if (!SwimSpace(Rig,A) || !SwimSpace(Rig,B)) return false;
    for (const FGroundLeg& L:Rig.Ground.Limbs)
    {
        const double Range=A[L.Pad].GetLocation().X-B[L.Pad].GetLocation().X;
        TestTrue(TEXT("Opposing paws trade places in the catch and recovery"),Range*L.Side*(L.Front ? 1 : -1)>20.);
    }
    TestTrue(TEXT("The muscular tail alternates across the centerline"),
        A[Rig.Tip].GetLocation().Y*B[Rig.Tip].GetLocation().Y<0.);
    // Project actual edges of the exported fin and paired webs, including
    // when the swimmer is waiting at a garden and the rudder is feathered.
    for (int Effort:{0,1})
    {
        double Span=0,Peak=0,NarrowestWeb=1.e6;
        for (int I=0;I<48;++I)
        {
            M.StrokeForce=Effort;
            M.StrokePhase=I/48.f;
            M.SwimPose(Rig,A,Swimmers[0],I/22.f,3);
            if (!SwimSpace(Rig,A)) return false;
            double Left=1.e6,Right=-1.e6;
            for (const auto& Point:{FVector(-96,-2.23,29.8),FVector(-96,2.23,29.8),
                FVector(-94,0,39.91),FVector(-96,0,27.1),FVector(-111,0,41.91),FVector(-119,0,38.9)})
            {
                const FVector Local=Rig.BindPose[Rig.Tip].InverseTransformPosition(Point);
                const double Y=A[Rig.Tip].TransformPosition(Local).Y;
                Left=FMath::Min(Left,Y);
                Right=FMath::Max(Right,Y);
            }
            Span+=Right-Left;
            Peak=FMath::Max(Peak,Right-Left);
            for (int Bone:Rig.Webs)
            {
                const FVector Across=Rig.BindPose[Bone].InverseTransformVector(FVector(0.,9.36,0.));
                NarrowestWeb=FMath::Min(NarrowestWeb,A[Bone].TransformVector(Across).Size());
            }
        }
        AddInfo(FString::Printf(TEXT("Effort %d, rear fluke width %.2f cm mean / %.2f cm peak, web width %.2f cm"),
            Effort,Span/48.,Peak,NarrowestWeb));
        TestTrue(TEXT("The founder's fluke reads from behind and all four webs unfurl"),
            Span/48.>10. && Peak>14. && NarrowestWeb>16.);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinSwimClearance,"Tidekin.Sim.SwimClearance",SwimChecks)
bool FTidekinSwimClearance::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    TArray<FTransform> Pose,Ref=Rig.Asset->GetRefSkeleton().GetRefBonePose();
    if (!SwimSpace(Rig,Ref)) return false;
    double Shin=1.e6,Foot=1.e6,Tail=1.e6,Web=1.e6,Apart=1.e6,Error=0,Low=1.e6;
    int Swimming=0,Shore=0;
    for (const auto& Ranks:Swimmers)
    for (int Style:{-1,0,1})
    {
        const FBodyPlan Plan(Ranks);
        FAnimalMotion M;
        for (int I=0;I<=FReedStyle::Tail;++I) M.Form.Value[I]=Style*10;
        const double Length=Plan.Legs/Plan.Depth;
        for (int Force:{0,1}) for (int Steer:{-1,0,1}) for (int N=0;N<36;++N)
        {
            M.StrokePhase=N/36.f;
            M.StrokeForce=Force;
            M.StrokeTurn=Steer;
            M.StrokeRise=FMath::Sin(UE_PI*4*M.StrokePhase);
            M.SwimPose(Rig,Pose,Ranks,N/16.f,3);
            if (!SwimSpace(Rig,Pose)) return false;
            const FVector Scale(1,Plan.Width,Plan.Depth);
            const FQuat Rotation=FRotator(M.StrokeRise*50.,0.,Steer*24.).Quaternion();
            auto Probe=[&](FVector P)
            {
                const FVector Offset=Rotation.RotateVector(P*Scale-FVector(0,0,48));
                Low=FMath::Min(Low,149.+Offset.Z);
            };
            for (const auto& P:Rig.Keel) Probe(Pose[P.Bone].TransformPosition(P.Local));
            for (int Side:{-1,1})
            {
                Probe(Pose[Rig.Tip].TransformPosition(Ref[Rig.Tip].InverseTransformPosition(
                    FVector(-96,Side*2.23,29.8))));
                for (int Bone:Rig.Webs) Probe(Pose[Bone].TransformPosition(Ref[Bone].InverseTransformVector(
                    FVector(6.78,Side*4.68,-.72))));
            }
            for (const auto& P:Rig.Chin) Probe(Pose[Rig.Jaw].TransformPosition(P));
            for (const auto& L:Rig.Ground.Limbs)
            {
                for (int I:{L.Knee,L.Ankle,L.Pad})
                {
                    const int Parent=Rig.Ground.Parents[I];
                    const double Target=FVector::Dist(Ref[Parent].GetLocation(),Ref[I].GetLocation())*Length;
                    Error=FMath::Max(Error,FMath::Abs(FVector::Dist(Pose[Parent].GetLocation(),Pose[I].GetLocation())-Target));
                }
                for (const auto& P:L.Edge) Probe(Pose[L.Pad].TransformPosition(P));
                if (!L.Front) continue;
                for (const auto& H:Rig.Ground.Limbs) if (!H.Front && H.Side==L.Side)
                {
                    FVector One,Two;
                    FMath::SegmentDistToSegmentSafe(Pose[L.Knee].GetLocation(),Pose[L.Ankle].GetLocation(),
                        Pose[H.Knee].GetLocation(),Pose[H.Ankle].GetLocation(),One,Two);
                    Shin=FMath::Min(Shin,FVector::Dist(One,Two)/Length);
                    Apart=FMath::Min(Apart,FVector::Dist(Pose[L.Pad].GetLocation(),Pose[H.Pad].GetLocation())/Length);
                }
            }
            ++Swimming;
        }

        // Check actual web edges as well as the solver's contact points
        // after returning to shore. Exercise both sizes on opposing slopes.
        for (float Size:{.58f,1.f})
        for (const auto& Site:{FVector(9440,0,0),FVector(-9820,405,0)})
        for (const auto* Clip:{&Rig.Idle,&Rig.Walk,&Rig.Run,&Rig.Action})
        for (int N=0;N<=12;++N)
        {
            const float Yaw=N*30.f;
            const FQuat Facing=GroundMotion::Frame(Site,Yaw);
            const FVector Back=GroundMotion::Lift(Site)+Facing.GetUpVector()*(.52+Plan.BackHeight()*Size);
            const FTransform Body(Facing,Back,FVector(1.,Plan.Width,Plan.Depth)*Size);
            for (int I=0;I<Pose.Num();++I) Pose[I]=Clip->Pose(I,N/12.);
            M.ReefGrowth=3;
            M.Shape(Rig,Pose,Ranks,Plan,Plan,Size<1 ? 0 : 1);
            M.Form.Sculpt(Rig,Pose);
            M.Stance.Fresh=true;
            M.Stance.Fit(Rig.Ground,Pose,Body,Plan.Legs,Plan.Depth,Yaw,0,1.f/60);
            Rig.ClearTail(Pose,Body);
            Tail=FMath::Min(Tail,Rig.TailGap(Pose,Body));
            if (!SwimSpace(Rig,Pose)) return false;
            for (const auto& L:Rig.Ground.Limbs)
                Foot=FMath::Min(Foot,L.Clearance(Pose[L.Pad],&Body));
            for (int I:Rig.Webs) for (int Sign:{-1,1})
            {
                const FVector Edge=Ref[I].InverseTransformVector(FVector(8.37,Sign*3.6,-1.29));
                const FVector At=Body.TransformPosition(Pose[I].TransformPosition(Edge));
                Web=FMath::Min(Web,At.Z-Terrain::Height(At));
            }
            ++Shore;
        }
    }
    AddInfo(FString::Printf(TEXT("Underwater %d poses, shortest normalized shin %.2f cm, paws %.2f cm, segment error %.6f cm, floor allowance %.2f cm"),
        Swimming,Shin,Apart,Error,Low));
    AddInfo(FString::Printf(TEXT("Reef return %d poses, sole %.3f cm, web %.3f cm, fluke %.3f cm"),Shore,Foot,Web,Tail));
    TestTrue(TEXT("Swimming keeps the limbs apart and the joint lengths intact"),
        Shin>9 && Apart>18 && Error<.01 && Low>0);
    TestTrue(TEXT("New paddles, toes and tail stay clear of the shore"),Foot>.49 && Web>.49 && Tail>.5);
    return true;
}
#endif

