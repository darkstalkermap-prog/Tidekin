#include "Fauna.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Engine/SkeletalMesh.h"
#include "Lineage.h"
#include "Misc/AutomationTest.h"
#include "Terrain.h"

namespace
{
constexpr auto AnatomyChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

// Rebuild component space in skeleton order, independent of the recursive
// frames used by the two solvers. Include both edges of every contact surface.
bool MeasureAnatomy(const FAnimalRig& Rig,const FTransform& Body,TArray<FTransform>& Pose,
    double Tail,double Mouth)
{
    for (int I=0;I<Pose.Num();++I)
    {
        const int Parent=Rig.Ground.Parents[I];
        if (Parent>=0) Pose[I]=Pose[I]*Pose[Parent];
        if (Pose[I].ContainsNaN() || !Pose[I].IsRotationNormalized()) return false;
    }
    auto Height=[&](int I,const FVector& P)
    {
        const FVector Q=Body.TransformPosition(Pose[I].TransformPosition(P));
        return Q.Z-Terrain::Height(Q);
    };
    double Back=1.e6,Front=1.e6;
    for (const auto& P:Rig.Keel) Back=FMath::Min(Back,Height(P.Bone,P.Local));
    for (const auto& P:Rig.Lip) Front=FMath::Min(Front,Height(Rig.Head,P));
    for (const auto& P:Rig.Chin) Front=FMath::Min(Front,Height(Rig.Jaw,P));
    return FMath::IsNearlyEqual(Back,Tail,.001) && FMath::IsNearlyEqual(Front,Mouth,.001);
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinAnatomyClearance,"Tidekin.Sim.AnatomyClearance",AnatomyChecks)
bool FTidekinAnatomyClearance::RunTest(const FString&)
{
    const int32 Ranks[][FLineage::TraitCount]={
        {}, {3,0,3,0,0,3,0,0,0}, {0,3,0,3,3,0,0,0,0},
        {0,0,0,0,0,0,3,3,3}, {3,3,3,3,3,3,3,3,3}, {0,3,3,3,3,0,3,3,3}
    };
    struct FSlope { FVector P; float Yaw,Turn; };
    const FSlope Sites[]={{{0,0,0},0,0},{{9440,0,0},0,1},{{-9820,405,0},90,-1},
        {{-16200,-300,0},180,1},{{9610,-980,0},195,-1}};
    int MouthLifts=0;
    for (int Species=0;Species<3;++Species)
    {
        const bool Reed=Species==0,Hunter=Species==1,Shell=Species==2;
        FAnimalRig Rig;
        if (!TestTrue(TEXT("Load rig and all animation tracks"),Rig.Init(Hunter,Shell) && Rig.Asset)) return false;
        if (!TestTrue(TEXT("Bound muzzle and tail samples"),Rig.Head>=0 && Rig.Jaw>=0 && Rig.Neck>=0 &&
            Rig.Lip.Num()>=2 && Rig.Chin.Num()>=4 && Rig.Tail.Num()>=3 &&
            Rig.TailUp.Num()==Rig.Tail.Num() && Rig.Keel.Num()>=(Shell ? 8 : Hunter ? 10 : 12))) return false;
        if (Reed && !TestTrue(TEXT("Reed12 carries all twelve inherited branches"),
            Rig.Asset->GetName()==TEXT("Reed12") && Rig.Tip>=0 && Rig.Sails.Num()==2 &&
            Rig.Rams.Num()==2 && Rig.Shields.Num()==2 && Rig.Gills.Num()==2 && Rig.Webs.Num()==4)) return false;

        for (int Web:Rig.Webs)
            if (!TestTrue(TEXT("Webbing moves with its own foot"),Rig.Feet.Contains(Rig.Ground.Parents[Web]))) return false;
        for (int Ram:Rig.Rams)
            if (!TestTrue(TEXT("Inherited horns follow the skull"),Rig.Ground.Parents[Ram]==Rig.Head)) return false;

        TArray<const FAnimalClip*> Clips={&Rig.Idle,&Rig.Run,&Rig.Action};
        if (Reed) { Clips.Add(&Rig.Graze); Clips.Add(&Rig.Bite); Clips.Add(&Rig.Brace); }
        if (Hunter) Clips.Add(&Rig.Hit);
        TArray<FTransform> Pose;
        Pose.SetNum(Rig.Ground.Parents.Num());
        int Count=0,FrontLifts=0,RearLifts=0;
        double MinTail=1.e6,MinMouth=1.e6,RawTail=1.e6,RawMouth=1.e6;

        for (int Build=0;Build<(Reed ? int(UE_ARRAY_COUNT(Ranks)) : 1);++Build)
        for (int Variant=0;Variant<(Reed ? 6 : Hunter ? 4 : 2);++Variant)
        {
            const FBodyPlan Plan(Ranks[Build]);
            const float Size=Reed ? (Variant%2 ? 1.f : .58f) : Hunter ? 1.36f :
                FLineage::ShellScale(Variant ? FLineage::HerdSize-1 : 0);
            const float Width=Hunter ? (Variant==3 ? 1.16f : Variant==2 ? .89f : 1.f) : Plan.Width;
            FAnimalMotion Motion;
            for (int Part=0;Part<=FReedStyle::Tail;++Part) Motion.Form.Value[Part]=10*(Variant/2-1);
            for (const auto& Site:Sites)
            for (const auto* Clip:Clips)
            for (int Sample=0;Sample<=24;++Sample)
            {
                const double Phase=Sample/24.;
                const bool Running=Clip==&Rig.Run;
                const float Turn=Running ? Site.Turn : 0.f;
                const float Yaw=Site.Yaw+Turn*float(Phase*125.-62.5);
                const FQuat Face=GroundMotion::Frame(Site.P,Yaw);
                const FVector Origin=GroundMotion::Lift(Site.P)+Face.GetUpVector()*(.52+Plan.BackHeight()*Size);
                const FTransform Body(Face,Origin,FVector(1,Width,Plan.Depth)*Size);
                for (int I=0;I<Pose.Num();++I) Pose[I]=Clip->Pose(I,Phase);
                if (Reed)
                {
                    Motion.Shape(Rig,Pose,Ranks[Build],Plan,Plan,Size==1.f ? 1.f : 0.f);
                    Motion.Form.Sculpt(Rig,Pose);
                    Pose[Rig.Tip].ConcatenateRotation(FQuat(FVector::UpVector,-.15*Turn));
                }
                if (Hunter && Variant==1) Pose[Rig.Head].MultiplyScale3D(FVector(1.09,1.055,1.055));
                const float Curl=Reed && Running && Variant>=2 ? (Variant>=4 ? 1.f : -1.f) : 0.f;
                for (int N=0;N<Rig.Tail.Num();++N)
                    Pose[Rig.Tail[N]].ConcatenateRotation(FQuat(Rig.TailUp[N],-.088*Turn+.25*Curl));

                const double BeforeTail=Rig.TailGap(Pose,Body),BeforeMouth=Rig.MouthGap(Pose,Body);
                Rig.ClearMuzzle(Pose,Body);
                Rig.ClearTail(Pose,Body);
                const double Tail=Rig.TailGap(Pose,Body),Mouth=Rig.MouthGap(Pose,Body);
                if (!MeasureAnatomy(Rig,Body,Pose,Tail,Mouth) || Tail+.001<BeforeTail || Mouth+.001<BeforeMouth ||
                    (BeforeTail>=.76 && Tail>BeforeTail+.001) || (BeforeMouth>=.72 && Mouth>BeforeMouth+.001) ||
                    Tail<.50 || Mouth<.67)
                {
                    AddError(FString::Printf(TEXT("%s plan %d variant %d clip %d phase %.3f at %s yaw %.1f, tail %.3f -> %.3f, mouth %.3f -> %.3f cm"),
                        *Rig.Asset->GetName(),Build,Variant,Clips.IndexOfByKey(Clip),Phase,*Site.P.ToString(),Yaw,
                        BeforeTail,Tail,BeforeMouth,Mouth));
                    return false;
                }
                RawTail=FMath::Min(RawTail,BeforeTail);
                RawMouth=FMath::Min(RawMouth,BeforeMouth);
                MinTail=FMath::Min(MinTail,Tail);
                MinMouth=FMath::Min(MinMouth,Mouth);
                if (Tail>BeforeTail+.001) ++RearLifts;
                if (Mouth>BeforeMouth+.001) ++FrontLifts;
                ++Count;
            }
        }
        MouthLifts+=FrontLifts;
        AddInfo(FString::Printf(TEXT("%s %d bones, %d poses, minimum tail %.3f -> %.3f cm (%d lifts), muzzle %.3f -> %.3f cm (%d lifts)"),
            *Rig.Asset->GetName(),Pose.Num(),Count,RawTail,MinTail,RearLifts,RawMouth,MinMouth,FrontLifts));
        if (!Reed) continue;

        // A raised tail may miss every slope in the sweep. Ease the three
        // joints down together until the paddle just brushes the bank, then
        // verify the correction without lowering the animal or moving its feet.
        const FVector Bank(9440,0,0);
        const FQuat Frame=GroundMotion::Frame(Bank,0);
        const FTransform Body(Frame,GroundMotion::Lift(Bank)+Frame.GetUpVector()*.52);
        for (int I=0;I<Pose.Num();++I) Pose[I]=Rig.Idle.Pose(I,.5);
        for (int Step=0;Step<24 && Rig.TailGap(Pose,Body)>.1;++Step)
        {
            for (int I:Rig.Tail)
            {
                FQuat Basis=Pose[I].GetRotation();
                for (int P=Rig.Ground.Parents[I];P>=0;P=Rig.Ground.Parents[P])
                    Basis=Pose[P].GetRotation()*Basis;
                Pose[I].ConcatenateRotation(FQuat(Basis.UnrotateVector(FVector::RightVector),FMath::DegreesToRadians(-.5)));
            }
        }
        const double Brush=Rig.TailGap(Pose,Body);
        Rig.ClearTail(Pose,Body);
        const double Lifted=Rig.TailGap(Pose,Body);
        AddInfo(FString::Printf(TEXT("Paddle bank contact %.3f -> %.3f cm"),Brush,Lifted));
        TestTrue(TEXT("Lift a brushing paddle back above the bank"),Brush<=.1 && Lifted>.5);
    }
    TestTrue(TEXT("Feeding sweep exercised a muzzle correction"),MouthLifts>0);
    return true;
}
#endif
