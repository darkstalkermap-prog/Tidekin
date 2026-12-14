#include "StarPlume.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Fauna.h"
#include "Lineage.h"
#include "Misc/AutomationTest.h"
#include "Terrain.h"

namespace StarPlumeChecks
{
constexpr auto Flags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

void Component(const FAnimalRig& Rig,TArray<FTransform>& Local)
{
    for (int I=0;I<Local.Num();++I)
        if (Rig.Ground.Parents[I]>=0) Local[I]=Local[I]*Local[Rig.Ground.Parents[I]];
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarPlumage,"Tidekin.Sim.StarPlumage",StarPlumeChecks::Flags)
bool FTidekinStarPlumage::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    FStarPlume Display;
    TArray<FTransform> Pose;
    for (int I=0;I<Rig.BindPose.Num();++I) Pose.Add(Rig.Idle.Pose(I,.15));
    const int Count[]={2,10,9};
    const double Spread[]={65.,98.,38.};
    for (int N=0;N<=36;++N)
    {
        Display.Pose(Rig,Pose,N/12.f,.25f,0.f);
        for (int I=0;I<FStarPlume::Organs;++I)
        {
            const auto& Rays=Display.Rays[I];
            if (!TestEqual(TEXT("Growth opens each paired structure in order"),Rays.Num(),N>I*12 ? Count[I] : 0)) return false;
            if (Rays.IsEmpty()) continue;
            double Left=1.e6,Right=-1.e6;
            for (const auto& Frame:Rays)
            {
                if (!Frame.IsValid() || Frame.GetScale3D().GetMin()<=0.) return false;
                const FVector Tip=Frame.TransformPosition(FStarPlume::Surface(FStarPlume::EOrgan(I),1,0));
                Left=FMath::Min(Left,Tip.Y);
                Right=FMath::Max(Right,Tip.Y);
            }
            if (N==36)
            {
                AddInfo(FString::Printf(TEXT("Starfall stage %d projected span %.2f cm"),I+1,Right-Left));
                TestTrue(TEXT("Each adaptation is broad enough to see in chase view"),Right-Left>Spread[I]);
            }
        }
    }
    const FTransform Rest=Display.Rays[FStarPlume::Lantern][0];
    Display.Pose(Rig,Pose,3,.8f,1);
    const auto& Pulse=Display.Rays[FStarPlume::Lantern][0];
    TestTrue(TEXT("A song fans the plume out around a fixed follicle"),
        Rest.GetLocation().Equals(Pulse.GetLocation(),.001) && Pulse.GetScale3D().X>Rest.GetScale3D().X+.08);
    Display.Pose(Rig,Pose,0,0,0);
    for (const auto& Layer:Display.Rays) TestTrue(TEXT("Folding hides the entire growth"),Layer.IsEmpty());
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarVoice,"Tidekin.Sim.StarVoice",StarPlumeChecks::Flags)
bool FTidekinStarVoice::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    FAnimalMotion Motion;
    const auto& Ref=Rig.BindPose;
    TArray<FTransform> Still;
    for (int I=0;I<Ref.Num();++I) Still.Add(Rig.Idle.Pose(I,.52));
    const FVector Nose=Ref[Rig.Head].InverseTransformPosition(FVector(77.8,0,60));
    const FVector Chin=Ref[Rig.Jaw].InverseTransformPosition(FVector(76.8,0,58.5));
    auto Base=Still;
    StarPlumeChecks::Component(Rig,Base);
    const double AtRest=Base[Rig.Head].TransformPosition(Nose).Z;
    double Small=1.e6,Large=0,Lift=1.e6;
    for (int I=0;I<64;++I)
    {
        auto Local=Still;
        Motion.SongPose(Rig,Local,I*.03125f,1.f);
        StarPlumeChecks::Component(Rig,Local);
        const FVector Upper=Local[Rig.Head].TransformPosition(Nose);
        const double Opening=FVector::Dist(Upper,Local[Rig.Jaw].TransformPosition(Chin));
        Small=FMath::Min(Small,Opening);
        Large=FMath::Max(Large,Opening);
        Lift=FMath::Min(Lift,Upper.Z-AtRest);
        for (int Foot:Rig.Feet) if (!TestTrue(TEXT("Singing preserves all plants"),
            Local[Foot].Equals(Base[Foot],.0001))) return false;
    }
    AddInfo(FString::Printf(TEXT("Song muzzle lift %.2f cm, mouth %.2f–%.2f cm"),Lift,Small,Large));
    return TestTrue(TEXT("The neck lifts, the mouth opens and shapes separate notes"),Lift>9. && Small>3. && Large>Small+3.);
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStarAnatomy,"Tidekin.Sim.StarAnatomy",StarPlumeChecks::Flags)
bool FTidekinStarAnatomy::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!Rig.Init(false)) return false;
    const auto& Ref=Rig.BindPose;
    const int Builds[][FLineage::TraitCount]={{},{3,0,3,0,0,3,3,3,3},{0,3,0,3,3,0,0,0,0},{3,3,3,3,3,3,3,3,3}};
    const FAnimalClip* Clips[]={&Rig.Idle,&Rig.Walk,&Rig.Run,&Rig.Action,&Rig.Graze,&Rig.Bite,&Rig.Brace};
    TArray<FTransform> Local;
    Local.SetNum(Ref.Num());
    FStarPlume Display;
    int Count=0;
    double Floor=1.e6,Face=1.e6,Span=1.e6;
    for (const auto& Ranks:Builds)
    for (int Style:{-10,10})
    for (int Mode=0;Mode<10;++Mode)
    for (int N=0;N<=24;++N)
    {
        FAnimalMotion M;
        M.CanopyGrowth=M.ReefGrowth=3;
        for (int I=0;I<=FReedStyle::Tail;++I) M.Form.Value[I]=Style;
        const float Phase=N/24.f,At=Phase*4.f;
        const FBodyPlan Plan(Ranks);
        const float Size=N%2 && Mode<7 ? .58f : 1.f;
        const FVector Site=N%3 ? FVector(9440,0,0) : FVector(-9820,405,0);
        const FQuat Frame=GroundMotion::Frame(Site,N*15.f);
        const FVector Back=GroundMotion::Lift(Site)+Frame.GetUpVector()*(.52+Size*Plan.BackHeight());
        const FTransform Body(Frame,Back,FVector(1.,Plan.Width,Plan.Depth)*Size);
        if (Mode<7)
        {
            for (int I=0;I<Ref.Num();++I) Local[I]=Clips[Mode]->Pose(I,Phase);
            M.Shape(Rig,Local,Ranks,Plan,Plan,Size<1 ? 0 : 1);
            M.Form.Sculpt(Rig,Local);
            if (Mode<3) M.SongPose(Rig,Local,At,1.f);
            M.Stance.Fit(Rig.Ground,Local,Body,Plan.Legs,Plan.Depth,N*15.f,0,1.f/60);
            Rig.ClearMuzzle(Local,Body);
            Rig.ClearTail(Local,Body);
        }
        else if (Mode==7) M.GlidePose(Rig,Local,Ranks,At,1.f,FMath::Cos(At),FMath::Sin(At));
        else if (Mode==8)
        {
            M.StrokePhase=Phase;
            M.StrokeForce=1;
            M.SwimPose(Rig,Local,Ranks,At,3);
        }
        else M.LeapPose(Rig,Local,Ranks,At,0,0,Phase,0,3);
        Display.Pose(Rig,Local,3,At,Phase);
        StarPlumeChecks::Component(Rig,Local);
        for (int I=0;I<FStarPlume::Organs;++I)
        for (const auto& Ray:Display.Rays[I])
        for (float T:{.25f,.5f,.75f,1.f})
        for (int J=0;J<4;++J)
        {
            const FVector Point=Ray.TransformPosition(FStarPlume::Surface(FStarPlume::EOrgan(I),T,J*UE_PI*.5f));
            if (Mode<7)
            {
                const FVector World=Body.TransformPosition(Point);
                Floor=FMath::Min(Floor,World.Z-Terrain::Height(World));
            }
            if (Mode==9) Floor=FMath::Min(Floor,Point.Z);
            if (I==FStarPlume::Feeler)
                for (int S:{-1,1})
                {
                    const FVector Eye=Ref[Rig.Head].InverseTransformPosition(FVector(57.5,10.64*S,68.17));
                    Face=FMath::Min(Face,FVector::Dist(Point,Local[Rig.Head].TransformPosition(Eye)));
                }
            if (I==FStarPlume::Fin)
                for (int Bone:Rig.Sails)
                    Span=FMath::Min(Span,FVector::Dist(Point,Local[Bone].GetLocation()));
        }
        ++Count;
    }
    AddInfo(FString::Printf(TEXT("%d postures. Minimum bark/ground %.2f cm, eye %.2f, wing joint %.2f"),Count,Floor,Face,Span));
    return TestTrue(TEXT("No ground, eye or wing hinge penetration while singing or travelling"),
        Floor>.5 && Face>5. && Span>5.);
}
#endif
