#include "HerdMarker.h"
#include "Terrain.h"
#include "BasinScenery.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace ShoreFlowers
{
using V=FVector3f;
enum ETone { Stem, Leaf, Saffron, Gold, Tip, Count };
constexpr double Radius=350.;
constexpr int PetalsPerSpike=11;
constexpr int GrainsPerSpike=6;

// Build the three reusable shapes in centimetres. All flowers share these
// meshes. Only instance transforms and the two luminous tints change in play.
struct FBloomMesh
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Groups[Count];
    const FName Names[Count]={TEXT("Reed"),TEXT("Jade"),TEXT("Saffron"),TEXT("Gold"),TEXT("Nectar")};

    FBloomMesh()
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
        for (int I=0;I<Count;++I)
        {
            Groups[I]=Data.CreatePolygonGroup();
            Attributes.GetPolygonGroupMaterialSlotNames()[Groups[I]]=Names[I];
        }
    }

    FVertexInstanceID Corner(V P,V Normal)
    {
        const auto Id=Data.CreateVertex();
        Attributes.GetVertexPositions()[Id]=P;
        const auto Index=Data.CreateVertexInstance(Id);
        Attributes.GetVertexInstanceUVs().Set(Index,0,FVector2f(P.X+P.Y,P.Z)*.01f);
        Attributes.GetVertexInstanceColors()[Index]=FVector4f(1,1,1,1);
        Attributes.GetVertexInstanceNormals()[Index]=Normal;
        const V Basis=FMath::Abs(Normal.X)<.9f ? V(1,0,0) : V(0,1,0);
        Attributes.GetVertexInstanceTangents()[Index]=V::CrossProduct(Basis,Normal).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Index]=1.f;
        return Index;
    }

    template<int Sides,class Surface,class Color>
    void Tube(int Length,Surface At,Color Tone)
    {
        FVertexInstanceID Rows[2][Sides];
        for (int I=0;I<=Length;++I)
        {
            const float T=float(I)/Length;
            auto& This=Rows[I%2];
            auto& Last=Rows[1-I%2];
            for (int J=0;J<Sides;++J)
            {
                const float A=-UE_TWO_PI*J/Sides;
                const V Along=At(FMath::Min(1.f,T+.002f),A)-At(FMath::Max(0.f,T-.002f),A);
                const V Around=At(T,A+.01f)-At(T,A-.01f);
                This[J]=Corner(At(T,A),V::CrossProduct(Around,Along).GetSafeNormal(1.e-15f,V(0,0,1)));
            }
            if (I==0) continue;
            for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                const FVertexInstanceID First[]={Last[J],Last[K],This[K]};
                const FVertexInstanceID Second[]={Last[J],This[K],This[J]};
                const auto Group=Groups[Tone(I-1,J)];
                Data.CreateTriangle(Group,First);
                Data.CreateTriangle(Group,Second);
            }
        }
    }

    UStaticMesh* Build(UMaterialInterface* Mat)
    {
        auto* Mesh=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        for (const FName& Name:Names)
            Mesh->GetStaticMaterials().Emplace_GetRef(Mat,Name).UVChannelData=FMeshUVChannelInfo(100.f);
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
    return V(13.f*T*T,6.f*FMath::Sin(T*UE_PI),-12.f+196.f*T);
}

UStaticMesh* Spike(UMaterialInterface* Mat)
{
    FBloomMesh M;
    const V Up(0,0,1);
    M.Tube<8>(12,[](float T,float A)
    {
        const float R=5.8f-2.85f*T;
        return Axis(T)+V(R*FMath::Cos(A),R*FMath::Sin(A),0);
    },[](int,int J){return J==1 ? Leaf : Stem;});

    // Long, folded lance leaves spring from a low rosette. Smaller leaves
    // climb the stalk in a golden-angle spiral and shade into orange bracts.
    for (int I=0;I<17;++I)
    {
        const float Phase=2.399963f*I;
        const V Out(FMath::Cos(Phase),FMath::Sin(Phase),0);
        const V Side(-Out.Y,Out.X,0);
        const bool Bract=I>=11;
        const V Start=Axis(I<8 ? .035f+.011f*I : .26f+.084f*(I-8));
        const float Span=Bract ? 27.f-(I-11)*2.1f : 84.f-3.6f*I;
        const float Rise=Bract ? 38.f : 48.f+3.7f*I;
        M.Tube<6>(7,[=](float T,float A)
        {
            const float Fold=FMath::Cos(A);
            const float W=.22f+(Bract ? 8.f : 12.f)*FMath::Sin(UE_PI*T);
            return Start+Out*(T*T*Span)+Side*(W*Fold+7.f*T*T)+
                Up*(T*Rise+(Bract ? 1.f : 16.f)*FMath::Sin(UE_PI*T)+W*(.41f*Fold*Fold+.17f*FMath::Sin(A)));
        },[Bract](int K,int J)
        {
            if (Bract) return K>=5 ? Gold : Saffron;
            return J==1 || J==4 || K<1 ? Stem : Leaf;
        });
    }

    // A tapered central cone with paired seed scales catches light above
    // the open petals. Its attachment is also the pivot for the live bloom.
    const V Heart=Axis(1);
    M.Tube<10>(10,[=](float T,float A)
    {
        const float R=.28f+(19.f-13.f*T)*FMath::Sin(UE_PI*T);
        return Heart+V(R*FMath::Cos(A),R*FMath::Sin(A),T*73.f-8.f);
    },[](int I,int J){return I>=7 ? Tip : (I+J)%3 ? Gold : Saffron;});
    for (int I=0;I<13;++I)
    {
        const float Phase=2.399963f*I;
        const V Out(FMath::Cos(Phase),FMath::Sin(Phase),0);
        const V Side(-Out.Y,Out.X,0);
        const V Base=Heart+Up*(I*3.6f)+Out*3.f;
        M.Tube<5>(5,[=](float T,float A)
        {
            const float W=.26f+6.5f*FMath::Sin(UE_PI*T);
            return Base+Up*(T*29.f)+Out*(T*(24.f-I*1.17f)+W*.43f*FMath::Cos(A))+Side*(W*FMath::Sin(A));
        },[](int K,int){return K==4 ? Tip : K<2 ? Saffron : Gold;});
    }
    return M.Build(Mat);
}

UStaticMesh* Petal(UMaterialInterface* Mat)
{
    FBloomMesh M;
    // Tapered throat, curled edges and a narrow ridge on the outer face.
    M.Tube<10>(11,[](float T,float A)
    {
        const float Across=FMath::Cos(A);
        const float Shape=FMath::Sin(UE_PI*T);
        const float W=.35f+(7.f+16.f*T)*Shape;
        return V(81.f*T,Across*W+5.f*T*T,8.f*Shape-14.f*T*T*T+
            W*(.48f*Across*Across+.17f*FMath::Sin(A)));
    },[](int I,int J)
    {
        if (I>=9 || (I>3 && J==7)) return Tip;
        return I<3 || J==0 || J==5 ? Saffron : Gold;
    });
    return M.Build(Mat);
}

UStaticMesh* Grain(UMaterialInterface* Mat)
{
    FBloomMesh M;
    M.Tube<4>(2,[](float T,float A)
    {
        const float W=.01f+.42f*FMath::Sin(UE_PI*T);
        return V(T-.5f,W*FMath::Cos(A),W*FMath::Sin(A));
    },[](int,int){return Tip;});
    return M.Build(Mat);
}
}

void FHerdMarker::Create(USceneComponent* Root)
{
    if (!Root || Spikes || !FApp::CanEverRender()) return;
    auto* Mat=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
    if (!ensure(Mat)) return;
    static TWeakObjectPtr<UStaticMesh> Reed,Blade,Seed;
    if (!Reed.IsValid()) Reed=ShoreFlowers::Spike(Mat);
    if (!Blade.IsValid()) Blade=ShoreFlowers::Petal(Mat);
    if (!Seed.IsValid()) Seed=ShoreFlowers::Grain(Mat);
    if (!ensure(Reed.IsValid() && Blade.IsValid() && Seed.IsValid())) return;
    Spikes=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
    Petals=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
    Pollen=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
    const FLinearColor Tints[ShoreFlowers::Count]={
        {.012f,.093f,.065f},{.051f,.38f,.159f},{1.38f,.199f,.011f},
        {3.1f,1.02f,.028f},{5.2f,3.15f,.38f}
    };
    UMaterialInstanceDynamic* Dyes[ShoreFlowers::Count];
    for (int I=0;I<ShoreFlowers::Count;++I)
    {
        Dyes[I]=UMaterialInstanceDynamic::Create(Mat,Spikes);
        Dyes[I]->SetVectorParameterValue(TEXT("Tint"),Tints[I]);
    }
    Gleam=Dyes[ShoreFlowers::Tip];
    Dust=UMaterialInstanceDynamic::Create(Mat,Pollen);
    auto Mount=[&](UInstancedStaticMeshComponent* Batch,UStaticMesh* Mesh)
    {
        Batch->SetupAttachment(Root);
        Batch->SetMobility(EComponentMobility::Movable);
        Batch->SetStaticMesh(Mesh);
        Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Batch->SetGenerateOverlapEvents(false);
        Batch->SetCanEverAffectNavigation(false);
        Batch->SetCastShadow(false);
        Batch->SetVisibleInRayTracing(false);
        Batch->SetAffectDistanceFieldLighting(false);
        Batch->SetReceivesDecals(false);
        Batch->SetVisibility(false);
        for (int I=0;I<ShoreFlowers::Count;++I) Batch->SetMaterial(I,Batch==Pollen ? Dust : Dyes[I]);
        Batch->RegisterComponent();
    };
    Mount(Spikes,Reed.Get());
    Mount(Petals,Blade.Get());
    Mount(Pollen,Seed.Get());
    StalkPoses.Reserve(Stems);
    PetalPoses.Reserve(Stems*ShoreFlowers::PetalsPerSpike);
    Motes.Reserve(Stems*ShoreFlowers::GrainsPerSpike+RimCount);
}

void FHerdMarker::Show(bool Visible,FVector Point,float Time,float Progress,bool Safe)
{
    if (!Spikes) return;
    if (!Visible)
    {
        if (Shown)
        {
            Spikes->SetVisibility(false);
            Petals->SetVisibility(false);
            Pollen->SetVisibility(false);
        }
        Shown=false;
        return;
    }
    Point.Z=0.;
    Progress=FMath::Clamp(Progress,0.f,1.f);
    const bool NewSite=!Shown || !Center.Equals(Point,.01);
    if (!NewSite && LastTime==Time && LastProgress==Progress && Completed==Safe) return;

    // The adults walk either side of the calf at lateral offsets up to 347
    // cm. Keep the stems beyond those lanes. Each companion plant follows
    // its own ground triangle. Slide a whole pair west at a blocked gate
    // so the eastern clump never grows through the rock or the adult lane.
    if (NewSite)
    {
        Center=Point;
        for (int Bank=0;Bank<2;++Bank)
        {
            const double Side=Bank ? 1. : -1.;
            auto GroundPoint=[&](int I,double Shift)
            {
                const int Pair=I/3,StemIndex=I%3;
                const double X=(Pair ? 134. : -134.)+(StemIndex-1)*67.;
                const double Y=StemIndex==1 ? 420. : StemIndex==0 ? 451. : 435.;
                return Center+FVector(X-Shift,Y*Side,0);
            };
            double Slide=0;
            for (;Slide<336.;Slide+=28.)
            {
                bool Clear=true;
                for (int I=0;I<6;++I)
                {
                    const FVector P=GroundPoint(I,Slide);
                    if (!BasinScenery::Resolve(P,53.f).Equals(P,.01)) { Clear=false; break; }
                }
                if (Clear) break;
            }
            for (int I=0;I<6;++I)
            {
                FVector& Root=Anchors[Bank*6+I];
                Root=GroundPoint(I,Slide);
                Root.Z=Terrain::Height(Root);
            }
        }
        for (int I=0;I<RimCount;++I)
        {
            const double A=2.*UE_DOUBLE_PI*I/double(RimCount);
            Rim[I]=Center+FVector(FMath::Cos(A),FMath::Sin(A),0)*ShoreFlowers::Radius;
            Rim[I].Z=Terrain::Height(Rim[I]);
        }
    }

    // Opening travels around the flowers as the herd gathers. The petals
    // release together on arrival. A restored checkpoint starts fully open.
    if (Safe && (!Completed || NewSite || Time<LastTime))
    {
        OpenedAt=NewSite || Time<LastTime ? Time-2.f : Time;
        StartProgress=LastProgress;
    }
    const double Age=Safe ? FMath::Max(0.,double(Time-OpenedAt)) : 0.;
    const double Bloom=FMath::SmoothStep(0.,.64,Age);
    const double Flash=FMath::Sin(UE_DOUBLE_PI*FMath::Min(1.,Age/1.43));
    const double Gather=Safe ? StartProgress : Progress;
    const double Clock=Time;
    const double Phase=.0019*Center.X+.0031*Center.Y;
    const int32 ColorStep=FMath::RoundToInt(24.*(Safe ? Flash : Gather));
    const int32 Key=ColorStep+(Safe ? 32 : 0);
    if (LastTint!=Key)
    {
        const float Strength=ColorStep/24.f;
        const float Light=1.f+Strength*(Safe ? 1.25f : .44f);
        Gleam->SetVectorParameterValue(TEXT("Tint"),FLinearColor(5.2f*Light,3.15f*Light,.38f*Light));
        Dust->SetVectorParameterValue(TEXT("Tint"),Safe ?
            FLinearColor(.07f*Light,4.9f*Light,3.9f*Light) :
            FLinearColor(6.f*Light,3.55f*Light,.46f*Light));
        LastTint=Key;
    }
    StalkPoses.Reset();
    PetalPoses.Reset();
    Motes.Reset();
    const FVector Up=FVector::UpVector;
    for (int I=0;I<Stems;++I)
    {
        const bool Main=I%3==1;
        const double Beat=Phase+I*2.399963;
        const double Sway=FMath::Sin(Clock*1.57+Beat);
        const double Height=(Main ? 1.07 : I%3==0 ? .68 : .47)+.066*FMath::Cos(3.74*I+Phase);
        const double Yaw=(I<6 ? -90. : 90.)+27.*(I%3-1);
        const FRotator Tilt(-3.1+2.4*Sway,Yaw,2.7*FMath::Sin(Clock*1.37+Beat));
        const FTransform StemPose(Tilt,Anchors[I],FVector(Height));
        StalkPoses.Add(StemPose);
        const FVector Heart=StemPose.TransformPosition(FVector(ShoreFlowers::Axis(1.f)));
        const double Fraction=(I/3)*.17+.025*(I%3);
        const double Stretch=FMath::SmoothStep(Fraction,Fraction+.43,Gather);
        const double Open=FMath::Lerp(.52*Stretch,1.,Bloom);
        for (int K=0;K<ShoreFlowers::PetalsPerSpike;++K)
        {
            const bool Outer=K<6;
            const double A=Beat+(Outer ? K/6. : (K-6+.5)/5.)*(2.*UE_DOUBLE_PI);
            const FVector Radial(FMath::Cos(A),FMath::Sin(A),0);
            const FVector Side(-Radial.Y,Radial.X,0);
            const double Nod=.043*FMath::Sin(Clock*2.5+Beat-.53*K);
            const double Angle=(Outer ? .49 : .24)+Open*(Outer ? .91 : .69)+Nod+.105*Flash;
            const FVector Dir=Up*FMath::Cos(Angle)+Radial*FMath::Sin(Angle);
            const FQuat Q=StemPose.GetRotation()*FRotationMatrix::MakeFromXY(Dir,Side).ToQuat();
            const FVector P=Heart+StemPose.TransformVector(Radial*5.+Up*(Outer ? -7. : 4.));
            const double Length=(Outer ? .83 : .94)+.07*FMath::Cos(Beat+K*2.1);
            PetalPoses.Emplace(Q,P,FVector(Length,.74+.21*Open,.95)*Height);
        }

        // Airborne grains taper in and out at the ends of each loop. Their
        // outward sweep on completion is independent of the petals' rhythm.
        for (int K=0;K<ShoreFlowers::GrainsPerSpike;++K)
        {
            const double Cycle=.224*Clock+I*.181+K/double(ShoreFlowers::GrainsPerSpike);
            const double U=Cycle-FMath::FloorToDouble(Cycle);
            const double A=Beat+K*2.4+Clock*.71+U*2.3;
            const FVector Out(FMath::Cos(A),FMath::Sin(A),0);
            const double Pulse=FMath::Sin(U*UE_DOUBLE_PI);
            const double Scale=(.06+Pulse)*Height*(1.+Flash*.71);
            const FVector P=Heart+Height*(Out*(37.+36.*U+Flash*87.)+Up*(8.+157.*U+Flash*55.));
            Motes.Emplace((Up+Out*(.4+Flash)).Rotation(),P,FVector(15.,10.,10.)*Scale);
        }
    }

    // Ground-level flecks show the true 3.5 m boundary without a solid wall.
    for (int I=0;I<RimCount;++I)
    {
        const double A=2.*UE_DOUBLE_PI*I/double(RimCount);
        const double Pulse=.5+.5*FMath::Cos(4.*A-2.47*Clock+Phase);
        const double Wave=FMath::SmoothStep(0.,.065,Gather-I/double(RimCount));
        const double Accent=Safe ? 1. : Wave;
        const FVector P=Rim[I]+Up*(15.+12.*Pulse+6.*Accent+39.*Flash);
        const FVector Tangent(-FMath::Sin(A),FMath::Cos(A),.22*Pulse);
        Motes.Emplace(Tangent.Rotation(),P,FVector(15.+10.*Pulse+8.*Accent,6.+2.*Accent,7.+3.*Pulse));
    }
    auto Draw=[](UInstancedStaticMeshComponent* Batch,const TArray<FTransform>& Poses)
    {
        if (!Batch->GetInstanceCount()) Batch->AddInstances(Poses,false,true,false);
        else Batch->BatchUpdateInstancesTransforms(0,Poses,true,true,true);
    };
    Draw(Spikes,StalkPoses);
    Draw(Petals,PetalPoses);
    Draw(Pollen,Motes);
    if (!Shown)
    {
        Spikes->SetVisibility(true);
        Petals->SetVisibility(true);
        Pollen->SetVisibility(true);
    }
    Shown=true;
    LastTime=Time;
    LastProgress=Progress;
    Completed=Safe;
}
