#include "Fauna.h"
#include "Engine/SkeletalMesh.h"
#include "Terrain.h"

void FAnimalMotion::Shape(const FAnimalRig& Rig,TArray<FTransform>& Local,const int32* Ranks,
    const FBodyPlan& Plan,const FBodyPlan& Old,float Young) const
{
    auto Rank=[&](int I) { return Growth<1 ? FMath::Lerp(float(Ancestor[I]),float(Ranks[I]),Growth) : float(Ranks[I]); };
    // Youngsters have a shorter, finer crest and softer cheek fronds. The
    // branching structures have separate origins buried in the parent skin.
    auto Grow=[&](const TArray<int32>& Bones,float Start,float Finish,float Youth,float Flare)
    {
        const float Size=FMath::Lerp(Start,Finish,Growth)*FMath::Lerp(Youth,1.f,Young);
        for (int I:Bones) Local[I].MultiplyScale3D(FVector(FMath::Max(.012f,Size*(1+Flare))));
    };
    const float Pulse=Power>0 ? FMath::Min(1.f,Power*3)*(.55f+.45f*FMath::Sin(Power*9)) : 0.f;
    Grow(Rig.Sails,Old.Sail,Plan.Sail,.56f,.076f*Pulse);
    Grow(Rig.Rams,Old.Ram,Plan.Ram,.4f,0);
    Grow(Rig.Shields,Old.Shield,Plan.Shield,.64f,.04f*Pulse);
    Grow(Rig.Gills,Old.Gill,Plan.Gill,.76f,.08f*Pulse);
    Grow(Rig.Webs,Old.Web,Plan.Web,.95f,0);
    if (Rig.Head>=0)
        Local[Rig.Head].MultiplyScale3D(FVector(1+.074*Rank(3)+.029*Rank(2),1+.04*Rank(3),1+.032*Rank(3)));
    if (Rig.Jaw>=0)
        Local[Rig.Jaw].MultiplyScale3D(FVector(1+.026*Rank(3),1,1+.06*Rank(3)));
    if (Rig.Tip>=0)
    {
        const double Paddle=Rank(6)+Rank(7);
        Local[Rig.Tip].MultiplyScale3D(FVector(1+.073*Paddle,1+.019*Paddle,1+.095*Paddle));
    }
    for (int I:Rig.Fans) Local[I].MultiplyScale3D(FVector(1+.08*Rank(8),1+.115*Rank(8),1+.09*Rank(8)));
    for (int I:Rig.Plates) Local[I].MultiplyScale3D(FVector(1+.04*Rank(4),1+.27*Rank(4),1+.09*Rank(4)));
    for (int I:Rig.Feet) Local[I].MultiplyScale3D(FVector(1+.13*Rank(7),1+.035*Rank(5),1));
    if (ReefGrowth>0) ReefShape(Rig,Local,ReefGrowth,Young,false);
    if (CanopyGrowth>0) CanopyShape(Rig,Local,CanopyGrowth,Young);
}

void FAnimalMotion::CanopyShape(const FAnimalRig& Rig,TArray<FTransform>& Local,float Adapt,float Young) const
{
    const double Age=.69+.31*Young;
    const double Spring=Age*FMath::SmoothStep(0.f,1.f,Adapt);
    const double Grip=Age*FMath::SmoothStep(1.f,2.f,Adapt);
    const double Fan=Age*FMath::SmoothStep(2.f,3.f,Adapt);
    if (!Spring || Rig.Tip<0) return;
    const auto& Parents=Rig.Ground.Parents;
    TArray<FTransform,TInlineAllocator<64>> Pose;
    Pose.Reserve(Local.Num());
    for (int I=0;I<Local.Num();++I)
        Pose.Add(Parents[I]<0 ? Local[I] : Local[I]*Pose[Parents[I]]);
    for (const auto& L:Rig.Ground.Limbs)
    {
        // Keep the animated hock in place as the femur and tibia grow.
        // The extra length bends into the knee on shore, then becomes
        // available as reach when the swimmer kicks or the jumper extends.
        if (!L.Front)
        {
            FTransform& Hip=Pose[L.Hip];
            FTransform& Knee=Pose[L.Knee];
            const FVector H=Hip.GetLocation(),K=Knee.GetLocation(),A=Pose[L.Ankle].GetLocation();
            const double Thigh=(H-K).Size()*(1.+.15*Spring);
            const double Shin=(A-K).Size()*(1.+.08*Spring);
            const double Distance=FMath::Max((A-H).Size(),.01);
            const FVector Direction=(A-H)/Distance;
            const FVector Bend=(K-H-Direction*(K-H).Dot(Direction)).GetSafeNormal();
            const double X=(Thigh*Thigh-Shin*Shin+Distance*Distance)/(2.*Distance);
            const FVector Joint=H+Direction*X+Bend*FMath::Sqrt(FMath::Max(0.,Thigh*Thigh-X*X));
            Hip.SetRotation((FQuat::FindBetweenVectors(K-H,Joint-H)*Hip.GetRotation()).GetNormalized());
            Knee.SetRotation((FQuat::FindBetweenVectors(A-K,A-Joint)*Knee.GetRotation()).GetNormalized());
            Knee.SetLocation(Joint);
            Hip.MultiplyScale3D(FVector(1.+.24*Spring,1.+.15*Spring,1.+.21*Spring));
            Knee.MultiplyScale3D(FVector(1.+.12*Spring,1.+.08*Spring,1.+.12*Spring));
            for (int Bone:{L.Hip,L.Knee,L.Ankle})
                Local[Bone]=Pose[Bone].GetRelativeTransform(Pose[Parents[Bone]]);
        }
        // The climbing pad wraps the toes. Keep the toes' original
        // underside so the existing sole and web probes still apply.
        Local[L.Pad].MultiplyScale3D(FVector(1.+(L.Front ? .31 : .23)*Grip,1.+.14*Grip,1.));
    }
    if (Fan<=0) return;
    for (int I=1;I<Rig.Tail.Num();++I) Local[Rig.Tail[I]].ScaleTranslation(1.+.085*Fan);
    Local[Rig.Tip].MultiplyScale3D(FVector(1.+.24*Fan,1.+.235*Fan,1.+.11*Fan));
    for (int I:Rig.Sails)
    {
        const double Base=Local[I].GetScale3D().Y;
        Local[I].SetScale3D(FVector(Base+Fan*(.72-.58*Base)));
    }
}

// A reef adaptation opens the same structures that ordinary inheritance
// creates. The additional growth diminishes as the inherited organ fills
// out, keeping mixed families within the rig's working range.
void FAnimalMotion::ReefShape(const FAnimalRig& Rig,TArray<FTransform>& Local,
    float Adapt,float Young,bool Wet) const
{
    const float Fronds=FMath::SmoothStep(0.f,1.f,Adapt);
    const float Pads=FMath::SmoothStep(1.f,2.f,Adapt);
    const float RudderFin=FMath::SmoothStep(2.f,3.f,Adapt);
    const float Age=FMath::Lerp(.73f,1.f,Young);
    auto Unfold=[&](const TArray<int32>& Bones,double Amount,double Limit)
    {
        for (int I:Bones)
        {
            const FVector Scale=Local[I].GetScale3D();
            const double Room=FMath::Max(0.,Limit-Scale.Y);
            Local[I].SetScale3D(Scale*(1.+Amount*Room/Scale.Y));
        }
    };
    Unfold(Rig.Gills,(Wet ? .88 : .54)*Fronds*Age,1.24);
    Unfold(Rig.Webs,(Wet ? .995 : .89)*Pads,Wet ? 1.15 : 1.08);
    Unfold(Rig.Sails,(Wet ? .89 : .44)*RudderFin*Age,1.14);
    // On land the web retracts between the toes, preserving the digit
    // lengths and the six sole probes already used for foot planting.
    if (Wet)
    {
        // The web's local X spans the toes. Unfurl the edges beyond the
        // outside digits, leaving the ivory claws forward of the membrane.
        for (int I:Rig.Feet) Local[I].MultiplyScale3D(FVector(1+.38*Pads,1+.25*Pads,1));
        for (int I:Rig.Webs) Local[I].MultiplyScale3D(FVector(1+.34*Pads,1,1));
    }
    if (Rig.Tip>=0)
    {
        // At the broadest point of the rudder the authored section is
        // only 4.46 cm across. Open it to about 15 cm under load. Keep
        // the short land profile and the pivot at the third tail joint.
        const FVector Spread=Wet ? FVector(2.35,.13,1.08) : FVector(.31,.094,.94)*.42;
        const FVector Base=Local[Rig.Tip].GetScale3D();
        Local[Rig.Tip].SetScale3D(Base+Spread*(RudderFin*Age));
    }
}

void FAnimalRig::BindClearance(bool Predator,bool Grazer)
{
    const auto& Bones=Asset->GetRefSkeleton();
    TArray<FTransform> Rest;
    for (int I=0;I<Bones.GetNum();++I)
    {
        const auto& Local=Bones.GetRefBonePose()[I];
        Rest.Add(Ground.Parents[I]<0 ? Local : Local*Rest[Ground.Parents[I]]);
    }
    // Constrain the tip and the underside of each segment. The outer edges
    // matter on a banked corner or with a wide, inherited paddle.
    auto Add=[&](int I,double X,double Z,double Span)
    {
        const int Bone=I==3 && Tip>=0 ? Tip : Tail[I];
        for (int Side:{-1,1})
            Keel.Add({Bone,Rest[Bone].InverseTransformPosition(FVector(X,Side*Span,Z))});
    };
    if (Tail.Num()>=3 && (Tip>=0 || Tail.Num()==4))
    {
        Add(0,-47,32,7);
        if (Grazer)
        {
            Add(1,-60,29,6); Add(2,-68,27,8); Add(2,-76,32,4);
        }
        else if (Predator)
        {
            Add(1,-72,26,6); Add(2,-92,24,5); Add(3,-109,26,4); Add(3,-127,36,3);
        }
        else
        {
            Add(1,-63,30,5); Add(2,-79,26,4); Add(3,-95,26,3);
            // The extended rudder can clear a ridge at both ends yet
            // touch it between the heel and the new lantern follicles.
            Add(3,-104,28.4,1.7); Add(3,-110,30,2); Add(3,-115,34.5,1);
            Add(3,-119,37,1);
        }
    }
    if (!Predator && !Grazer)
    {
        BindPose=MoveTemp(Rest);
        return;
    }
    if (Head<0 || Jaw<0 || Neck<0) return;
    for (int Sign:{-1,1})
    {
        Lip.Add(Rest[Head].InverseTransformPosition(Predator ? FVector(91,5*Sign,38) : FVector(77,7*Sign,31)));
        Chin.Add(Rest[Jaw].InverseTransformPosition(Predator ? FVector(88,6*Sign,32) : FVector(76,6*Sign,27)));
        Chin.Add(Rest[Jaw].InverseTransformPosition(Predator ? FVector(79,8*Sign,30) : FVector(69,8*Sign,27)));
    }
}

namespace
{
    FTransform JointFrame(const TArray<int32>& Parents,const TArray<FTransform>& Local,int Index)
    {
        const int Parent=Parents[Index];
        return Parent<0 ? Local[Index] : Local[Index]*JointFrame(Parents,Local,Parent);
    }
}
double FAnimalRig::TailGap(const TArray<FTransform>& Local,const FTransform& Body) const
{
    double Low=1.e6;
    int Last=INDEX_NONE;
    FTransform Bone;
    for (const auto& P:Keel)
    {
        if (P.Bone!=Last)
        {
            Last=P.Bone;
            Bone=JointFrame(Ground.Parents,Local,Last);
        }
        const FVector V=Body.TransformPosition(Bone.TransformPosition(P.Local));
        Low=FMath::Min(Low,V.Z-Terrain::Height(V));
    }
    return Low;
}

void FAnimalRig::ClearTail(TArray<FTransform>& Local,const FTransform& Body) const
{
    if (!Keel.Num()) return;
    double Gap=TailGap(Local,Body);
    // Bend from the pelvis first. Distribute the lift over a second
    // joint at steep crests; re-sample after each angular correction.
    for (int Iter=0;Gap<.76 && Iter<5;++Iter)
    {
        const double Lift=FMath::Clamp((1.2-Gap)/(Body.GetScale3D().X*51.),.008,.35);
        for (int I=0;I<2;++I)
        {
            const int Bone=Tail[I];
            const FTransform Frame=JointFrame(Ground.Parents,Local,Bone);
            const auto LocalSide=Frame.GetRotation().UnrotateVector(FVector::RightVector);
            Local[Bone].ConcatenateRotation(FQuat(LocalSide,Lift*(I==0 ? .78 : .22)));
        }
        const double Next=TailGap(Local,Body);
        if (Next<Gap+.001) break;
        Gap=Next;
    }
}
