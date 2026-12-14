#include "Industry.h"
#include "GroundMotion.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Math/RotationMatrix.h"

namespace TideIndustry
{
using V=FVector;
constexpr double Tau=UE_DOUBLE_PI*2.;
const V Up(0,0,1), Right(0,1,0), Front(1,0,0);
const V Hub[] = { V(-32,0,157), V(-19,0,119), V(-29,0,132) };
const V Staff(-15,-87,199);
enum ETone { Wood, Rush, Straw, Slate, Green, Jade, Rust, Gold, Pearl, Sky };
const FColor Colors[] = {
    FColor(80,47,36), FColor(171,103,50), FColor(235,186,112), FColor(35,58,62),
    FColor(86,128,72), FColor(41,136,128), FColor(207,74,34), FColor(255,184,44),
    FColor(250,230,174), FColor(122,220,213)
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

struct FBench
{
    UStaticMesh* Slat=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    UStaticMesh* Pole=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
    UStaticMesh* Oval=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    TArray<FBundle> Bundles;
    TMap<int32,UMaterialInstanceDynamic*> Dyes;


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


    // Every harvest marker uses the same paired jade and gold bindings as
    // the player's load and the receiving forks on the construction mat.
    void ReedBed(int Index)
    {
        for (int i=0;i<17;++i)
        {
            const double A=2.399963*i+.73*Index;
            const double R=FMath::Sqrt(i/16.);
            const V Base=Rim(A,22*R,1);
            const V Bend=Rim(A,12*R,47);
            const V Tip=Rim(A,41*R,143-36*R+9*FMath::Sin(5*A));
            const V Dir=(Tip-Bend).GetSafeNormal();
            Stem(i%2 ? Green : Rush,Base,Bend,3.3);
            Stem(i%3 ? Straw : Gold,Bend,Tip,2.7);
            const FQuat Align=FRotationMatrix::MakeFromZ(Dir).ToQuat();
            Shape(Oval,i%2 ? Gold : Rush,Tip-Dir*9,V(7.4,7.4,28),Align);
            Shape(Oval,Pearl,Tip+Dir*3,V(6.4,6.4,16),Align);
            const V Shoulder=Rim(A+.36,38+11*R,53+20*R);
            Leaf(i%4 ? Green : Jade,Base,Shoulder,12,3);
            Leaf(i%4 ? Green : Jade,Shoulder-Dir*5,Rim(A+.49,65+8*R,39+38*R),8,2);
        }
        Lash(V(0,0,47),14.8,Jade);
        Lash(V(0,0,57),18,Gold);
        for(int i=0;i<7;++i)
        {
            const double A=Tau*i/7;
            Stem(Jade,Rim(A,15,50),Rim(A+.3,24,32),4);
        }
    }

    // The same cut sheaf sits on the rack after a handoff.
    void Sheaf()
    {
        for(int i=0;i<13;++i)
        {
            const double A=2.399963*i;
            const double R=2.35*FMath::Sqrt(double(i));
            const V P(R*FMath::Cos(A),0,R*FMath::Sin(A));
            const V End=P*1.14+Right*(40+4*FMath::Cos(2*A));
            Stem(i%3 ? Straw : Gold,P-Right*(36+6*FMath::Sin(A)),End,4.8,true);
            if (i%2==0)
                Shape(Oval,Pearl,End+Right*2,V(6,18,6));
        }
        for (int Side : {-1,1})
        {
            const V P=Right*(Side*21);
            Stem(Jade,P-Right*3,P+Right*3,22,true);
            Stem(Gold,P-Right,P+Right,22.8,true);
        }
    }

    void Saddle()
    {
        Sheaf();
        Shape(Oval,Wood,V(0,0,-13),V(29,41,10));
        for (int Side : {-1,1})
        {
            Stem(Wood,V(0,15*Side,-12),V(0,12*Side,-38),6);
            Stem(Jade,V(-11,18*Side,-13),V(11,18*Side,-13),5);
            Shape(Oval,Gold,V(0,17*Side,-20),V(6,5,6));
        }
    }

    void Platform()
    {
        Shape(Oval,Slate,V(0,0,1),V(235,239,13));
        for (int i=-6;i<=6;++i)
        {
            const double W=FMath::Sqrt(118.*118.-17.*17.*i*i)*1.9;
            Shape(Slat,i%3 ? Wood : Rush,V(0,i*17,7),V(W,16,8));
            for (int S : {-1,1})
                Shape(Pole,Straw,V(S*(W*.5-7),i*17,11),V(4,4,2));
        }
        // Slatted receiving stand, with open cradles at each end.
        Shape(Slat,Jade,V(55,0,12),V(63,116,3));
        for (int S : {-1,1})
        {
            Shape(Slat,Gold,V(55,S*52,14),V(62,4,2));
            const V Fork(54,S*29,42);
            Stem(Wood,Fork-Up*29,Fork,9,true);
            for (int D : {-1,1})
                Stem(Straw,Fork,Fork+V(15*D,0,19),5,true);
            Lash(Fork-Up*5,5.5,Jade);
            Stem(Pearl,V(78,S*22,15),V(66,0,15),3);
        }
        Stem(Wood,V(54,-29,27),V(54,29,27),7);
        Stem(Wood,V(Staff.X,Staff.Y,9),Staff,8,true);
        for(int i=0;i<3;++i) Lash(Staff-Up*(8+58*i),5,Jade);
        Shape(Oval,Gold,Staff,V(14,14,19));

        // A low plan table with rolled vellum, a measuring rod and ochre.
        const V P(0,84,54);
        for (int S : {-1,1}) Stem(Wood,P+Front*(S*25),P+Front*(S*31)-Up*44,8);
        Shape(Slat,Rush,P,V(77,36,6));
        Shape(Slat,Pearl,P+Up*4,V(45,29,1.6));
        for (int S : {-1,1}) Stem(Straw,P+V(22*S,-15,6),P+V(22*S,15,6),6,true);
        Stem(Jade,P+V(-11,-4,5),P+V(11,7,5),2);
        Stem(Wood,P+V(-16,9,6),P+V(13,-10,6),2);
        Shape(Pole,Slate,P+V(31,4,8),V(12,12,10));
        Shape(Pole,Rust,P+V(31,4,13),V(9,9,2));
    }

    void Pennant(int Choice)
    {
        // A fruit for the food tradition, a sighting star for the surveyors.
        const ETone Field=Choice==1 ? Rust : Choice==2 ? Jade : Slate;
        Stem(Straw,V(0,0,-8),V(0,-53,-8),4);
        for (int i=0;i<9;++i)
        {
            const double H=47-4*FMath::Abs(i-4);
            const V P(0,-6-5*i,-8-H*.5);
            Shape(Slat,Field,P,V(2,5.1,H));
            Shape(Slat,Gold,P-Up*(H*.5-4),V(3,5.1,4));
        }
        const V C(0,-26,-27);
        if (Choice==1)
        {
            Shape(Oval,Gold,C,V(5,17,18));
            Leaf(Pearl,C+Up*6,C+V(0,11,13),5,4);
        }
        else
        {
            for (int i=0;i<(Choice==2 ? 4 : 2);++i)
            {
                const double A=Tau*i*.125+Tau*.125;
                const V D(0,11*FMath::Cos(A),11*FMath::Sin(A));
                Stem(Pearl,C-D,C+D,3.6);
            }
            Shape(Oval,Gold,C,V(6,9,9));
        }
    }

    void Tower()
    {
        const V P=Hub[0];
        for (int S : {-1,1})
        {
            const V Top=P+V(0,S*39,12);
            for (int D : {-1,1})
                Stem(Wood,V(-38+31*D,S*52,9),Top,9,true);
            Lash(Top-Up*7,7,Rust);
            Shape(Oval,Pearl,Top+Up*3,V(11,11,18));
            Stem(Rush,V(-13,S*49,31),V(-28,-S*44,91),6);
        }
        Stem(Wood,P-Right*55,P+Right*55,10,true);
        // A marked tide gauge and a brass float sit against the struts.
        Stem(Jade,V(-58,0,18),V(-58,0,148),10);
        for (int i=0;i<11;++i)
            Shape(Slat,i%3 ? Pearl : Gold,V(-52,4,22+i*11),V(3,i%3 ? 12 : 24,4));
        Shape(Oval,Gold,V(-49,-9,78),V(23,23,24));
        for (int i=0;i<5;++i)
            Stem(i%2 ? Rush : Straw,V(-74,17+i*8,16),V(3,17+i*8,16),7,true);
    }

    void Chimes()
    {
        for(int i=-1;i<=1;++i)
        {
            const V P(0,i*22,-38+9*i);
            Stem(Straw,V(0,i*22,0),P,2.5);
            Shape(Oval,Rust,P,V(17,17,29));
            Shape(Pole,Gold,P-Up*9,V(19,19,5));
            Shape(Oval,Gold,P-Up*17,V(8,8,12));
        }
    }
    void Workshop()
    {
        const V P=Hub[1];
        for(int X : {-56,-3})
        {
            const V Pin(X,0,P.Z);
            for(int S : {-1,1}) Stem(Wood,V(X,32*S,11),Pin,10);
            Stem(Rush,V(X,-31,32),V(X,31,32),8);
            Shape(Pole,Jade,Pin,V(16,16,19));
        }
        Stem(Slate,P-Front*47,P+Front*29,13,true);
        Stem(Gold,P+Front*28,P+Front*33,16,true);
        // Graduated spools and a belt guide for spinning reed fibre.
        for (int i=0;i<3;++i)
        {
            const V Q(-55-18*i,0,12);
            const double H=29+8*i;
            for (int Side : {-1,1})
            {
                const V Foot=Q+Right*(19*Side);
                Stem(Wood,Foot,Foot+Up*(H+14),6,true);
                Shape(Pole,i==1 ? Jade : Straw,Foot+Up*(H*.5),V(16,16,H));
                Shape(Pole,Rush,Foot+Up*H,V(18,18,5));
            }
        }
    }

    void Wheel()
    {
        auto Radial=[](double A,double R) { return V(0,R*FMath::Cos(A),R*FMath::Sin(A)); };
        for (int i=0;i<24;++i)
        {
            const double A=Tau*i/24, B=Tau*(i+1)/24;
            const V Edge=Radial(A,55);
            Stem(Rush,Edge,Radial(B,55),9);
            Stem(Gold,Radial(A,48),Radial(B,48),4);
            if (i%2==0)
            {
                Stem(i%4==0 ? Jade : Wood,Radial(A,7),Edge,6);
                Stem(Rust,Edge,Radial(A,67),9);
                Shape(Oval,Gold,Edge+Front*5,V(5,6,6));
            }
        }
        Stem(Jade,-Front*6,Front*6,30,true);
        Stem(Rush,Front*8,Front*8+Up*28,7);
        Stem(Gold,Front*8+Up*28,Front*22+Up*28,6,true);
    }

    void Observatory()
    {
        const V P=Hub[2];
        for (int i=0;i<3;++i)
        {
            const V Foot=V(-29,0,16)+Rim(Tau*i/3,49);
            Stem(Rush,Foot,P-Up*57,9,true);
            Shape(Pole,Slate,Foot,V(20,20,13));
            Lash(Foot+Up*6,7,Gold);
        }
        Stem(Slate,P-Up*65,P-Up*45,14,true);
        Shape(Pole,Jade,P-Up*49,V(39,39,9));
        Shape(Pole,Gold,P-Up*54,V(34,34,4));
        for (int i=0;i<28;++i)
        {
            const double A=Tau*i/28;
            Stem(i%7 ? Rush : Gold,P+Rim(A,62),P+Rim(A+Tau/28,62),5);
            const V Tick=P+Rim(A,62);
            Stem(i%7 ? Pearl : Sky,Tick,Tick+Up*(i%7 ? 4 : 13),3);
        }
        for (int S : {-1,1})
        {
            Stem(Jade,P-Up*48+Right*(15*S),P+Right*(62*S),6);
            Shape(Oval,Gold,P+Right*(62*S),V(13,13,13));
        }
    }

    void Orrery()
    {
        // Inclined ecliptic and meridian around the sighting barrel.
        for (int i=0;i<24;++i)
        {
            const double A=Tau*i/24, B=Tau*(i+1)/24;
            for(int Band=0;Band<2;++Band)
            {
                const FQuat Plane(Band==0 ? Front : Right,Band==0 ? 1.57 : -.64);
                const double R=Band==0 ? 48 : 50;
                const V P=Plane.RotateVector(Rim(A,R));
                Stem(Band==0 ? Jade : Gold,P,Plane.RotateVector(Rim(B,R)),4);
                if (i%8==0 && Band==1) Shape(Oval,Sky,P,V(12,12,12));
            }
        }
        const V Axis=V(1,0,.63).GetSafeNormal();
        Stem(Slate,-Axis*47,Axis*37,19,true);
        Stem(Rush,-Axis*21,Axis*25,26,true);
        Stem(Gold,Axis*29,Axis*41,31,true);
        Stem(Sky,Axis*42,Axis*44,26,true);
        Stem(Gold,-Axis*52,-Axis*46,14,true);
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

void Reveal(USceneComponent* Component,bool Visible)
{
    if (Visible!=Component->IsVisible()) Component->SetVisibility(Visible,true);
}
} // namespace TideIndustry

FVector FIndustry::Site(int Level)
{
    switch (Level)
    {
        case 1: return FVector(-1110,-1790,0);
        case 2: return FVector(1580,1575,0);
        case 3: return FVector(1810,-1040,0);
        default: return FVector::ZeroVector;
    }
}

FVector FIndustry::Reeds(int Index)
{
    switch (Index)
    {
        case 0: return FVector(-1000,-890,0);
        case 1: return FVector(1155,895,0);
        case 2: return FVector(1320,-330,0);
        default: return FVector::ZeroVector;
    }
}

void FIndustry::Init(USceneComponent* Root, UMaterialInterface* BaseMaterial)
{
    using namespace TideIndustry;
    if (!Root || !BaseMaterial || Pack) return;
    FBench Bench;
    if (!Bench.Slat || !Bench.Pole || !Bench.Oval) return;
    for (int i=0;i<3;++i)
    {
        FStation& S=Stations[i];
        S.Rushes=Group(Root,Reeds(i));
        Bench.ReedBed(i);
        Bench.Attach(S.Rushes,BaseMaterial);

        const V P=Site(i+1);
        S.Works=Group(Root,P,(-P).Rotation());
        if (i==0) Bench.Tower();
        else if (i==1) Bench.Workshop();
        else Bench.Observatory();
        Bench.Attach(S.Works,BaseMaterial);

        S.Motion=Group(S.Works,Hub[i]);
        if (i==0) Bench.Chimes();
        else if (i==1) Bench.Wheel();
        else Bench.Orrery();
        Bench.Attach(S.Motion,BaseMaterial);
    }

    // The empty socket, delivered sheaf and tradition flag advance together
    // between projects. Only one rack is needed across the three locations.
    Rack=Group(Root,V::ZeroVector);
    Bench.Platform();
    Bench.Attach(Rack,BaseMaterial);
    Supply=Group(Rack,V(54,0,57));
    Bench.Sheaf();
    Bench.Attach(Supply,BaseMaterial);
    for (int i=0;i<3;++i)
    {
        Standard[i]=Group(Rack,Staff);
        Bench.Pennant(i);
        Bench.Attach(Standard[i],BaseMaterial);
    }
    Pack=Group(Root,V::ZeroVector);
    Bench.Saddle();
    Bench.Attach(Pack,BaseMaterial);
}

void FIndustry::Show(int Level, int Choice, int Delivered, const float* Cooldowns, bool Carrying,
                     FVector Carrier, float Heading, float Scale, float Time, bool Title)
{
    using namespace TideIndustry;
    if (!Pack) return;
    const bool Active=!Title && Level>=1 && Level<=3;
    const double Wind=FMath::Sin(Time*2.03)+.35*FMath::Cos(Time*4.59);
    for (int i=0;i<3;++i)
    {
        FStation& S=Stations[i];
        const bool Ripe=!Title && (!Cooldowns || Cooldowns[i]<=0.f);
        Reveal(S.Rushes,Ripe);
        if (Ripe)
        {
            const double Breeze=Wind+FMath::Sin(2.4*Time+i*1.7);
            S.Rushes->SetRelativeRotation(FRotator(1.5*Breeze,0,2.2*Breeze));
        }
        const bool Working=Active && i==Level-1;
        Reveal(S.Works,Working);
        if (!Working) continue;
        if (i==0)
            S.Motion->SetRelativeRotation(FRotator(9*Wind,0,5*FMath::Sin(3.1*Time)));
        else if (i==1)
            S.Motion->SetRelativeRotation(FRotator(0,0,Time*(Delivered ? 39. : 12.)));
        else
            S.Motion->SetRelativeRotation(FRotator(0,Time*(Delivered ? 26. : 9.),0));
    }
    Reveal(Rack,Active);
    if (Active)
    {
        const V P=Site(Level);
        if (!Rack->GetRelativeLocation().Equals(P))
            Rack->SetRelativeLocationAndRotation(P,(-P).Rotation());
        Reveal(Supply,Delivered>0);
        const int Flag=FMath::Clamp(Choice,0,2);
        for(int i=0;i<3;++i) Reveal(Standard[i],i==Flag);
        Standard[Flag]->SetRelativeLocationAndRotation(Staff-Up*(Delivered ? 0 : 52),
                                                       FRotator(0,11*Wind,4*Wind));
    }
    Reveal(Pack,Carrying && !Title);
    if (Carrying && !Title)
    {
        const FQuat Face=GroundMotion::Frame(Carrier,Heading);
        const V Offset(-9,0,75+.7*FMath::Sin(Time*4.1));
        Pack->SetWorldTransform(FTransform(Face,Carrier+Face.RotateVector(Offset*Scale),V(Scale)));
    }
}
