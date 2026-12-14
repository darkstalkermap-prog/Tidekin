#include "Fauna.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Lineage.h"
#include "Misc/AutomationTest.h"
#include "Terrain.h"

namespace
{
constexpr auto WildlifeChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
TArray<FTransform> SampleWild(const FAnimalRig& Rig,const FAnimalClip& Clip,double T)
{
    TArray<FTransform> Pose;
    Pose.Reserve(Rig.Ground.Parents.Num());
    for (int I=0;I<Rig.Ground.Parents.Num();++I) Pose.Add(Clip.Pose(I,T));
    return Pose;
}
bool AssembleWild(const FAnimalRig& Rig,TArray<FTransform>& Pose)
{
    for (int I=0;I<Pose.Num();++I)
    {
        const int P=Rig.Ground.Parents[I];
        if (P>=0) Pose[I]=Pose[I]*Pose[P];
        if (!Pose[I].IsValid() || Pose[I].GetScale3D().GetMin()<=0.) return false;
    }
    return true;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStalkerFaces,"Tidekin.Sim.StalkerFaces",WildlifeChecks)
bool FTidekinStalkerFaces::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Bankstalker face bound"),Rig.Init(true) && Rig.BindPose.Num()==35)) return false;
    const FVector Nose=Rig.BindPose[Rig.Head].InverseTransformPosition(FVector(92,0,41));
    const FVector Lower=Rig.BindPose[Rig.Jaw].InverseTransformPosition(FVector(90,0,36));
    double Length[4]={},Breadth[4]={};
    for (int K=0;K<4;++K)
    {
        FAnimalMotion M;
        M.PredatorForm=K;
        auto Calm=SampleWild(Rig,Rig.Idle,.5);
        auto Snarl=Calm;
        M.Wildlife(Rig,Calm,true,1.36f,0,1);
        M.Alert=1;
        M.Wildlife(Rig,Snarl,true,1.36f,0,1);
        if (!TestTrue(TEXT("Calm and warning poses are well formed"),
            AssembleWild(Rig,Calm) && AssembleWild(Rig,Snarl))) return false;
        Length[K]=Calm[Rig.Head].TransformPosition(Nose).X;
        Breadth[K]=Calm[Rig.Head].GetScale3D().X;
        auto Gap=[&](const TArray<FTransform>& Pose)
        {
            return FVector::Dist(Pose[Rig.Jaw].TransformPosition(Lower),Pose[Rig.Head].TransformPosition(Nose));
        };
        TestTrue(TEXT("Threat makes the lower jaw visibly open"),Gap(Snarl)>Gap(Calm)+4.);
        for (int S:{-1,1})
        {
            const auto Open=M.CrownFrame(Rig,Snarl[Rig.Head],S,0,1);
            const auto Closed=M.CrownFrame(Rig,Snarl[Rig.Head],S,0,0);
            const FVector Socket=Rig.BindPose[Rig.Head].InverseTransformPosition(FVector(57,S*8.,53.));
            TestTrue(TEXT("Keratin rotates about an embedded root"),
                Open.GetLocation().Equals(Snarl[Rig.Head].TransformPosition(Socket),.001) &&
                Open.GetLocation().Equals(Closed.GetLocation(),.001));
            const FVector Top(0,0,20);
            TestTrue(TEXT("Brow fans outward on the correct side"),
                S*(Open.TransformPosition(Top).Y-Closed.TransformPosition(Top).Y)>.4);
        }
        for (const auto* Clip:{&Rig.Action,&Rig.Hit,&Rig.Signal})
        {
            auto Active=SampleWild(Rig,*Clip,.34);
            auto Quiet=Active;
            M.Wildlife(Rig,Active,true,1.36f,.2f,0);
            M.Alert=0;
            M.Wildlife(Rig,Quiet,true,1.36f,.2f,0);
            for (int I=0;I<Quiet.Num();++I)
                if (!TestTrue(TEXT("Authored contact, hit and roar override a warning"),Quiet[I].Equals(Active[I]))) return false;
            M.Alert=1;
        }
    }
    TestTrue(TEXT("The tracker has an extended snout"),Length[1]>Length[0]+2.);
    TestTrue(TEXT("The sprinter narrows the skull, thick hide broadens it"),
        Breadth[2]<Breadth[0] && Breadth[3]>Breadth[1]);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCoastalAlert,"Tidekin.Sim.CoastalAlert",WildlifeChecks)
bool FTidekinCoastalAlert::RunTest(const FString&)
{
    FAnimalRig Shell;
    if (!TestTrue(TEXT("Shellback with paired ear fans"),Shell.Init(false,true) && Shell.Fans.Num()==2)) return false;
    for (int Rate:{15,30,60,120})
    {
        FAnimalMotion M;
        const float Dt=1.f/Rate;
        M.Watch=1;
        for (int I=0;I<Rate;++I) M.Response(false,Dt,0,0);
        TestTrue(TEXT("An alert calf raises its head instead of chewing"),M.Alert>.99f && M.Response(false,0,1,0)>.99f);
        M.Watch=0;
        const float Held=M.Alert;
        M.Response(false,0,0,0);
        TestEqual(TEXT("Pausing freezes attention"),M.Alert,Held);
        for (int I=0;I<Rate;++I) M.Response(false,Dt,0,0);
        TestTrue(TEXT("Attention subsides smoothly in one second"),FMath::Abs(M.Alert-FMath::Exp(-4.7f))<.0001f);
        M.Threat=1;
        M.Recoil=.4f;
        TestEqual(TEXT("An impact overrides intimidation"),M.Response(true,Dt,0,0),0.f);
        M.Recoil=0;
        TestEqual(TEXT("A bite overrides intimidation"),M.Response(true,Dt,1,0),0.f);
    }
    double Raised[2]={},Size[2]={};
    for (int Age=0;Age<2;++Age)
    {
        FAnimalMotion M;
        const float Scale=FLineage::ShellScale(Age ? FLineage::HerdSize-1 : 0);
        auto Rest=SampleWild(Shell,Shell.Idle,.42);
        auto Alert=Rest;
        M.Wildlife(Shell,Rest,false,Scale,1,1);
        M.Alert=1;
        M.Wildlife(Shell,Alert,false,Scale,1,1);
        for (int I:Shell.Fans)
            TestTrue(TEXT("Ear flick becomes a sustained display"),
                Rest[I].GetRotation().AngularDistance(Alert[I].GetRotation())>.22);
        if (!TestTrue(TEXT("Valid Shellback joints"),AssembleWild(Shell,Rest) && AssembleWild(Shell,Alert))) return false;
        for (const auto& Leg:Shell.Ground.Limbs)
            TestTrue(TEXT("Neck and ear response leaves hooves alone"),Rest[Leg.Pad].Equals(Alert[Leg.Pad]));
        const FVector Snout=Shell.BindPose[Shell.Head].InverseTransformPosition(FVector(76,0,36));
        Raised[Age]=Alert[Shell.Head].TransformPosition(Snout).Z-Rest[Shell.Head].TransformPosition(Snout).Z;
        Size[Age]=Alert[Shell.Head].GetScale3D().X;
        TestTrue(TEXT("The muzzle clears the resting silhouette"),Raised[Age]>9);
    }
    TestTrue(TEXT("Calves have larger faces and lift their noses further"),
        Size[0]>Size[1] && Raised[0]>Raised[1]);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWildlifeClearance,"Tidekin.Sim.WildlifeClearance",WildlifeChecks)
bool FTidekinWildlifeClearance::RunTest(const FString&)
{
    double Mouth=1.e5,Tail=1.e5,Foot=1.e5,Socket=1.e5;
    int Count=0;
    for (bool Hunter:{false,true})
    {
        FAnimalRig Rig;
        if (!Rig.Init(Hunter,!Hunter)) return false;
        for (int Variant=0;Variant<(Hunter ? 4 : 2);++Variant)
        for (const FVector& Site:{FVector(9540,-175,0),FVector(-9860,350,0),FVector(0,0,0)})
        for (const auto* Clip:{&Rig.Idle,&Rig.Walk,&Rig.Run,&Rig.Action,&Rig.Signal,&Rig.Hit})
        {
            if (Clip->Frames==0) continue;
            const float Scale=Hunter ? 1.36f : FLineage::ShellScale(Variant ? FLineage::HerdSize-1 : 0);
            const double Width=!Hunter ? 1. : Variant==3 ? 1.16 : Variant==2 ? .89 : 1.;
            FAnimalMotion M;
            M.PredatorForm=Hunter ? Variant : 0;
            M.Motion=Clip==&Rig.Walk || Clip==&Rig.Run ? 1 : 0;
            for (int I=0;I<=36;++I)
            {
                const double Phase=I/36.;
                const float Yaw=Phase*360;
                const auto Frame=GroundMotion::Frame(Site,Yaw);
                const FTransform Body(Frame,GroundMotion::Lift(Site)+Frame.GetUpVector()*.52,FVector(1,Width,1)*Scale);
                auto Pose=SampleWild(Rig,*Clip,Phase);
                M.Alert=FMath::Square(FMath::Sin(float(UE_PI*Phase)));
                const bool Contact=Clip==&Rig.Action || Clip==&Rig.Hit || Clip==&Rig.Signal;
                M.Wildlife(Rig,Pose,Hunter,Scale,Phase*3,Contact ? 0 : 1);
                M.Stance.Fresh=true;
                M.Stance.Fit(Rig.Ground,Pose,Body,1,1,Yaw,0,1.f/60);
                Rig.ClearMuzzle(Pose,Body);
                Rig.ClearTail(Pose,Body);
                Mouth=FMath::Min(Mouth,Rig.MouthGap(Pose,Body));
                Tail=FMath::Min(Tail,Rig.TailGap(Pose,Body));
                if (!AssembleWild(Rig,Pose)) return false;
                for (const auto& Leg:Rig.Ground.Limbs)
                    Foot=FMath::Min(Foot,Leg.Clearance(Pose[Leg.Pad],&Body));
                if (Hunter) for (int S:{-1,1})
                {
                    auto Crown=M.CrownFrame(Rig,Pose[Rig.Head],S,Phase*3,1);
                    const FVector Q=Body.TransformPosition(Crown.GetLocation());
                    Socket=FMath::Min(Socket,Q.Z-Terrain::Height(Q));
                }
                ++Count;
            }
        }
    }
    AddInfo(FString::Printf(TEXT("Wildlife display %d poses, minimum muzzle %.3f cm, tail %.3f cm, foot %.3f cm, crest socket %.3f cm"),
        Count,Mouth,Tail,Foot,Socket));
    TestTrue(TEXT("Skull, tail, feet and paired crest sockets stay above ground"),
        Mouth>.65 && Tail>.5 && Foot>.4 && Socket>15.);
    return true;
}
#endif

