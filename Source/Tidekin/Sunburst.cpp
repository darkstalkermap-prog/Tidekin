#include "Sunburst.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/SkeletalMesh.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace ReedSunburst
{
using V=FVector3f;
using C=FLinearColor;
constexpr int Primaries=13;
constexpr int Coverts=Primaries-1;
const FVector Nape(41.35,0.,65.45);

FTransform SocketFrame(const FTransform& Bind)
{
    FTransform Frame=Bind.Inverse();
    Frame.SetLocation(Bind.InverseTransformPosition(Nape));
    return Frame;
}

C Pigment(float T,float Across)
{
    // Keep the eye and the chevrons on both surfaces. The warm translucent
    // effect comes from the pale trailing edge and progressively thinner vane.
    static const C Root(FColor(48,45,39)), Chestnut(FColor(134,57,17)), Copper(FColor(227,91,17));
    static const C Amber(FColor(255,161,28)), Light(FColor(255,223,112)), Pearl(FColor(255,248,184));
    static const C Jet(FColor(11,41,51)), Lagoon(FColor(8,135,142)), Mint(FColor(83,229,213));
    const float Edge=FMath::Abs(Across);
    const float Vee=T-.067f*Edge;
    const float Ring=FMath::Square((T-.708f)*10.4f)+FMath::Square(Across*1.31f);
    if (Ring<.11f) return Mint;
    if (Ring<.34f) return Jet;
    if (Ring<.63f) return Lagoon;
    if (Ring<.87f) return Pearl;
    if (Ring<1.16f) return Chestnut;
    if (Vee>.934f) return Pearl;
    if (Vee>.873f) return Mint;
    if (Vee>.814f) return Lagoon;
    if (Vee>.784f) return Jet;
    if (T<.12f) return Root;
    if (Edge>.964f) return T>.54f ? Light : Copper;
    if (Vee>.508f && Vee<.543f) return Chestnut;
    if (Vee>.473f && Vee<.508f) return Pearl;
    const float Luster=FMath::SmoothStep(.14f,.71f,Vee);
    const float Ray=.5f+.5f*FMath::Cos(134.f*Vee+2.f*Across);
    return FMath::Lerp(FMath::Lerp(Chestnut,Amber,Luster),Light,
        .12f*Ray+Luster*(.33f+.31f*Edge));
}

// Local +X points from the buried follicle to the tip. A narrow central
// rachis carries both halves of a cupped, gently recurved, nicked vane.
float Bow(float T)
{
    return 7.1f*T*T-1.35f*FMath::Sin(T*UE_PI);
}

float Depth(float T)
{
    return .053f+(.92f-.53f*T)*FMath::Sin(UE_PI*FMath::Pow(T,.72f));
}

V Vane(float T,float A)
{
    const float Across=FMath::Cos(A);
    const float Edge=FMath::Abs(Across);
    const float Gap1=1.f-FMath::SmoothStep(.002f,.031f,FMath::Abs(T-.436f-.061f*Edge));
    const float Gap2=1.f-FMath::SmoothStep(.004f,.026f,FMath::Abs(T-.752f-.051f*Edge));
    const float Notch=(Across<0 ? .31f*Gap1 : .26f*Gap2)*Edge;
    const float Width=.063f+2.97f*FMath::Pow(FMath::Max(0.f,FMath::Sin(T*UE_PI)),.73f)*
        (.56f+.78f*T)*(1.f-Notch);
    const float Cup=.14f*Width*Across*Across;
    return V(40.f*T,Width*Across,Bow(T)+Depth(T)*FMath::Sin(A)+Cup);
}

struct FBlade
{
    FMeshDescription Mesh;
    FStaticMeshAttributes Attributes{Mesh};
    const FName Surface=TEXT("SunburstVane"), Shaft=TEXT("SunburstShaft");

    FBlade()
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
    }

    FVertexInstanceID Point(V P,V N,C Dye,float U,float W)
    {
        const FVertexID Id=Mesh.CreateVertex();
        const FVertexInstanceID Corner=Mesh.CreateVertexInstance(Id);
        Attributes.GetVertexPositions()[Id]=P;
        Attributes.GetVertexInstanceNormals()[Corner]=N;
        const V Side=FMath::Abs(N.Y)>.93f ? V(0,0,1) : V(0,1,0);
        Attributes.GetVertexInstanceTangents()[Corner]=V::CrossProduct(Side,N).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
        Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(U,W));
        Attributes.GetVertexInstanceColors()[Corner]=FVector4f(Dye.R,Dye.G,Dye.B,1.f);
        return Corner;
    }

    template<int Sides,class Shape,class Color>
    void Loft(int Rows,FPolygonGroupID Slot,Shape At,Color Paint)
    {
        FVertexInstanceID Loops[2][Sides];
        for (int I=0;I<=Rows;++I)
        {
            auto& Ring=Loops[I%2];
            auto& Previous=Loops[1-I%2];
            const float T=float(I)/Rows;
            for (int J=0;J<Sides;++J)
            {
                const float A=-UE_TWO_PI*J/Sides;
                const V Around=At(T,A+.012f)-At(T,A-.012f);
                const V Along=At(FMath::Min(T+.003f,1.f),A)-At(FMath::Max(T-.003f,0.f),A);
                const V Normal=V::CrossProduct(Around,Along).GetSafeNormal(1.e-15f,V(0,0,1));
                Ring[J]=Point(At(T,A),Normal,Paint(T,A),T,float(J)/Sides);
            }
            if (I>0)
            {
                for (int J=0;J<Sides;++J)
                {
                    const int K=(J+1)%Sides;
                    const FVertexInstanceID A[]={Previous[J],Previous[K],Ring[K]};
                    const FVertexInstanceID B[]={Previous[J],Ring[K],Ring[J]};
                    Mesh.CreateTriangle(Slot,A);
                    Mesh.CreateTriangle(Slot,B);
                }
            }
            if (I==0 || I==Rows)
            {
                for (int J=1;J+1<Sides;++J)
                {
                    const FVertexInstanceID Cap[]={Ring[0],Ring[I ? J : J+1],Ring[I ? J+1 : J]};
                    Mesh.CreateTriangle(Slot,Cap);
                }
            }
        }
    }

    UStaticMesh* Make(UMaterialInterface* Pigments,UMaterialInterface* Glimmer)
    {
        const auto Leaf=Mesh.CreatePolygonGroup(), Spine=Mesh.CreatePolygonGroup();
        Attributes.GetPolygonGroupMaterialSlotNames()[Leaf]=Surface;
        Attributes.GetPolygonGroupMaterialSlotNames()[Spine]=Shaft;
        Loft<24>(48,Leaf,Vane,[](float T,float A){return Pigment(T,FMath::Cos(A));});
        // The raised central quill stops before the ocellus, preserving the
        // continuous pattern when lit from the back or viewed in profile.
        for (float Face:{-1.f,1.f})
        {
            Loft<6>(13,Spine,[Face](float U,float A)
            {
                const float T=.077f+.52f*U;
                const float R=.32f-.282f*U;
                return V(40.f*T,R*FMath::Cos(A),Bow(T)+Face*Depth(T)+R*.66f*FMath::Sin(A));
            },[](float,float){return C::White;});
        }
        auto* Shape=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        Shape->GetStaticMaterials().Emplace_GetRef(Pigments,Surface).UVChannelData=FMeshUVChannelInfo(40.f);
        Shape->GetStaticMaterials().Emplace_GetRef(Glimmer,Shaft).UVChannelData=FMeshUVChannelInfo(40.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Mesh};
        return Shape->BuildFromMeshDescriptions(LODs,Options) ? Shape : nullptr;
    }
};
}

void FSunburst::Create(UPoseableMeshComponent* Parent)
{
    if (!FApp::CanEverRender() || Plumes || !Parent) return;
    const auto* Skin=Cast<USkeletalMesh>(Parent->GetSkinnedAsset());
    if (!Skin) return;
    const FName Socket=TEXT("Neck");
    const auto& Bones=Skin->GetRefSkeleton();
    const int32 Neck=Bones.FindBoneIndex(Socket);
    if (Neck==INDEX_NONE) return;
    static TWeakObjectPtr<UStaticMesh> Shared;
    if (!Shared.IsValid())
    {
        auto* Pigments=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
        auto* Glimmer=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
        if (!Pigments || !Glimmer) return;
        Shared=ReedSunburst::FBlade().Make(Pigments,Glimmer);
    }
    if (!ensure(Shared.IsValid())) return;

    // The neck stays unscaled by skull width, jaw depth and cosmetic muzzle
    // edits. Undo the imported bind orientation once, preserving all later
    // bone animation and the skin component's juvenile and body scales.
    FTransform Bind=Bones.GetRefBonePose()[Neck];
    for (int I=Bones.GetParentIndex(Neck);I>=0;I=Bones.GetParentIndex(I))
        Bind=Bind*Bones.GetRefBonePose()[I];
    Plumes=NewObject<UInstancedStaticMeshComponent>(Parent->GetOwner());
    Plumes->SetupAttachment(Parent,Socket);
    Plumes->SetMobility(EComponentMobility::Movable);
    Plumes->SetRelativeTransform(ReedSunburst::SocketFrame(Bind));
    Plumes->SetStaticMesh(Shared.Get());
    Plumes->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    Plumes->SetGenerateOverlapEvents(false);
    Plumes->SetCanEverAffectNavigation(false);
    Plumes->SetVisibleInRayTracing(false);
    Plumes->SetAffectDistanceFieldLighting(false);
    Plumes->SetReceivesDecals(false);
    Plumes->SetVisibility(false);
    Gold=Plumes->CreateDynamicMaterialInstance(1);
    Plumes->RegisterComponent();
    Poses.Reserve(ReedSunburst::Primaries+ReedSunburst::Coverts);
}

void FSunburst::Show(float Growth,float Time,float Flare)
{
    Poses.Reset();
    if (Growth<=0 || (Plumes && (!Plumes->GetAttachParent() || !Plumes->GetAttachParent()->IsVisible())))
    {
        if (Visible) Plumes->SetVisibility(false);
        Visible=false;
        return;
    }
    const double Age=FMath::Clamp(double(Growth),0.,3.);
    const double Call=FMath::SmoothStep(0.,1.,double(Flare));
    const int32 Step=FMath::RoundToInt(Call*24.);
    if (Gold && LightStep!=Step)
    {
        const float Shine=Step/24.f;
        Gold->SetVectorParameterValue(TEXT("Tint"),FLinearColor(1.7f+7.f*Shine,.72f+3.85f*Shine,.085f+.96f*Shine));
        LightStep=Step;
    }

    const double First=FMath::SmoothStep(0.,1.,Age);
    const double Second=FMath::SmoothStep(1.,2.,Age);
    const double Last=FMath::SmoothStep(2.,3.,Age);
    const double Length=.71+.177*Second+.187*Last;
    const double Clock=Time;
    auto Blade=[&](double Index,bool Covert)
    {
        // Five primary rays in a tuft, nine in a half fan and thirteen in the
        // adult. Additional pairs grow from inside the dermis on both sides.
        const double N=FMath::Abs(Index);
        const double Edge=N/6.;
        const double Stage=N<=2 ? First : N<=4 ? Second : Last;
        const double Size=FMath::Max(.001,Stage);
        const double Drag=Clock*2.48-.29*N+(Covert ? .41 : 0.);
        const double Sway=.027*FMath::Sin(Drag)+.011*FMath::Sin(5.87*Clock+.52*Index);
        const double Fan=Index*(.181+.017*Call+.003*FMath::Sin(Drag))+
            .015*FMath::Sin(Clock*1.89+.21*Index);
        // The outer tips trail farther aft. The staggered coverts sit on
        // the back of the fan, filling in gaps between the longer shafts.
        const double Rake=.18+.28*Edge*Edge+(Covert ? .16 : 0.)-.137*Call+Sway;
        const FVector Axis(-Rake,FMath::Sin(Fan),FMath::Cos(Fan));
        const FVector Curl(-1.,.049*Index,.0);
        const FQuat Facing=FRotationMatrix::MakeFromXZ(Axis,Curl).ToQuat();
        const double Level=FMath::Square(Edge);
        const FVector Follicle(-2.6*Level-(Covert ? 2.65 : 0.),
                              Index*.85,-2.91*Level-(Covert ? .75 : 0.));
        const double Notch=.019*(1.-FMath::Cos(UE_DOUBLE_PI*N*.5));
        const double Span=Length*(1.-.156*Level-Notch)*(Covert ? .744 : 1.);
        const double Breadth=(.757+.122*Second+.145*Last)*(Covert ? .744 : 1.);
        Poses.Emplace(Facing,Follicle,Size*FVector(Span,Breadth,Span));
    };
    for (int I=0;I<ReedSunburst::Primaries;++I) Blade(I-6.,false);
    for (int I=0;I<ReedSunburst::Coverts;++I) Blade(I-5.5,true);
    if (!Plumes) return;
    if (!Plumes->GetInstanceCount()) Plumes->AddInstances(Poses,false,false,false);
    else Plumes->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
    if (!Visible) Plumes->SetVisibility(true);
    Visible=true;
}

void FSunburst::Outline(const FTransform& Bind,const FTransform& Neck,TFunctionRef<void(FVector,double)> Probe) const
{
    if (Poses.IsEmpty()) return;
    const FTransform Socket=ReedSunburst::SocketFrame(Bind)*Neck;
    for (const FTransform& Blade:Poses)
    {
        if (Blade.GetScale3D().X<.04) continue;
        // Use the same curved rachis, follicle and flare as the live instance.
        for (float T:{.59f,1.f})
        {
            const FVector Shaft(40.*T,0.,ReedSunburst::Bow(T));
            Probe(Socket.TransformPosition(Blade.TransformPosition(Shaft)),
                (T<1 ? 4. : 1.)*Blade.GetScale3D().GetMax()*Socket.GetScale3D().GetMax());
        }
    }
}
