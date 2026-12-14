#include "Fauna.h"
#include "Components/PoseableMeshComponent.h"

namespace CloudrootMotion
{
double Ease(double Begin,double End,double T) { return FMath::SmoothStep(Begin,End,T); }

// Aim the hock independently of the toes. Solve the thigh and shin in
// the plane through the hock, hip and an outward-facing elbow/knee pole.
void PlaceLeg(const FGroundLeg& Leg,const TArray<FTransform>& Ref,FTransform* Pose,
    FVector Paw,double Toe,double Ratio,double Depth,double Fold,double Air)
{
    const double S=Leg.Side;
    const bool Fore=Leg.Front;
    auto& Upper=Pose[Leg.Hip];
    auto& Lower=Pose[Leg.Knee];
    auto& Hock=Pose[Leg.Ankle];
    auto& Foot=Pose[Leg.Pad];
    const FVector Hip=Upper.GetLocation();
    const double A=FVector::Dist(Hip,Lower.GetLocation());
    const double B=FVector::Dist(Lower.GetLocation(),Hock.GetLocation());
    const double C=FVector::Dist(Hock.GetLocation(),Foot.GetLocation());
    const FQuat Digits=FRotator(Toe,S*(5.+9.*Air+4.*Fold),S*5.*Air).Quaternion();
    Foot.SetRotation((Digits*Ref[Leg.Pad].GetRotation()).GetNormalized());
    Foot.SetLocation(FVector::ZeroVector);
    const double FreeHeight=Paw.Z;
    Paw.Z+=.62/Depth-Leg.Clearance(Foot);

    const double Bend=Fore ? -1. : 1.;
    const double DX=FMath::Clamp(-.32*(Paw.X-Hip.X)-Bend*Ratio*(3.+4.8*Fold+3.*Air),-.83*C,.83*C);
    const double DY=Bend*S*(1.3+2.3*Fold)*Ratio;
    const double DZ=FMath::Sqrt(FMath::Max(0.,C*C-DX*DX-DY*DY));
    // Never fold the wrist above the shoulder. Long toes take up more
    // vertical space when curled back, particularly on the shortest builds.
    Paw.Z-=FMath::Clamp(Paw.Z+DZ-Hip.Z+Ratio*10.,0.,FreeHeight);
    FVector Joint=Paw+FVector(DX,DY,DZ);
    // During a long reach, bring the toe back in a little rather than
    // stretch a ligament. Vertical clearance and the pad roll stay fixed.
    const double Reach=A+B-.2;
    const double Radial=FMath::Sqrt(FMath::Max(.01,Reach*Reach-FMath::Square(Joint.Z-Hip.Z)));
    const FVector Offset=(Joint-Hip)*FVector(1.,1.,0.);
    const FVector Correction=Offset.GetClampedToMaxSize(Radial)-Offset;
    Paw+=Correction;
    Joint+=Correction;
    const FVector Axis=(Joint-Hip).GetSafeNormal();
    const double Distance=FMath::Max(.01,(Joint-Hip).Size());
    const double X=(A*A-B*B+Distance*Distance)/(2.*Distance);
    const double Radius=FMath::Sqrt(FMath::Max(0.,A*A-X*X));
    const FVector Plane=FVector(-Axis.Z,0.,Axis.X).GetSafeNormal();
    const FVector Pole=Plane*Bend+FVector(0.,S*(Fore ? .36+.21*Fold : .94+.48*Fold),0.);
    const FVector Out=(Pole-Axis*Pole.Dot(Axis)).GetSafeNormal();
    const FVector Knee=Hip+Axis*X+Out*Radius;
    auto Aim=[&](int I,int Child,FVector Direction)
    {
        const FVector Original=Ref[Child].GetLocation()-Ref[I].GetLocation();
        Pose[I].SetRotation((FQuat::FindBetweenVectors(Original,Direction)*Ref[I].GetRotation()).GetNormalized());
    };
    Aim(Leg.Hip,Leg.Knee,Knee-Hip);
    Aim(Leg.Knee,Leg.Ankle,Joint-Knee);
    Aim(Leg.Ankle,Leg.Pad,Paw-Joint);
    Lower.SetLocation(Knee);
    Hock.SetLocation(Joint);
    Foot.SetLocation(Paw);
}
}

void FAnimalMotion::LeapPose(const FAnimalRig& Rig,TArray<FTransform>& Local,const int32* Ranks,
    float Time,float Pace,float Crouch,float Arc,float Landing,float Adapt) const
{
    using CloudrootMotion::Ease;
    const auto& Ref=Rig.BindPose;
    const auto& Parents=Rig.Ground.Parents;
    if (!Ref.Num() || Rig.Tail.Num()<3 || Rig.Tip<0) return;
    const FBodyPlan Plan(Ranks);
    const double Ratio=Plan.Legs/Plan.Depth;
    const bool Jumping=Arc>=0.f;
    const double T=FMath::Clamp(double(Arc),0.,1.);
    const double Coil=Jumping ? Ease(0.,1.,LaunchCoil)*(1.-Ease(0.,.15,T)) : Ease(0.,1.,Crouch);
    const double Land=Jumping ? 0. : FMath::Clamp(double(Landing),0.,1.);
    const double Impact=Ease(0.,.81,Land)*(1.-Ease(.81,1.,Land))*(1.-Coil);
    const double Bounce=FMath::Sin(2.*UE_DOUBLE_PI*Land)*Land;
    const double Air=Ease(0.,.17,T)*(1.-Ease(.78,1.,T));
    const double Launch=Ease(0.,.18,T)*(1.-Ease(.26,.55,T));
    const double Reach=Ease(.46,.73,T)*(1.-Ease(.80,1.,T));
    const double TuckUp=Ease(.18,.49,T)*(1.-Ease(.57,.87,T));
    const double Step=Jumping ? 0. : Ease(0.,.31,Pace)*(1.-Coil)*(1.-Ease(.02,.47,Land));
    const double Stride=Phase*UE_DOUBLE_PI*2.;
    const double Breath=FMath::Sin(Time*3.25);
    const double Balance=Ease(2.,3.,Adapt);
    const double Pitch=5.*Coil+8.*Launch-8.*Reach-5.7*Impact+1.1*Step*FMath::Cos(Stride*2.);
    const double Dip=-12.3*Coil-8.9*Impact+1.84*Bounce+2.9*Launch;
    const double Bob=Step*1.55*FMath::Sin(Stride*2.-.65);

    Local.SetNumUninitialized(Ref.Num());
    const double Idle=FMath::Frac(Time/Rig.Idle.Duration);
    for (int I=0;I<Ref.Num();++I) Local[I]=Rig.Idle.Pose(I,Idle);
    FAnimalMotion Adult;
    Adult.ReefGrowth=ReefGrowth;
    Adult.CanopyGrowth=Adapt;
    Adult.Shape(Rig,Local,Ranks,Plan,Plan,1);
    Form.Sculpt(Rig,Local);
    auto Twist=[&](int I,FQuat Delta)
    {
        const FQuat Basis=Ref[I].GetRotation();
        Local[I].ConcatenateRotation((Basis.Inverse()*Delta*Basis).GetNormalized());
    };
    auto Tilt=[&](int I,double Up,double Side=0.,double Roll=0.)
    {
        Twist(I,FRotator(Up,Side,Roll).Quaternion());
    };
    const int Pelvis=Parents[Rig.Tail[0]],Chest=Parents[Rig.Neck],Spine=Parents[Chest];
    Local[Pelvis].AddToTranslation(Ref[Parents[Pelvis]].InverseTransformVector(FVector(
        -4.4*Coil+3.6*Impact,1.2*Step*FMath::Sin(Stride),Plan.BackHeight()/Plan.Depth+Ratio*(Dip+Bob))));
    Tilt(Pelvis,Pitch,2.6*Step*FMath::Cos(Stride),2.1*Step*FMath::Sin(Stride));
    Tilt(Spine,-2.2*Coil+3.3*TuckUp,-3.9*Step*FMath::Cos(Stride));
    Tilt(Chest,-2.5*Impact-3.1*Reach+1.6*Launch);
    Tilt(Rig.Neck,-8.2*Coil-10.*Launch-3.2*Air+3.*Reach-3.2*Impact+.78*Breath);
    Tilt(Rig.Head,4.*Coil+3.2*Launch+5.9*Impact-1.2*Breath);
    Tilt(Rig.Jaw,-2.4*Air-3.1*Impact);
    for (int I:Rig.Fans)
    {
        const double S=FMath::Sign(Ref[I].GetLocation().Y);
        Tilt(I,-9.*Air+8.*Coil,-S*(10.*Air+7.*Impact),S*(1.4*Breath-3.5*Air));
    }
    // Sails fan out under the body during flight. The far edge rises
    // slightly before impact, then settles as the shoulders take the load.
    for (int I:Rig.Sails)
    {
        const double S=FMath::Sign(Ref[I].GetLocation().Y);
        const FVector Front(-32.,S*47.,-2.3),Rear(-68.,S*20.,46.1);
        const FQuat Source=FRotationMatrix::MakeFromXY(Front.GetSafeNormal()+Rear.GetSafeNormal(),Front).ToQuat();
        const FVector Span(-.83+.21*TuckUp,S,.42+.19*Reach+.055*FMath::Cos(Time*6.+S));
        const FQuat Wide=FRotationMatrix::MakeFromXY(Span,FVector(1.,0.,.14+.13*Reach)).ToQuat();
        const double Open=.075*Coil+.13*Impact+(.66+.34*Balance)*Air;
        Twist(I,FQuat::Slerp(FQuat::Identity,Wide*Source.Inverse(),Open).GetNormalized());
        Local[I].MultiplyScale3D(FVector(1.+Air*(.07+.115*Balance)));
    }
    for (int I=0;I<=Rig.Tail.Num();++I)
    {
        const int Bone=I<Rig.Tail.Num() ? Rig.Tail[I] : Rig.Tip;
        const double Wave=FMath::Sin(Stride-.59*I)*Step+FMath::Sin(5.8*Time-.9*I)*Air;
        const double Lift=I==0 ? -Pitch-5.-6.*Coil-3.1*Impact : I==1 ? -4.2 : 2.6;
        Tilt(Bone,Lift+2.3*Wave-3.3*Reach+Bounce,Wave*(3.1+.83*I)+Balance*1.3*Breath,1.9*Wave);
    }

    TArray<FTransform,TInlineAllocator<64>> Pose;
    Pose.Reserve(Ref.Num());
    for (const auto& L:Rig.Ground.Limbs)
    {
        Local[L.Hip].MultiplyScale3D(FVector(Ratio));
        const double Spread=FMath::Max(0.,Ratio-1.)*7.2;
        Local[L.Hip].AddToTranslation(Ref[Parents[L.Hip]].InverseTransformVector(FVector(L.Front ? Spread : -Spread,0.,0.)));
    }
    for (int I=0;I<Local.Num();++I)
        Pose.Add(Parents[I]<0 ? Local[I] : Local[I]*Pose[Parents[I]]);
    for (const auto& L:Rig.Ground.Limbs)
    {
        const double S=L.Side;
        const bool Front=L.Front;
        // During stance travel backwards at walking speed. Diagonal
        // partners lift in turn, with the forepaw leading slightly.
        const double Cycle=FMath::Frac(Phase+(S<0 ? .5 : 0.)+(Front ? .53 : 0.));
        const double Recovery=FMath::Max(0.,(Cycle-.43)/.57);
        const double Sweep=Cycle<.43 ? .5-Cycle/.43 : Ease(0.,1.,Recovery)-.5;
        const double Lift=FMath::Square(FMath::Sin(UE_DOUBLE_PI*Recovery));
        const double Swing=Front ? 23.*Launch+12.*TuckUp+25.*Reach : -35.*Launch+4.6*TuckUp-10.*Reach;
        const double High=Front ? 17.*Launch+20.*TuckUp+7.4*Reach : 6.*Launch+19.*TuckUp+14.*Reach;
        const double X=(Front ? 27. : -26.)+Ratio*Swing+Step*32.25*Sweep;
        const double Track=FMath::Max(0.,Ratio-1.)*8.+(Front ? 0. : Step*Ratio*9.3);
        const double Y=S*((Front ? 13.7 : 18.)+Track+Ratio*((Front ? 4.9 : 9.5)*Air+(Front ? 1. : 4.)*Step*Lift));
        const double Z=Ratio*(High+8.*Step*Lift);
        const double Toe=(Front ? -14.*Launch-16.*TuckUp-8.*Reach : -29.*Launch-18.*TuckUp-16.*Reach)
            -18.*Step*Lift;
        CloudrootMotion::PlaceLeg(L,Ref,Pose.GetData(),FVector(X,Y,Z),Toe,Ratio,Plan.Depth,
            FMath::Max3(Coil,Impact,TuckUp),Air);
        for (int I:{L.Hip,L.Knee,L.Ankle,L.Pad})
            Local[I]=Pose[I].GetRelativeTransform(Pose[Parents[I]]);
    }
    // A very long custom tip on a short ancestor can sweep close to the
    // bark. Rotate it about the root, without disturbing the planted pads.
    double Gap=1.e6;
    for (const auto& P:Rig.Keel) Gap=FMath::Min(Gap,Pose[P.Bone].TransformPosition(P.Local).Z);
    if (Gap<2.) Tilt(Rig.Tail[0],-FMath::Clamp((2.-Gap)*1.35,0.,26.));
}

void FAnimalMotion::Leap(const FAnimalRig& Rig,const FTransform& Body,const int32* Ranks,
    float Time,float Dt,float Pace,float Crouch,float Arc,float Landing,float Adapt)
{
    if (!Skin || Rig.BindPose.IsEmpty() || Rig.Tip<0) return;
    Stance.Fresh=true;
    if (Arc<0)
    {
        LaunchCoil=FMath::Clamp(Crouch,0.f,1.f);
        if (Dt>0.f) Phase=FMath::Frac(Phase+Dt*(4.f*FMath::Clamp(Pace,0.f,1.f)));
    }
    LeapPose(Rig,Skin->BoneSpaceTransforms,Ranks,Time,Pace,Crouch,Arc,Landing,Adapt);
    const FBodyPlan Plan(Ranks);
    FTransform Frame=Body;
    Frame.MultiplyScale3D(FVector(1.,Plan.Width,Plan.Depth));
    Skin->SetWorldTransform(Frame);
    Skin->SetVisibility(true);
    Skin->MarkRefreshTransformDirty();
}
