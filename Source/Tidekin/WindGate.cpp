#include "WindGate.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace WindCrown
{
using V=FVector3f;
enum ETone { Shadow, Current, Pearl, Honey, Count };

// Three small transient meshes shared across the entire course. Build them
// at a unit radius of 100 cm, with the passage axis along local +X.
struct FShape
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Groups[Count];
    const FName Slots[Count]={TEXT("Indigo"),TEXT("Surf"),TEXT("Ivory"),TEXT("Nectar")};

    FShape()
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
        for (int I=0;I<Count;++I)
        {
            Groups[I]=Data.CreatePolygonGroup();
            Attributes.GetPolygonGroupMaterialSlotNames()[Groups[I]]=Slots[I];
        }
    }

    FVertexInstanceID Vertex(V Position,V Normal)
    {
        auto Id=Data.CreateVertex();
        Attributes.GetVertexPositions()[Id]=Position;
        auto Corner=Data.CreateVertexInstance(Id);
        Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(Position.X+Position.Y,Position.Z)*.01f);
        Attributes.GetVertexInstanceNormals()[Corner]=Normal;
        V Basis=FMath::Abs(Normal.Y)>.9f ? V(0,0,1) : V(0,1,0);
        Attributes.GetVertexInstanceTangents()[Corner]=V::CrossProduct(Basis,Normal).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
        Attributes.GetVertexInstanceColors()[Corner]=FVector4f(1,1,1,1);
        return Corner;
    }

    template<int Sides,class Surface,class Tint>
    void Sweep(int Length,Surface At,Tint Color)
    {
        FVertexInstanceID Loop[2][Sides];
        for (int I=0;I<=Length;++I)
        {
            auto& Row=Loop[I%2];
            auto& Last=Loop[1-I%2];
            const float T=float(I)/Length;
            for (int J=0;J<Sides;++J)
            {
                const float A=-UE_TWO_PI*J/Sides;
                const V Across=At(T,A+.01f)-At(T,A-.01f);
                const V Along=At(FMath::Min(T+.001f,1.f),A)-At(FMath::Max(T-.001f,0.f),A);
                const V N=V::CrossProduct(Across,Along).GetSafeNormal(1.e-15f,V(0,0,1));
                Row[J]=Vertex(At(T,A),N);
            }
            if (!I) continue;
            for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                const FVertexInstanceID Left[]={Last[J],Last[K],Row[K]};
                const FVertexInstanceID Right[]={Last[J],Row[K],Row[J]};
                const FPolygonGroupID Slot=Groups[Color(I-1,J)];
                Data.CreateTriangle(Slot,Left);
                Data.CreateTriangle(Slot,Right);
            }
        }
    }

    UStaticMesh* Build(UMaterialInterface* Mat)
    {
        auto* Mesh=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        for (const FName& Slot:Slots)
            Mesh->GetStaticMaterials().Emplace_GetRef(Mat,Slot).UVChannelData=FMeshUVChannelInfo(100.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Mesh->BuildFromMeshDescriptions(LODs,Options) ? Mesh : nullptr;
    }
};

UStaticMesh* Hoop(UMaterialInterface* Mat)
{
    FShape M;
    // A bright inside lip gives a precise aiming circle. Its darker outer edge
    // stays visible against a pale sky, with four warm pairs of bearing marks.
    M.Sweep<12>(128,[](float T,float A)
    {
        const float Angle=UE_TWO_PI*T;
        const float Radius=103.15f+3.1f*FMath::Cos(A);
        return V(-3.75f*FMath::Sin(A),Radius*FMath::Cos(Angle),Radius*FMath::Sin(Angle));
    },[](int I,int J)
    {
        if (J==0 || J==11) return Shadow;
        if (I%32<2 || I%32>=30) return Honey;
        if (J>=4 && J<=7) return Pearl;
        return Current;
    });
    // Two fine currents encircle the rim without intruding into its opening.
    for (int Sign:{-1,1})
    {
        M.Sweep<6>(128,[Sign](float T,float A)
        {
            const float Angle=UE_TWO_PI*T;
            const float R=109.5f+Sign*3.2f*FMath::Sin(6*Angle)+1.05f*FMath::Cos(A);
            return V(Sign*5.3f*FMath::Cos(6*Angle)-1.05f*FMath::Sin(A),R*FMath::Cos(Angle),R*FMath::Sin(Angle));
        },[Sign](int,int) { return Sign<0 ? Honey : Current; });
    }
    return M.Build(Mat);
}

UStaticMesh* Feather(UMaterialInterface* Mat)
{
    FShape M;
    // Convex vane with a concave trailing edge and a notch below the ivory tip.
    // X runs along the quill. Y bends toward the open sky.
    M.Sweep<12>(16,[](float T,float A)
    {
        const float Curve=T*T;
        const float Width=.26f+FMath::Sin(UE_PI*T)*(17.f-10.f*T);
        const float Edge=FMath::Cos(A);
        const float Barb=Edge<0 && FMath::Abs(T-.6875f)<.01f ? .36f : 1.f;
        return V(100.f*T,15.f*Curve+Width*Edge*Barb,(.35f+.24f*Width)*FMath::Sin(A)-8.f*Curve);
    },[](int I,int J)
    {
        if (I>=13) return Pearl;
        if (I==11 || I<=1) return Honey;
        if (J==0 || J==11 || J==5 || J==6 || I==12) return Shadow;
        return Current;
    });
    for (float Side:{-1.f,1.f}) M.Sweep<6>(9,[Side](float T,float A)
    {
        return V(88.f*T,11.62f*T*T+(1.2f-T)*FMath::Cos(A),
            Side*(1.2f+2.4f*FMath::Sin(T*UE_PI))-6.2f*T*T+(1.5f-T)*FMath::Sin(A));
    },[](int,int){return Pearl;});
    return M.Build(Mat);
}

UStaticMesh* Mote(UMaterialInterface* Mat)
{
    FShape M;
    M.Sweep<4>(4,[](float T,float A)
    {
        const float Span=.1f+23.f*(1.f-FMath::Abs(2*T-1.f));
        return V(100.f*(T-.5f),Span*FMath::Cos(A),Span*FMath::Sin(A));
    },[](int I,int J)
    {
        if (J==3) return I==1 ? Shadow : Current;
        return I<2 ? Honey : Pearl;
    });
    return M.Build(Mat);
}
}

void FWindGate::Init(USceneComponent* Root,UMaterialInterface* Mat)
{
    if (!FApp::CanEverRender() || !Root || !Mat || Halo) return;
    static TWeakObjectPtr<UStaticMesh> Circle, Vane, Dust;
    if (!Circle.IsValid()) Circle=WindCrown::Hoop(Mat);
    if (!Vane.IsValid()) Vane=WindCrown::Feather(Mat);
    if (!Dust.IsValid()) Dust=WindCrown::Mote(Mat);
    if (!ensure(Circle.IsValid() && Vane.IsValid() && Dust.IsValid())) return;
    Halo=NewObject<UStaticMeshComponent>(Root->GetOwner());
    Quills=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
    Glints=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
    static_assert(UE_ARRAY_COUNT(Dyes)==WindCrown::Count);
    for (auto& Dye:Dyes) Dye=UMaterialInstanceDynamic::Create(Mat,Halo);
    auto Mount=[&](UStaticMeshComponent* Part,UStaticMesh* Mesh)
    {
        Part->SetupAttachment(Root);
        Part->SetMobility(EComponentMobility::Movable);
        Part->SetStaticMesh(Mesh);
        Part->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Part->SetGenerateOverlapEvents(false);
        Part->SetCanEverAffectNavigation(false);
        Part->SetCastShadow(false);
        Part->SetVisibleInRayTracing(false);
        Part->SetAffectDistanceFieldLighting(false);
        Part->SetReceivesDecals(false);
        Part->SetVisibility(false);
        for (int I=0;I<WindCrown::Count;++I) Part->SetMaterial(I,Dyes[I]);
        Part->RegisterComponent();
    };
    Mount(Halo,Circle.Get());
    Mount(Quills,Vane.Get());
    Mount(Glints,Dust.Get());
    Fans.Reserve(24);
    Spray.Reserve(32);
}

void FWindGate::Show(bool Visible,const FVector& Center,const FVector& Right,float Radius,
                     float Clock,float Fade,float Pulse,bool Finish)
{
    if (!Halo) return;
    if (!Visible || Radius<=0 || Fade<=0)
    {
        if (Shown)
        {
            Halo->SetVisibility(false);
            Quills->SetVisibility(false);
            Glints->SetVisibility(false);
            Shown=false;
        }
        return;
    }

    const double Flash=FMath::Clamp(double(Pulse),0.,1.);
    const double Burst=Flash>0 ? 1.-Flash : 0.;
    const double Light=FMath::Clamp(double(Fade),0.,1.);
    const int DyeKey=FMath::RoundToInt(Light*32.)+64*FMath::RoundToInt(Flash*32.)+(Finish ? 4096 : 0);
    if (DyeKey!=LastDye)
    {
        // M_Wild emits a small amount of its tint. Future rings stay muted
        // while the leading ring lights up and flashes on passage.
        const FLinearColor Colors[]={
            {.009f,.071f,.096f},
            Finish ? FLinearColor(8.5f,2.64f,.065f) : FLinearColor(.018f,4.65f,4.02f),
            {9.6f,9.1f,6.4f},
            Finish ? FLinearColor(12.4f,6.75f,.42f) : FLinearColor(5.4f,1.91f,.047f)
        };
        for (int I=0;I<WindCrown::Count;++I)
        {
            FLinearColor Dye=Colors[I]*float((.05+.95*Light*Light)*(1.+Flash*3.));
            Dye.A=1;
            Dyes[I]->SetVectorParameterValue(TEXT("Tint"),Dye);
        }
        LastDye=DyeKey;
    }
    const FVector SideAxis=Right.GetSafeNormal2D(1.e-8,FVector::RightVector);
    const FVector Up=FVector::UpVector, Forward=FVector::CrossProduct(SideAxis,Up);
    const double R=Radius*(1.+.91*FMath::SmoothStep(0.,.23,Burst));
    const double Time=Clock;
    const double Rhythm=.24*Time+Center.X*.001+Center.Y*.002;
    if (!Shown || Flash>0 || !Halo->GetComponentLocation().Equals(Center,.01) ||
        !Halo->GetRightVector().Equals(SideAxis,.0001) || !FMath::IsNearlyEqual(Halo->GetComponentScale().X,R*.01,.0001))
        Halo->SetWorldTransform(FTransform(Forward.Rotation(),Center,FVector(R*.01)));

    Fans.Reset();
    for (int Sign:{-1,1})
    {
        const FVector Out=SideAxis*Sign;
        // Each wing fans upward with a travelling ripple from the upper pinion.
        // The shafts are angled into the wind so the feather tips trail the hoop.
        for (int I=0;I<8;++I)
        {
            const double Root=.35-.11*I;
            const double Stroke=FMath::Sin(Time*2.9+Rhythm-.43*I);
            const double Sweep=.64-.112*I+.055*Stroke;
            const double Length=(.61-.054*I+.025*Stroke)*(Finish ? 1.25 : 1.);
            const FVector P=Center+R*(1.035*(Out*FMath::Cos(Root)+Up*FMath::Sin(Root))-.025*Forward);
            const FVector Ray=Out*FMath::Cos(Sweep)+Up*FMath::Sin(Sweep)+Forward*(.19+.15*Stroke+.65*Flash);
            const FQuat Q=FRotationMatrix::MakeFromXY(Ray,Up).ToQuat();
            Fans.Emplace(Q,P,R*.01*FVector(Length,.66-.043*I,.61));
        }
        // A three-pronged crest above the ring and a matching, shorter pendant.
        for (int I=-1;I<=1;++I)
        {
            const FVector P=Center+R*(Up*(1.037*Sign)+SideAxis*(.084*I));
            const FVector Ray=Up*Sign+SideAxis*(.47*I)+Forward*(.14*FMath::Sin(Time*2.3+I)+Flash);
            const double Length=(I==0 ? .282 : .15)*(Sign==1 ? 1. : .79)*(Finish ? 1.56 : 1.);
            Fans.Emplace(FRotationMatrix::MakeFromXY(Ray,SideAxis).ToQuat(),P,
                R*.01*FVector(Length,.39,.56));
        }
    }

    // Accelerate specks along the player's direction of travel on a clean pass.
    // Stream outward as well, leaving the view to the next gate clear.
    Spray.Reset();
    for (int I=0;I<32;++I)
    {
        const double A=I*(UE_DOUBLE_PI/16.)+Rhythm+.038*FMath::Sin(3.7*I+Time*1.9);
        const double Phase=I*2.4+Time*2.4;
        const double Sine=FMath::Sin(Phase);
        const FVector Out=SideAxis*FMath::Cos(A)+Up*FMath::Sin(A);
        const FVector Tangent=Up*FMath::Cos(A)-SideAxis*FMath::Sin(A);
        const FVector Travel=Forward*(1.8+.67*FMath::Sin(I*5.8))+Out*(.38+.17*FMath::Cos(I*3.8));
        const FVector P=Center+R*(Out*(1.172+.046*Sine)+Forward*.077*FMath::Cos(Phase)+Travel*Burst);
        const double Length=(.052+.023*Sine+.12*Flash)*(Finish ? 1.42 : 1.);
        const FQuat Q=(Tangent+Out*(.47*Sine)+Travel*(Flash*4.)).Rotation().Quaternion();
        Spray.Emplace(Q,P,R*.01*FVector(Length,Length*.82,Length*.82));
    }
    auto Update=[&](UInstancedStaticMeshComponent* Mesh,const TArray<FTransform>& Instances)
    {
        if (!Mesh->GetInstanceCount()) Mesh->AddInstances(Instances,false,true,false);
        else Mesh->BatchUpdateInstancesTransforms(0,Instances,true,true,true);
    };
    Update(Quills,Fans);
    Update(Glints,Spray);
    if (!Shown)
    {
        Halo->SetVisibility(true);
        Quills->SetVisibility(true);
        Glints->SetVisibility(true);
        Shown=true;
    }
}
