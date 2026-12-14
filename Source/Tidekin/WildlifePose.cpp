#include "Fauna.h"
#include "Engine/SkeletalMesh.h"

void FAnimalRig::BindWildlife()
{
    BindPose=Asset->GetRefSkeleton().GetRefBonePose();
    for (int I=0;I<BindPose.Num();++I)
        if (Ground.Parents[I]>=0) BindPose[I]=BindPose[I]*BindPose[Ground.Parents[I]];
    if (Fans.IsEmpty() && Head>=0 && Jaw>=0)
    {
        // Sample the long cheek teeth and underside of the broad jaw too.
        for (double S:{-1.,1.})
        {
            Lip.Add(BindPose[Head].InverseTransformPosition(FVector(83.8,10.*S,28.5)));
            Chin.Add(BindPose[Jaw].InverseTransformPosition(FVector(62,9.*S,30.)));
            Chin.Add(BindPose[Jaw].InverseTransformPosition(FVector(73,7.*S,30.)));
        }
    }
}

float FAnimalMotion::Response(bool Predator,float Dt,float Activity,float Listen)
{
    // Quick recognition, gradual release. The authored call already lifts
    // the neck, so only the crown should open fully during a roar.
    const float Target=FMath::Clamp(Predator ? FMath::Max(Threat,Listen) : Watch,0.f,1.f);
    const float Rate=Target>Alert ? (Predator ? 13.f : 17.f) : 4.7f;
    Alert=FMath::Lerp(Alert,Target,1.f-FMath::Exp(-Rate*Dt));
    if (Recoil>0 || Biting>0) return 0.f;
    return 1.f-FMath::Clamp(FMath::Max(Predator ? Activity : Activity*(1.f-Alert),Listen),0.f,1.f);
}

void FAnimalMotion::Wildlife(const FAnimalRig& Rig,TArray<FTransform>& Local,
    bool Predator,float Size,float At,float Free) const
{
    if (Rig.BindPose.Num()!=Local.Num() || Rig.Head<0 || Rig.Neck<0 || Rig.Jaw<0) return;
    // Blender joints have individual rolls. Convert a physical angle about
    // the animal's own axes into each local bind frame before composing it.
    auto TurnJoint=[&](int I,double Pitch,double Yaw,double Roll=0.)
    {
        if (Free<=0) return;
        const FQuat Basis=Rig.BindPose[I].GetRotation();
        const FQuat Rotation=FRotator(Pitch*Free,Yaw*Free,Roll*Free).Quaternion();
        Local[I].ConcatenateRotation((Basis.Inverse()*Rotation*Basis).GetNormalized());
    };
    const double A=Alert;
    const double Rest=1.-Motion;
    const double Breath=FMath::Sin(At*3.83);
    const double Glance=FMath::Sin(At*1.84+.25*FMath::Sin(At*5.2));
    if (Predator)
    {
        // The authored long axes of the neck, snout and jaw are local Y.
        // Keep jaws coupled to the skull so the bite closes in every form.
        static const FVector Necks[]={{1,1,1},{1.035,1.08,1.035},{.94,1.09,.94},{1.11,.96,1.11}};
        static const FVector Skulls[]={{1,1,1},{1.04,1.08,1.04},{.94,1.02,.94},{1.064,1.01,1.064}};
        const int FormIndex=FMath::Clamp(PredatorForm,0,3);
        Local[Rig.Neck].MultiplyScale3D(Necks[FormIndex]);
        Local[Rig.Head].MultiplyScale3D(Skulls[FormIndex]);
        const bool Tracker=FormIndex==1,Fast=FormIndex==2,Heavy=FormIndex==3;
        // Trackers sample the wind twice per scenting sweep. Sprinters lower
        // the neck into the chase. Thick hides present the armored forehead.
        const double Pulse=FMath::Pow(FMath::Max(0.,FMath::Cos(At*5.7)),6.);
        const double Sniff=Tracker ? Pulse*(.45+.55*Rest)*(1.-.44*A) : 0.;
        const double Raise=Heavy ? 3. : Fast ? 4.5 : Tracker ? 10. : 7.;
        const double Scan=Rest*(1.-A)*Glance*(Tracker ? 6. : 2.3);
        TurnJoint(Rig.Neck,A*(Raise+1.5*Breath)+4.8*Sniff-(Fast ? 4.2 : 0.),Scan+Turn*3.);
        TurnJoint(Rig.Head,A*((Heavy ? -5. : 2.)+.95*Breath)+4.1*Sniff,Scan*.36,-2.*A*Glance);
        TurnJoint(Rig.Jaw,-A*((Fast ? 9. : 15.)+2.5*Breath)-.9*Sniff,0);
    }
    else
    {
        // A calf carries a proportionally larger face and shorter neck.
        const double Calf=1.-FMath::SmoothStep(.63,.93,double(Size));
        Local[Rig.Neck].MultiplyScale3D(FVector(1,1.-.06*Calf,1));
        Local[Rig.Head].MultiplyScale3D(FVector(1.+.11*Calf,1.+.08*Calf,1.+.11*Calf));
        const double Listen=Rest*FMath::Pow(FMath::Max(0.,FMath::Cos(1.48*At)),5.);
        const double Scan=Glance*(2.6+2.9*Calf)*(.48+.52*Rest)*(1.-.75*A);
        TurnJoint(Rig.Neck,(14.+Calf*3.)*A+Listen*3.4,Scan+Turn*3.2);
        TurnJoint(Rig.Head,(3.8+.73*Breath)*A+Listen*2.,Scan*.47,2.3*Listen*Glance);
        for (int I:Rig.Fans)
        {
            const double S=FMath::Sign(Rig.BindPose[I].GetLocation().Y);
            const double Flick=FMath::Pow(FMath::Max(0.,FMath::Cos(4.8*At+.88*S)),12.);
            TurnJoint(I,-A*13.-Flick*(4.+Calf*6.),-S*(A*18.+6.*Flick),-S*5.*A);
        }
    }
    // Counterbalance the lifted head with a delayed curve along the tail.
    for (int I=0;I<Rig.Tail.Num();++I)
    {
        const double Wave=FMath::Sin(5.2*At-I*.73);
        TurnJoint(Rig.Tail[I],-A*(Predator ? 3.6 : 2.8),A*Wave*2.4);
    }
}

