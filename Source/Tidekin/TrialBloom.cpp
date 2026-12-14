#include "TrialBloom.h"
#include "Lineage.h"
#include "Terrain.h"
#include "TidalWater.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Misc/App.h"

void FTrialBloom::Init(USceneComponent* Root, UMaterialInterface* Mat)
{
    if (!FApp::CanEverRender() || !Root || !Mat || Parts[Stem].Mesh) return;
    auto* Seed=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Sphere.Sphere"));
    if (!ensure(Seed)) return;
    // M_Wild uses its tint for both pigment and ambient emission.
    const FLinearColor Palette[Layers]={
        {.012f,.095f,.112f}, {.028f,.54f,.46f},
        {1.32f,.255f,.014f}, {4.9f,2.6f,.30f}
    };
    for (int I=0; I<Layers; ++I)
    {
        auto& Part=Parts[I];
        Part.Poses.Reserve(64);
        auto* Mesh=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        Mesh->SetupAttachment(Root);
        Mesh->SetMobility(EComponentMobility::Movable);
        Mesh->SetStaticMesh(Seed);
        Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Mesh->SetGenerateOverlapEvents(false);
        Mesh->SetCanEverAffectNavigation(false);
        Mesh->SetCastShadow(false);
        Mesh->SetVisibleInRayTracing(false);
        Mesh->SetAffectDistanceFieldLighting(false);
        Mesh->SetReceivesDecals(false);
        Mesh->SetVisibility(false);
        auto* Dye=UMaterialInstanceDynamic::Create(Mat,Mesh);
        Dye->SetVectorParameterValue(TEXT("Tint"),Palette[I]);
        Mesh->SetMaterial(0,Dye);
        Mesh->RegisterComponent();
        Part.Mesh=Mesh;
    }
}

void FTrialBloom::FLayer::Place(FVector A, FVector B, double Width, double Depth)
{
    const FVector Axis=B-A;
    Poses.Emplace(Axis.Rotation(),(A+B)*.5,FVector(Axis.Size(),Width,Depth)*.01);
}

void FTrialBloom::FLayer::Draw()
{
    // Every course uses the same number of petals, pollen grains and leaves.
    if (!Mesh->GetInstanceCount()) Mesh->AddInstances(Poses,false,false,false);
    else Mesh->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
    Poses.Reset();
}

void FTrialBloom::Update(bool Visible, FVector Center, float Radius, float Time, int Course)
{
    if (!Parts[Stem].Mesh) return;
    Visible=Visible && (Course==0 || Course==2) && Radius>0;
    if (!Visible)
    {
        if (Shown) for (auto& Part:Parts) Part.Mesh->SetVisibility(false);
        Shown=false;
        return;
    }
    if (Shown && LastCenter==Center && LastTime==Time && LastRadius==Radius && LastCourse==Course) return;
    LastTime=Time;
    LastCenter=Center;
    LastRadius=Radius;
    LastCourse=Course;
    const double Clock=Time;
    const float Tide=FLineage::TideAt(Time);
    const auto Ground=[Tide](FVector P)
    {
        P.Z=FMath::Max(Terrain::Height(P),double(FTidalWater::SurfaceHeight(P,Tide)));
        return P;
    };

    // Both courses approach from the west. Leave the centre line open for the
    // runner and camera, and keep the two smaller fans below the fruit marker.
    const double Size=Course==0 ? 1. : .57;
    for (int Side:{-1,1})
    {
        const FVector In(0,-Side,0), Up=FVector::UpVector;
        const FVector Base=Ground(Center-In*(Radius+21.*Size));
        const double Sway=FMath::Sin(Clock*1.69+.83*Side);
        const auto Place=[&](int Color,FVector A,FVector B,double W,double D)
        {
            Parts[Color].Place(Base+A*Size,Base+B*Size,W*Size,D*Size);
        };
        // A curved reed carrying a fan of saffron petals. The two sides nod at
        // different rates and the outer petals trail the motion of the stem.
        const FVector Bend=Up*79.-In*19.+FVector(3.*Sway,0,0);
        const FVector Heart=Up*(138.+3.*Sway)+In*(6.+6.*Sway)+FVector(8.*Sway,0,0);
        Place(Stem,-Up*10.,Bend*1.19,12,12);
        Place(Stem,Bend*.78,Heart+(Heart-Bend)*.24,9,9);
        for (int I=0; I<9; ++I)
        {
            const double A=2.39996*I;
            const FVector Out(FMath::Cos(A),FMath::Sin(A),0);
            const double Rise=22.+8.*I+Sway*2.;
            Place(I%2 ? Stem : Leaf,-Up*5.,Out*(74.-4.*I)+Up*Rise,27.-I,9.);
        }
        for (int I=-3; I<=3; ++I)
        {
            const double Arc=I*.39+.24+.09*FMath::Sin(Clock*1.64+.43*I+Side);
            const FVector Fan=Up*FMath::Cos(Arc)+In*FMath::Sin(Arc);
            const double Span=104.-5.2*I*I;
            Place(Amber,Heart-Fan*9.,Heart+Fan*Span,21.,25.);
            Place(Nectar,Heart+Fan*7.,Heart+Fan*(Span*.77)-FVector(10,0,0),13.,12.);
        }
        Place(Stem,Heart-Up*20.,Heart+Up*20.,39.,39.);
        Place(Nectar,Heart+FVector(-16,0,-13),Heart+FVector(-16,0,13),25.,19.);

        // Wind carries pairs of folded petals up each side. Taper at the ends
        // of the flight so the loop never makes a visible jump.
        for (int I=0; I<7; ++I)
        {
            const double U=FMath::Frac(Clock*.29+I/7.+.1*Side+.2);
            const double Phase=I*2.4+Clock*2.7;
            const double Scale=.04+FMath::Sin(U*UE_DOUBLE_PI);
            const FVector P=Up*(115.+166.*U)+In*(90.*U+42.*FMath::Sin(Phase))+
                FVector(54.*FMath::Cos(Phase),0,0);
            const double Beat=.46+.41*FMath::Sin(Clock*8.+I);
            for (int Wing:{-1,1})
                Place(Wing<0 ? Nectar : Amber,P,P+Scale*(In*(13.*Wing)+Up*(14.*Beat)),6.*Scale,3.*Scale);
        }
    }

    // Floating pollen reveals the exact reach of the target, even on water.
    for (int I=0; I<32; ++I)
    {
        const double A=UE_TWO_PI*I/32.+.16*Clock;
        const double Pulse=.5+.5*FMath::Cos(3.*A-Clock*2.4);
        const FVector Out(FMath::Cos(A),FMath::Sin(A),0);
        const FVector Tangent(-Out.Y,Out.X,0);
        const FVector P=Ground(Center+Out*Radius)+FVector(0,0,19.+17.*Pulse);
        const double L=(.013+.019*Pulse)*Radius;
        Parts[I%2 ? Nectar : Amber].Place(P-Tangent*L,P+Tangent*L+FVector(0,0,4.),5.+3.*Pulse,5.);
    }
    for (auto& Part:Parts)
    {
        Part.Draw();
        if (!Shown) Part.Mesh->SetVisibility(true);
    }
    Shown=true;
}
