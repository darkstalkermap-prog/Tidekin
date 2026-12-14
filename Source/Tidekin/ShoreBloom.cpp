#include "ShoreBloom.h"
#include "Lineage.h"
#include "TidalWater.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace HomeFlowers
{
using V=FVector3f;
using C=FLinearColor;
const V Up(0,0,1);
const C Jade(FColor(12,110,88)), Deep(FColor(8,51,59)), Lime(FColor(163,219,102));
const C Petal[]={C(FColor(255,179,25)),C(FColor(255,72,108)),C(FColor(155,94,253))};
const C Heart[]={C(FColor(201,65,8)),C(FColor(145,18,72)),C(FColor(62,29,138))};
const C Lace[]={C(FColor(255,248,163)),C(FColor(255,184,132)),C(FColor(234,196,255))};
const C Nectar[]={{2.9f,1.9f,.18f},{2.9f,.41f,.31f},{1.45f,.84f,3.5f}};
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }

// One instanced mesh for each flowering species. Only the tiny pollen
// grains have any emission. Veins, petals and leaves take the shore light.
struct FPlant
{
    FMeshDescription Data;
    FStaticMeshAttributes Attr{Data};
    FPolygonGroupID Skin,Dust;
    const FName Sap=TEXT("Flower"),Spark=TEXT("Pollen");

    FPlant()
    {
        Attr.Register();
        Attr.GetVertexInstanceUVs().SetNumChannels(1);
        Skin=Data.CreatePolygonGroup();
        Dust=Data.CreatePolygonGroup();
        Attr.GetPolygonGroupMaterialSlotNames()[Skin]=Sap;
        Attr.GetPolygonGroupMaterialSlotNames()[Dust]=Spark;
    }

    template<int Sides,class Surface,class Paint>
    void Sweep(int Rings,Surface At,Paint Dye,bool Grain=false)
    {
        FVertexInstanceID Row[2][Sides];
        for (int I=0;I<=Rings;++I)
        {
            auto& Now=Row[I%2];
            auto& Last=Row[1-I%2];
            const float T=float(I)/Rings;
            for (int J=0;J<Sides;++J)
            {
                const float A=-UE_TWO_PI*J/Sides;
                const V Across=At(T,A+.01f)-At(T,A-.01f);
                const V Along=At(FMath::Min(1.f,T+.003f),A)-At(FMath::Max(0.f,T-.003f),A);
                const V N=V::CrossProduct(Across,Along).GetSafeNormal(1.e-14f,Up);
                const auto Id=Data.CreateVertex();
                Attr.GetVertexPositions()[Id]=At(T,A);
                const auto K=Data.CreateVertexInstance(Id);
                Attr.GetVertexInstanceNormals()[K]=N;
                Attr.GetVertexInstanceTangents()[K]=V::CrossProduct(FMath::Abs(N.Z)>.94f?V(0,1,0):Up,N).GetSafeNormal();
                Attr.GetVertexInstanceBinormalSigns()[K]=1.f;
                Attr.GetVertexInstanceUVs().Set(K,0,FVector2f(T,float(J)/Sides));
                const C Tint=Dye(T,A);
                Attr.GetVertexInstanceColors()[K]=FVector4f(Tint.R,Tint.G,Tint.B,1);
                Now[J]=K;
            }
            if (I==0) continue;
            for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                const FVertexInstanceID A[]={Last[J],Last[K],Now[K]};
                const FVertexInstanceID B[]={Last[J],Now[K],Now[J]};
                Data.CreateTriangle(Grain ? Dust : Skin,A);
                Data.CreateTriangle(Grain ? Dust : Skin,B);
            }
        }
    }

    void Seed(V P,float R)
    {
        Sweep<8>(5,[=](float T,float A)
        {
            return P+Up*(R*2.65f*(T-.5f))+Ray(A)*(R*(.04f+FMath::Sin(UE_PI*T)));
        },[](float,float){return C::White;},true);
    }

    void Stem(float Height)
    {
        Sweep<10>(13,[=](float T,float A)
        {
            return Up*(-8.f+(Height+8.f)*T)+Ray(A)*(.99f+2.3f*(1.f-T))+
                Ray(4*T)*(6.f*FMath::Sin(T*UE_PI));
        },[](float T,float A){return FMath::Lerp(Deep,Lime,.26f+.24f*FMath::Cos(3*A)+.38f*T);});
        for (int J=0;J<10;++J)
        {
            const V U=Ray(J*2.39996f),W(-U.Y,U.X,0);
            const float Radius=J<6 ? 48.f : 27.f;
            Sweep<12>(10,[=](float T,float A)
            {
                const float Fold=FMath::Cos(A);
                const float Width=(.04f+FMath::Sin(T*UE_PI))*(J<6 ? 15.f : 8.f);
                return Up*(.7f+T*(J<6 ? 1.5f : 29.f)+Width*(.43f*Fold*Fold+.13f*FMath::Sin(A)))+
                    W*(Width*Fold+6.f*T*T)+U*(T*Radius);
            },[](float T,float A)
            {
                const float Line=FMath::Abs(FMath::Cos(A));
                if (Line<.1f || T>.95f) return Lime;
                return FMath::Lerp(Deep,Jade,.39f+.58f*Line);
            });
        }
    }

    void Bells()
    {
        Stem(87);
        for (int J=-1;J<=1;++J)
        {
            const V U=Ray(UE_PI+J*1.97f), W(-U.Y,U.X,0);
            const V Start(0,0,J ? 84.f : 87.f);
            const float Span=J ? 14.f : 10.f;
            const float H=J ? (17.f+3.f*J) : 29.f;
            Sweep<8>(10,[=](float T,float A)
            {
                const float B=T*UE_PI;
                return Start+U*(Span*(1.f-FMath::Cos(B)))+Up*(H*FMath::Sin(B))+
                    1.34f*(W*FMath::Cos(A)+(Up*FMath::Sin(B)-U*FMath::Cos(B))*FMath::Sin(A));
            },[](float T,float){return FMath::Lerp(Jade,Lime,T);});
            const V Tip=Start+U*(Span*2.f);
            // Return along the inside of the fluted skirt, leaving an opening.
            Sweep<24>(16,[=](float T,float A)
            {
                const float B=T<.75f ? T/.75f : (1.f-T)*4.f;
                const float Flare=FMath::Pow(B,5.f);
                const float R=(T>.75f ? .84f : 1.f)*(.4f+10.f*FMath::Sin(B*2.46f)+10.f*Flare);
                return Tip+Ray(-A)*R+Up*(2.f-27.f*B+3.f*Flare*FMath::Cos(6*A));
            },[](float T,float A)
            {
                if (T>.66f && T<.82f) return Lace[0];
                if (T>.82f) return Heart[0];
                return FMath::Lerp(Heart[0],Petal[0],.34f+.51f*T+.21f*FMath::Sin(6*A));
            });
            Sweep<6>(3,[=](float T,float A){return Tip-Up*32.f*(1.f-T)+Ray(A)*.81f;},
                [](float,float){return Petal[0];});
            Seed(Tip-Up*32.f,3.4f);
        }
    }

    void Fan()
    {
        Stem(42);
        // Seven plumes spread across the pond. Side branches give the edge
        // a sawtooth outline even when the wind turns a shoot edge-on.
        for (int J=-3;J<=3;++J)
        {
            const float B=J*.34f;
            const V U(0,FMath::Sin(B),FMath::Cos(B)),W(0,U.Z,-U.Y),Side(1,0,0);
            const float Height=77.f-3.2f*J*J;
            auto Axis=[=](float T)
            {
                return Up*42.f+U*(Height*T)+Side*((J%2 ? -1.f : 1.f)*T*T*14.f);
            };
            Sweep<8>(12,[=](float T,float A)
            {
                return Axis(T)+(Side*FMath::Cos(A)+W*FMath::Sin(A))*(2.9f-1.7f*T);
            },[](float T,float){return FMath::Lerp(Heart[1],Lace[1],T);});
            for (int Row=1;Row<=6;++Row)
            {
                const float Start=.115f*Row;
                const float Width=1.5f+8.6f*FMath::Sin(Start*3.3f);
                for (int S : {-1,1})
                {
                    Sweep<6>(6,[=](float T,float A)
                    {
                        const float R=.07f+FMath::Sin(UE_PI*T);
                        return Axis(Start+T*.22f)+W*(S*Width*T*(1.74f-.74f*T)+R*2.8f*FMath::Sin(A))+
                            Side*(R*1.65f*FMath::Cos(A)-2.f*T*T);
                    },[=](float T,float A)
                    {
                        if (T>.75f) return Lace[1];
                        return FMath::Lerp(Heart[1],Petal[1],.44f*T+.5f*Start+.16f*FMath::Square(FMath::Cos(A)));
                    });
                }
            }
            Seed(Axis(1),2.82f);
        }
    }

    void Lily()
    {
        Stem(51);
        const V Hub=Up*51.f;
        for (int J=0;J<15;++J)
        {
            const bool Inner=J>=9;
            const float Angle=Inner ? (J-9)*UE_TWO_PI/6.f+.26f : J*UE_TWO_PI/9.f;
            const V U=Ray(Angle),W(-U.Y,U.X,0);
            Sweep<14>(12,[=](float T,float A)
            {
                const float R=.035f+FMath::Sin(T*UE_PI);
                const float Fold=FMath::Cos(A);
                const float Z=15.f*FMath::Sin(T*3.14f)+T*(Inner ? 41.f : 10.f);
                return Hub+U*(T*(Inner ? 26.f : 46.f))+
                    W*(12.2f*Fold*R+5.f*T*T)+
                    Up*(Z+R*(8.f*Fold*Fold+1.3f*FMath::Sin(A)));
            },[=](float T,float A)
            {
                if (T>.82f || FMath::Abs(FMath::Cos(A))>.96f) return Lace[2];
                return FMath::Lerp(Heart[2],Petal[2],.18f+.68f*T+(Inner?.22f:0.f));
            });
        }
        for (int J=0;J<6;++J)
        {
            const V U=Ray(J*UE_TWO_PI/6);
            const V P=U*12.f+Up*(47.f+3.f*FMath::Sin(J*3.f));
            Sweep<6>(4,[=](float T,float A){return Hub+P*T+Ray(A)*1.06f;},
                [](float T,float){return FMath::Lerp(Petal[2],Lace[0],T);});
            Seed(Hub+P,2.86f);
        }
    }

    UStaticMesh* Bake(UMaterialInterface* SkinMat,UMaterialInterface* Light)
    {
        auto* M=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        M->GetStaticMaterials().Emplace_GetRef(SkinMat,Sap).UVChannelData=FMeshUVChannelInfo(32.f);
        M->GetStaticMaterials().Emplace_GetRef(Light,Spark).UVChannelData=FMeshUVChannelInfo(32.f);
        UStaticMesh::FBuildMeshDescriptionsParams Settings;
        Settings.bFastBuild=true;
        Settings.bCommitMeshDescription=false;
        Settings.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return M->BuildFromMeshDescriptions(LODs,Settings) ? M : nullptr;
    }
};
}

void FShoreBloom::Create(USceneComponent* Root)
{
    if (!Root || !Root->GetOwner() || Stands[0] || !FApp::CanEverRender()) return;
    auto* Leaves=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    auto* Light=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
    if (!Leaves || !Light) return;
    for (int I=0;I<3;++I)
    {
        HomeFlowers::FPlant Plant;
        if (I==0) Plant.Bells();
        else if (I==1) Plant.Fan();
        else Plant.Lily();
        auto* Shape=Plant.Bake(Leaves,Light);
        if (!Shape) continue;
        auto* M=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        M->SetupAttachment(Root);
        M->SetMobility(EComponentMobility::Movable);
        M->SetStaticMesh(Shape);
        M->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        M->SetCanEverAffectNavigation(false);
        M->SetGenerateOverlapEvents(false);
        M->SetVisibleInRayTracing(false);
        M->SetAffectDistanceFieldLighting(false);
        M->SetReceivesDecals(false);
        M->SetVisibility(false);
        Pollen[I]=M->CreateDynamicMaterialInstance(1);
        M->RegisterComponent();
        Stands[I]=M;
    }
}

void FShoreBloom::Show(bool Visible,int32 Beds,const FLineage& F,FVector Eye,int32 Climate,float Front)
{
    // Rooted in the permanent part of the pool. A clear lane remains between
    // the western clumps for the starter fruit, the family and the water.
    static const FVector Sites[]={{-430,-414,0},{576,113,0},{-441,407,0}};
    static const FVector Spread[]={{0,0,1},{-13,-84,.71},{23,81,.82},{-52,44,.45},{52,-39,.49}};
    const FVector Lead=F.Kin[F.Active].Pos;
    const FVector Focus=Lead+FVector(0,0,75);
    const float Gust=Climate==3 ? .24f+.76f*Front : .09f;
    for (int I=0;I<3;++I)
    {
        auto* M=Stands[I];
        if (!M) continue;
        const bool Present=Visible && (Beds&(1<<I)) && FVector::DistSquared2D(Eye,Sites[I])<7200.*7200.;
        if (!Present)
        {
            if (M->IsVisible()) M->SetVisibility(false);
            continue;
        }
        const float Response=Climate==I+1 ? Front : 0.f;
        if (Pollen[I])
            Pollen[I]->SetVectorParameterValue(TEXT("Tint"),HomeFlowers::Nectar[I]*(1.f+.67f*Response));
        Poses.Reset();
        for (int K=0;K<5;++K)
        {
            const FVector Offset=Spread[K];
            const double T=F.Time, Phase=K*1.07+I*2.3;
            FVector P=Sites[I]+FVector(Offset.X,Offset.Y,0);
            P.Z=FTidalWater::SurfaceHeight(P,F.Tide)+.91+.48*FMath::Sin(2.34*T+Phase);
            const FVector Bud=P+FVector(0,0,58*Offset.Z);
            const double Clear=FMath::PointDistToSegment(Bud,Eye,Focus);
            double Room=FMath::SmoothStep(76.,167.,Clear);
            auto Fold=[&](const FRunner& Animal,double Radius)
            {
                if (!Animal.Alive()) return;
                const double D=FVector::DistSquared2D(Animal.Pos,P);
                if (D<FMath::Square(Radius+98.))
                    Room=FMath::Min(Room,FMath::SmoothStep(Radius,Radius+98.,FMath::Sqrt(D)));
            };
            for (const auto& Kin:F.Kin) Fold(Kin,138.);
            for (int E=0;E<F.Enemies;++E) Fold(F.Enemy(E),120.);
            for (const auto& Grazer:F.Herd) Fold(Grazer,76.);
            // The base stays fixed while each canopy leans into the same gust.
            const double Wave=1.9*FMath::Sin(T*1.32+Phase)+Response*2.2*FMath::Sin(3.13*T+Phase);
            const double Bend=Gust*(4.5+3.*FMath::Sin(T*2.8+.17*Phase));
            const double Yaw=K==0 ? 0. : 31.*FMath::Sin(Phase);
            const double Scale=Offset.Z*(.93+.09*F.Tide);
            const FRotator Tilt(Wave-Bend,Yaw,2.*FMath::Cos(T+Phase)+Bend*.33);
            const double Width=Scale*(.1+.9*Room);
            const double Height=Scale*(.002+.998*Room)*(1.+.08*Response);
            P.Z-=5.*(1.-Room);
            Poses.Emplace(Tilt,P,FVector(Width,Width,Height));
        }
        if (M->GetInstanceCount()==0) M->AddInstances(Poses,false,true,false);
        else M->BatchUpdateInstancesTransforms(0,Poses,true,true,true);
        if (!M->IsVisible()) M->SetVisibility(true);
    }
}
