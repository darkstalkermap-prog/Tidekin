#include "GroundMotion.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Fauna.h"
#include "Terrain.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto FootChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

FTransform BodyOnGrade(FVector P,float Yaw,float Size,float Length,float Depth,float Width,float Jump)
{
    const FQuat Facing=GroundMotion::Frame(P,Yaw);
    const FVector Base=GroundMotion::Lift(P)+Facing.GetUpVector()*(.52+43.*Size*(Length-Depth));
    return FTransform(Facing,Base+FVector(0,0,Jump),FVector(1,Width,Depth)*Size);
}

bool RebuildFeet(const FGroundRig& Rig,TArray<FTransform>& Pose)
{
    for (int I=0;I<Pose.Num();++I)
    {
        if (Rig.Parents[I]>=0) Pose[I]=Pose[I]*Pose[Rig.Parents[I]];
        if (Pose[I].ContainsNaN() || !Pose[I].IsRotationNormalized()) return false;
    }
    return true;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinEvolvedSoles,"Tidekin.Sim.EvolvedSoles",FootChecks)
bool FTidekinEvolvedSoles::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Load family rig"),Rig.Init(false))) return false;
    const auto& Ground=Rig.Ground;
    int Samples=0,Edges=0,Passes=0;
    double Lowest=1.e6,Deficit=0.,Inside=1.e6,MinShin=1.e6;
    TArray<FTransform> T;
    T.SetNum(Ground.Parents.Num());
    for (float Size:{.58f,1.f})
        for (float Depth:{1.f,1.16f})
            for (int Rate:{15,30,60,120})
                for (const FVector& Start:{FVector(9480,30,0),FVector(-9740,1000,0),FVector(-15910,-390,0)})
                {
                    constexpr float Leg=1.48f;
                    FFooting Stance;
                    FVector P=Start;
                    for (int Frame=0;Frame<Rate;++Frame)
                    {
                        const double Phase=FMath::Frac(2.5*Frame/Rate);
                        const float Alpha=.5f-.5f*FMath::Cos(2.f*PI*Frame/Rate);
                        const float Yaw=42+165.f*Frame/Rate;
                        const float Jump=Frame>Rate*3/4 ? 12.f*FMath::Square(FMath::Sin(4.f*PI*Frame/Rate)) : 0.f;
                        P+=FRotator(0,Yaw,0).Vector()*((116.+110.*Alpha)*Leg*Size*2.5/Rate);
                        const auto Body=BodyOnGrade(P,Yaw,Size,Leg,Depth,1.3f,Jump);
                        for (int I=0;I<T.Num();++I)
                            T[I].Blend(Rig.Walk.Pose(I,Phase),Rig.Run.Pose(I,Phase),Alpha);
                        for (const int I:Rig.Feet) T[I].MultiplyScale3D(FVector(1.39,1.105,1));
                        Stance.Fit(Ground,T,Body,Leg,Depth,Yaw,Jump,1.f/Rate,4*Alpha*(1-Alpha));
                        if (!RebuildFeet(Ground,T)) { AddError(TEXT("Non-finite stance transform")); return false; }
                        for (const auto& F:Ground.Limbs)
                        {
                            const auto& Foot=T[F.Pad];
                            const FVector A=Foot.GetLocation();
                            Inside=FMath::Min(Inside,A.Y*F.Side);
                            Lowest=FMath::Min(Lowest,F.Clearance(Foot,&Body)-Jump);
                            ++Samples;
                            for (const auto& Edge:F.Edge)
                            {
                                const FVector Point=Body.TransformPosition(Foot.TransformPosition(Edge));
                                Lowest=FMath::Min(Lowest,Point.Z-Terrain::Height(Point)-Jump);
                                ++Edges;
                            }
                            if (!F.Front) continue;
                            for (const auto& H:Ground.Limbs) if (!H.Front && H.Side==F.Side)
                            {
                                FVector One,Two;
                                FMath::SegmentDistToSegmentSafe(T[F.Ankle].GetLocation(),T[F.Knee].GetLocation(),
                                    T[H.Ankle].GetLocation(),T[H.Knee].GetLocation(),One,Two);
                                MinShin=FMath::Min(MinShin,(One-Two).Size());
                                const FVector B=T[H.Pad].GetLocation();
                                if (FMath::Abs(B.X-A.X)<13.*Leg*1.39 && FMath::Abs(B.Z-A.Z)<5.)
                                {
                                    ++Passes;
                                    Deficit=FMath::Max(Deficit,14.7*Leg*1.105-F.Side*(B.Y-A.Y));
                                }
                            }
                        }
                    }
                }
    AddInfo(FString::Printf(TEXT("Extended feet %d poses, %d side points, %.3f cm minimum net clearance, %d passes, %.3f cm deficit, %.3f cm closest shins"),
        Samples,Edges,Lowest,Passes,Deficit,MinShin));
    TestTrue(TEXT("Side digits clear the changing slope even in a dodge"),Lowest>.47);
    TestTrue(TEXT("Same-side paws take separate routes"),Passes>0 && Deficit<.05);
    TestTrue(TEXT("Turns keep each leg on its own side of the spine"),Inside>0.);
    TestTrue(TEXT("Lower leg centre lines stay distinct"),MinShin>1.);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinPivotPlanting,"Tidekin.Sim.PivotPlanting",FootChecks)
bool FTidekinPivotPlanting::RunTest(const FString&)
{
    int Planted=0;
    double Drift=0;
    for (int Species=0;Species<3;++Species)
    {
        FAnimalRig Rig;
        if (!Rig.Init(Species==1,Species==2)) return false;
        const auto& Ground=Rig.Ground;
        for (const auto& L:Ground.Limbs)
            TestTrue(TEXT("Probe both outside digits"),(L.Edge[5]-L.Edge[2]).Size()>6.);
        const float Leg=Species==0 ? 1.48f : 1.f;
        const float Depth=Species==0 ? 1.16f : 1.f;
        const float Size=Species==1 ? 1.36f : 1.f;
        FFooting Stance;
        FVector First[6];
        for (int Frame=0;Frame<=5;++Frame)
        {
            const float Yaw=.25f*Frame;
            const FVector Point(9500+Frame*.23,Frame*.11,0);
            const float Jump=Frame==5 ? 10.f : 0.f;
            const auto Body=BodyOnGrade(Point,Yaw,Size,Leg,Depth,1.f,Jump);
            TArray<FTransform> Pose;
            for (int I=0;I<Ground.Parents.Num();++I)
                Pose.Add(Rig.Idle.Pose(I,.25));
            Stance.Fit(Ground,Pose,Body,Leg,Depth,Yaw,Jump,1.f/60.f);
            if (!RebuildFeet(Ground,Pose)) return false;
            for (int I=0;I<Ground.Limbs.Num();++I)
            {
                const auto& L=Ground.Limbs[I];
                const FVector Toe=Body.TransformPosition(Pose[L.Pad].TransformPosition(L.Tip));
                if (!Frame) First[I]=Toe;
                else if (Jump>0) TestTrue(TEXT("Dodge frees the plant and clears the floor"),
                    !Stance.Anchors[I].Planted && L.Clearance(Pose[L.Pad],&Body)>Jump);
                else if (Stance.Anchors[I].Planted)
                {
                    Drift=FMath::Max(Drift,FVector::Dist2D(First[I],Toe));
                    ++Planted;
                }
            }
        }
    }
    AddInfo(FString::Printf(TEXT("Pivoting on a slope, %d planted toes, maximum drift %.4f cm"),Planted,Drift));
    TestTrue(TEXT("Every planted toe stays put through a small pivot"),Planted>=48 && Drift<.04);
    return true;
}
#endif
