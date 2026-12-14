#include "Nursery.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Math/RotationMatrix.h"

namespace TideNest
{
using V=FVector;
constexpr double Tau=UE_DOUBLE_PI*2.;
constexpr double FoundationRadius=135.;
const V Up(0,0,1);
const V Banner(-102,-22,102), Clapper(-38,1,168), Outlet(9,-92,131);
enum ETone { Soil, Wood, Rush, Straw, Moss, Jade, Rust, Red, Gold, Shell, Sea, Foam };
const FColor Colors[]={
    FColor(79,60,49),FColor(92,55,34),FColor(160,104,54),FColor(221,183,116),
    FColor(77,105,66),FColor(42,131,126),FColor(190,78,42),FColor(230,101,38),
    FColor(255,192,62),FColor(228,222,180),FColor(50,141,155),FColor(162,220,203)
};

V Rim(double A, double R, double Z=0)
{
    return V(R*FMath::Cos(A),R*FMath::Sin(A),Z);
}

USceneComponent* Group(USceneComponent* Root,V Location,FRotator Angle=FRotator::ZeroRotator)
{
    auto* Part=NewObject<USceneComponent>(Root->GetOwner());
    Part->SetupAttachment(Root);
    Part->SetMobility(EComponentMobility::Movable);
    Part->SetRelativeLocationAndRotation(Location,Angle);
    Part->SetVisibility(false);
    Part->RegisterComponent();
    return Part;
}

struct FBundle
{
    UStaticMesh* Shape;
    ETone Tone;
    TArray<FTransform> Parts;
};

struct FWeaver
{
    UStaticMesh* Slat=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    UStaticMesh* Pole=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
    UStaticMesh* Oval=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    TArray<FBundle> Bundles;
    TMap<int32,UMaterialInstanceDynamic*> Dyes;
    ETone Trim=Rust;

    void Shape(UStaticMesh* Asset,ETone Color,V Center,V Span,FQuat Angle=FQuat::Identity)
    {
        FBundle* Batch=Bundles.FindByPredicate([&](const FBundle& B)
        {
            return B.Shape==Asset && B.Tone==Color;
        });
        if (!Batch) Batch=&Bundles.Add_GetRef(FBundle{Asset,Color,{}});
        const FBoxSphereBounds B=Asset->GetBounds();
        const V Scale=Span/(B.BoxExtent*2);
        Batch->Parts.Emplace(Angle,Center-Angle.RotateVector(B.Origin*Scale),Scale);
    }

    void Stem(ETone Color,V A,V B,double Diameter,bool Round=false)
    {
        Shape(Round ? Pole : Slat,Color,(A+B)*.5,V(Diameter,Diameter,(B-A).Size()+Diameter*.22),
              FRotationMatrix::MakeFromZ(B-A).ToQuat());
    }

    void Leaf(ETone Color,V A,V B,double Width,double Thick)
    {
        Shape(Oval,Color,(A+B)*.5,V((B-A).Size(),Width,Thick),FRotationMatrix::MakeFromXZ(B-A,Up).ToQuat());
    }

    void Lash(V Joint,double Radius,ETone Band)
    {
        Shape(Pole,Band,Joint,V(2*Radius,2*Radius,7));
        Shape(Pole,Straw,Joint+Up*4,V(2*Radius+.5,2*Radius+.5,2.5));
    }

    // The alternating over-and-under weave gives each row a different radius.
    // Uprights extend past the lip to hold a final dyed binding.
    void Weave(V P,double Base,double Lip,double Height,int N,int Rows,double Gauge)
    {
        for(int i=0;i<N;++i)
        {
            const double A=Tau*i/N, B=Tau*(i+1)/N;
            Stem(Wood,P+Rim(A,Base,-2),P+Rim(A,Lip,Height+Gauge),Gauge);
            for(int j=0;j<Rows;++j)
            {
                const double U=(j+.5)/Rows;
                const double Radius=FMath::Lerp(Base,Lip,U);
                const double Over=((i+j)%2 ? .63 : -.63)*Gauge;
                const ETone Dye=j==Rows-2 ? Trim : j%3==0 ? Straw : Rush;
                Stem(Dye,P+Rim(A,Radius+Over,U*Height),P+Rim(B,Radius-Over,U*Height),Gauge*.93);
            }
            Stem(Straw,P+Rim(A,Lip,Height),P+Rim(B,Lip,Height),Gauge*1.14);
        }
    }

    // A low earthen pad and oval stone retaining wall keep the original
    // footprint legible even after the cradle is lifted off the ground.
    void Bed()
    {
        Shape(Oval,Soil,V(0,0,0),V(272,262,23));
        Shape(Oval,Rush,V(0,0,5),V(228,227,16));
        for (int i=0;i<25;++i)
        {
            const double A=i*Tau/25;
            const FQuat Turn(Up,A);
            const double R=122+3*FMath::Sin(i*3.2);
            Shape(Oval,i%3 ? Soil : Wood,Rim(A,R,5),V(26+4*FMath::Cos(double(i)),36,19+i%5),Turn);
            if (i%5==0)
            {
                for (int j=-1;j<=1;++j)
                    Leaf(j==0 ? Jade : Moss,Rim(A,108,7),Rim(A+j*.16,140,26+j*7),13,4);
            }
        }
        // Exposed cane steps are the family-facing side of the nest.
        for(int i=0;i<3;++i)
            Stem(i==1 ? Trim : Wood,V(93+13*i,-28,13),V(93+13*i,28,13),10,true);
        Stem(Wood,V(-94,-22,5),Banner,7,true);
        Lash(Banner-Up*7,5,Trim);
        Shape(Oval,Shell,Banner,V(9,9,12));
    }

    void Hatchery()
    {
        Shape(Oval,Wood,V(0,0,6),V(128,128,20));
        Weave(V(0,0,4),52,76,27,22,6,4.3);
        Shape(Oval,Straw,V(0,0,18),V(138,138,22));
        for(int i=0;i<22;++i)
        {
            const double A=i*Tau/22;
            Leaf((i%3) ? Moss : Jade,Rim(A,30,21),Rim(A+.34,84,33+5*FMath::Sin(i*1.7)),16,5);
            Stem(Rush,Rim(A,51,26),Rim(A+.53,63,33),2.5);
        }
        // Three patterned eggs lean into rushes, held below the rim.
        for(int i=0;i<3;++i)
        {
            const double A=i*Tau/3+.22;
            const V C=Rim(A,28,42);
            const FQuat Tilt=FRotationMatrix::MakeFromZ(Up+Rim(A,.21)).ToQuat();
            Shape(Oval,Shell,C,V(38,38,53),Tilt);
            for(int j=0;j<7;++j)
            {
                const double B=Tau*j/7;
                const double H=10+5*FMath::Cos(j*2.+i);
                const double R=18.5*FMath::Sqrt(1-FMath::Square(H/26.5));
                Shape(Oval,j%3 ? Trim : Rush,C+Tilt.RotateVector(Rim(B,R,H)),V(5,5,6));
            }
        }
    }

    void RaisedBed()
    {
        // Open underneath to drain when the pond floods.
        Shape(Pole,Wood,V(0,0,63),V(135,135,8));
        for(int j=0;j<6;++j)
        {
            const double A=(j+.5)*Tau/6;
            Stem(Wood,Rim(A,78,3),Rim(A,57,68),10,true);
            Stem(Rush,Rim(A,75,13),Rim(A+Tau/6,61,58),5);
            Lash(Rim(A,60,55),7,Trim);
        }
        for(int i=0;i<3;++i)
            Stem(Rush,V(67+i*11,-31,54-i*13),V(67+i*11,31,54-i*13),11);
        for(int s : {-1,1})
        {
            Stem(Wood,V(99,s*26,14),V(58,s*26,63),6);
            Stem(Wood,V(-58,s*42,6),V(-54,s*46,132),9,true);
            Lash(V(-54,s*46,127),6,Trim);
            Stem(Wood,V(-54,s*46,133),Clapper,7,true);
            for (int j=0;j<4;++j)
            {
                const V A(-51,s*(49-j*11),136+j*9);
                const V B(20,s*(69-j*16),149+j*9);
                Leaf(j%2 ? Moss : Jade,A-V(24,0,0),B,32,9);
                Stem(Straw,A,B,2.7);
            }
        }
        Stem(Rush,V(-43,0,166),V(28,0,184),6,true);
        Stem(Trim,V(-55,-44,130),V(-55,44,130),4);
    }

    void Streamer()
    {
        // A paired spray of crest feathers marks the bed even before building.
        for(int j=-1;j<=1;++j)
        {
            const V End(-18+5*j,j*12,42-j*j*10);
            Leaf(j==0 ? Trim : Straw,Up,End,11,4);
            Stem(Wood,Up,End*.94,1.8);
        }
    }

    void Bells()
    {
        // Hanging shells swing together under the canopy.
        for (int i=-1;i<=1;++i)
        {
            const V Tip(0,i*9,-24+i*i*6);
            Stem(Straw,V::ZeroVector,Tip,1.3);
            Shape(Oval,i==0 ? Trim : Shell,Tip,V(7,7,11));
        }
    }

    void Stores()
    {
        // Two loaded shelves use different basket profiles. The position
        // around the perimeter keeps the approach from the water open.
        for (int s : {-1,1})
        {
            const V P(s*54,94,0);
            Stem(Wood,P+Up*4,P+Up*139,8,true);
            for (int h : {39,95,129}) Lash(P+Up*h,6.4,Trim);
            Stem(Wood,P+Up*67,P+V(-12*s,29,5),6);
            Shape(Oval,Shell,P+Up*141,V(10,10,11));
        }
        Stem(Wood,V(-54,94,129),V(54,94,129),5,true);
        for (int s : {-1,1})
            Stem(Rush,V(s*54,103,43),V(-s*54,103,94),3);
        for (int level=0;level<2;++level)
        {
            const double H=level==0 ? 32 : 86;
            for (int i=-1;i<=1;++i)
                Stem(Wood,V(-55,94+13*i,H),V(55,94+13*i,H),10);
            for(int s : {-1,1})
            {
                const V P(s*23,94,H+5);
                Weave(P,14,21,21,10,4,4);
                Shape(Oval,Rush,P+Up*13,V(36,36,13));
                for(int j=0;j<6;++j)
                {
                    const double A=Tau*j/6;
                    V Fruit=P+Rim(A,12,21+3*FMath::Sin(double(j*5+s)));
                    Shape(Oval, (j+level)%3 ? Red : Gold,Fruit,V(13,13,19));
                    Leaf(Moss,Fruit+Up*6,Fruit+Rim(A,10,14),5,3);
                }
                Shape(Oval,Gold,P+Up*28,V(18,18,21));
            }
        }
    }

    void RainFlower()
    {
        // Eleven broad waterproof leaves gather dew on a raised crown.
        // Every rib slopes into the same drain above the clay reservoir.
        const V Base(Outlet.X,Outlet.Y,0);
        Shape(Oval,Wood,Base+Up*32,V(68,68,61));
        Shape(Pole,Rush,Base+Up*47,V(67,67,16));
        Shape(Pole,Sea,Base+Up*58,V(63,63,3));
        Weave(Base+Up*18,29,35,42,12,6,5);
        for(int j=0;j<3;++j)
        {
            const double A=Tau*j/3;
            Stem(Wood,Base+Rim(A,43,6),Outlet+Rim(A,13,26),6,true);
            Lash(Outlet+Rim(A,16,12),4.5,Jade);
        }
        Shape(Pole,Jade,Outlet+Up*11,V(28,28,18));
        Lash(Outlet+Up*2,10,Straw);
        for(int j=0;j<11;++j)
        {
            const double A=Tau*j/11;
            const V Tip=Outlet+Rim(A,53,72+8*FMath::Sin(3*A));
            const V Bend=Outlet+Rim(A,41,34);
            Leaf(j%2 ? Moss : Jade,Outlet+Rim(A,6,8),Bend,27,6.5);
            Leaf(j%2 ? Jade : Moss,Bend-Rim(A,5,8),Tip,33,6);
            Stem(Straw,Outlet+Rim(A,8,9),Bend,2.4);
            Stem(Straw,Bend,Tip,2.1);
            Shape(Oval,Sea,Tip,V(5,5,10));
        }
    }

    void Attach(USceneComponent* Parent,UMaterialInterface* Material)
    {
        for (const auto& B : Bundles)
        {
            auto*& Dye=Dyes.FindOrAdd(static_cast<int32>(B.Tone));
            if (!Dye)
            {
                Dye=UMaterialInstanceDynamic::Create(Material,Parent->GetOwner());
                Dye->SetVectorParameterValue(TEXT("Tint"),FLinearColor::FromSRGBColor(Colors[B.Tone]));
            }
            auto* Mesh=NewObject<UInstancedStaticMeshComponent>(Parent->GetOwner());
            Mesh->SetupAttachment(Parent);
            Mesh->SetMobility(EComponentMobility::Movable);
            Mesh->SetStaticMesh(B.Shape);
            Mesh->SetMaterial(0,Dye);
            Mesh->SetCanEverAffectNavigation(false);
            Mesh->SetGenerateOverlapEvents(false);
            Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
            Mesh->SetVisibility(false);
            Mesh->AddInstances(B.Parts,false,false,false);
            Mesh->RegisterComponent();
        }
        Bundles.Reset();
    }
};
} // namespace TideNest

FVector FNurserySites::Center(int32 Site)
{
    // The eastern bed leaves an open lane in front of the stilt-house ramp.
    return Site==0 ? FVector(-1650,-940,0) : FVector(990,1650,0);
}

void FNurserySites::Init(USceneComponent* Root, UMaterialInterface* BaseMaterial)
{
    using namespace TideNest;
    if (!ensure(Root && BaseMaterial) || Stands[0].Foundation) return;
    FWeaver W;
    if (!ensure(W.Slat && W.Pole && W.Oval)) return;
    for (int32 Index=0;Index<2;++Index)
    {
        FStand& S=Stands[Index];
        const V C=Center(Index);
        const FRotator Toward=(-C).Rotation();
        W.Trim=Index==0 ? Rust : Jade;
        S.Foundation=Group(Root,C,Toward);
        W.Bed();
        W.Attach(S.Foundation,BaseMaterial);
        S.Pennant=Group(S.Foundation,Banner);
        W.Streamer();
        W.Attach(S.Pennant,BaseMaterial);
        S.Cradle=Group(Root,C,Toward);
        W.Hatchery();
        W.Attach(S.Cradle,BaseMaterial);
        S.Frame=Group(Root,C,Toward);
        W.RaisedBed();
        W.Attach(S.Frame,BaseMaterial);
        S.Chime=Group(S.Frame,Clapper);
        W.Bells();
        W.Attach(S.Chime,BaseMaterial);
        S.Pantry=Group(Root,C,Toward);
        W.Stores();
        W.Attach(S.Pantry,BaseMaterial);
        S.Catcher=Group(Root,C,Toward);
        W.RainFlower();
        W.Attach(S.Catcher,BaseMaterial);
        S.Dew=Group(S.Catcher,Outlet);
        W.Shape(W.Oval,Foam,V::ZeroVector,V(5.7,5.7,10));
        W.Attach(S.Dew,BaseMaterial);
    }
}

void FNurserySites::Show(int32 West,int32 East,float Time,bool Title)
{
    using namespace TideNest;
    if (!Stands[0].Foundation) return;
    for (int32 Index=0;Index<2;++Index)
    {
        FStand& S=Stands[Index];
        const int32 Level=Title ? INDEX_NONE : FMath::Clamp(Index==0 ? West : East,0,3);
        if (Level!=S.Visible)
        {
            S.Visible=Level;
            S.Foundation->SetVisibility(Level>=0,true);
            S.Cradle->SetRelativeLocation(Center(Index)+Up*(Level>=1 ? 65 : 12));
            S.Cradle->SetVisibility(Level>=0,true);
            S.Frame->SetVisibility(Level>=1,true);
            S.Pantry->SetVisibility(Level>=2,true);
            S.Catcher->SetVisibility(Level>=3,true);
        }
        if (Level<0) continue;
        const float Phase=Time+Index*1.91f;
        const double Wind=FMath::Sin(Phase*2.1f)+.35*FMath::Cos(Phase*4.41f);
        S.Pennant->SetRelativeRotation(FRotator(0,8*Wind,6*Wind));
        if (Level>=1)
            S.Chime->SetRelativeRotation(FRotator(4*Wind,0,8*FMath::Sin(Phase*2.84f)));
        if (Level>=3)
        {
            const double Drip=FMath::Frac(.73f*Phase);
            S.Dew->SetRelativeLocation(Outlet-Up*(4+68*Drip*Drip));
            S.Dew->SetRelativeScale3D(V(.94,.94,.32+Drip));
        }
    }
}

FVector FNurserySites::Resolve(FVector Pos,float Radius)
{
    const double R=TideNest::FoundationRadius+FMath::Max(0.f,Radius);
    for(int32 Index=0;Index<2;++Index)
    {
        const FVector C=Center(Index);
        const FVector D=Pos-C;
        if (D.SizeSquared2D()>=R*R) continue;
        const FVector N=D.GetSafeNormal2D(1.e-8,-C.GetSafeNormal2D());
        return C+N*R+FVector(0,0,Pos.Z);
    }
    return Pos;
}

FVector FNurserySites::Camera(FVector Target,FVector Eye)
{
    return Camera(Target,Eye,3,3);
}

FVector FNurserySites::Camera(FVector Target,FVector Eye,int32 West,int32 East)
{
    // Keep the lens outside the permanent foundation and the central cradle.
    // A smaller upper sweep leaves room to look past the slatted open sides.
    const FVector Ray=Eye-Target;
    const double A=Ray.SizeSquared2D();
    if (A<.0001) return Eye;
    double End=1.;
    auto Sweep=[&](FVector CenterPoint,double Radius,double Height)
    {
        if (Target.Z>=Height && Eye.Z>=Height) return;
        const FVector Q=Target-CenterPoint;
        const double B=Q.X*Ray.X+Q.Y*Ray.Y;
        const double Delta=B*B-A*(Q.SizeSquared2D()-Radius*Radius);
        if (Delta<=0) return;
        const double Root=FMath::Sqrt(Delta);
        double Entry=(-B-Root)/A;
        double Exit=FMath::Min(End,(-B+Root)/A);
        if (Target.Z>Height) Entry=FMath::Max(Entry,(Height-Target.Z)/Ray.Z);
        else if (Eye.Z>Height) Exit=FMath::Min(Exit,(Height-Target.Z)/Ray.Z);
        // During a quick family change, allow an arm already inside to exit.
        if (Entry>0 && Entry<Exit) End=Entry;
    };
    for (int32 Index=0;Index<2;++Index)
    {
        const FVector C=Center(Index);
        const FQuat Facing=(-C).Rotation().Quaternion();
        const int32 Stage=Index==0 ? West : East;
        Sweep(C,143,27);
        Sweep(C,91,Stage>=1 ? 145 : 87);
        Sweep(C+Facing.RotateVector(FVector(-104,-22,0)),19,150);
        if (Stage>=1) Sweep(C+Facing.RotateVector(FVector(-30,0,0)),70,197);
        if (Stage>=2) Sweep(C+Facing.RotateVector(FVector(0,94,0)),61,155);
        if (Stage>=3) Sweep(C+Facing.RotateVector(FVector(9,-92,0)),58,224);
    }
    return Target+Ray*End;
}

