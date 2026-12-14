#include "ReefLife.h"
#include "ReefFloor.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Engine/World.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace UndertowLife
{
using V=FVector3f;
using C=FLinearColor;
const C Navy(FColor(14,30,49)), Dark(FColor(3,12,26)), Blue(FColor(20,82,124));
const C Cream(FColor(255,239,187)), Sun(FColor(255,185,44)), Mango(FColor(255,115,13));
const C Fire(FColor(209,45,18)), Lagoon(FColor(28,158,164)), Mint(FColor(93,242,223));
const C Violet(FColor(135,65,145)), Rose(FColor(255,124,132)), Ice(FColor(184,245,254));
const FVector Basin(0,0,65000);

struct FForm
{
    FMeshDescription Data;
    FStaticMeshAttributes Skin{Data};
    FPolygonGroupID Pattern,Light;
    const FName Pigment=TEXT("ReefSkin"), Glow=TEXT("Photophores");

    FForm()
    {
        Skin.Register();
        Skin.GetVertexInstanceUVs().SetNumChannels(1);
        Pattern=Data.CreatePolygonGroup();
        Skin.GetPolygonGroupMaterialSlotNames()[Pattern]=Pigment;
    }

    // Tangents follow each ring. The contours may change axis between the
    // shoulder, a vertical tail and a hanging arm of the bell.
    template<class Surface,class Color>
    void Loft(int Length,int Sides,Surface Point,Color Paint,bool Radiant=false)
    {
        if (Radiant && Light.GetValue()==INDEX_NONE)
        {
            Light=Data.CreatePolygonGroup();
            Skin.GetPolygonGroupMaterialSlotNames()[Light]=Glow;
        }
        const auto Group=Radiant ? Light : Pattern;
        TArray<FVertexInstanceID,TInlineAllocator<32>> Now,Last;
        for (int I=0;I<=Length;++I)
        {
            const float T=float(I)/Length;
            for (int J=0;J<Sides;++J)
            {
                const float A=-UE_TWO_PI*J/Sides;
                const V P=Point(T,A);
                const V Around=Point(T,A+.015f)-Point(T,A-.015f);
                const V Along=Point(FMath::Min(1.f,T+.004f),A)-Point(FMath::Max(0.f,T-.004f),A);
                const V N=V::CrossProduct(Around,Along).GetSafeNormal(1.e-16f,V(0,0,1));
                const auto Vertex=Data.CreateVertex();
                const auto Corner=Data.CreateVertexInstance(Vertex);
                Skin.GetVertexPositions()[Vertex]=P;
                Skin.GetVertexInstanceNormals()[Corner]=N;
                Skin.GetVertexInstanceTangents()[Corner]=V::CrossProduct(FMath::Abs(N.Z)>.92f?V(0,1,0):V(0,0,1),N).GetSafeNormal();
                Skin.GetVertexInstanceBinormalSigns()[Corner]=1.f;
                Skin.GetVertexInstanceUVs().Set(Corner,0,FVector2f(T,float(J)/Sides));
                const C Dye=Paint(T,A,P);
                Skin.GetVertexInstanceColors()[Corner]=FVector4f(Dye.R,Dye.G,Dye.B,1);
                Now.Add(Corner);
            }
            if (I>0) for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                const FVertexInstanceID A[]={Last[J],Last[K],Now[K]};
                const FVertexInstanceID B[]={Last[J],Now[K],Now[J]};
                Data.CreateTriangle(Group,A);
                Data.CreateTriangle(Group,B);
            }
            Swap(Last,Now);
            Now.Reset();
        }
    }

    void Spot(V Center,V Radius,C Tone,bool Radiant=false,int Segments=8)
    {
        Loft(4,Segments,[=](float T,float A)
        {
            const float H=3.13f*(T-.5f), W=FMath::Cos(H);
            return Center+Radius*V(FMath::Sin(H),W*FMath::Cos(A),W*FMath::Sin(A));
        },[Tone](float,float,V){return Tone;},Radiant);
    }

    UStaticMesh* Build(UMaterialInterface* Surface,UMaterialInterface* Shine)
    {
        auto* Mesh=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        Mesh->GetStaticMaterials().Emplace_GetRef(Surface,Pigment).UVChannelData=FMeshUVChannelInfo(32.f);
        if (Light.GetValue()!=INDEX_NONE) Mesh->GetStaticMaterials().Emplace_GetRef(Shine,Glow).UVChannelData=FMeshUVChannelInfo(32.f);
        UStaticMesh::FBuildMeshDescriptionsParams Settings;
        Settings.bFastBuild=true;
        Settings.bCommitMeshDescription=false;
        Settings.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Mesh->BuildFromMeshDescriptions(LODs,Settings) ? Mesh : nullptr;
    }
};

V Body(float T,float A,bool Deep)
{
    const float Arc=FMath::Sqrt(FMath::Max(.00045f,1.f-FMath::Square(T*2-1)));
    const float Shoulder=.27f+.73f*FMath::SmoothStep(.03f,.61f,T);
    const float Tail=1.f-FMath::SmoothStep(.02f,.37f,T);
    const float W=Tail*1.83f+Arc*Shoulder*(Deep ? 7.2f : 6.3f);
    const float H=Tail*2.63f+Arc*Shoulder*(Deep ? 16.9f : 10.7f);
    return V(-22+46*T,W*FMath::Cos(A),H*FMath::Sin(A)+1.1f*FMath::Sin(3.8f*T));
}

void FishBody(FForm& Shape,bool Deep)
{
    // A dinner-plate-shaped grazer with a trailing dorsal pennant and a
    // narrower open-water species with a luminous row of flank spots.
    Shape.Loft(32,24,[Deep](float T,float A){return Body(T,A,Deep);},
        [Deep](float T,float A,V P)
    {
        const float Height=FMath::Sin(A);
        const float Arc=T+.093f*Height*Height;
        if (T<.12f) return Deep ? Fire : Sun;
        if (Height<-.74f) return Cream;
        if (Deep)
        {
            if (Height>.89f) return Mango;
            if (FMath::Abs(Arc-.343f)<.056f || FMath::Abs(Arc-.68f)<.064f) return Navy;
            if (FMath::Abs(Arc-.43f)<.047f || FMath::Abs(Arc-.764f)<.041f) return Cream;
            if (T>.82f && P.Z<.5f) return Mango;
            return FMath::Lerp(Fire,Sun,.48f+.44f*Height);
        }
        if (Height>.78f) return Lagoon;
        if (Height>.24f) return Blue;
        if (Height>.042f) return Mint;
        if (Height>-.21f) return Navy;
        return Height>-.4f ? Sun : Mango;
    });
    for (int Side:{-1,1})
    {
        const float Sign=float(Side);
        // Raised gold irises under the brow and a small reflective catchlight.
        const V Eye=Body(.783f,Sign>0 ? .24f : UE_PI-.24f,Deep);
        Shape.Spot(Eye,V(3.05f,1.57f,3.02f),Navy,false,12);
        Shape.Spot(Eye+V(.18f,.79f*Sign,0),V(2.44f,1.45f,2.48f),Sun,false,12);
        Shape.Spot(Eye+V(.48f,1.69f*Sign,.08f),V(1.65f,.9f,1.84f),Dark,false,12);
        Shape.Spot(Eye+V(1.1f,2.47f*Sign,.81f),V(.53f),Cream,true);
        for (int I=0;I<5;++I)
        {
            const float T=.25f+.074f*I;
            const float A=.45f+.09f*FMath::Sin(1.7f*I);
            const V P=Body(T,Side>0 ? A : UE_PI-A,Deep);
            Shape.Spot(P,V(.79f,.48f,.73f),Cream,I%2==0,6);
        }
        // Median fins share the slope of the dorsal and ventral margins.
        Shape.Loft(14,8,[Sign,Deep](float T,float A)
        {
            const V Base=Body(.195f+.566f*T,Sign*UE_HALF_PI,Deep);
            const float R=.07f+FMath::Sin(T*UE_PI);
            const float Span=R*(Sign<0 ? 3.6f : Deep ? 9.1f : 5.3f);
            const float Y=R*FMath::Cos(A);
            return Base+V(-Span*(1.09f+.78f*Sign*FMath::Sin(A)),Y,Sign*(Span*.55f-1.4f)+Span*FMath::Sin(A));
        },[Sign,Deep](float T,float A,V)
        {
            if (FMath::Sin(A)*Sign>.82f) return Deep ? Cream : Sun;
            return FMath::Cos(T*49.f)>.45f ? Navy : Deep ? Mango : Lagoon;
        });
    }
    Shape.Spot(V(23.1f,0,-.9f),V(1.3f,1.85f,.67f),Deep ? Fire : Navy);
}

void Tail(FForm& Shape)
{
    // The trailing edge forks into two long, fine lobes.
    Shape.Loft(24,10,[](float T,float A)
    {
        const float S=2*T-1, U=FMath::Abs(S);
        const float R=.13f+FMath::Sqrt(1.f-U);
        const float X=-4.2f-11.7f*U;
        return V(X+(7.6f-3.32f*U)*R*FMath::Cos(A),1.17f*R*FMath::Sin(A),S*13.7f);
    },[](float T,float A,V)
    {
        if (FMath::Abs(2*T-1)>.88f) return Cream;
        if (FMath::Cos(A)<-.69f) return Navy;
        return FMath::Sin(T*51.f)>.32f ? Mango : Sun;
    });
}

void Fin(FForm& Shape)
{
    Shape.Loft(10,8,[](float T,float A)
    {
        const float R=.08f+FMath::Sin(T*UE_PI);
        return V(-13*T+R*3.8f*FMath::Cos(A),10.6f*T,-R*.69f*FMath::Sin(A));
    },[](float T,float A,V)
    {
        return T>.78f ? Cream : FMath::Cos(A)>.5f ? Sun : Lagoon;
    });
}

void Bell(FForm& Shape)
{
    // A continuous cup runs from the sheltered underside through a scalloped
    // margin, then up the ribbed hood to a small pale spot at the apex.
    Shape.Loft(17,32,[](float T,float A)
    {
        const float U=FMath::SmoothStep(.19f,1.f,T);
        const float Rim=FMath::Cos(8*A);
        const float Arc=T<.19f ? T/.19f : FMath::Cos(UE_HALF_PI*(T-.19f)/.81f);
        const float R=.05f+24.f*Arc*(1.f+.038f*Rim);
        const float Z=19.2f*U+(1.f-U)*(2.87f*Rim*Arc-2.45f*Arc);
        return V(R*FMath::Cos(A),R*FMath::Sin(A),Z);
    },[](float T,float A,V)
    {
        if (T<.12f) return Violet;
        if (T<.25f) return Ice;
        if (T>.83f) return Rose;
        if (FMath::Cos(A*8)>.63f) return Cream;
        return FMath::Lerp(Violet,Rose,FMath::SmoothStep(.24f,.81f,T));
    });
    for (int I=0;I<8;++I)
    {
        const float A=UE_TWO_PI*I/8;
        Shape.Spot(V(23*FMath::Cos(A),23*FMath::Sin(A),-1),V(1.76f),Mint,true);
    }
    Shape.Spot(V(0,0,-3),V(10,10,6),Rose,true,14);
}

void Ribbon(FForm& Shape)
{
    Shape.Loft(5,6,[](float T,float A)
    {
        const float R=.92f+.47f*FMath::Sin(T*UE_PI);
        return V(1.27f*R*FMath::Cos(A),-.7f*R*FMath::Sin(A),1.1f-14.3f*T);
    },[](float T,float,V){return T>.72f ? Ice : Violet;});
}
}

void FReefLife::Create(USceneComponent* Root)
{
    if (!Root || Meshes[0] || !FApp::CanEverRender()) return;
    auto* Skin=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    auto* Light=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
    if (!Skin || !Light) return;
    for (int I=0;I<Parts;++I)
    {
        UndertowLife::FForm Form;
        switch (I)
        {
        case Stripe: case Sunfish: UndertowLife::FishBody(Form,I==Sunfish); break;
        case Caudal: UndertowLife::Tail(Form); break;
        case Pectoral: UndertowLife::Fin(Form); break;
        case Hood: UndertowLife::Bell(Form); break;
        case Streamer: UndertowLife::Ribbon(Form); break;
        }
        auto* Shape=Form.Build(Skin,Light);
        if (!Shape) continue;
        auto* M=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        M->SetupAttachment(Root);
        M->SetMobility(EComponentMobility::Movable);
        M->SetStaticMesh(Shape);
        M->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        M->SetGenerateOverlapEvents(false);
        M->SetCanEverAffectNavigation(false);
        M->SetCastShadow(false);
        M->SetVisibleInRayTracing(false);
        M->SetAffectDistanceFieldLighting(false);
        M->SetReceivesDecals(false);
        M->SetVisibility(false);
        if (Shape->GetStaticMaterials().Num()>1)
            if (auto* Glow=M->CreateDynamicMaterialInstance(1))
                Glow->SetVectorParameterValue(TEXT("Tint"), I==Hood ? FLinearColor(1.9f,6.f,5.1f) : FLinearColor(7.f,3.1f,.5f));
        M->RegisterComponent();
        Meshes[I]=M;
    }
}

FReefLife::FSwimmer FReefLife::Sample(int Index,FVector Player,float Time,int Season)
{
    static const FVector Nurseries[Schools]={
        {-1670,-335,1280},{-1020,660,1000},{-480,-2470,1090},{-2420,2010,1730},
        {1370,-830,1640},{2370,1220,840},{450,2940,1340},{2930,-1680,1280}};
    const bool Jelly=Index>=Fish;
    const int School=Jelly ? (Index-Fish)/2 : Index/PerSchool;
    const int Row=Index%PerSchool;
    const double Phase=Index*2.399963;
    const double Tempo=Season==3 ? 1.31 : Season==1 ? 1.17 : Season==2 ? .91 : 1.;
    const double T=Time*Tempo;
    const double Stroke=Phase+T*(Jelly ? 2.1 : 9.75+1.55*FMath::Sin(Phase));
    const double Size=1.13+.27*FMath::Cos(Phase)+(Jelly ? .09 : 0.);
    FVector P=Nurseries[School],Forward;
    if (Jelly)
    {
        const double A=T*.23+Phase;
        P+=FVector(173*FMath::Cos(A)+136*(Index%2),500+175*FMath::Sin(A),
            140+116*FMath::Sin(A*1.6)+12*FMath::Sin(Stroke));
        Forward=FVector(FMath::Cos(A),FMath::Sin(A),0);
    }
    else
    {
        const double Sign=School%2 ? -1. : 1.;
        const double A=Sign*T*(.29+.023*(School%4))+School*2.31;
        const double X=367+32*(School%4),Y=495-45*(School%3);
        P+=FVector(X*FMath::Cos(A),Y*FMath::Sin(A),157*FMath::Sin(A*1.8));
        Forward=FVector(-X*FMath::Sin(A),Y*FMath::Cos(A),0).GetSafeNormal()*Sign;
        P+=Forward*((1-Row%3)*144.+27*FMath::Sin(T*.84+Phase));
        P+=FVector::CrossProduct(FVector::UpVector,Forward)*((Row/3-1.42)*123.+18*FMath::Cos(T+Phase));
        P.Z+=87*FMath::Cos(Phase)+36*FMath::Sin(T*.74+Phase);
    }

    // Reserve the full sweep of a forked tail or the hanging arms. Recheck
    // after a startle so an escape across a ridge never goes through it.
    auto Lift=[Jelly](FVector& Q)
    {
        double Floor=FReefFloor::Top(Q);
        for (int S : {-1,1}) for (int D : {-1,1})
            Floor=FMath::Max(Floor,FReefFloor::Top(Q+FVector(S*55,D*55,0)));
        Q.Z=FMath::Max(Q.Z,Floor+(Jelly ? 188. : 119.));
    };
    Lift(P);
    const FVector Delta=P-Player;
    const double Dist=Delta.Size();
    const double Alarm=1.-FMath::SmoothStep(235.,755.,Dist);
    if (Alarm>0)
    {
        // Diving straight through a school flips its radial direction. Each
        // swimmer picks a side first so the escape stays continuous overhead.
        const FVector Side=FVector::CrossProduct(FVector::UpVector,Forward);
        const FVector Split=Forward*.6+Side*(Index%2 ? .8 : -.8);
        const FVector Away=FMath::Lerp(Split,Delta.GetSafeNormal2D(),FMath::SmoothStep(0.,245.,Delta.Size2D()));
        P+=Away*((Jelly ? 257. : 331.)*Alarm);
        if (!Jelly) Forward=Forward.RotateAngleAxis(75.*Alarm*Away.Dot(Side),FVector::UpVector);
        Lift(P);
    }
    FRotator Facing=Forward.Rotation();
    Facing.Roll=Jelly ? 10*FMath::Cos(Stroke*.37) : 9*FMath::Sin(.73*T+Phase);
    Facing.Pitch=(Jelly ? 7. : 12.)*FMath::Cos(.67*T+Phase);
    if (!Jelly) Facing.Yaw+=FMath::Sin(Stroke)*(3.+Alarm*3.);
    return {P,Facing,Size,Stroke,Alarm};
}

double FReefLife::LensScale(FVector Point,FVector Player,FVector Camera)
{
    return FMath::SmoothStep(112.,276.,double(FMath::PointDistToSegment(Point,Camera,Player)));
}

void FReefLife::Show(bool Visible,FVector Player,float Time,int Season,FVector Lens)
{
    if (!Meshes[Stripe]) return;
    if (!Visible)
    {
        if (Shown) for (auto* M:Meshes) if (M) M->SetVisibility(false);
        Shown=false;
        return;
    }
    for (auto& Batch:Instances) Batch.Reset();
    for (int I=0;I<Fish+Bells;++I)
    {
        const auto F=Sample(I,Player,Time,Season);
        const double Size=F.Size*FMath::Max(.001,LensScale(F.Point,Player,Lens));
        const FTransform Frame(F.Facing,F.Point+UndertowLife::Basin,FVector(Size));
        const double Beat=FMath::Sin(F.Stroke);
        if (I<Fish)
        {
            const bool Deep=(I/PerSchool)%2!=0;
            Instances[Deep ? Sunfish : Stripe].Add(Frame);
            Instances[Caudal].Add(FTransform(FRotator(0,(27.+F.Alarm*16.)*Beat,0),FVector(-21,0,0))*Frame);
            const double Lift=FMath::Cos(F.Stroke*.5);
            for (int Side : {-1,1})
            {
                const FRotator Sweep(0,Side*(8.+15.*Beat),(Side>0 ? 0. : 180.)+Side*(17.+22.*Lift));
                Instances[Pectoral].Add(FTransform(Sweep,FVector(5,Side*(Deep ? 6. : 5.),0))*Frame);
            }
        }
        else
        {
            const double Spread=1.-.127*Beat;
            Instances[Hood].Add(FTransform(FQuat::Identity,FVector::ZeroVector,
                FVector(Spread,Spread,1.+.156*Beat))*Frame);
            // Each strand follows the displacement of the previous segment.
            // Delayed waves keep the free ends trailing the bell's contraction.
            for (int Arm=0;Arm<6;++Arm)
            {
                const double Azimuth=Arm*UE_DOUBLE_PI/3.;
                FVector Base=FVector(FMath::Cos(Azimuth),FMath::Sin(Azimuth),0)*12.*Spread;
                const double Length=Arm%2 ? .76 : 1.09;
                for (int Link=0;Link<5;++Link)
                {
                    const double U=F.Stroke-.54*Link+.38*Arm;
                    const FRotator Bend(10.+8.*FMath::Sin(U),
                        60.*Arm,9.*FMath::Cos(U));
                    const double Width=1.56-Link*.23;
                    const FTransform Joint(Bend,Base,FVector(Width,Width,Length));
                    Instances[Streamer].Add(Joint*Frame);
                    Base=Joint.TransformPosition(FVector(0,0,-12.));
                }
            }
        }
    }
    for (int I=0;I<Parts;++I)
    {
        if (auto* M=Meshes[I])
        {
            if (!M->GetInstanceCount()) M->AddInstances(Instances[I],false,true,false);
            else M->BatchUpdateInstancesTransforms(0,Instances[I],true,true,true);
            if (!Shown) M->SetVisibility(true);
        }
    }
    Shown=true;
}

