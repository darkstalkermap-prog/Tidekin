#include "Council.h"

#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Math/RotationMatrix.h"

// Improvements sit entirely on preexisting house roofs, within the huts'
// collision footprint. Local X points from the door toward the lagoon.
namespace TideCouncil
{
using V=FVector;
enum EColor { Wood, Linen, Copper, Fruit, Leaf, Jade, Sky, Light, Shadow };
const FColor Dyes[]={
    FColor(65,41,32),FColor(253,221,145),FColor(208,103,36),
    FColor(251,130,28),FColor(86,156,79),FColor(23,143,133),
    FColor(59,158,194),FColor(255,232,116),FColor(41,58,63)
};

USceneComponent* Child(USceneComponent* Parent)
{
    auto* Part=NewObject<USceneComponent>(Parent->GetOwner());
    Part->SetupAttachment(Parent);
    Part->SetMobility(EComponentMobility::Movable);
    Part->RegisterComponent();
    return Part;
}

struct FArt
{
    UMaterialInterface* Mat=nullptr;
    UStaticMesh* Rod=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
    UStaticMesh* Seed=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    UStaticMesh* Sheet=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    UMaterialInstanceDynamic* Tints[UE_ARRAY_COUNT(Dyes)]={};
    struct FSet
    {
        UStaticMesh* Form;
        EColor Dye;
        TArray<FTransform> Objects;
    };
    TArray<FSet> Batches;
    void Put(UStaticMesh* Shape,EColor Dye,V P,V Span,FQuat Q=FQuat::Identity)
    {
        FSet* Dest=Batches.FindByPredicate([&](const FSet& Row)
            { return Row.Form==Shape && Row.Dye==Dye; });
        if (!Dest) Dest=&Batches.Add_GetRef(FSet{Shape,Dye,{}});
        const auto Bounds=Shape->GetBounds();
        const V Scale=Span/(Bounds.BoxExtent*2.);
        Dest->Objects.Emplace(Q,P-Q.RotateVector(Bounds.Origin*Scale),Scale);
    }
    void Stake(V A,V B,EColor Dye,double Width)
    {
        Put(Rod,Dye,(A+B)*.5,V(Width,Width,(B-A).Size()+.3*Width),
            FRotationMatrix::MakeFromZ(B-A).ToQuat());
    }
    void Yard()
    {
        Put(Rod,Wood,{0,0,-10},{90,90,29});
        for (int I=0;I<5;++I)
            Put(Rod,I%2 ? Copper : Linen,{0,0,-19.+I*5.},{81.+I*3.,81.+I*3.,4.});
        Stake({0,0,2},{0,0,58},Wood,12);
    }
    void Orchard()
    {
        Yard();
        for (int I=0;I<6;++I)
        {
            const double A=UE_DOUBLE_PI*I/3.;
            const V Arm(FMath::Cos(A),FMath::Sin(A),0);
            const V Tip=Arm*38+V(0,0,51.+12.*(I%2));
            Stake({0,0,17},Tip,Wood,6);
            Put(Seed,I%2 ? Jade : Leaf,Tip,{47,41,44});
            Put(Seed,Fruit,Tip+Arm*12-V(0,0,20),V(23));
            Put(Seed,Linen,Tip+Arm*18-V(0,0,15),V(9));
        }
        Put(Seed,Leaf,{0,0,80},{69,75,50});
        Put(Seed,Fruit,{21,0,94},V(18));
    }
    void MillBase()
    {
        Yard();
        Stake({0,0,30},{0,0,77},Wood,16);
        Stake({0,0,64},{31,0,64},Wood,14);
    }
    void Rotor()
    {
        const V X(1,0,0);
        for (int I=0;I<6;++I)
        {
            const FQuat Rotation(X,I*UE_DOUBLE_PI/3.);
            Stake(V::ZeroVector,Rotation.RotateVector({0,0,55}),Copper,5);
            Put(Sheet,Linen,Rotation.RotateVector({0,7,36}),{4,13,38},Rotation);
            Put(Sheet,Copper,Rotation.RotateVector({0,7,43}),{5,14,7},Rotation);
        }
        Put(Seed,Light,{5,0,0},V(23));
    }
    void School()
    {
        Yard();
        const V Mid(0,0,62);
        Put(Seed,Sky,Mid,V(38));
        for (int Signum:{-1,1})
        {
            V Last=Mid;
            for (int I=0;I<=24;++I)
            {
                const double A=I*UE_DOUBLE_PI/12.;
                const V Next=Mid+V(30.*Signum*FMath::Sin(A),52.*FMath::Cos(A),38.*FMath::Sin(A));
                if (I) Stake(Last,Next,Signum>0 ? Linen : Sky,6);
                Last=Next;
            }
        }
        Put(Seed,Light,Mid+V(0,0,42),V(16));
    }
    void Staffed()
    {
        // Three bright lamps above the ramp distinguish the staffed roofs.
        for (int I=-1;I<=1;++I)
        {
            const V R(146.,I*59.,310.-I*I*10.);
            Stake(R-V(0,0,32),R,Wood,7);
            Put(Seed,Light,R+V(0,0,12),V(28));
            Put(Rod,Copper,R+V(0,0,24),{23,23,6});
        }
    }
    void Banners()
    {
        for (int Side:{-1,1})
        {
            const V P(20,Side*136.,412);
            Stake(P-V(0,0,135),P,Wood,6);
            Put(Seed,Light,P,V(13));
            for (int N=0;N<6;++N)
            {
                const V Q=P+V(4.*FMath::Sin(.8*N),Side*(6.+9.*N),-31.+2.*N);
                Put(Sheet,Jade,Q,{3,11,45.-5.*N});
                Put(Sheet,Linen,Q+V(0,0,14.-2.5*N),{4,11,6});
            }
        }
    }
    void Flush(USceneComponent* Parent)
    {
        for (const FSet& Row:Batches)
        {
            auto*& Color=Tints[Row.Dye];
            if (!Color)
            {
                Color=UMaterialInstanceDynamic::Create(Mat,Parent->GetOwner());
                Color->SetVectorParameterValue(TEXT("Tint"),FLinearColor::FromSRGBColor(Dyes[Row.Dye]));
            }
            auto* Batch=NewObject<UInstancedStaticMeshComponent>(Parent->GetOwner());
            Batch->SetMobility(EComponentMobility::Movable);
            Batch->SetupAttachment(Parent);
            Batch->SetStaticMesh(Row.Form);
            Batch->SetMaterial(0,Color);
            Batch->SetCanEverAffectNavigation(false);
            Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
            Batch->SetGenerateOverlapEvents(false);
            Batch->AddInstances(Row.Objects,false,false,false);
            Batch->RegisterComponent();
        }
        Batches.Reset();
    }
};
}

void FCouncilSites::Init(USceneComponent* Root,UMaterialInterface* Mat)
{
    if (!Root || !Mat || Roof[0]) return;
    TideCouncil::FArt Art;
    Art.Mat=Mat;
    if (!Art.Seed || !Art.Rod || !Art.Sheet) return;
    for (int I=0;I<FCouncil::Count;++I)
    {
        Roof[I]=TideCouncil::Child(Root);
        const FVector P=FCouncil::Cabin(I);
        Roof[I]->SetRelativeLocationAndRotation(P,(-P).Rotation());
        for (int J=0;J<3;++J)
        {
            auto* Item=TideCouncil::Child(Roof[I]);
            Sign[I][J]=Item;
            Item->SetRelativeLocation({96,0,352});
            if (J==0) Art.Orchard();
            if (J==1) Art.MillBase();
            if (J==2) Art.School();
            Art.Flush(Item);
            if (J==1)
            {
                Rotor[I]=TideCouncil::Child(Item);
                Rotor[I]->SetRelativeLocation({31,0,64});
                Art.Rotor();
                Art.Flush(Rotor[I]);
            }
        }
        Signal[I]=TideCouncil::Child(Roof[I]);
        Art.Staffed();
        Art.Flush(Signal[I]);
        Flags[I]=TideCouncil::Child(Roof[I]);
        Art.Banners();
        Art.Flush(Flags[I]);
        Roof[I]->SetVisibility(false,true);
    }
}

void FCouncilSites::Show(int32 Level,const FCouncil& Council,float HeightScale,float Time)
{
    if (!Roof[0]) return;
    const bool Fly=Level>0 && Council.Allied;
    for (int I=0;I<FCouncil::Count;++I)
    {
        const int Job=Level>0 ? Council.Sites[I] : 0;
        const bool Staffed=Job && (Council.Staff&(1<<I));
        const int Code=Job+(Staffed ? 4 : 0);
        if (Active[I]!=Code || Fly!=Treaty)
        {
            Active[I]=Code;
            Roof[I]->SetVisibility(Job!=0 || Fly);
            for (int J=0;J<3;++J) Sign[I][J]->SetVisibility(Job==J+1,true);
            Signal[I]->SetVisibility(Staffed,true);
            Flags[I]->SetVisibility(Fly,true);
        }
        if (!Job && !Fly) continue;
        Roof[I]->SetRelativeScale3D(FVector(1,1,FMath::Clamp(HeightScale,1.f,1.36f))*FCouncil::Size(I));
        if (Job==2)
            Rotor[I]->SetRelativeRotation(FRotator(0,0,Staffed ? FMath::Fmod(Time*59.+I*13.,360.) : 0.));
    }
    Treaty=Fly;
}

