#include "GroundMotion.h"
#include "Terrain.h"
#include "Engine/SkeletalMesh.h"
#include "Math/RotationMatrix.h"

namespace GroundMotion
{
FVector Lift(FVector P)
{
    P.Z+=Terrain::Height(P);
    return P;
}

FQuat Frame(FVector P,float Heading)
{
    // Fit the ground across the broad stance of an adult. Sampling both
    // sides of a triangle edge avoids a sudden tilt when crossing a crest.
    const FVector Forward=FRotator(0,Heading,0).Vector();
    const FVector Right(-Forward.Y,Forward.X,0.);
    const double Pitch=(Terrain::Height(P+Forward*47)-Terrain::Height(P-Forward*47))/94.;
    const double Bank=(Terrain::Height(P+Right*31)-Terrain::Height(P-Right*31))/62.;
    return FRotationMatrix::MakeFromXY(Forward+FVector(0,0,Pitch),Right+FVector(0,0,Bank)).ToQuat();
}

float Grade(const FVector& P,const FVector& Direction)
{
    const FVector D=Direction.GetSafeNormal2D()*60;
    return float((Terrain::Height(P+D)-Terrain::Height(P-D))/120.);
}

float GradeFactor(const FVector& P,const FVector& Direction,int Tendons)
{
    if (Direction.IsNearlyZero()) return 1.f;
    const float Rise=Grade(P,Direction);
    // Uphill travel costs more of a stride. Spring tendons recover up to
    // half the lost pace. Downhill momentum has a small, controlled cap.
    return FMath::Clamp(1.f-Rise*(Rise>0 ? .80f-.13f*Tendons : .30f),.68f,1.08f);
}

FVector SafeOrbit(FVector Focus,FVector Eye)
{
    const double Distance=FVector::Dist2D(Focus,Eye);
    const int Steps=FMath::Clamp(FMath::CeilToInt(Distance/22.),1,64);
    // Raising just the endpoint can leave a ridge across the sight line.
    // Find the minimum endpoint height that clears every intermediate sample.
    const FVector Ray=Eye-Focus;
    for (int I=1;I<=Steps;++I)
    {
        const double T=double(I)/Steps;
        const FVector Sample=Focus+Ray*T;
        const double Limit=Terrain::Height(Sample)+17.+17.*T;
        if (Sample.Z<Limit) Eye.Z=FMath::Max(Eye.Z,Focus.Z+(Limit-Focus.Z)/T);
    }
    return Eye;
}
}

bool FGroundRig::Init(USkeletalMesh* Mesh,bool Hunter)
{
    const auto& Bones=Mesh->GetRefSkeleton();
    Parents.Reset();
    Limbs.Reset();
    // Shellbacks have a shorter, split toe. Use the skeleton so variants
    // of the Reedrunner with extra crest bones share the same footprint.
    const bool Shell=!Hunter && Mesh->GetName().StartsWith(TEXT("Shell"));
    TArray<FTransform> Bind;
    for (int I=0;I<Bones.GetNum();++I)
    {
        const int Parent=Bones.GetParentIndex(I);
        Parents.Add(Parent);
        const FTransform& Local=Bones.GetRefBonePose()[I];
        Bind.Add(Parent<0 ? Local : Local*Bind[Parent]);
        const FString Name=Bones.GetBoneName(I).ToString();
        if (!Name.EndsWith(Hunter ? TEXT("_toes") : TEXT("Foot"))) continue;
        if (Parent<0 || Parents[Parent]<0 || Parents[Parents[Parent]]<0) return false;
        auto& Limb=Limbs.AddDefaulted_GetRef();
        Limb.Front=Name.StartsWith(TEXT("F"));
        Limb.Pad=I;
        Limb.Ankle=Parent;
        Limb.Knee=Parents[Parent];
        Limb.Hip=Parents[Limb.Knee];
        // Convert sole points to the imported bone axes once. At toe-off
        // the contact changes from the heel to the end of the longest digit.
        Limb.Side=FMath::Sign(Bind[I].GetLocation().Y);
        auto Sole=[&](double X,double Height,double Y=0.)
        {
            return Bind[I].InverseTransformVector(FVector(X,Y,Height-(Hunter ? 3.4 : 3.15)));
        };
        Limb.Heel=Sole(-3.5,.15);
        Limb.Middle=Sole(2.,Hunter ? -.05 : 0.);
        Limb.Tip=Sole(Hunter ? 12.9 : Shell ? 10.11 : 14.35,Hunter ? -.02 : Shell ? .04 : .12);
        // These positions follow the digital pads and keratin tips in
        // Reed12, Shell07 and Hunter06. The webs are higher than the toes.
        for (int Side:{-1,1})
        {
            FVector* Edge=Limb.Edge+(Side<0 ? 0 : 3);
            if (Hunter)
            {
                Edge[0]=Sole(2.,.14,4.3*Side);
                Edge[1]=Sole(5.17,-.04,3.6*Side);
                Edge[2]=Sole(11.9,-.02,4.6*Side);
            }
            else if (Shell)
            {
                Edge[0]=Sole(3.,.04,2.7*Side);
                Edge[1]=Sole(8.,.05,4.8*Side);
                Edge[2]=Sole(10.1,.04,3.2*Side);
            }
            else
            {
                Edge[0]=Sole(3.,.08,3.5*Side);
                Edge[1]=Sole(7.77,.02,4.9*Side);
                Edge[2]=Sole(11.89,.14,5.35*Side);
            }
        }
    }
    return Limbs.Num()==(Hunter ? 6 : 4);
}

double FGroundLeg::Clearance(const FTransform& Foot,const FTransform* World) const
{
    auto Gap=[&](const FVector& Local)
    {
        const FVector V=Foot.TransformPosition(Local);
        if (!World) return V.Z;
        const FVector P=World->TransformPosition(V);
        return P.Z-Terrain::Height(P);
    };
    double Least=FMath::Min3(Gap(Heel),Gap(Middle),Gap(Tip));
    for (const FVector& Point:Edge) Least=FMath::Min(Least,Gap(Point));
    return Least;
}

namespace
{
// Solve to the hock in mesh space. Preserve the original knee plane and
// foot roll. The short segment from hock to toes follows the foot rigidly.
void BendLeg(const FGroundLeg& L,FTransform* Pose,const FVector& Delta)
{
    FTransform& Upper=Pose[L.Hip];
    FTransform& Lower=Pose[L.Knee];
    const FVector Hip=Upper.GetLocation();
    const FVector Knee=Lower.GetLocation();
    const FVector End=Pose[L.Ankle].GetLocation();
    const FVector D=End+Delta-Hip;
    const double Length=FMath::Max(D.Size(),.01);
    const FVector Axis=D/Length;
    const FVector Thigh=Knee-Hip, Shin=End-Knee;
    const FVector Pole=(Thigh-Axis*Thigh.Dot(Axis)).GetSafeNormal();
    const double A=Thigh.Size(), B=Shin.Size();
    const double Reach=FMath::Clamp(Length,FMath::Abs(A-B)+.01,A+B-.01);
    const double X=(A*A-B*B+Reach*Reach)/(2.*Reach);
    const double Y=FMath::Sqrt(FMath::Max(0.,A*A-X*X));
    const FVector NewKnee=Hip+Axis*(X*Length/Reach)+Pole*Y;
    Upper.SetRotation((FQuat::FindBetweenVectors(Thigh,NewKnee-Hip)*Upper.GetRotation()).GetNormalized());
    Lower.SetRotation((FQuat::FindBetweenVectors(Shin,End+Delta-NewKnee)*Lower.GetRotation()).GetNormalized());
    Lower.SetTranslation(NewKnee);
    Pose[L.Ankle].AddToTranslation(Delta);
    Pose[L.Pad].AddToTranslation(Delta);
}
}

void FFooting::Fit(const FGroundRig& Rig,TArray<FTransform>& Local,const FTransform& Body,
                   float LegScale,float Depth,float Heading,float Jump,float Dt,float Track)
{
    if (Rig.Limbs.IsEmpty() || Local.Num()!=Rig.Parents.Num()) return;
    TArray<FTransform,TInlineAllocator<80>> Pose;
    Pose.SetNumUninitialized(Local.Num());
    for (int I=0;I<Local.Num();++I)
    {
        const int Parent=Rig.Parents[I];
        Pose[I]=Parent<0 ? Local[I] : Local[I]*Pose[Parent];
    }

    const double Size=Body.GetScale3D().X;
    const float Turn=FMath::Abs(FMath::FindDeltaAngleDegrees(LastHeading,Heading));
    const bool Release=Fresh || Turn>26.f || Jump>.01f ||
        FVector::DistSquared(Previous,Body.GetLocation())>FMath::Square(80.*Size);
    auto WriteLeg=[&](const FGroundLeg& L)
    {
        for (int J:{L.Hip,L.Knee,L.Ankle,L.Pad})
            Local[J]=Pose[J].GetRelativeTransform(Pose[Rig.Parents[J]]);
    };
    // Limit a foot's inward travel using bind side rather than its current
    // location. Even an abrupt reversal must not switch the two tracks.
    auto Inside=[&](const FGroundLeg& L)
    {
        const FTransform& Pad=Pose[L.Pad];
        const double Half=FMath::Abs(Pad.TransformVector(L.Edge[4]-L.Edge[1]).Y)*.5;
        return Half+2.1*LegScale/Depth;
    };
    Previous=Body.GetLocation();
    LastHeading=Heading;
    Fresh=false;
    Lowest=1.e6;
    Adjustment=0.;
    for (int I=0;I<Rig.Limbs.Num();++I)
    {
        const auto& L=Rig.Limbs[I];
        auto& Lock=Anchors[I];
        // Read lift before changing the leg length. Keep authored swing,
        // heel roll and the airborne portion of a dodge above the ground.
        FTransform Unscaled=Pose[L.Pad];
        Unscaled.SetScale3D(Pose[L.Ankle].GetScale3D());
        const double Lift=FMath::Max(0.,L.Clearance(Unscaled));
        if (!FMath::IsNearlyEqual(LegScale,Depth))
        {
            Local[L.Hip].MultiplyScale3D(FVector(LegScale/Depth));
            for (int J : {L.Hip,L.Knee,L.Ankle,L.Pad})
                Pose[J]=Local[J]*Pose[Rig.Parents[J]];
        }
        FTransform Pad=Pose[L.Pad];
        const FVector Spread(0.,L.Side*Track*(L.Front ? -3. : 8.),0.);
        Pad.AddToTranslation(Spread);
        const double Weight=1.-FMath::SmoothStep(.65,4.,Lift);
        // The ankle translates as the heel comes up. Anchor the end digit
        // instead, so rolling over it cannot drag the toes backwards.
        const FVector Raw=Body.TransformPosition(Pad.TransformPosition(L.Tip));
        if (Release || Weight<=.01) Lock.Planted=false;
        if (!Lock.Planted && Lift<.65 && Jump<=.01)
        {
            Lock.Planted=true;
            Lock.Pad=Raw;
        }
        if (Lock.Planted)
        {
            FVector Drift=Lock.Pad-Raw;
            Drift.Z=0;
            // Enlarged limbs have more room to pivot under the body.
            // Shorten the hold as the knee approaches full extension.
            const double Reach=FVector::Dist(Pose[L.Hip].GetLocation(),Pose[L.Knee].GetLocation())+
                FVector::Dist(Pose[L.Knee].GetLocation(),Pose[L.Ankle].GetLocation());
            const double Reserve=Reach-FVector::Dist(Pose[L.Hip].GetLocation(),Pose[L.Ankle].GetLocation());
            const double Slack=Size*LegScale*(4.25+3.25*FMath::SmoothStep(.1,4.,Reserve));
            Drift=Drift.GetClampedToMaxSize(Slack);
            if (Dt>0) Lock.Pad=Raw+Drift;
            Pad.AddToTranslation(Body.InverseTransformVector(Drift*Weight));
        }
        const double Inward=Inside(L)-L.Side*Pad.GetLocation().Y;
        if (Inward>0.) Pad.AddToTranslation(FVector(0,L.Side*Inward,0));
        FVector Move=Body.TransformVector(Pad.GetLocation()-Pose[L.Pad].GetLocation());
        const double Gap=L.Clearance(Pad,&Body);
        // A hard cap on upward correction buried the toe of long-legged
        // runners on convex slopes. Keep the authored height above the
        // highest contact point, including the full lift in a dodge.
        const double Rise=Jump+.52+Lift*Size*LegScale-Gap;
        Move.Z+=Rise;
        if (!Move.IsNearlyZero(.001))
        {
            BendLeg(L,Pose.GetData(),Body.InverseTransformVector(Move));
            WriteLeg(L);
        }
        Lowest=FMath::Min(Lowest,Gap+Rise);
        Adjustment=FMath::Max(Adjustment,Move.Size());
    }
    // In a walk-to-gallop blend, solve each side as a pair. The hind
    // paw and hock pass outside the front leg. Leave planted feet alone
    // when only the knees need room.
    if (Rig.Limbs.Num()!=4) return;
    for (const auto& Fore:Rig.Limbs) if (Fore.Front)
        for (const auto& Hind:Rig.Limbs) if (!Hind.Front && Fore.Side==Hind.Side)
        {
            const double Side=Hind.Side;
            const FVector A=Pose[Fore.Pad].GetLocation(), B=Pose[Hind.Pad].GetLocation();
            const double Long=FMath::Abs(A.X-B.X), High=FMath::Abs(A.Z-B.Z);
            const FVector Feet=Local[Hind.Pad].GetScale3D();
            const double Span=19.5*FMath::Max3(1.,Feet.X,Feet.Y)*LegScale;
            const double Width=FMath::Max(14.85*LegScale*FMath::Max(1.,Feet.Y),Inside(Fore)+Inside(Hind));
            double Need=(Width-Side*(B.Y-A.Y))*(1.-FMath::SmoothStep(Span*.70,Span,Long))*
                (1.-FMath::SmoothStep(5.*LegScale,9.*LegScale,High));

            // A foot can be safely past its partner while the hocks cross.
            // Test the full segments instead of only their end points.
            auto Crowding=[&](int A0,int A1,int B0,int B1,double Diameter)
            {
                FVector Left,Right;
                FMath::SegmentDistToSegmentSafe(Pose[A0].GetLocation(),Pose[A1].GetLocation(),
                    Pose[B0].GetLocation(),Pose[B1].GetLocation(),Left,Right);
                const double Gap=(Right-Left).Size();
                if (Gap>=Diameter) return 0.;
                return FMath::Max(0.,(Diameter-Side*(Right.Y-Left.Y))*
                    (1.-FMath::SmoothStep(.76*Diameter,Diameter,Gap)));
            };
            const double Ratio=LegScale/Depth;
            Need=FMath::Max(Need,Crowding(Fore.Pad,Fore.Ankle,Hind.Pad,Hind.Ankle,8.8*Ratio));
            auto StepOut=[&](const FGroundLeg& Limb,double Shift)
            {
                if (FMath::Abs(Shift)<.001) return;
                const double Before=Limb.Clearance(Pose[Limb.Pad],&Body);
                FTransform Pad=Pose[Limb.Pad];
                Pad.AddToTranslation(FVector(0,Shift,0));
                const double Rise=Before-Limb.Clearance(Pad,&Body);
                const FVector Delta=FVector(0,Shift,0)+Body.InverseTransformVector(FVector(0,0,Rise));
                BendLeg(Limb,Pose.GetData(),Delta);
                WriteLeg(Limb);
                Adjustment=FMath::Max(Adjustment,Body.TransformVector(Delta).Size());
            };
            if (Need>.001)
            {
                const double Room=FMath::Max(0.,Side*A.Y-Inside(Fore));
                const double Inward=FMath::Min(Room,Need*.29);
                StepOut(Fore,-Side*Inward);
                StepOut(Hind,Side*(Need-Inward));
            }
            const double Knees=Crowding(Fore.Ankle,Fore.Knee,Hind.Ankle,Hind.Knee,10.4*Ratio);
            if (Knees<=.001) continue;
            // Roll the knee around the line through hip and hock. This
            // preserves both segment lengths and the world-space sole.
            auto Roll=[&](const FGroundLeg& Limb,double Out)
            {
                FTransform& Upper=Pose[Limb.Hip];
                FTransform& Lower=Pose[Limb.Knee];
                const FVector Hip=Upper.GetLocation(), Old=Lower.GetLocation();
                const FVector End=Pose[Limb.Ankle].GetLocation();
                const FVector Axis=(End-Hip).GetSafeNormal();
                const FVector Centre=Hip+Axis*(Old-Hip).Dot(Axis);
                const FVector Radius=Old-Centre;
                const FVector Candidate=Radius+FVector(0,Out,0);
                const FVector Direction=(Candidate-Axis*Candidate.Dot(Axis)).GetSafeNormal();
                if (Direction.IsNearlyZero() || Direction.Dot(Radius)<.1) return;
                const FVector Knee=Centre+Direction*Radius.Size();
                Upper.SetRotation((FQuat::FindBetweenVectors(Old-Hip,Knee-Hip)*Upper.GetRotation()).GetNormalized());
                Lower.SetRotation((FQuat::FindBetweenVectors(End-Old,End-Knee)*Lower.GetRotation()).GetNormalized());
                Lower.SetTranslation(Knee);
                WriteLeg(Limb);
            };
            Roll(Fore,-Side*FMath::Min(2.5,.32*Knees));
            Roll(Hind,Side*FMath::Min(7.5,.92*Knees));
        }
}
