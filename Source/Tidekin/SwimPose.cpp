#include "Fauna.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/SkeletalMesh.h"

void FAnimalMotion::Stroke(float Dt,float Effort,float TurnRate,float Rise)
{
    if (Dt<=0.f) return;
    // Integrate the actual change in cadence over the whole frame. A sharp
    // acceleration never jumps between two unrelated points in a kick.
    const float Push=FMath::Clamp(Effort,0.f,1.f);
    const float Response=1.f-FMath::Exp(-6.f*Dt);
    const float Work=Push*Dt+(StrokeForce-Push)*Response/6.f;
    StrokePhase=FMath::Frac(StrokePhase+.36f*Dt+1.13f*Work);
    StrokeForce=FMath::Lerp(StrokeForce,Push,Response);
    const float Lean=1.f-FMath::Exp(-9.f*Dt);
    StrokeTurn=FMath::Lerp(StrokeTurn,FMath::Clamp(TurnRate,-1.f,1.f),Lean);
    StrokeRise=FMath::Lerp(StrokeRise,FMath::Clamp(Rise,-1.f,1.f),Lean);
}

void FAnimalMotion::SwimPose(const FAnimalRig& Rig,TArray<FTransform>& Local,const int32* Ranks,
    float Time,float Adapt) const
{
    const auto& Bind=Rig.Asset->GetRefSkeleton().GetRefBonePose();
    const auto& Parents=Rig.Ground.Parents;
    const FBodyPlan Plan(Ranks);
    TArray<FTransform,TInlineAllocator<64>> Rest;
    Rest.SetNumUninitialized(Bind.Num());
    Local.SetNumUninitialized(Bind.Num());
    const double RestPhase=FMath::Frac(Time/Rig.Idle.Duration);
    for (int I=0;I<Bind.Num();++I)
    {
        Rest[I]=Parents[I]<0 ? Bind[I] : Bind[I]*Rest[Parents[I]];
        Local[I]=Rig.Idle.Pose(I,RestPhase);
    }

    // Preserve inherited size and markings even when swimming immediately
    // after a studio replay. The dive has its own continuous growth input.
    const FAnimalMotion Adult;
    Adult.Shape(Rig,Local,Ranks,Plan,Plan,1);
    ReefShape(Rig,Local,Adapt,1,true);
    if (CanopyGrowth>0) CanopyShape(Rig,Local,CanopyGrowth,1);
    Form.Sculpt(Rig,Local);
    const double PhaseAngle=StrokePhase*2.*UE_DOUBLE_PI;
    const double Wave=FMath::Sin(PhaseAngle);
    const double Breathe=FMath::Sin(3.72*Time+.41*Wave);
    const double Drive=.22+.78*StrokeForce;
    const double Paddles=FMath::SmoothStep(1.f,2.f,Adapt);
    const double Fluke=FMath::SmoothStep(2.f,3.f,Adapt);
    auto Twist=[&](int I,FQuat Delta)
    {
        const FQuat Axis=Rest[I].GetRotation();
        Local[I].ConcatenateRotation((Axis.Inverse()*Delta*Axis).GetNormalized());
    };
    auto Rotate=[&](int I,double Pitch,double Yaw,double Roll=0.)
    {
        Twist(I,FRotator(Pitch,Yaw,Roll).Quaternion());
    };

    // The hips initiate a wave. The chest opposes it to keep the snout
    // steady, while the distal rudder continues through each reversal.
    const int Pelvis=Parents[Rig.Tail[0]], Chest=Parents[Rig.Neck], Spine=Parents[Chest];
    Rotate(Pelvis,.87*Breathe,4.6*Drive*Wave,2.45*Drive*FMath::Cos(PhaseAngle));
    Rotate(Spine,-.8*Breathe,-5.7*Drive*Wave+2.4*StrokeTurn,-2.5*Drive*Wave);
    Rotate(Chest,.68*Breathe,1.52*Drive*Wave+2.2*StrokeTurn,-1.4*Drive*FMath::Cos(PhaseAngle));
    for (int I=0;I<=Rig.Tail.Num();++I)
    {
        const int Bone=I==Rig.Tail.Num() ? Rig.Tip : Rig.Tail[I];
        const double Lag=PhaseAngle-(I+1)*.76;
        const double WaveYaw=(6.5+3.1*I)*(Drive+.14*Fluke*(1.-StrokeForce))*FMath::Sin(Lag);
        const double Trim=I==0 ? -9. : I==1 ? -4. : I==2 ? 2. : 4.;
        // Feather the rudder as it reverses. The last vertebra begins
        // the twist and the flexible blade rolls over a beat later.
        const double Flex=Fluke*(I==2 ? .28 : Bone==Rig.Tip ? 1. : 0.);
        const double Cupping=Flex*FMath::Cos(Lag+.68);
        Rotate(Bone,Trim+2.45*FMath::Cos(Lag)+2.3*StrokeRise+Flex*3.,
            WaveYaw-3.9*StrokeTurn+Flex*(8.+2.*Drive)*FMath::Sin(Lag),
            1.1*Breathe-1.8*StrokeTurn+Cupping*(26.+7.*Drive));
    }
    Rotate(Rig.Neck,-9.+StrokeRise*2.6+1.1*Breathe,5.1*StrokeTurn);
    Rotate(Rig.Head,6.2+StrokeRise*2.-.92*Breathe,4.6*StrokeTurn,-6.2*StrokeTurn);
    Rotate(Rig.Jaw,-1.6-1.37*Breathe,0);
    for (int I:Rig.Fans)
    {
        const double S=FMath::Sign(Rest[I].GetLocation().Y);
        Rotate(I,-12.+2.4*Breathe,-S*(6.+StrokeForce*4.),S*2.7*Breathe);
        Local[I].MultiplyScale3D(FVector(.92-.10*StrokeForce));
    }
    for (int I:Rig.Gills)
    {
        const double S=FMath::Sign(Rest[I].GetLocation().Y);
        const double Flush=FMath::Sin(3.72*Time+.41*Wave-.67);
        Rotate(I,2.7*Flush,S*(2.2+3.1*Flush+StrokeForce*4.),S*(6.6+5.3*Flush));
    }
    // The pectoral sails cant independently into the current. Keep the
    // leading edge behind the cheek fronds and the trailing edge outside
    // the arc swept by the thighs and caudal fin.
    for (int I:Rig.Sails)
    {
        const double S=FMath::Sign(Rest[I].GetLocation().Y);
        const double Load=S*StrokeTurn;
        const FVector Leading(-32.,S*47.,-2.3),Trailing(-68.,S*20.,46.1);
        const FQuat Source=FRotationMatrix::MakeFromXY(Leading.GetSafeNormal()+Trailing.GetSafeNormal(),Leading).ToQuat();
        const double Swell=.32+.094*FMath::Cos(PhaseAngle-.44*S)-.085*Load+.041*Breathe;
        const FVector Span(-.72-.22*StrokeForce-.087*Load,S,Swell);
        const FVector Chord(1,0,.07+.095*StrokeRise-.13*Load);
        const FQuat Target=FRotationMatrix::MakeFromXY(Span,Chord).ToQuat();
        Local[I].AddToTranslation(Rest[Parents[I]].InverseTransformVector(FVector(-3.4,0.,-.35)));
        Twist(I,Target*Source.Inverse());
    }

    for (const FGroundLeg& L:Rig.Ground.Limbs)
    {
        // Contralateral strokes with a slight lag from shoulder to hip.
        // Reach goes from forward to aft on the first half-cycle. Open
        // the paddles on the power stroke and draw them in on recovery.
        const double S=L.Side;
        const double Angle=PhaseAngle+(S>0 ? 0. : UE_DOUBLE_PI)+(L.Front ? 0. : UE_DOUBLE_PI+.38);
        const double Work=Drive*(1.-.10*S*StrokeTurn);
        const double Reach=FMath::Cos(Angle)*Work;
        const double Catch=FMath::Sin(Angle)*Work;
        Local[L.Hip].MultiplyScale3D(FVector(Plan.Legs/Plan.Depth));
        FQuat Parent=Rest[Parents[L.Hip]].GetRotation();
        auto Aim=[&](int I,FVector Original,FVector Target,double Feather=0.)
        {
            const FVector Axis=Target.GetSafeNormal();
            const FQuat Delta=FQuat::FindBetweenNormals(Original.GetSafeNormal(),Axis);
            const FQuat Frame=FQuat(Axis,Feather)*Delta*Rest[I].GetRotation();
            Local[I].SetRotation((Parent.Inverse()*Frame).GetNormalized());
            Parent=Frame;
        };
        auto Link=[&](int I,int Child,double X,double Y,double Z)
        {
            Aim(I,Rest[Child].GetLocation()-Rest[I].GetLocation(),FVector(X,S*Y,Z));
        };
        // Supinate on the push and slice edge-on through the recovery.
        const double Load=FMath::SmoothStep(-.8,.45,Catch);
        const double Feather=S*(.19-.36*Catch+.087*StrokeRise+Paddles*(.29-.57*Load));
        if (L.Front)
        {
            Link(L.Hip,L.Knee,-.32+.34*Reach,.69+.24*Catch,-.63-.05*Catch);
            Link(L.Knee,L.Ankle,.75+.36*Reach,.36-.22*Reach+.44*Catch,-.29-.19*Catch-.02*Reach);
            Link(L.Ankle,L.Pad,-.28+.67*Reach,.43+.35*Catch,-.70-.20*Catch+.14*Reach);
            Aim(L.Pad,FVector(10,0,-1),FVector(.59+.40*Reach,S*(.50+.35*Catch),-.52-.18*Catch),Feather);
        }
        else
        {
            Link(L.Hip,L.Knee,.16+.34*Reach,.83+.11*Catch,-.50+.080*Catch);
            Link(L.Knee,L.Ankle,-.88+.33*Reach,.17+.255*Catch,-.20-.11*Catch-.04*Reach);
            Link(L.Ankle,L.Pad,-.53+.58*Reach,.42+.19*Catch,-.52-.08*Catch-.024*Reach);
            Aim(L.Pad,FVector(10,0,-1),FVector(-.86+.54*Reach+.17*Paddles*Load,
                S*(.62+.32*Catch+.13*Paddles),-.68-.08*Catch-.16*Paddles*Load),Feather);
        }
    }
}

void FAnimalMotion::Swim(const FAnimalRig& Rig,const FTransform& Body,const int32* Ranks,
    float Time,float Dt,float Effort,float TurnRate,float Rise,float Adapt)
{
    if (!Skin || !Rig.Asset || Rig.Tail.IsEmpty() || Rig.Tip<0 || Rig.Gills.Num()!=2) return;
    Stance.Fresh=true;
    Stroke(Dt,Effort,TurnRate,Rise);
    SwimPose(Rig,Skin->BoneSpaceTransforms,Ranks,Time,Adapt);
    FTransform Frame=Body;
    const FBodyPlan Plan(Ranks);
    Frame.MultiplyScale3D(FVector(1.,Plan.Width,Plan.Depth));
    Skin->SetWorldTransform(Frame);
    Skin->SetVisibility(true);
    Skin->MarkRefreshTransformDirty();
}

