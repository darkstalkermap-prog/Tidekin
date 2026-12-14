#include "ReefBloom.h"
#include "ReefDive.h"
#include "ReefFloor.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace TideFlowers
{
using V=FVector3f;
using C=FLinearColor;
enum EPart { Root, Bract, Vein, Rim, Count };
enum EFlower { Rain, Ember, Storm, Spring };
const V Up(0,0,1);
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }
constexpr double Tau=2.*UE_DOUBLE_PI;
const C Dyes[]={{5.9f,2.f,.028f},{6.5f,.095f,.83f},{2.96f,.31f,7.9f},{.055f,2.48f,7.7f}};
const C Tips[]={{11.f,8.4f,1.9f},{10.f,2.5f,3.1f},{6.5f,3.2f,13.f},{1.65f,9.4f,14.f}};

// Shape functions run only at creation. Each colony animates by moving
// whole instanced stems, individual petals and seed lights.
struct FCarving
{
    FMeshDescription Data;
    FStaticMeshAttributes Attr{Data};
    FPolygonGroupID Groups[Count];
    const FName Slots[Count]={TEXT("Holdfast"),TEXT("Bract"),TEXT("Vein"),TEXT("Rim")};
    FCarving()
    {
        Attr.Register();
        Attr.GetVertexInstanceUVs().SetNumChannels(1);
        for (int I=0;I<Count;++I)
        {
            Groups[I]=Data.CreatePolygonGroup();
            Attr.GetPolygonGroupMaterialSlotNames()[Groups[I]]=Slots[I];
        }
    }

    template<int N,class Shape,class Color>
    void Tube(int Rings,Shape At,Color Dye)
    {
        FVertexInstanceID Rows[2][N];
        for (int I=0;I<=Rings;++I)
        {
            auto& Row=Rows[I%2];
            auto& Prev=Rows[1-I%2];
            const float T=float(I)/Rings;
            for (int J=0;J<N;++J)
            {
                const float A=-UE_TWO_PI*J/N;
                const V P=At(T,A);
                const V Tangent=At(T,A+.02f)-At(T,A-.02f);
                const V Axis=At(FMath::Min(1.f,T+.005f),A)-At(FMath::Max(0.f,T-.005f),A);
                const V Normal=V::CrossProduct(Tangent,Axis).GetSafeNormal(1.e-15f,Up);
                const auto Id=Data.CreateVertex();
                Attr.GetVertexPositions()[Id]=P;
                Row[J]=Data.CreateVertexInstance(Id);
                Attr.GetVertexInstanceNormals()[Row[J]]=Normal;
                Attr.GetVertexInstanceTangents()[Row[J]]=Tangent.GetSafeNormal(1.e-15f,V(0,1,0));
                Attr.GetVertexInstanceBinormalSigns()[Row[J]]=1.f;
                Attr.GetVertexInstanceColors()[Row[J]]=FVector4f(1,1,1,1);
                Attr.GetVertexInstanceUVs().Set(Row[J],0,FVector2f(P.X+P.Y,P.Z)*.01f);
            }
            if (I==0) continue;
            for (int J=0;J<N;++J)
            {
                const int K=(J+1)%N;
                const FVertexInstanceID First[]={Prev[J],Prev[K],Row[K]};
                const FVertexInstanceID Second[]={Prev[J],Row[K],Row[J]};
                const auto Group=Groups[Dye(I-1,J)];
                Data.CreateTriangle(Group,First);
                Data.CreateTriangle(Group,Second);
            }
        }
    }

    UStaticMesh* Bake(UMaterialInterface* Mat)
    {
        auto* Mesh=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        for (const auto& Slot:Slots)
            Mesh->GetStaticMaterials().Emplace_GetRef(Mat,Slot).UVChannelData=FMeshUVChannelInfo(100.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Mesh->BuildFromMeshDescriptions(LODs,Options) ? Mesh : nullptr;
    }
};

V Axis(float T)
{
    const float Bend=FMath::Sin(UE_PI*T);
    return V(23.f*Bend*FMath::Cos(T*7.f),19.f*Bend*FMath::Sin(T*7.f),-20.f+820.f*T);
}
UStaticMesh* Stalk(UMaterialInterface* Mat)
{
    FCarving M;
    M.Tube<10>(24,[](float T,float A)
    {
        const float R=18.f-11.f*T+15.f*FMath::Pow(T,13.f)+10.f*FMath::Pow(1.f-T,9.f);
        return Axis(T)+Ray(A+8.f*T)*R;
    },[](int K,int J){return K>20 ? Vein : J==2 ? Bract : Root;});
    for (int I=0;I<13;++I)
    {
        const V Out=Ray(I*2.39996f);
        const V Side(-Out.Y,Out.X,0);
        const V P=Axis(.028f+I*.071f);
        const float L=95.f-4.9f*I;
        M.Tube<8>(9,[=](float T,float A)
        {
            const float Fold=FMath::Cos(A);
            const float W=.3f+L*.22f*FMath::Sin(UE_PI*T);
            return P+Out*(L*T+W*(.44f*Fold*Fold+.19f*FMath::Sin(A)))+
                Side*(Fold*W+14.f*T*T)+Up*(T*(84.f+27.f*FMath::Sin(T*3.5f)));
        },[=](int K,int J){return K>=8 && I>5 ? Vein : J%4==1 ? Root : Bract;});
    }
    return M.Bake(Mat);
}

// A hanging, scalloped trumpet suspended from a curved pedicel.
UStaticMesh* Trumpet(UMaterialInterface* Mat)
{
    FCarving M;
    M.Tube<8>(9,[](float T,float A)
    {
        const V Along(FMath::Sin(T*UE_PI),0,FMath::Cos(T*UE_PI));
        const V Side=V::CrossProduct(Along,V(0,1,0));
        return V(35.f*(1-FMath::Cos(T*UE_PI)),0,52.f*FMath::Sin(T*UE_PI))+
            4.f*(Side*FMath::Sin(A)+V(0,1,0)*FMath::Cos(A));
    },[](int I,int){return I>5 ? Vein : Bract;});
    M.Tube<20>(13,[](float T,float A)
    {
        const float U=T<.8f ? T/.8f : 1.f-(T-.8f)*4.4f;
        const float Flare=FMath::Pow(U,4.f);
        const float R=(T>.8f ? .72f : 1.f)*(.5f+19.f*FMath::Sin(UE_PI*U*.82f)+20.f*Flare);
        return V(70,0,9.f-66.f*U+Flare*8.f*FMath::Cos(A*5.f))+V(FMath::Cos(A),-FMath::Sin(A),0)*R;
    },[](int I,int J){return I==9 || I==10 ? Rim : I>10 || J%4==1 ? Bract : Vein;});
    M.Tube<8>(6,[](float T,float A)
    {
        return V(70,0,-81.f+86.f*T)+Ray(A)*(.2f+10.f*FMath::Sin(UE_PI*T)*(1.f-T));
    },[](int I,int){return I<2 ? Rim : Vein;});
    return M.Bake(Mat);
}

UStaticMesh* Feather(UMaterialInterface* Mat)
{
    FCarving M;
    auto Path=[](float U){return V(144.f*U,4.f*FMath::Sin(U*UE_PI),23.f*U*U);};
    M.Tube<8>(12,[=](float T,float A)
    {
        return Path(T)+V(0,FMath::Cos(A),FMath::Sin(A))*(10.f-9.f*T);
    },[](int I,int){return I>=10 ? Rim : Vein;});
    for (int J=0;J<11;++J)
        for (int Sign:{-1,1})
        {
            const float U=J*.074f+.1f;
            const V P=Path(U);
            const float L=8.f+18.f*FMath::Sin(UE_PI*U);
            M.Tube<6>(6,[=](float T,float A)
            {
                const float R=.3f+(4.1f-U)*FMath::Sin(UE_PI*T);
                return P+V(L*T,Sign*L*(1.f-(1.f-T)*(1.f-T))+R*FMath::Cos(A),L*T*T*.6f+R*FMath::Sin(A));
            },[](int I,int){return I>=4 ? Rim : I<2 ? Bract : Vein;});
        }
    return M.Bake(Mat);
}

UStaticMesh* Lily(UMaterialInterface* Mat)
{
    FCarving M;
    M.Tube<16>(15,[](float T,float A)
    {
        const float U=FMath::Cos(A);
        const float W=.3f+(20.f+22.f*T)*FMath::Sin(UE_PI*T);
        return V(133.f*T,W*U+9.f*T*T,W*(U*U*.68f+.15f*FMath::Sin(A))+39.f*FMath::Sin(T*3.9f)-12.f*T);
    },[](int I,int J){return I>=12 || J==4 || J==11 ? Rim : I<3 || J%8==0 ? Bract : Vein;});
    M.Tube<7>(8,[](float T,float A)
    {
        return V(59.f*T,0,T*76.f)+V(0,FMath::Cos(A),FMath::Sin(A))*
            (T>.99f ? .18f : 3.f+5.f*FMath::Pow(T,5.f));
    },[](int I,int){return I>4 ? Rim : Vein;});
    return M.Bake(Mat);
}

UStaticMesh* Jet(UMaterialInterface* Mat)
{
    FCarving M;
    M.Tube<10>(18,[](float T,float A)
    {
        const float Curl=T*3.f;
        const float Width=.4f+(24.f-11.f*T)*FMath::Sin(UE_PI*T);
        return Ray(Curl)*((18.f+32.f*FMath::Sin(T*UE_PI))*T+Width*FMath::Cos(A))+
            Ray(Curl+UE_HALF_PI)*(Width*.28f*FMath::Sin(A))+Up*(T*211.f);
    },[](int I,int J){return I>=15 || J==3 ? Rim : I<3 ? Bract : Vein;});
    return M.Bake(Mat);
}

UStaticMesh* Spore(UMaterialInterface* Mat)
{
    FCarving M;
    M.Tube<6>(4,[](float T,float A)
    {
        return Ray(A)*(.01f+FMath::Sin(T*UE_PI))+Up*(2.f*T-1.f);
    },[](int,int){return Rim;});
    return M.Bake(Mat);
}
}

void FReefBloom::Create(USceneComponent* Root)
{
    namespace TF=TideFlowers;
    if (!Root || !Root->GetOwner() || Sites[0].Shoots || !FApp::CanEverRender()) return;
    auto* Mat=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
    if (!ensure(Mat)) return;
    static TWeakObjectPtr<UStaticMesh> Stem,Heads[4],Grain;
    if (!Stem.IsValid()) Stem=TF::Stalk(Mat);
    if (!Heads[0].IsValid()) Heads[0]=TF::Trumpet(Mat);
    if (!Heads[1].IsValid()) Heads[1]=TF::Feather(Mat);
    if (!Heads[2].IsValid()) Heads[2]=TF::Lily(Mat);
    if (!Heads[3].IsValid()) Heads[3]=TF::Jet(Mat);
    if (!Grain.IsValid()) Grain=TF::Spore(Mat);
    if (!ensure(Stem.IsValid() && Grain.IsValid())) return;
    for (const auto& Head:Heads) if (!ensure(Head.IsValid())) return;

    for (int I=0;I<4;++I)
    {
        auto& Site=Sites[I];
        Site.Shoots=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        Site.Crowns=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        Site.Spores=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        UMaterialInstanceDynamic* Dyes[TF::Count];
        const FLinearColor Pigments[]={{.014f,.128f,.135f},TF::Dyes[I]*.125f,TF::Dyes[I],TF::Tips[I]};
        for (int K=0;K<TF::Count;++K)
        {
            Dyes[K]=UMaterialInstanceDynamic::Create(Mat,Site.Shoots);
            Dyes[K]->SetVectorParameterValue(TEXT("Tint"),Pigments[K]);
        }
        Site.Vein=Dyes[TF::Vein];
        Site.Glow=Dyes[TF::Rim];
        auto Mount=[&](UInstancedStaticMeshComponent* Batch,UStaticMesh* Shape)
        {
            Batch->SetupAttachment(Root);
            Batch->SetMobility(EComponentMobility::Movable);
            Batch->SetStaticMesh(Shape);
            Batch->SetRelativeLocation(FReefDive::Origin());
            Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
            Batch->SetGenerateOverlapEvents(false);
            Batch->SetCanEverAffectNavigation(false);
            Batch->SetCastShadow(Batch!=Site.Spores);
            Batch->SetVisibleInRayTracing(false);
            Batch->SetAffectDistanceFieldLighting(false);
            Batch->SetReceivesDecals(false);
            Batch->SetVisibility(false);
            for (int K=0;K<TF::Count;++K) Batch->SetMaterial(K,Batch==Site.Spores ? Site.Glow : Dyes[K]);
            Batch->RegisterComponent();
        };
        Mount(Site.Shoots,Stem.Get());
        Mount(Site.Crowns,Heads[I].Get());
        Mount(Site.Spores,Grain.Get());

        const FVector Center=FReefDive::Garden(I);
        const FVector Away=Center.GetSafeNormal2D();
        const FVector Side(-Away.Y,Away.X,0);
        for (int K=0;K<6;++K)
        {
            const int Row=K%3-1;
            FVector& P=Site.Anchors[K];
            P=Center+Away*(194.*Row)+Side*((K>=3 ? -1. : 1.)*(289.-Row*Row*37.));
            P.Z=FReefFloor::Height(P);
        }
    }
    Stems.Reserve(6);
    Petals.Reserve(66);
    Motes.Reserve(96);
}

void FReefBloom::Show(bool Visible,const FReefDive& Dive)
{
    namespace TF=TideFlowers;
    if (!Sites[0].Shoots) return;
    if (Shown!=Visible)
    {
        Shown=Visible;
        LastTime=-1;
        for (auto& Site:Sites)
        {
            Site.Shoots->SetVisibility(Shown);
            Site.Crowns->SetVisibility(Shown);
            Site.Spores->SetVisibility(Shown);
        }
    }
    if (!Shown) return;
    // Keep the arrival and homecoming portraits clear of the vent.
    auto& Vent=Sites[TF::Spring];
    if (Vent.Shoots->IsVisible()!=Dive.Moving())
    {
        Vent.Shoots->SetVisibility(Dive.Moving());
        Vent.Crowns->SetVisibility(Dive.Moving());
        Vent.Spores->SetVisibility(Dive.Moving());
    }
    if (Dive.Time==LastTime) return;
    LastTime=Dive.Time;
    const double Time=Dive.Time;
    const FVector Eye=Dive.CameraPos;
    const FVector View(Eye.X-Dive.Pos.X,Eye.Y-Dive.Pos.Y,0);
    // The plant folds toward its root before the animal crosses a stem or
    // the lens enters the fronds. This uses the current boom, not just yaw.
    auto Clearance=[&](FVector P)
    {
        const double T=FMath::Clamp(FVector::DotProduct(P-Dive.Pos,View)/FMath::Max(1.,View.SizeSquared()),0.,1.);
        return FVector::Dist2D(P,Dive.Pos+View*T);
    };
    auto Upload=[](UInstancedStaticMeshComponent* Batch,const TArray<FTransform>& Poses)
    {
        if (Batch->GetInstanceCount()==0) Batch->AddInstances(Poses,false,false,false);
        else Batch->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
    };

    for (int I=0;I<4;++I)
    {
        auto& Site=Sites[I];
        const bool Spring=I==TF::Spring;
        if (Spring && !Dive.Moving()) continue;
        const bool Free=Dive.Mode==FReefDive::Roam;
        const bool Done=Free || (Spring ? Dive.Mode==FReefDive::Safe : (Dive.Visited&(1<<I))!=0);
        const bool Selected=!Done && I==Dive.Target;
        const bool Dormant=Spring && !Selected && !Done;
        const double Feed=Done ? 1. : Dive.ActiveBed==I ? FMath::SmoothStep(0.,1.,double(Dive.Restore)) : 0.;
        const double Flash=Dive.Last==I ? FMath::SmoothStep(.9,2.85,double(Dive.Flash)) : 0.;
        const double Ping=Selected ? FMath::SmoothStep(.35,1.5,double(Dive.Ping)) : 0.;
        const double Clock=Time*1.52+I*2.4;
        const double Pulse=.5+.5*FMath::Sin(Clock*1.6);
        const float Power=float((Dormant ? .21 : Done ? .49 : Selected ? 1.26 : .84)*
            (.87+.24*Pulse)+Flash*1.2+Ping*.94+(!Done ? Feed*.83 : 0.));
        const FLinearColor Mint(.14f,4.72f,2.95f);
        const FLinearColor Tint=FMath::Lerp(TF::Dyes[I],Mint,Done && !Spring ? .36f : 0.f);
        Site.Vein->SetVectorParameterValue(TEXT("Tint"),Tint*Power);
        Site.Glow->SetVectorParameterValue(TEXT("Tint"),TF::Tips[I]*Power);
        const FVector Center=FReefDive::Garden(I);
        const double Heading=Center.Rotation().Yaw;
        Stems.Reset();
        Petals.Reset();
        Motes.Reset();
        for (int K=0;K<6;++K)
        {
            const FVector P=Site.Anchors[K];
            const int Row=K%3-1;
            const double Phase=Clock+K*2.39996;
            const double Gap=Clearance(P);
            const double Open=FMath::SmoothStep(148.,271.,Gap);
            const double Grow=.006+.994*Open;
            const double Scale=(1.-.22*Row*Row)*Grow;
            const double Idle=Dormant ? .4 : Done ? .81+.19*Flash : 1.;
            const double Height=(Center.Z-P.Z-79.-Row*Row*144.+Row*34.+24.*FMath::Sin(Phase))*Grow*Idle;
            const double Lean=1.65*FMath::Sin(Phase);
            const FQuat Swing=FRotator(Lean,K*137.51,1.16*FMath::Cos(Phase*.82)).Quaternion();
            Stems.Emplace(Swing,P,FVector(Scale,Scale,Height/800.));
            const FVector Tip=P+Swing.RotateVector(FVector(0,0,Height));
            const double Reach=I==TF::Rain ? 173. : I==TF::Ember ? 196. : I==TF::Storm ? 150. : 172.;
            const double Bloom=FMath::Min(Scale*(.89+.22*Feed+.24*Flash+.08*Ping),FMath::Max(.006,(Gap-131.)/Reach));
            const int Number=I==TF::Rain ? 6 : I==TF::Ember ? 11 : I==TF::Storm ? 9 : 5;
            for (int J=0;J<Number;++J)
            {
                const double U=double(J)/Number;
                const double Drift=FMath::Sin(Phase+TF::Tau*U);
                double Yaw=360.*U+K*79.+8.*FMath::Sin(Phase);
                double Tilt=0.,Roll=0.,Length=1.;
                if (I==TF::Rain)
                {
                    Tilt=8.+13.*Drift+Feed*19.+(J%2)*26.;
                    Length=1.15+.16*Drift;
                }
                else if (I==TF::Ember)
                {
                    const double Spread=(J-5)*.2;
                    Yaw=Heading+90.+16.*FMath::Sin(Phase*.43);
                    Tilt=90.+Spread*(51.+32.*Feed)+6.*Drift;
                    Roll=90.+13.*Drift;
                    Length=1.25-Spread*Spread*.47;
                }
                else if (I==TF::Storm)
                {
                    Tilt=42.+(J%2)*19.-Feed*28.+8.*Drift;
                    Roll=11.*Drift;
                }
                else
                {
                    Yaw+=Time*46.;
                    Tilt=-9.-6.*Drift-Feed*8.;
                    Length=1.08+.25*Drift;
                }
                Petals.Emplace(FRotator(Tilt,Yaw,Roll),Tip,FVector(Bloom*Length));
            }
        }

        // Ascending pearls trace the volume of the restoration zone. A
        // travelling burst follows a successful hold. The spring's inner
        // helix originates on the bed and reaches up toward open water.
        const int Number=Spring ? 96 : 49;
        for (int J=0;J<Number;++J)
        {
            const bool Jet=Spring && J>=32;
            const double Grain=FMath::Sin(J*137.815+I*67.41);
            const double Age=Time*(Jet ? .227 : .146)+J*.618034+.31*Grain;
            const double T=Age-FMath::FloorToDouble(Age);
            const double A=J*2.39996+T*(Jet ? 3.7 : 1.35)+Time*.19+1.17*Grain;
            const double Radius=(Jet ? 79.+131.*T : 250.+69.*FMath::Sin(A*3.+Clock*.74))+
                169.*Flash*(1.-Flash)*4.+34.*Ping;
            FVector P=Center+FVector(FMath::Cos(A)*Radius,FMath::Sin(A)*Radius,0);
            if (Jet) P.Z=FMath::Lerp(FReefFloor::Height(P)+22.,2420.,T);
            else P.Z+=(T-.48)*772.+51.*FMath::Sin(2.*A+Clock)+117.*Flash;
            const double Gap=FMath::PointDistToSegment(P,Dive.Pos,Eye);
            const double S=.015+FMath::SmoothStep(105.,239.,Gap)*FMath::Sin(T*UE_DOUBLE_PI)*
                (1.68+.79*FMath::Sin(A*6.+Clock)+.72*Feed+1.22*Ping+1.8*Flash)*(Dormant ? .61 : 1.);
            Motes.Emplace(FQuat::Identity,P,FVector(S,S,S*(Jet ? 1.76 : 1.08)));
        }
        Upload(Site.Shoots,Stems);
        Upload(Site.Crowns,Petals);
        Upload(Site.Spores,Motes);
    }
}
