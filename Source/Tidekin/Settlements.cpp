#include "Settlements.h"
#include "Lineage.h"

#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Math/RotationMatrix.h"

namespace TideWorks
{
using V = FVector;
const V Up(0,0,1);
constexpr double Tau = 2.0 * UE_DOUBLE_PI;
enum EShade { Bark, Reed, Flax, Ember, Verdigris, Slate, Pearl, Bronze, Blue, Daylight };
const FColor Swatch[] = {
    FColor(69,43,33), FColor(163,94,47), FColor(224,182,116), FColor(222,77,39),
    FColor(52,119,116), FColor(35,53,59), FColor(223,218,189), FColor(174,104,59),
    FColor(40,156,184), FColor(255,215,113)
};
const V Port(2450,0,0);
const V Library(3210,0,0);
const V WingOffset(-150,708,0);
struct FHouse { V Origin; double Size; EShade Trim; };
const FHouse Cabins[] = {
    {V(-2040,-1900,0),.94,Ember}, {V(-2790,-1040,0),1.1,Ember}, {V(-2760,-2210,0),.81,Ember},
    {V(1380,2350,0),1.13,Verdigris}, {V(2200,1550,0),.97,Verdigris}, {V(2030,2480,0),.87,Verdigris}
};
// The third coordinate stores tower height, with all foundations at ground level.
const V Towers[] = {V(-3490,-1760,630),V(-3940,980,535),V(-2220,3390,720),
                    V(178,3920,585),V(2700,2980,720)};
const V Mills[] = {
    V(-3010,-2860,506),V(-1280,-3850,679),V(-534,-3900,900),V(235,-4030,521),V(920,-3780,711),
    V(3670,2120,718),V(3900,1370,532),V(4060,-1160,759),V(3590,-1710,595)
};
V Wing(int Side)
{
    return Library+V(WingOffset.X,WingOffset.Y*Side,0);
}

struct FSite
{
    int32 Tier;
    V P;
    double Radius, Top;
};

// Construct once, even in headless automation where no render components exist.
const TArray<FSite>& Sites()
{
    static const TArray<FSite> All=[]()
    {
        TArray<FSite> Out;
        for (const auto& Hut:Cabins)
        {
            const V Inward=-Hut.Origin.GetSafeNormal2D();
            Out.Add({1,Hut.Origin,204*Hut.Size,496*Hut.Size});
            Out.Add({1,Hut.Origin+Inward*208*Hut.Size,76*Hut.Size,146*Hut.Size});
            Out.Add({1,Hut.Origin+Inward*291*Hut.Size,79*Hut.Size,88*Hut.Size});
        }
        for (const V& T:Towers) Out.Add({2,V(T.X,T.Y,0),184,T.Z+390});
        for (const V& M:Mills)
        {
            const V C(M.X,M.Y,0), Facing=-C.GetSafeNormal2D();
            Out.Add({3,C,262,M.Z*.76+264});
            for (int Side : {-1,1})
                Out.Add({3,C+Up.Cross(Facing)*Side*241-Facing*95,45,M.Z*1.35+65});
        }
        Out.Add({4,Port,209,600});
        Out.Add({4,Library,416,1230});
        for (int Side : {-1,1})
        {
            Out.Add({4,Wing(Side),168,800});
            Out.Add({4,FMath::Lerp(Library,Wing(Side),.61),87,240});
            Out.Add({4,FMath::Lerp(Library,Wing(Side),.75),87,240});
        }
        return Out;
    }();
    return All;
}

V Rim(double A,double Radius,double Height=0)
{
    return {FMath::Cos(A)*Radius,FMath::Sin(A)*Radius,Height};
}

struct FBatch
{
    UStaticMesh* Shape;
    EShade Shade;
    TArray<FTransform> Instances;
};

struct FDistrict
{
    UStaticMesh* Box = LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    UStaticMesh* Disc = LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
    UStaticMesh* Taper = LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cone.Cone"));
    UStaticMesh* Egg = LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    TArray<FBatch> Groups;
    TMap<int32,UMaterialInstanceDynamic*> Pigment;

    void Put(UStaticMesh* Shape,EShade Shade,V Center,V Span,FQuat Q=FQuat::Identity)
    {
        FBatch* Batch = Groups.FindByPredicate([&](const FBatch& B)
        { return B.Shape==Shape && B.Shade==Shade; });
        if (!Batch) Batch=&Groups.Add_GetRef(FBatch{Shape,Shade,{}});
        const FBoxSphereBounds B=Shape->GetBounds();
        const V S = Span/(B.BoxExtent*2);
        Batch->Instances.Emplace(Q,Center-Q.RotateVector(S*B.Origin),S);
    }

    void Spar(EShade Shade,V From,V To,double Width,bool bRound=false)
    {
        Put(bRound ? Disc : Box,Shade,(From+To)*.5,V(Width,Width,(To-From).Size()+.14*Width),
            FRotationMatrix::MakeFromZ(To-From).ToQuat());
    }

    void Disk(EShade Shade,V C,double Radius,double Thick)
    {
        Put(Disc,Shade,C,V(Radius*2,Radius*2,Thick));
    }

    // Crown rings double as ceremonial tidal gauges and mechanical gimbals.
    void Crown(V Center,double Radius,EShade Shade,double Width,V Right,V Top)
    {
        V Prev=Center+Right*Radius;
        for(int i=1;i<=24;++i)
        {
            double T=Tau*i/24;
            V P=Center+Radius*(Right*FMath::Cos(T)+Top*FMath::Sin(T));
            Spar(Shade,Prev,P,Width);
            Prev=P;
        }
    }

    void House(V Origin,double S,EShade Trim)
    {
        V Toward=-Origin.GetSafeNormal2D();
        V Side=Up.Cross(Toward);
        auto P=[&](double A,double R,double Z)
        {return Origin+S*(Toward*(R*FMath::Cos(A))+Side*(R*FMath::Sin(A))+Up*Z);};
        // Open stilt house with basket weave, lashings and a sheltered entry.
        Disk(Bark,P(0,0,121),198*S,16*S);
        Disk(Flax,P(0,0,132),193*S,6*S);
        for(int i=0;i<12;++i)
        {
            double A=Tau*(i+.5)/12;
            V Outer=P(A,160,-13), Joint=P(A,144,126),Top=P(A,157,270);
            Spar(Bark,Outer,Top,13*S,true);
            Spar(Bark,Joint,P(A+Tau/12,160,18),7*S);
            Disk(Flax,Joint,12*S,11*S);
            if(i==11) continue;
            double B=A+Tau/12;
            for(int j=0;j<11;++j)
            {
                double H=149+10*j;
                double Ripple=((j+i)%2==0 ? 5 : -5);
                double R=143+.070*(H-123);
                EShade Strand=(j==9 || j==2) ? Trim : j%3==0 ? Flax : Reed;
                Spar(Strand,P(A,R+Ripple,H),P(B,R-Ripple,H),8*S);
            }
        }
        // Numerous overhanging conical reed layers form an asymmetrical finial.
        Put(Taper,Reed,P(0,0,327),V(435,435,155)*S);
        for(int i=0;i<5;++i)
        {
            double R=213-32*i;
            Disk(i==1 ? Trim : Flax,P(0,0,253+i*23),R*S,8*S);
        }
        for(int i=0;i<18;i++)
        {
            double A=Tau*i/18;
            Spar(Bark,P(A,216,244),P(A,15,402),5*S);
        }
        Spar(Bark,P(0,0,383),P(PI,44,481),10*S);
        Spar(Trim,P(0,0,412),P(PI,80,458),13*S);
        Put(Egg,Flax,P(PI,42,477),V(22,22,37)*S);
        // Open ramp faces the water, leaving spawning and gathering points clear.
        for(int i=0;i<8;++i)
        {
            V Plank=P(0,202+16*i,128-14*i);
            Spar(Reed,Plank-Side*59*S,Plank+Side*59*S,15*S);
        }
        for(int Sign : {-1,1})
            Spar(Bark,P(0,198,117)+Sign*48*S*Side,P(0,345,0)+Sign*48*S*Side,11*S);
    }

    void Camp()
    {
        for (const auto& Hut:Cabins) House(Hut.Origin,Hut.Size,Hut.Trim);
    }

    void Beacon(V O,double Height)
    {
        for(int i=0;i<5;++i)
        {
            double A=i*Tau/5;
            Spar(Bark,O+Rim(A,171,-8),O+Rim(A,51,Height),23,true);
            for(int h=0;h<3;h++)
            {
                Spar(Bronze,O+Rim(A,171-40*h,Height*h/3),
                    O+Rim(A+Tau/5,131-40*h,Height*(h+1)/3),10);
            }
        }
        V C=O+Up*Height;
        Disk(Bark,C,167,24);
        Disk(Verdigris,C+Up*16,182,11);
        Disk(Bronze,C+Up*73,67,110);
        Disk(Daylight,C+Up*90,71,47);
        Put(Taper,Verdigris,C+Up*185,V(357,357,129));
        Spar(Bronze,C,C+Up*358,12,true);
        V Bell=C+Up*309;
        Crown(Bell,72,Flax,10,Up.Cross(O.GetSafeNormal2D()),Up);
        Put(Egg,Ember,Bell,V(46,46,75));
    }

    void Tides()
    {
        for(int i=0;i<static_cast<int>(UE_ARRAY_COUNT(Towers));++i)
        {
            V Pole=Towers[i];
            Beacon(V(Pole.X,Pole.Y,0),Pole.Z);
            if(i==0) continue;
            for(int d : {20,81})
            {
                V Prev=Towers[i-1]+Up*d;
                for(int n=1;n<=18;n++)
                {
                    double U=n/18.;
                    V Next=Towers[i-1]*(1-U)+Pole*U+Up*(d-680*U*(1-U));
                    Spar(Slate,Prev,Next,4);
                    if(n%3==0 && n<18 && d==20)
                    {
                        Spar(Bark,Next,Next-Up*45,4);
                        Put(Egg,Daylight,Next-Up*62,V(26,26,42));
                    }
                    Prev=Next;
                }
            }
        }
    }


    void Foundry(V O,double H)
    {
        V Dir=-O.GetSafeNormal2D(), Right=Up.Cross(Dir);
        // Stacked roof gardens around a copper drum and a central distillation spire.
        Disk(Slate,O+Up*(H*.38),223,.76*H);
        int Floors=FMath::Clamp(FMath::FloorToInt(H/160.),2,5);
        for(int i=0;i<Floors;i++)
        {
            V C=O+Up*(H*.76*(i+.58)/Floors);
            Disk(i%2 ? Verdigris : Bronze,C-Up*33,238,23);
            Disk(Blue,C+Up*3,227,39);
            Disk(Flax,C+Up*29,238,10);
        }
        for(int j=0;j<14;j++)
        {
            double A=j*Tau/14;
            Spar(Bronze,O+Rim(A,249,0),O+Rim(A,221,.76*H),19);
        }
        V Top=O+Up*H*.76;
        Disk(Pearl,Top,263,21);
        Put(Egg,Verdigris,Top+Up*8,V(445,445,157));
        Disk(Bronze,Top+Up*99,68,111);
        Put(Taper,Slate,Top+Up*197,V(262,262,125));
        for(int J : {-1,1})
        {
            V P=O+Right*J*241-Dir*95;
            V Q=P+Up*(H*(J==-1 ? 1.08 : 1.35));
            Spar(Slate,P,Q,64,true);
            Spar(Bronze,Q,Q+Up*62,87,true);
            for(int R=1;R<7;++R)
                Disk(Ember,P+(Q-P)*R/7.,42,12);
            Spar(Bronze,Q+Up*24,Q+Up*24-Right*J*178,35,true);
        }
        // The familiar house opening grows into a public workshop bay.
        V Door=O+Dir*222;
        Put(Box,Bark,Door+Up*97,V(30,154,214),Dir.Rotation().Quaternion());
        for(int J : {-1,1})
            Spar(Pearl,Door+Right*J*83,Door+Up*206+Right*J*83,17);
        Spar(Flax,Door+Up*207-Right*94,Door+Up*207+Right*94,28);
    }

    void Districts()
    {
        for(const V& M:Mills) Foundry(V(M.X,M.Y,0),M.Z);
    }

    void Observatory()
    {
        Disk(Slate,Port+Up*10,209,32);
        Disk(Pearl,Port+Up*32,194,14);
        Disk(Verdigris,Port+Up*47,124,18);
        for(int i=0;i<12;++i)
        {
            double A=i*Tau/12;
            Spar(Ember,Port+Rim(A,141,42),Port+Rim(A,185,42),10);
        }
        V O=Library;
        Disk(Slate,O+Up*199,333,425);
        Disk(Bronze,O+Up*430,392,66);
        Disk(Blue,O+Up*281,348,128);
        Put(Egg,Pearl,O+Up*441,V(716,716,464));
        for(int i=0;i<20;++i)
        {
            double A=Tau*i/20;
            Spar(Bronze,O+Rim(A,410,0),O+Rim(A,333,454),23);
            Spar(Slate,O+Rim(A,378,468),O+Rim(A,211,646),16);
        }
        // Armillary above the library at the base of the observatory.
        V Center=O+Up*930;
        Crown(Center,287,Bronze,28,V(0,1,0),Up);
        Crown(Center,229,Verdigris,24,V(0,1,0),V(.71,0,.71));
        Crown(Center,159,Pearl,15,V(0,.79,.61),V(.76,.395,-.512));
        Put(Egg,Daylight,Center,V(147));
        for(int S : {-1,1})
        {
            V Wing=TideWorks::Wing(S);
            Disk(Slate,Wing+Up*175,118,374);
            Disk(Blue,Wing+Up*323,124,54);
            Disk(Bronze,Wing+Up*385,162,42);
            Spar(Pearl,Wing+Up*135,O+Up*179,118,true);
            Spar(Bronze,Wing+Up*373,Wing+Up*589,59,true);
            const V Axis=V(-.64,S*.24,.73).GetSafeNormal();
            FQuat Normal=FRotationMatrix::MakeFromZ(Axis).ToQuat();
            V Radar=Wing+Up*592;
            Put(Egg,Verdigris,Radar,V(355,355,69),Normal);
            Put(Disc,Pearl,Radar+Axis*22,V(325,325,25),Normal);
            Spar(Slate,Radar,Radar+Axis*189,14,true);
            Put(Egg,Bronze,Radar+Axis*187,V(33));
            for (int i=0;i<8;++i)
                Spar(Bronze,Radar+Normal.RotateVector(Rim(i*Tau/8,160,33)),Radar+Axis*160,5);
        }
    }

    void Vessel()
    {
        // The survey craft is local to the port. Its fins echo Reedrunner fronds.
        Disk(Pearl,Up*261,62,335);
        Put(Taper,Verdigris,Up*507,V(124,124,171));
        Disk(Bronze,Up*420,68,18);
        Disk(Blue,Up*382,63,39);
        Disk(Ember,Up*210,65,62);
        Disk(Slate,Up*88,74,56);
        for(int i=0;i<5;++i)
        {
            double A=Tau*i/5;
            V Point=Rim(A,77,120);
            Put(Egg,Verdigris,Point+Up*68,V(46,46,244));
            Spar(Bronze,Point-Up*52,Point+Rim(A,57,61),20);
            Spar(Ember,Point+Rim(A,57,61),Point+Up*130,18);
            Disk(Slate,Point-Up*49,29,37);
            Spar(Bronze,Rim(A,61,243),Rim(A,61,350),9);
        }
    }

    void Jet()
    {
        // Inverted tapered plumes attached below the bells.
        for(int i=0;i<5;++i)
        {
            V P=Rim(i*Tau/5,77,-119);
            Put(Taper,Ember,P,V(51,51,260),FQuat(V(1,0,0),UE_DOUBLE_PI));
            Put(Egg,Daylight,P+Up*97,V(33,33,157));
        }
        Put(Taper,Daylight,V(0,0,-211),V(120,120,459),FQuat(V(1,0,0),UE_DOUBLE_PI));
    }

    void Register(USceneComponent* Parent,UMaterialInterface* Mat,bool bJet)
    {
        for(const auto& Batch:Groups)
        {
            auto*& Dynamic=Pigment.FindOrAdd(static_cast<int32>(Batch.Shade));
            if (!Dynamic)
            {
                Dynamic=UMaterialInstanceDynamic::Create(Mat,Parent->GetOwner());
                Dynamic->SetVectorParameterValue(TEXT("Tint"),FLinearColor::FromSRGBColor(Swatch[Batch.Shade]));
            }
            auto* Inst=NewObject<UInstancedStaticMeshComponent>(Parent->GetOwner());
            Inst->SetupAttachment(Parent);
            Inst->SetMobility(EComponentMobility::Movable);
            Inst->SetStaticMesh(Batch.Shape);
            Inst->SetMaterial(0,Dynamic);
            Inst->SetCanEverAffectNavigation(false);
            Inst->SetGenerateOverlapEvents(false);
            Inst->SetCollisionEnabled(ECollisionEnabled::NoCollision);
            Inst->SetCastShadow(!bJet);
            Inst->SetVisibility(false);
            Inst->AddInstances(Batch.Instances,false,false,false);
            Inst->RegisterComponent();
        }
        Groups.Reset();
    }
};
} // namespace TideWorks

void FSettlement::Init(USceneComponent* Root, UMaterialInterface* BaseMaterial)
{
    if (!ensure(Root && BaseMaterial) || Layers[0]) return;
    TideWorks::FDistrict Town;
    for (int32 i=0;i<6;i++)
    {
        auto* Group=NewObject<USceneComponent>(Root->GetOwner());
        Layers[i]=Group;
        Group->SetupAttachment(Root);
        Group->SetMobility(EComponentMobility::Movable);
        Group->SetVisibility(false);
        Group->RegisterComponent();
        switch(i)
        {
        case 0: Town.Camp(); break;
        case 1: Town.Tides(); break;
        case 2: Town.Districts(); break;
        case 3: Town.Observatory(); break;
        case 4: Town.Vessel(); break;
        case 5: Town.Jet(); break;
        }
        Town.Register(Group,BaseMaterial,i==5);
    }
}

void FSettlement::Show(int32 Level,float Flight,float Time,float HeightScale)
{
    if (!Layers[0]) return;
    if (LastLevel!=Level)
    {
        LastLevel=Level;
        for(int i=0;i<4;++i) Layers[i]->SetVisibility(i<Level,true);
    }
    ShelterHeight=FMath::Clamp(HeightScale,1.f,1.36f);
    Layers[0]->SetRelativeScale3D(FVector(1,1,ShelterHeight));
    const bool Flying=Level>=4 && Flight<15;
    const bool Burning=Flying && Flight>0;
    if (bVehicle!=Flying) { Layers[4]->SetVisibility(Flying,true); bVehicle=Flying; }
    if (bBurn!=Burning) { Layers[5]->SetVisibility(Burning,true); bBurn=Burning; }
    if (!Flying) return;
    const double Seconds=FMath::Max(0.f,Flight);
    const double Z=30000.0*FMath::Square(Seconds/15.);
    const FRotator Angle(0,Seconds*17,0);
    const FVector Pos=TideWorks::Port+FVector(0,0,Z);
    Layers[4]->SetRelativeLocationAndRotation(Pos,Angle);
    if (Burning)
    {
        Layers[5]->SetRelativeLocationAndRotation(Pos+FVector(0,0,55),Angle);
        Layers[5]->SetRelativeScale3D(FVector(1,1,.78+.25*FMath::Sin(Time*46)));
    }
}


FVector FSettlement::Resolve(int32 Level,FVector Position,float Radius) const
{
    if (Level<=0) return Position;
    constexpr double Limit=FLineage::Radius;
    const double Clearance=FMath::Max(0.f,Radius);
    const auto& Sites=TideWorks::Sites();
    const FVector Start=FVector(Position.X,Position.Y,0).GetClampedToMaxSize(Limit);
    auto Open=[&](const FVector& Point)
    {
        if (Point.SizeSquared()>Limit*Limit+.001) return false;
        for (const auto& Site:Sites)
        {
            if (Site.Tier>Level) break;
            if ((Site.P-Point).SizeSquared()+.001<FMath::Square(Site.Radius+Clearance)) return false;
        }
        return true;
    };
    if (Open(Start)) return Start+FVector(0,0,Position.Z);

    // The closest open point is either a normal projection or an intersection
    // of two boundaries. Checking both avoids repeated pushes into the other
    // building at a doorway, or beyond the play disk at the outer foundries.
    FVector Nearest=FVector::ZeroVector;
    double Best=Start.SizeSquared();
    auto Consider=[&](FVector Candidate)
    {
        const double D=(Candidate-Start).SizeSquared();
        if (D<Best && Open(Candidate)) { Nearest=Candidate; Best=D; }
    };
    for (const auto& Site:Sites)
    {
        if (Site.Tier>Level) break;
        const double R=Site.Radius+Clearance;
        const FVector Delta=Start-Site.P;
        if (Delta.SizeSquared()>=R*R) continue;
        const FVector Normal=Delta.IsNearlyZero() ? -Site.P.GetSafeNormal2D() : Delta.GetSafeNormal2D();
        Consider(Site.P+Normal*R);
        // A clear normal projection from a containing disk is already optimal.
        if (Best<=FMath::Square(R-Delta.Size())+.001) break;
        auto Crossings=[&](FVector Center,double OtherRadius)
        {
            const FVector Axis=Center-Site.P;
            const double D2=Axis.SizeSquared();
            if (D2<.001 || D2>FMath::Square(R+OtherRadius) || D2<FMath::Square(R-OtherRadius)) return;
            const double D=FMath::Sqrt(D2);
            const double Along=(R*R-OtherRadius*OtherRadius+D2)/(2*D);
            const FVector Mid=Site.P+Axis*(Along/D);
            const FVector Wing=FVector(-Axis.Y,Axis.X,0)*(FMath::Sqrt(FMath::Max(0.,R*R-Along*Along))/D);
            Consider(Mid+Wing);
            Consider(Mid-Wing);
        };
        Crossings(FVector::ZeroVector,Limit);
        for (const auto& Other:Sites)
        {
            if (Other.Tier>Level) break;
            Crossings(Other.P,Other.Radius+Clearance);
        }
    }
    return Nearest+FVector(0,0,Position.Z);
}

FVector FSettlement::Camera(int32 Level,FVector Target,FVector Eye) const
{
    if (Level<=0) return Eye;
    // Sweep a small camera lens against finite cylinders. Unlike a point check
    // at Eye, this also catches narrow walls in the middle of the orbit arm.
    const FVector D=Eye-Target;
    const double A=D.SizeSquared2D();
    constexpr double Lens=13.;
    double End=1.;
    for (const auto& Site:TideWorks::Sites())
    {
        if (Site.Tier>Level) break;
        const double Ceiling=Site.Top*(Site.Tier==1 ? ShelterHeight : 1.)+Lens;
        const double Offset=Target.Z-Ceiling;
        if (Offset>0 && Eye.Z>Ceiling) continue;
        double Enter=0, Exit=End;
        if (Offset>0) Enter=-Offset/D.Z;
        else if (Eye.Z>Ceiling) Exit=FMath::Min(Exit,-Offset/D.Z);
        const FVector Q=Target-Site.P;
        const double C=Q.SizeSquared2D()-FMath::Square(Site.Radius+Lens);
        if (A>.001)
        {
            const double B=Q.X*D.X+Q.Y*D.Y;
            const double Disc=B*B-A*C;
            if (Disc<=0) continue;
            const double Root=FMath::Sqrt(Disc);
            Enter=FMath::Max(Enter,(-B-Root)/A);
            Exit=FMath::Min(Exit,(-B+Root)/A);
        }
        else if (C>0) continue;
        // A lagged target can briefly lie inside a wall after a family switch.
        // Let the arm leave it, rather than collapsing the camera to zero.
        if (Enter<Exit && Enter>0) End=Enter;
    }
    return Target+D*End;
}

