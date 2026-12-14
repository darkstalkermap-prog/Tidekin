#include "Lineage.h"

#include "BasinScenery.h"
#include "BodyPlan.h"
#include "Nursery.h"
#include "Settlements.h"

namespace
{
    enum class EAnimal { Reed, Stalker, Shell };

    // Horizontal slices in cm, oriented with the animal. A single large disk
    // catches on narrow paths, while the old waist disk lets a head enter a tree.
    struct FSlice
    {
        FVector Offset,ContactOffset;
        double Radius,ContactRadius;
    };
    struct FBody
    {
        FRunner* Runner;
        FVector Requested;
        // The shoulder and haunch probes include the sides of the fans
        // and the sail. Keep the terminal sweep separate from the tail root.
        enum { Ribs, Shoulder, Nose, Haunch, Root, Paddle, Parts };
        FSlice Part[Parts+int(FRunner::Extensions)];
        int Count=Parts;
        double Extent, Yield;
        EAnimal Kind;
        int Tag;

        void Set(FRunner& Animal,EAnimal Species,double Size,double Width,int Jaw,int Order,double Weight,const FBodyPlan& Form)
        {
            Runner=&Animal;
            Requested=Animal.Pos;
            Kind=Species;
            Tag=Order;
            Yield=Weight;
            const FVector Forward=FRotator(0,Animal.Heading,0).Vector()*Size;
            Extent=0.;
            auto Add=[&](int Index,double Offset,double Radius,double Contact=0.,double Tuck=0.)
            {
                const double Soft=Contact>0 ? FMath::Min(Contact,Radius) : Radius;
                Part[Index]={Forward*Offset,Forward*(Offset+Tuck),Radius*Size,Soft*Size};
                Extent=FMath::Max(Extent,(FMath::Abs(Offset)+Radius)*Size);
            };
            if (Kind==EAnimal::Reed)
            {
                const double Girth=52.+36.*(Width-1.);
                Add(Ribs,0,Girth);
                Add(Shoulder,37,FMath::Max(36.*Width,36.+16.*FMath::Max(Form.Gill,Form.Shield)),44.);
                Add(Nose,64.+Jaw*3.,25.+Jaw*1.5,17.-Jaw*3.);
                Add(Haunch,-40,FMath::Max(32.*Width,31.+17.*Form.Sail),40.);
                // 119 cm natural length, plus 12 cm of custom rudder and
                // 6 cm of inherited growth. The arc also covers lateral lag.
                Add(Root,-65,31.+16.*Form.Sail,34.,18.);
                Add(Paddle,-94,46.,26.,39.);
                // Leave the baseline slices in place during a load or a
                // turn. Only add a moving cluster where it protrudes.
                const FRotator Facing(0,Animal.Heading,0);
                for (const auto& Disk:Animal.Reach)
                {
                    if (Disk.Z<=0) continue;
                    const FVector Offset=Facing.RotateVector(FVector(Disk.X,Disk.Y,0));
                    bool Covered=false;
                    for (int I=0;I<Parts && !Covered;++I)
                        Covered=FVector::Dist2D(Part[I].Offset,Offset)+Disk.Z<=Part[I].Radius;
                    if (Covered) continue;
                    Part[Count++]={Offset,FVector::ZeroVector,Disk.Z,0.};
                    Extent=FMath::Max(Extent,Offset.Size2D()+Disk.Z);
                }
            }
            else if (Kind==EAnimal::Stalker)
            {
                // The Bankstalker is rendered at 1.36 times its authored size.
                Add(Ribs,0,55.*Width);
                Add(Shoulder,43,34.*Width);
                Add(Nose,75,20.,8.);
                Add(Haunch,-50,33.*Width,33.);
                Add(Root,-76,33.,30.,23.);
                Add(Paddle,-99,40.,23.,39.);
            }
            else
            {
                Add(Ribs,0,FMath::Max(45.,39./Size));
                Add(Shoulder,32,35.);
                Add(Nose,61,21.,16.);
                Add(Haunch,-37,29.);
                Add(Root,-55,18.);
                Add(Paddle,-63,21.,14.);
            }
        }
    };

    struct FShore
    {
        const FSettlement& Town;
        int Level;
        FVector Project(FVector Point,float Radius) const
        {
            return FNurserySites::Resolve(BasinScenery::Resolve(Town.Resolve(Level,Point,Radius),Radius),Radius);
        }

        FVector Clear(const FBody& Body,FVector P) const
        {
            // Most animals are far from scenery. Reject all probes at once.
            if (P.SizeSquared2D()<FMath::Square(FLineage::Radius-Body.Extent) &&
                Project(P,float(Body.Extent)).Equals(P,.001)) return P;
            for (int Pass=0; Pass<3; ++Pass)
            {
                const FVector Before=P;
                // Project the core last in case the tail is bent into a tight corner.
                for (int i=Body.Count-1;i>=0;--i)
                {
                    const FSlice& Part=Body.Part[i];
                    P=Project(P+Part.Offset,float(Part.Radius))-Part.Offset;
                }
                if (P.Equals(Before,.005)) break;
            }
            return P;
        }

        void Move(FBody& Body) const
        {
            FRunner& K=*Body.Runner;
            K.Pos=Clear(Body,Body.Requested);
            const FVector Correction=K.Pos-Body.Requested;
            if (Body.Yield==0 || Correction.IsNearlyZero(.005) || K.AttemptedStep.IsNearlyZero()) return;
            // Followers and wildlife slide along solid edges instead of marching
            // in place. A direct head-on contact picks a stable side per animal.
            const FVector N=Correction.GetSafeNormal2D();
            const double Blocked=-K.AttemptedStep.Dot(N);
            if (Blocked<=0.) return;
            const FVector Side(-N.Y,N.X,0.);
            const double Along=Side.Dot(K.AttemptedStep);
            const double Sign=FMath::Abs(Along)>.001 ? FMath::Sign(Along) : (Body.Tag%2 ? 1. : -1.);
            K.Pos=Clear(Body,K.Pos+Side*(Sign*.73*Blocked));
        }
    };

    // Keep the full paddle sweep against obstacles and other tails. Only
    // yield the flexible end to an approaching predator or a counterattack.
    // A rigid 140 cm tail would keep an approaching hunter outside bite range.
    double Overlap(const FBody& A,const FBody& B,FVector& Normal)
    {
        const FVector Axis=B.Runner->Pos-A.Runner->Pos;
        const double D2=Axis.SizeSquared2D();
        if (D2>=FMath::Square(A.Extent+B.Extent)) return 0.;
        const FVector Out=D2>.0001 ? Axis.GetSafeNormal2D() :
            FRotator(0,B.Tag*137.50776+A.Tag*71.,0).Vector();
        const bool Hunt=A.Kind!=B.Kind && (A.Kind==EAnimal::Stalker || B.Kind==EAnimal::Stalker);
        const bool IncomingA=Hunt && A.Part[FBody::Nose].Offset.Dot(Out)>0.;
        const bool IncomingB=Hunt && B.Part[FBody::Nose].Offset.Dot(Out)<0.;
        double Depth=0;
        for (int i=0;i<A.Count;++i)
            for (int j=0;j<B.Count;++j)
            {
                // A hunter reaching a muzzle should be able to close to
                // 1.94 m at adult size, including a broad-jawed descendant.
                const auto& P=A.Part[i];
                const auto& Q=B.Part[j];
                const bool SoftA=Hunt && (i<FBody::Root || (IncomingB && j<=FBody::Nose));
                const bool SoftB=Hunt && (j<FBody::Root || (IncomingA && i<=FBody::Nose));
                // The soft plumage folds away from an incoming muzzle.
                // The existing body slices still constrain that contact.
                if ((SoftA && i>=FBody::Parts) || (SoftB && j>=FBody::Parts)) continue;
                const double Reach=(SoftA ? P.ContactRadius : P.Radius)+(SoftB ? Q.ContactRadius : Q.Radius);
                const FVector Gap=Axis+(SoftB ? Q.ContactOffset : Q.Offset)-(SoftA ? P.ContactOffset : P.Offset);
                if (Reach<=Depth || Gap.SizeSquared2D()>=FMath::Square(Reach-Depth)) continue;
                Depth=Reach-Gap.Size2D();
                const FVector Candidate=Gap.GetSafeNormal2D();
                Normal=Candidate.Dot(Out)>.12 ? Candidate : Out;
            }
        return Depth;
    }

    void Separate(const FShore& Shore,FBody& A,FBody& B,const FVector& Normal,double Depth)
    {
        const double Total=A.Yield+B.Yield;
        const FVector Start=A.Runner->Pos,End=B.Runner->Pos;
        if (A.Yield>0) A.Runner->Pos=Shore.Clear(A,Start-Normal*(Depth*A.Yield/Total));
        B.Runner->Pos=Shore.Clear(B,End+Normal*(Depth*B.Yield/Total));
        const double Moved=((Start-A.Runner->Pos)+(B.Runner->Pos-End)).Dot(Normal);
        if (Depth-Moved<.1) return;
        // A wall stopped the push. Move around the actor along the open
        // tangent, retaining the player's exact position, even during a dodge.
        const FVector Side(-Normal.Y,Normal.X,0);
        const double Sign=Side.Dot(End-Start)>=0. ? 1. : -1.;
        const FVector Shift=Side*(Sign*FMath::Clamp((Depth-Moved)*2.,1.,40.));
        FVector Slide=Shore.Clear(B,B.Runner->Pos+Shift);
        if ((Slide-B.Runner->Pos).Dot(Shift)<.25*Shift.SizeSquared())
            Slide=Shore.Clear(B,B.Runner->Pos-Shift);
        B.Runner->Pos=Slide;
    }
}

void FLineage::ResolveBodies(const FSettlement& Town,int32 Level,float Dt)
{
    const FShore Shore{Town,Level};
    FBody Bodies[3+Enemies+HerdSize];
    int Count=0;
    const FBodyPlan Form(Ranks);
    auto Add=[&](FRunner& Animal,EAnimal Species,double Size,double Width,int Jaw,int Order,double Weight)
    {
        if (!Animal.Alive()) return;
        FBody& Body=Bodies[Count++];
        Body.Set(Animal,Species,Size,Width,Jaw,Order,Weight,Form);
        Shore.Move(Body);
    };
    // Solve in stable priority order. Only the active family member is fixed.
    // The others share corrections proportionally to their willingness to yield.
    for (int Step=0;Step<3;++Step)
    {
        const int I=(Active+Step)%3;
        Add(Kin[I],EAnimal::Reed,Scale(I),Form.Width,Ranks[3],I,Step ? 1. : 0.);
    }
    for (int I=0;I<Enemies;++I)
        Add(Enemy(I),EAnimal::Stalker,1.36,PredatorForm==3 ? 1.16 : 1.,0,3+I,.65);
    for (int I=0;I<HerdSize;++I)
        Add(Herd[I],EAnimal::Shell,ShellScale(I),1.,0,3+Enemies+I,2.);

    for (int Pass=0;Pass<7;++Pass)
    {
        bool Contacted=false;
        for (int I=0;I<Count;++I)
            for (int J=I+1;J<Count;++J)
            {
                FVector N=FVector::ZeroVector;
                const double Depth=Overlap(Bodies[I],Bodies[J],N);
                if (Depth<.02) continue;
                Separate(Shore,Bodies[I],Bodies[J],N,Depth+.025);
                Contacted=true;
            }
        if (!Contacted) break;
    }
    for (int I=0;I<Count;++I)
    {
        FRunner& K=*Bodies[I].Runner;
        if (Dt>0 && !K.AttemptedStep.IsNearlyZero())
        {
            // Drive the gait from actual travel. Static projection and
            // sideways nudges must not advance the walk cycle while blocked.
            const FVector Actual=K.AttemptedStep+(K.Pos-Bodies[I].Requested);
            if (Actual.Dot(K.AttemptedStep)<=0) K.Pace=0;
            else K.Pace=FMath::Min(K.Pace,float(Actual.Size2D()/Dt));
        }
        K.AttemptedStep=FVector::ZeroVector;
    }
}
