#include "GroundMotion.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Fauna.h"
#include "Terrain.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr EAutomationTestFlags GroundFlags=EAutomationTestFlags::EditorContext
    | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
    | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinGradeTest,"Tidekin.Sim.GradeAndCamera",GroundFlags)
bool FTidekinGradeTest::RunTest(const FString&)
{
    const FVector Ramp(9480,0,0);
    const FVector Ahead=FVector::ForwardVector;
    const float Climb=GroundMotion::GradeFactor(Ramp,Ahead,0);
    const float Tendons=GroundMotion::GradeFactor(Ramp,Ahead,3);
    TestTrue(TEXT("Rising grade costs speed, and spring tendons recover part of it"),Climb<Tendons && Tendons<1 && Climb>.68f);
    TestTrue(TEXT("Downhill pace limited"),GroundMotion::GradeFactor(Ramp,-Ahead,0)>1.f &&
        GroundMotion::GradeFactor(Ramp,-Ahead,0)<=1.08f);
    TestEqual(TEXT("The level shore keeps its previous pace"),GroundMotion::GradeFactor(FVector::ZeroVector,Ahead,0),1.f);
    double Closest=1.e6, Alignment=1;
    for (int X=-12750;X<12750;X+=150)
    {
        const FVector P(X,490*FMath::Cos(.00077*X),0);
        for (int I=0;I<12;++I)
        {
            const FVector Look=FRotator(5,I*30.,0).Vector();
            const FVector Target=GroundMotion::Lift(P)+FVector(0,0,52);
            const FVector Eye=GroundMotion::SafeOrbit(Target,Target-Look*745.);
            const FQuat Facing=GroundMotion::Frame(P,30*I);
            Alignment=FMath::Min(Alignment,Facing.GetUpVector().Dot(Terrain::Normal(P)));
            for (int J=1;J<=80;++J)
            {
                const FVector V=FMath::Lerp(Target,Eye,J/80.);
                Closest=FMath::Min(Closest,V.Z-Terrain::Height(V));
            }
        }
    }
    AddInfo(FString::Printf(TEXT("Minimum boom clearance %.2f cm, worst normal dot %.5f"),Closest,Alignment));
    TestTrue(TEXT("Camera clears the crest over its entire arm"),Closest>=14.);
    TestTrue(TEXT("Torso follows the terrain at every heading"),Alignment>.98);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinFootTest,"Tidekin.Sim.FootPlacement",GroundFlags)
bool FTidekinFootTest::RunTest(const FString&)
{
    for (int Species=0;Species<3;++Species)
    {
        const bool Hunter=Species==1;
        FAnimalRig Rig;
        if (!TestTrue(TEXT("Load game skeleton and clips"),Rig.Init(Hunter,Species==2))) return false;
        const auto& Ground=Rig.Ground;
        const int Count=Ground.Parents.Num();
        double Minimum=1.e6, MaxRest=0, MaxAdjust=0;
        int Checked=0;
        for (const FAnimalClip* Clip : {&Rig.Idle,&Rig.Walk,&Rig.Run,&Rig.Action,&Rig.Graze})
        {
            if (!Clip->Frames) continue;
            for (int Version=0;Version<3;++Version)
            {
                const bool Evolved=Version==2 && Species==0;
                const float Leg=Evolved ? 1.36f : 1.f;
                const float Depth=Evolved ? 1.135f : 1.f;
                const float Width=Evolved ? 1.27f : 1.f;
                const float Size=Hunter ? 1.36f : Version==1 ? .63f : 1.f;
                const float Yaw=Version==0 ? 0 : Version==1 ? 92 : 220;
                const bool Idle=Clip==&Rig.Idle;
                const double Stride=Clip==&Rig.Walk ? (Hunter ? 58 : 116) :
                    Clip==&Rig.Run ? (Hunter ? 90 : 226) : 0.;
                FFooting Stance;
                for (int Frame=0;Frame<Clip->Frames;++Frame)
                {
                    const double Step=double(Frame)/(Clip->Frames-1);
                    const FVector Spot=FVector(Version==1 ? -9680 : 9450,Version==2 ? 690 : 0,0)+
                        FRotator(0,Yaw,0).Vector()*Stride*Size*Leg*Step;
                    const FQuat Rotation=GroundMotion::Frame(Spot,Yaw);
                    const FTransform Body(Rotation,GroundMotion::Lift(Spot)+Rotation.GetUpVector()*(.52+(Leg-Depth)*43*Size),
                        FVector(1,Width,Depth)*Size);
                    TArray<FTransform> T;
                    T.SetNumUninitialized(Count);
                    for (int I=0;I<Count;++I) T[I]=Clip->Pose(I,Step);
                    if (Evolved) for (int Foot:Rig.Feet) T[Foot].MultiplyScale3D(FVector(1.39,1.105,1));
                    Stance.Fit(Ground,T,Body,Leg,Depth,Yaw,0.f,1.f/60.f);
                    // Reconstruct the final skinned pose from the returned local matrices.
                    for (int I=0;I<Count;++I)
                    {
                        if (Ground.Parents[I]>=0) T[I]=T[I]*T[Ground.Parents[I]];
                        if (T[I].ContainsNaN() || !T[I].IsRotationNormalized())
                        {
                            AddError(TEXT("Unusable bone matrix during stance correction"));
                            return false;
                        }
                    }
                    MaxAdjust=FMath::Max(MaxAdjust,Stance.Adjustment);
                    for (auto& L:Ground.Limbs)
                    {
                        const double Gap=L.Clearance(T[L.Pad],&Body);
                        Minimum=FMath::Min(Minimum,Gap);
                        if (Idle) MaxRest=FMath::Max(MaxRest,Gap);
                        ++Checked;
                    }
                }
            }
        }
        AddInfo(FString::Printf(TEXT("Rig %d, %d sole checks, minimum %.3f cm, idle high %.3f cm, largest adjustment %.2f cm"),
            Species,Checked,Minimum,MaxRest,MaxAdjust));
        TestTrue(TEXT("Heel, pad and toe probes stay above the terrain"),Minimum>=-.05);
        TestTrue(TEXT("Resting feet contact the slope"),MaxRest<1.75);
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinBlendTest,"Tidekin.Sim.GaitTransitions",GroundFlags)
bool FTidekinBlendTest::RunTest(const FString&)
{
    double Lowest=1.e6, Deficit=0, Largest=0;
    int Trials=0, Passing=0;
    for (int Variant=0;Variant<3; ++Variant)
    {
        FAnimalRig Rig;
        if (!Rig.Init(false,Variant==2)) return false;
        const bool Adult=Variant==1;
        const float Depth=Adult ? 1.135f : 1.f, Length=Adult ? 1.36f : 1.f;
        const float Size=Variant==0 ? .58f : 1.f;
        const FGroundRig& Ground=Rig.Ground;
        for (int Mix=1;Mix<20;++Mix)
        {
            FFooting Stance;
            const float Alpha=Mix*.05f;
            const float Track=Rig.Graze.Frames ? 4.f*Alpha*(1.f-Alpha) : 0.f;
            for (int Frame=0;Frame<60;++Frame)
            {
                ++Trials;
                const double Phase=Frame/60.;
                const FVector P(9290+Phase*Size*Length*(116+110*Alpha),-420,0);
                const FQuat Face=GroundMotion::Frame(P,0);
                const FTransform Body(Face,GroundMotion::Lift(P)+Face.GetUpVector()*(.52+43*Size*(Length-Depth)),
                    FVector(1,Adult ? 1.27 : 1.,Depth)*Size);
                TArray<FTransform> Pose;
                Pose.SetNumUninitialized(Ground.Parents.Num());
                for (int I=0;I<Pose.Num();++I)
                    Pose[I].Blend(Rig.Walk.Pose(I,Phase),Rig.Run.Pose(I,Phase),Alpha);
                if (Adult) for (int I:Rig.Feet) Pose[I].MultiplyScale3D(FVector(1.39,1.105,1));
                Stance.Fit(Ground,Pose,Body,Length,Depth,0,0,1.f/60.f,Track);
                for (int I=0;I<Pose.Num();++I)
                    if (Ground.Parents[I]>=0) Pose[I]=Pose[I]*Pose[Ground.Parents[I]];
                for (const auto& L:Ground.Limbs)
                {
                    Lowest=FMath::Min(Lowest,L.Clearance(Pose[L.Pad],&Body));
                    if (!L.Front) continue;
                    for (const auto& H:Ground.Limbs) if (!H.Front)
                    {
                        const FVector A=Pose[L.Pad].GetLocation(), B=Pose[H.Pad].GetLocation();
                        if (A.Y*B.Y<0 || FMath::Abs(A.Z-B.Z)>=5. || FMath::Abs(A.X-B.X)>=13.*Length*(Adult ? 1.39 : 1.)) continue;
                        ++Passing;
                        Deficit=FMath::Max(Deficit,14.7*Length*(Adult ? 1.105 : 1.)-FMath::Abs(B.Y-A.Y));
                    }
                }
                Largest=FMath::Max(Largest,Stance.Adjustment);
            }
        }
    }
    AddInfo(FString::Printf(TEXT("Blended poses %d, near passes %d, sole gap %.3f, side deficit %.3f, peak correction %.2f cm"),
        Trials,Passing,Lowest,Deficit,Largest));
    TestTrue(TEXT("Mixed gaits stay above terrain"),Lowest>=-.05);
    TestTrue(TEXT("Close passes preserve separate tracks"),Passing>0 && Deficit<.05);
    return true;
}
#endif
