#include "Fauna.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/SkeletalMesh.h"

namespace
{
// Convert the two outer primary rays of the authored fan to a span axis
// and an orthogonal chord. Left and right share the same feather camber.
FQuat OpenSail(double Side,double Sweep,double Rise,double Incidence)
{
    const FVector Leading(-32,Side*47,-2.3);
    const FVector Trailing(-68,Side*20,46.1);
    const FVector Bisector=Leading.GetSafeNormal()+Trailing.GetSafeNormal();
    const FQuat Rest=FRotationMatrix::MakeFromXY(Bisector,Leading).ToQuat();
    const FQuat Open=FRotationMatrix::MakeFromXY(FVector(-Sweep,Side,Rise),FVector(1,0,Incidence)).ToQuat();
    return Open*Rest.Inverse();
}
}

void FAnimalMotion::GlidePose(const FAnimalRig& Rig,TArray<FTransform>& Local,const int32* Ranks,
    float Clock,float Spread,float Bank,float Lift) const
{
    const FBodyPlan Plan(Ranks);
    const float Open=FMath::SmoothStep(0.f,1.f,Spread);
    const float Steer=FMath::Clamp(Bank,-1.f,1.f);
    const float Climb=FMath::Clamp(Lift,-1.f,1.f);
    const auto& Rest=Rig.Asset->GetRefSkeleton().GetRefBonePose();
    const auto& Parents=Rig.Ground.Parents;
    const double Breath=FMath::Frac(Clock/Rig.Idle.Duration);
    TArray<FTransform,TInlineAllocator<64>> Ref;
    Ref.SetNumUninitialized(Rest.Num());
    Local.SetNumUninitialized(Rest.Num());
    for (int I=0;I<Rest.Num();++I)
    {
        Ref[I]=Parents[I]<0 ? Rest[I] : Rest[I]*Ref[Parents[I]];
        Local[I]=Rig.Idle.Pose(I,Breath);
    }
    // A glide never inherits a mid-replay growth fraction or a land ability pulse.
    FAnimalMotion Adult;
    Adult.ReefGrowth=ReefGrowth;
    Adult.CanopyGrowth=CanopyGrowth;
    Adult.Shape(Rig,Local,Ranks,Plan,Plan,1.f);
    Form.Sculpt(Rig,Local);

    auto TurnBy=[&](int I,FQuat Rotation)
    {
        const FQuat Basis=Ref[I].GetRotation();
        Local[I].ConcatenateRotation((Basis.Inverse()*Rotation*Basis).GetNormalized());
    };

    // Feather tips bend up under load. A dive sweeps both sails aft,
    // while the inside wing shortens and spills air in a bank.
    const double Heave=FMath::Sin(3.2*Clock)+.28*FMath::Sin(6.4*Clock-.6);
    for (int I:Rig.Sails)
    {
        const double Side=FMath::Sign(Ref[I].GetLocation().Y);
        const double Inside=Side*Steer;
        const double Gust=.018*FMath::Sin(7.9*Clock+Side*.82);
        const double Sweep=.395-.077*Climb+.067*Inside+.015*Heave;
        const double Rise=.233+.080*Climb-.091*Inside+.071*Heave+Gust;
        const double Incidence=.103+.106*Climb-.042*Inside+.033*FMath::Sin(3.2*Clock-.78);
        const double Size=(1.83+.30*Plan.Sail)*(1.-.065*FMath::Max(0.,Inside)-.039*FMath::Max(0.f,-Climb));
        const double Fan=FMath::SmoothStep(2.f,3.f,CanopyGrowth);
        const double Folded=CanopyGrowth>0 ? Local[I].GetScale3D().Y : double(Plan.Sail);
        Local[I].SetScale3D(Rest[I].GetScale3D()*FMath::Lerp(Folded,Size+.07*Fan,double(Open)));
        // Slide the scapula behind the cheek fan as the long coverts unfold.
        Local[I].AddToTranslation(Ref[Parents[I]].InverseTransformVector(FVector(-5.8*Open,0,-.75*Open)));
        TurnBy(I,FQuat::Slerp(FQuat::Identity,OpenSail(Side,Sweep,Rise,Incidence),Open));
    }
    // The chest keeps its breathing cycle. The head compensates for pitch
    // and roll, looking ahead into the turn while the tail steers behind.
    TurnBy(Rig.Neck,FRotator(Open*(-7.-2.*Climb+.72*Heave),Open*Steer*6.,0.).Quaternion());
    TurnBy(Rig.Head,FRotator(Open*(4.-4.*Climb),Open*Steer*7.,-Open*Steer*12.).Quaternion());
    for (int I:Rig.Fans)
    {
        const double Side=FMath::Sign(Ref[I].GetLocation().Y);
        // Fold the long fronds partly against the ears, leaving their
        // inherited length and markings readable in the slipstream.
        Local[I].MultiplyScale3D(FVector(1.-.24*Open));
        TurnBy(I,FRotator(Open*(-16.+1.7*FMath::Sin(8.*Clock+Side)),-Side*Open*9.,0.).Quaternion());
    }
    for (int N=0;N<=Rig.Tail.Num();++N)
    {
        const int I=N==Rig.Tail.Num() ? Rig.Tip : Rig.Tail[N];
        const double Wave=Clock*3.2-.61*N;
        const double Pitch=(N==0 ? -8. : N==1 ? -3. : 1.5)+1.9*Climb+1.57*FMath::Cos(Wave);
        TurnBy(I,FRotator(Open*Pitch,Open*(-6.7*Steer+2.1*FMath::Sin(Wave)),Open*Steer*3.8).Quaternion());
    }

    // Fold the elbows under the chest. The hind hocks trail behind the
    // pelvis and the heel rotates back to streamline the webbed digits.
    // Solve each joint in component space so rotations do not compound
    // through the four links and the inherited segment lengths stay intact.
    for (const auto& L:Rig.Ground.Limbs)
    {
        const double S=L.Side;
        const double Flex=.042*FMath::Sin(3.2*Clock-.55*S-(L.Front ? 0. : 1.1))+.09*Climb;
        const double Length=Plan.Legs/Plan.Depth;
        Local[L.Hip].MultiplyScale3D(FVector(Length));
        // Keep opposing elbows apart on the first frames of a tall launch.
        const double Reach=FMath::Max(0.,Length-1.105)*(1.-Open);
        Local[L.Hip].AddToTranslation(Ref[Parents[L.Hip]].InverseTransformVector(
            FVector(L.Front ? 12.4*Reach : -12.4*Reach,0,0)));
        FQuat FoldedParent=Ref[Parents[L.Hip]].GetRotation();
        auto Fold=[&](int I,FVector RestVector,FVector Direction)
        {
            const FQuat Pose=FQuat::FindBetweenNormals(RestVector.GetSafeNormal(),Direction.GetSafeNormal())*Ref[I].GetRotation();
            const FQuat Target=FoldedParent.Inverse()*Pose;
            Local[I].SetRotation(FQuat::Slerp(Local[I].GetRotation(),Target,Open).GetNormalized());
            FoldedParent=Pose;
        };
        auto Link=[&](int I,int Child,FVector Direction)
        {
            Fold(I,Ref[Child].GetLocation()-Ref[I].GetLocation(),Direction);
        };
        if (L.Front)
        {
            Link(L.Hip,L.Knee,FVector(-.64,.44*S,-.64+Flex));
            Link(L.Knee,L.Ankle,FVector(.96,-.20*S,-.17-.45*Flex));
            Link(L.Ankle,L.Pad,FVector(-.68,.04*S,-.73-Flex));
            Fold(L.Pad,FVector(10,0,-1),FVector(.62,.04*S,-.79+Flex));
        }
        else
        {
            Link(L.Hip,L.Knee,FVector(-.13-Flex,.47*S,-.87));
            Link(L.Knee,L.Ankle,FVector(-.98,-.15*S,-.10+Flex));
            Link(L.Ankle,L.Pad,FVector(-.89,-.04*S,-.46-.65*Flex));
            Fold(L.Pad,FVector(10,0,-1),FVector(-.55+Flex,.04*S,-.83));
        }
    }
}

void FAnimalMotion::Glide(const FAnimalRig& Rig,const FTransform& Body,const int32* Ranks,
    float Clock,float Dt,float Spread,float Bank,float Lift)
{
    if (!Skin || !Rig.Asset || Rig.Sails.Num()!=2 || Rig.Tip<0) return;
    Stance.Fresh=true;
    GlidePose(Rig,Skin->BoneSpaceTransforms,Ranks,Clock,Spread,Bank,Lift);
    const FBodyPlan Plan(Ranks);
    FTransform Frame=Body;
    Frame.MultiplyScale3D(FVector(1.,Plan.Width,Plan.Depth));
    Skin->SetWorldTransform(Frame);
    Skin->SetVisibility(true);
    Skin->MarkRefreshTransformDirty();
}

