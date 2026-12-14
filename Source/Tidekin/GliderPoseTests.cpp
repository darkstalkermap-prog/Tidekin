#include "Fauna.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Engine/SkeletalMesh.h"
#include "Lineage.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr auto GlideChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
const int32 Flyers[][FLineage::TraitCount]={
    {},{3,0,3,0,0,3,0,0,0},{0,3,0,3,3,0,0,0,0},{0,0,0,0,0,0,3,3,3},
    {1,0,0,1,0,0,0,1,0},{3,0,0,0,0,3,3,3,3},{3,3,3,3,3,3,3,3,3}
};
bool AssembleFlight(const FAnimalRig& Rig,TArray<FTransform>& Joints)
{
    if (Joints.Num()!=Rig.Ground.Parents.Num()) return false;
    for (int I=0;I<Joints.Num();++I)
    {
        int Parent=Rig.Ground.Parents[I];
        if (Parent>=0) Joints[I]=Joints[I]*Joints[Parent];
        if (!Joints[I].IsValid() || Joints[I].GetScale3D().GetMin()<=0.) return false;
    }
    return true;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinGliderSpan,"Tidekin.Sim.GliderSpan",GlideChecks)
bool FTidekinGliderSpan::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Load the rig with paired sails"),Rig.Init(false,false) && Rig.Sails.Num()==2)) return false;
    TArray<FTransform> Ref=Rig.Asset->GetRefSkeleton().GetRefBonePose();
    if (!AssembleFlight(Rig,Ref)) return false;
    TArray<FTransform> Local;
    FAnimalMotion Flyer;
    if (!TestTrue(TEXT("Load the swimmer's flight anatomy"),!Rig.Gills.IsEmpty() && !Rig.Webs.IsEmpty() && Rig.Tip>=0)) return false;
    TArray<FTransform> Original;
    Flyer.GlidePose(Rig,Original,Flyers[0],.5f,1.f,0.f,0.f);
    Flyer.ReefGrowth=3;
    Flyer.GlidePose(Rig,Local,Flyers[0],.5f,1.f,0.f,0.f);
    auto Gained=[&](int I)
    {
        return Local[I].GetScale3D().Size()>Original[I].GetScale3D().Size()+.02;
    };
    TestTrue(TEXT("A restored reef keeps the gills, webbing and fluke visible in the air"),
        Gained(Rig.Gills[0]) && Gained(Rig.Webs[0]) && Gained(Rig.Tip));
    TestTrue(TEXT("The flight pose still controls wingspan"),
        Local[Rig.Sails[0]].GetScale3D().Equals(Original[Rig.Sails[0]].GetScale3D(),.0001));
    Flyer.ReefGrowth=0;
    double MinSpan=1e5,MaxSpan=0.,MinChord=1e5,MinSide=1e5,MinBank=1e5;
    int Samples=0;
    for (const auto& Ranks:Flyers)
    {
        const FBodyPlan Plan(Ranks);
        for (int Bank=-1;Bank<=1;++Bank)
        for (int Lift=-1;Lift<=1;++Lift)
        for (int Frame=0;Frame<64;++Frame)
        {
            Flyer.GlidePose(Rig,Local,Ranks,Frame/24.f,1,Bank,Lift);
            if (!TestTrue(TEXT("Valid flight joint transforms"),AssembleFlight(Rig,Local))) return false;
            const FVector Proportions(1.,Plan.Width,Plan.Depth);
            double Span=0.,Roll=0.;
            for (int I:Rig.Sails)
            {
                const double S=FMath::Sign(Ref[I].GetLocation().Y);
                auto Tip=[&](double X,double Y,double Z)
                {
                    return Proportions*Local[I].TransformPosition(Ref[I].InverseTransformPosition(FVector(X,Y*S,Z)));
                };
                // Actual rest points from the first, middle and ninth primary.
                const FVector Lead=Tip(-27,55,51.8),Trail=Tip(-63,28,100.2),Mid=Tip(-62,45.1,76);
                MinChord=FMath::Min(MinChord,Lead.X-Trail.X);
                MinSide=FMath::Min(MinSide,FMath::Min(Lead.Y*S,Trail.Y*S));
                Span+=S*Mid.Y;
                Roll+=S*Mid.Z;
            }
            if (Bank) MinBank=FMath::Min(MinBank,-Bank*Roll);
            MinSpan=FMath::Min(MinSpan,Span);
            MaxSpan=FMath::Max(MaxSpan,Span);
            ++Samples;
        }
    }
    AddInfo(FString::Printf(TEXT("Glider span %d poses, %.1f to %.1f cm, minimum chord %.1f cm, inner bank drop %.1f cm"),
        Samples,MinSpan,MaxSpan,MinChord,MinBank));
    TestTrue(TEXT("Every lineage opens both sails across the body"),MinSpan>211 && MaxSpan<480 && MinSide>48);
    TestTrue(TEXT("Primary tips form a broad chord in the airstream"),MinChord>65);
    TestTrue(TEXT("The inside wing lowers when steering either way"),MinBank>4);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinGliderTuck,"Tidekin.Sim.GliderTuck",GlideChecks)
bool FTidekinGliderTuck::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Load Reedrunner hind and forelimbs"),Rig.Init(false,false) && Rig.Ground.Limbs.Num()==4)) return false;
    TArray<FTransform> Ref=Rig.Asset->GetRefSkeleton().GetRefBonePose(),Local;
    if (!AssembleFlight(Rig,Ref)) return false;
    FAnimalMotion Flyer;
    double Inside=1e5,Shins=1e5,Stretch=0.,Aft=1e5,PadGap=1e5;
    int Samples=0;
    for (const auto& Ranks:Flyers)
    for (int Reef:{0,3})
    for (int Variant:{-1,0,1})
    for (int N=0;N<=12;++N)
    for (int Frame=0;Frame<28;++Frame)
    {
        const FBodyPlan Plan(Ranks);
        const double Ratio=Plan.Legs/Plan.Depth;
        const float T=Frame*.12f;
        Flyer.ReefGrowth=Reef;
        for (int Part=0;Part<=FReedStyle::Tail;++Part) Flyer.Form.Value[Part]=Variant*10;
        Flyer.GlidePose(Rig,Local,Ranks,T,N/12.f,FMath::Cos(3.f*T),FMath::Sin(2.f*T));
        if (!TestTrue(TEXT("Transition pose has positive scales and normalized rotations"),AssembleFlight(Rig,Local))) return false;
        for (const FGroundLeg& Leg:Rig.Ground.Limbs)
        {
            auto P=[&](int I){return Local[I].GetLocation();};
            for (int I:{Leg.Knee,Leg.Ankle,Leg.Pad})
            {
                const int Parent=Rig.Ground.Parents[I];
                const double Target=FVector::Dist(Ref[Parent].GetLocation(),Ref[I].GetLocation())*Ratio;
                Stretch=FMath::Max(Stretch,FMath::Abs(FVector::Dist(P(Parent),P(I))-Target));
                Inside=FMath::Min(Inside,P(I).Y*Leg.Side);
            }
            if (!Leg.Front && N==12)
                Aft=FMath::Min(Aft,(P(Leg.Hip).X-P(Leg.Pad).X)/Ratio);
            if (!Leg.Front) continue;
            for (const auto& Rear:Rig.Ground.Limbs) if (!Rear.Front && Rear.Side==Leg.Side)
            {
                FVector A,B;
                FMath::SegmentDistToSegmentSafe(P(Leg.Knee),P(Leg.Ankle),P(Rear.Knee),P(Rear.Ankle),A,B);
                Shins=FMath::Min(Shins,FVector::Dist(A,B)/Ratio);
                PadGap=FMath::Min(PadGap,FVector::Dist(P(Leg.Pad),P(Rear.Pad))/Ratio);
            }
        }
        ++Samples;
    }
    AddInfo(FString::Printf(TEXT("Glider tuck %d poses, minimum normalized shin %.2f cm, pad %.2f cm, trailing hock %.2f cm, segment error %.6f cm"),
        Samples,Shins,PadGap,Aft,Stretch));
    TestTrue(TEXT("Limb length is stable throughout opening and closing"),Stretch<.01);
    TestTrue(TEXT("No crossover as webbed feet fold back"),Inside>8. && PadGap>22.);
    TestTrue(TEXT("Opposing lower limbs stay separated"),Shins>8.1);
    TestTrue(TEXT("Hind paws trail behind the hips"),Aft>30.);
    return true;
}
#endif

