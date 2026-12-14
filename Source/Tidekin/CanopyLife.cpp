#include "CanopyLife.h"
#include "CanopyTrail.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Engine/World.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace CloudBirds
{
using V=FVector3f;
using C=FLinearColor;
struct FForm
{
    FMeshDescription Data;
    FStaticMeshAttributes Skin{Data};
    FPolygonGroupID Pattern,Light;
    const FName Pigment=TEXT("Plumage"), Glow=TEXT("Nectar");

    FForm()
    {
        Skin.Register();
        Skin.GetVertexInstanceUVs().SetNumChannels(1);
        Pattern=Data.CreatePolygonGroup();
        Skin.GetPolygonGroupMaterialSlotNames()[Pattern]=Pigment;
    }

    // Tangents follow each ring. The contours may change axis between the
    // bird body, a curved feather and the petals of a flower.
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


const V Up(0,0,1);
const C Ink(FColor(13,18,33)), Iris(FColor(28,41,94)), Sea(FColor(10,93,140));
const C Jade(FColor(13,170,165)), Ice(FColor(115,243,209)), Milk(FColor(255,244,199));
const C Coal(FColor(10,9,18)), Claret(FColor(107,24,59)), Fire(FColor(243,57,42));
const C Mango(FColor(255,144,25)), Sun(FColor(255,208,61)), Bark(FColor(58,28,40));
const C Moss(FColor(24,85,60)), Leaf(FColor(108,195,81));
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }
float Round(float T) { return FMath::Sqrt(FMath::Max(.0004f,1.f-FMath::Square(T*2.f-1.f))); }

V Breast(float T,float A)
{
    const float F=Round(T)*(.47f+.6f*FMath::SmoothStep(.03f,.65f,T));
    return V(-51.f+94.f*T,21.f*F*FMath::Cos(A),22.f*F*FMath::Sin(A)+8.f*T*T);
}

void Body(FForm& M)
{
    M.Loft(30,24,[](float T,float A){return Breast(T,A);},[](float T,float A,V)
    {
        const float H=FMath::Sin(A);
        const float Bib=T-.13f*H;
        if (T<.18f) return Iris;
        if (H>.69f) return T>.58f ? Jade : Sea;
        if (H>.3f) return H>.57f ? Ice : Iris;
        if (Bib>.91f) return Milk;
        if (Bib>.68f) return FMath::Lerp(Fire,Sun,(Bib-.68f)*4.3f);
        if (H<-.51f) return Milk;
        return FMath::Lerp(Claret,Fire,T);
    });
    // Short coverts sit above the two much longer courtship streamers.
    for (int I=-2;I<=2;++I)
    {
        M.Loft(11,8,[=](float T,float A)
        {
            const float R=.25f+Round(T);
            return V(-27.f-(48.f-2.f*I*I)*T,I*(2.f+6.f*T)+R*6.2f*FMath::Cos(A),
                4.f+6.f*FMath::Sin(3.f*T)-I*I*.9f-R*1.91f*FMath::Sin(A));
        },[](float T,float,V){return T>.85f ? Ice : T>.63f ? Iris : Sea;});
    }
    for (int S : {-1,1}) for (int I=0;I<5;++I)
    {
        const float A=-.4f+.06f*I;
        const V P=Breast(.29f+.067f*I,S==1 ? A : UE_PI-A);
        M.Spot(P,V(1.75f,.74f,1.31f),Milk);
    }
}

void Head(FForm& M)
{
    M.Loft(22,22,[](float T,float A)
    {
        const float R=Round(T);
        return V(-21.f+42.f*T,18.3f*R*FMath::Cos(A),R*20.f*FMath::Sin(A)+T*6.f);
    },[](float T,float A,V)
    {
        const float H=FMath::Sin(A);
        if (H>.59f) return Jade;
        if (H>.29f) return Ice;
        if (H>-.21f) return Ink;
        if (H<-.56f && T>.43f) return Milk;
        return H<-.37f ? Mango : Fire;
    });
    // A short, hooked bill with a dark tip, lower mandible and nasal pits.
    M.Loft(17,14,[](float T,float A)
    {
        const float W=.26f+10.f*FMath::Pow(1.f-T,.61f);
        return V(13.f+36.f*T,1.22f*W*FMath::Cos(A),
            -2.f+7.f*FMath::Sin(T*2.49f)-11.f*T*T*T+W*FMath::Sin(A));
    },[](float T,float A,V)
    {
        if (T>.79f) return Ink;
        if (FMath::Sin(A)<-.58f) return Bark;
        return T<.18f ? Fire : FMath::Sin(A)>.53f ? Sun : Mango;
    });
    for (int S:{-1,1})
    {
        M.Spot(V(23,8.6f*S,4.4f),V(2.45f,1.53f,1.12f),Bark);
        const V Eye(6,16.2f*S,4.2f);
        M.Spot(Eye,V(6.3f,2.36f,6.1f),Sun,false,14);
        M.Spot(Eye+V(.43f,1.54f*S,.31f),V(4.95f,1.92f,4.95f),Coal,false,14);
        M.Spot(Eye+V(2.05f,3.18f*S,2.4f),V(1.38f,.79f,1.38f),C::White);
        M.Spot(Eye+V(-1.13f,3.37f*S,-.95f),V(.6f,.33f,.6f),Milk);
    }
    for (int I=-3;I<=3;++I)
    {
        M.Loft(12,8,[=](float T,float A)
        {
            const float R=.12f+Round(T);
            return V(-3.f-(38.f-I*I)*T+R*2.7f*FMath::Cos(A),
                (2.f+6.f*T)*I+R*4.85f*FMath::Sin(A),
                15.f+T*(25.f-I*I*1.53f)+9.f*FMath::Sin(UE_PI*T));
        },[](float T,float A,V)
        {
            if (T<.29f) return Claret;
            if (T>.83f) return Sun;
            return FMath::Cos(A)>.72f ? Mango : Fire;
        });
    }
}

void Leg(FForm& M)
{
    // The heel bends back and tucks into the belly as the foot swings up.
    M.Loft(13,8,[](float T,float A)
    {
        const float Hock=FMath::Sin(T*UE_PI);
        const float R=1.8f+4.f*T*T+.9f*FMath::Pow(Hock,13.f);
        return V(3.f-7.f*Hock,0,1.65f+30.f*T)+Ray(A)*R;
    },[](float T,float,V){return T>.68f ? Claret : Mango;});
    for (int I=-1;I<=2;++I)
    {
        const V U=Ray(I==2 ? UE_PI : I*.6f);
        const V Side(-U.Y,U.X,0);
        M.Loft(7,6,[=](float T,float A)
        {
            const float R=2.03f-1.87f*T;
            return V(3,0,1.99f)+U*T*(I==2 ? 10.f : 15.f)+Side*(R*FMath::Cos(A))+
                Up*(R*FMath::Sin(A)+.98f*FMath::Sin(T*4.9f)-T*.85f);
        },[](float T,float,V){return T>.72f ? Ink : Mango;});
    }
}

void Mantle(FForm& M,int S)
{
    M.Loft(22,18,[=](float T,float A)
    {
        const float Broad=.34f+.66f*Round(T);
        return V(-11.f+7.f*FMath::Sin(UE_PI*T)+Broad*20.f*FMath::Cos(A),
            S*56.f*T,5.f*FMath::Sin(UE_PI*T)-S*Broad*6.9f*FMath::Sin(A));
    },[](float T,float A,V P)
    {
        if (FMath::Cos(A)>.69f) return T<.38f ? Fire : Mango;
        if (P.Z<0) return FMath::Cos(A)<-.6f ? Iris : Milk;
        return FMath::Lerp(Sea,Jade,.15f+T*.85f);
    });
    for (int J=0;J<6;++J)
    {
        M.Loft(9,8,[=](float T,float A)
        {
            const float R=.15f+Round(T);
            return V(-2.f-(34.f+J*1.14f)*T,S*(6.f+7.f*J+T*6.f)+R*6.4f*FMath::Cos(A),
                5.f+5.f*FMath::Sin(.49f*J)-5.f*T*T-R*2.4f*FMath::Sin(A));
        },[](float T,float A,V)
        {
            if (T>.8f) return Ice;
            if (T>.57f) return Iris;
            return FMath::Cos(A)>.64f ? Sea : Jade;
        });
        M.Spot(V(-18.f,S*(9.f+7.f*J),7.f+5.f*FMath::Sin(.49f*J)),V(2.8f,2.57f,1.33f),Milk);
    }
}

void Primary(FForm& M)
{
    M.Loft(18,10,[](float T,float A)
    {
        const float R=(.07f+Round(T))*(.72f+.45f*T);
        const float Fold=FMath::Cos(A);
        return V(-68.f*T,10.6f*R*Fold,5.f*T*T+R*(2.f*Fold*Fold-1.79f*FMath::Sin(A)));
    },[](float T,float A,V)
    {
        if (T>.93f) return Milk;
        if (T>.72f) return T>.85f ? Ink : Ice;
        if (T>.58f) return Sea;
        return FMath::Abs(FMath::Cos(A))>.83f ? Ink : Iris;
    });
}

void Streamer(FForm& M,bool Tip)
{
    M.Loft(22,12,[=](float T,float A)
    {
        const float R=Tip ? 2.f+10.3f*FMath::Pow(FMath::Sin(UE_PI*T*.84f),3.f)*Round(T) : 5.9f-3.9f*T;
        return V(-(Tip ? 69.f : 56.f)*T,R*FMath::Cos(A),
            (Tip ? 10.f : 3.f)*FMath::Sin(UE_PI*T)-1.76f*FMath::Sin(A));
    },[=](float T,float A,V P)
    {
        if (!Tip) return FMath::Abs(FMath::Cos(A))>.78f ? Ink : Jade;
        const float Ring=FMath::Square((T-.63f)*4.5f)+FMath::Square(P.Y*.126f);
        if (Ring<.21f) return Ink;
        if (Ring<.67f) return Sun;
        if (Ring<1.1f) return Fire;
        if (Ring<1.6f) return Ink;
        return T>.91f ? Milk : T<.3f ? Jade : Ice;
    });
}

void Rosette(FForm& M)
{
    M.Loft(12,8,[](float T,float A)
    {
        return Up*(80.f*T-6.f)+Ray(A)*(3.f+7.f*FMath::Square(1.f-T));
    },[](float T,float A,V){return FMath::Lerp(Moss,Leaf,.39f*T+.25f+.18f*FMath::Sin(A*3));});
    for (int J=0;J<16;++J)
    {
        const V U=Ray(J*2.39996f), W(-U.Y,U.X,0);
        M.Loft(12,10,[=](float T,float A)
        {
            const float R=Round(T)*(.42f+.7f*T);
            const float Fold=FMath::Cos(A);
            return U*(T*(58.f-2.84f*J))+W*(R*14.f*Fold+T*T*5.f)+
                Up*(4.f+J*3.6f+23.f*FMath::Sin(T*2.81f)+T*J+R*(Fold*Fold*7.f+1.97f*FMath::Sin(A)));
        },[](float T,float A,V)
        {
            if (T>.91f) return Ice;
            return FMath::Abs(FMath::Cos(A))>.8f ? Leaf : FMath::Lerp(Moss,Jade,T);
        });
    }
}

void Petal(FForm& M,bool Gold)
{
    M.Loft(14,14,[](float T,float A)
    {
        const float R=Round(T)*(.34f+.72f*T);
        const float Fold=FMath::Cos(A);
        return V(T*64.f,Fold*R*17.f,16.f*FMath::Sin(T*4.f)+R*(11.f*Fold*Fold+2.7f*FMath::Sin(A)));
    },[=](float T,float A,V)
    {
        if (T>.81f || FMath::Abs(FMath::Cos(A))>.89f) return Gold ? Milk : Ice;
        if (T<.36f) return Gold ? Claret : Sea;
        return Gold ? FMath::Lerp(Fire,Sun,T) : FMath::Lerp(Jade,Ice,T);
    });
    M.Spot(V(48,0,4),V(5.8f,2.4f,2.72f),Milk,true);
}

void Fruit(FForm& M,bool Gold)
{
    M.Loft(18,24,[](float T,float A)
    {
        const float R=Round(T)*(.73f+.34f*FMath::Sin(T*4.f));
        return Up*(T*57.f-1.f)+Ray(A+T*.95f)*(R*(19.4f+2.7f*FMath::Cos(6*A)));
    },[=](float T,float A,V)
    {
        if (FMath::Cos(A*6.f)<-.75f) return Gold ? Mango : Jade;
        return Gold ? FMath::Lerp(Fire,Sun,T) : FMath::Lerp(Sea,Ice,T);
    });
    for (int I=0;I<6;++I)
    {
        M.Loft(11,8,[=](float T,float A)
        {
            const V U=Ray(I*UE_TWO_PI/6+T*.95f), W(-U.Y,U.X,0);
            const float R=Round(T);
            return Up*(T*55.f)+(U*(22.3f*R*(.73f+.34f*FMath::Sin(T*4.f))+1.6f*FMath::Cos(A))+
                W*(R*3.96f*FMath::Sin(A)));
        },[](float,float,V){return Milk;},true);
        M.Spot(Ray(I*UE_TWO_PI/6.f+1.f)*8.f+Up*55.f,V(3.f,3.f,8.f),Milk,true);
    }
}

using Trail=FCanopyTrail;
const FVector Across(.866025403784,-.5,0);
double BlendYaw(double From,double To,double U)
{
    return From+FMath::FindDeltaAngleDegrees(From,To)*U;
}
}

void FCanopyLife::Create(USceneComponent* Root)
{
    if (!Root || !Root->GetOwner() || Meshes[Chest] || !FApp::CanEverRender()) return;
    auto* Skin=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    auto* Glow=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
    if (!Skin || !Glow) return;
    for (int I=0;I<Parts;++I)
    {
        CloudBirds::FForm Form;
        switch (I)
        {
        case Chest: CloudBirds::Body(Form); break;
        case Face: CloudBirds::Head(Form); break;
        case Foot: CloudBirds::Leg(Form); break;
        case Left: case Right: CloudBirds::Mantle(Form,I==Right ? 1 : -1); break;
        case Flight: CloudBirds::Primary(Form); break;
        case Stream: case Plume: CloudBirds::Streamer(Form,I==Plume); break;
        case Leaves: CloudBirds::Rosette(Form); break;
        case MintPetal: case SunPetal: CloudBirds::Petal(Form,I==SunPetal); break;
        case MintSeed: case SunSeed: CloudBirds::Fruit(Form,I==SunSeed); break;
        }
        auto* Shape=Form.Build(Skin,Glow);
        if (!Shape) continue;
        auto* M=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        M->SetupAttachment(Root);
        M->SetMobility(EComponentMobility::Movable);
        M->SetStaticMesh(Shape);
        M->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        M->SetGenerateOverlapEvents(false);
        M->SetCanEverAffectNavigation(false);
        M->SetVisibleInRayTracing(false);
        M->SetAffectDistanceFieldLighting(false);
        M->SetReceivesDecals(false);
        M->SetVisibility(false);
        if (Shape->GetStaticMaterials().Num()>1)
        {
            const bool Amber=I==SunPetal || I==SunSeed;
            if (auto* Nectar=M->CreateDynamicMaterialInstance(1))
                Nectar->SetVectorParameterValue(TEXT("Tint"),Amber ? FLinearColor(9.f,4.1f,.27f) : FLinearColor(.61f,7.f,5.15f));
        }
        M->RegisterComponent();
        Meshes[I]=M;
    }
}

FVector FCanopyLife::Nest()
{
    return FCanopyTrail::Pad(FCanopyTrail::Goal)+CloudBirds::Across*291.;
}

FCanopyLife::FBird FCanopyLife::Bird(int Index,FVector Player,double Time,int Target,double Joined)
{
    using namespace CloudBirds;
    const FVector Summit=Trail::Pad(Trail::Goal);
    const double Phase=Index*2.39996;
    const double Beat=Time*(12.6+1.1*FMath::Sin(Phase))+Phase;
    const double Sway=FMath::Sin(Phase+Time*2.1);
    FBird B{Summit,FRotator::ZeroRotator,.97+.083*FMath::Sin(Phase),0.,Beat,10.*Sway,4.*FMath::Sin(Beat*.33)};
    if (Index==Chick)
    {
        B.Feet=Nest();
        B.Scale=.73;
        const double Welcome=FMath::SmoothStep(.05,1.44,Joined);
        const double Bounce=FMath::Max(0.,FMath::Sin(Joined*8.5))*(1.-FMath::SmoothStep(1.67,2.36,Joined))*Welcome;
        const double Chirp=FMath::Pow(FMath::Max(0.,FMath::Sin(3.5*Time)),5.);
        B.Facing.Yaw=BlendYaw(158.,-30.,Welcome);
        B.Feet.Z+=23.*Bounce;
        B.Turn=(1.-Welcome)*22.*Sway+4.*FMath::Sin(Time*4.);
        B.Nod=13.+17.*Chirp+Welcome*(6.+5.*FMath::Sin(Joined*3.));
        return B;
    }
    if (Index>=Guides && Index<Circle)
    {
        static constexpr int Sites[]={0,1,2,3,5,6,8,10,11};
        const int I=Sites[Index-Guides];
        const FVector Pad=Trail::Pad(I);
        const FVector To=Trail::Pad(Trail::Level(Target)==I+1 ? Target : I+1);
        const double Sign=I%2 ? -1. : 1.;
        const FVector Side(0,Sign,0);
        const FVector Point=Pad+Side*(.67*Trail::Radius(I));
        const double Dist=FVector::Dist(Player,Pad);
        // The first guide waits until the first jump. Other sentries wheel
        // away from an incoming animal, opening a route to the next branch.
        const double Lift=I==0 ? FMath::SmoothStep(56.,620.,Dist)*(1.-FMath::SmoothStep(1100.,1840.,Dist))
            : 1.-FMath::SmoothStep(364.,1040.,Dist);
        const double A=Phase+Time*1.37;
        const FVector Orbit(304.+232.*FMath::Sin(A),0,571.+64.*FMath::Sin(A*2.));
        B.Feet=Point+Lift*(Orbit+Side*(246.+195.*FMath::Cos(A)));
        B.Air=FMath::SmoothStep(.015,.45,Lift);
        const FVector Tangent(232.*FMath::Cos(A),-Sign*195.*FMath::Sin(A),0);
        B.Facing.Yaw=BlendYaw((To-Point).Rotation().Yaw,Tangent.Rotation().Yaw,B.Air);
        B.Facing.Roll=-Sign*14.*B.Air;
        B.Facing.Pitch=B.Air*8.*FMath::Cos(2.*A);
        B.Turn+=19.*Sway*(1.-B.Air);
        return B;
    }

    // Outriders travel in pairs along the high road. The last three birds
    // spiral in toward the chick when its call brings the parent home.
    const bool Final=Index==Parent || Index>=Flock-3;
    const int Member=Index==Parent ? 3 : Index-(Flock-3);
    const int Pair=Index-Circle;
    const double Gather=FMath::SmoothStep(0.,3.8,Joined);
    const FVector Center=Final ? Summit : Trail::Pad(Pair<2 ? 2 : 7);
    const double Radius=Final ? 1130.-Gather*475. : 1070.+(Pair%2)*250.;
    const double Angle=Final ? Time*.64+Member*UE_DOUBLE_PI*.5 : Time*.57+Pair*.43;
    B.Feet=Center+FVector(Radius*FMath::Cos(Angle),Radius*FMath::Sin(Angle),
        Final ? 650.-Gather*293.+88.*FMath::Sin(Angle*2.) : 856.+187.*(Pair%2)+78.*Sway);
    B.Facing=FRotator(6.*Sway,FMath::RadiansToDegrees(Angle)+90.,14.);
    B.Air=1;
    if (Index==Parent && Joined>=0)
    {
        const double U=FMath::SmoothStep(.02,2.86,Joined);
        const FVector Landing=Nest()+Across*142.;
        B.Feet=FMath::Lerp(B.Feet,Landing,U)+Across*(FMath::Sin(UE_DOUBLE_PI*U)*327.);
        B.Air=FMath::SmoothStep(0.,152.,B.Feet.Z-Summit.Z);
        // Commit to a turn direction at the call. Re-evaluating the shortest
        // arc each frame can spin the parent as it crosses the opposite heading.
        const double Arc=FMath::RadiansToDegrees(Joined*.64);
        const double StartYaw=FMath::Fmod(B.Facing.Yaw-Arc,360.);
        const double LandYaw=StartYaw+FMath::FindDeltaAngleDegrees(StartYaw,150.);
        B.Facing.Yaw=FMath::Lerp(StartYaw+Arc,LandYaw,FMath::SmoothStep(.09,.86,U));
        B.Facing.Roll*=B.Air;
        B.Facing.Pitch*=B.Air;
        B.Scale=FMath::Lerp(B.Scale,1.06,U);
        const double Bow=FMath::SmoothStep(2.76,3.52,Joined);
        B.Nod=FMath::Lerp(B.Nod,-8.-8.*FMath::Cos((Joined-3.56)*3.),Bow);
        B.Turn*=1.-Bow*.94;
    }
    return B;
}

FCanopyLife::FBloom FCanopyLife::Flower(int I,FVector Player,double Time,int Target,bool Harvested,double SinceLanding)
{
    const FVector Center=FCanopyTrail::Pad(I);
    const double Sign=I%2 ? 1. : -1.;
    const FVector P=Center+FVector(0,Sign*.68*FCanopyTrail::Radius(I),0);
    const double Approach=1.-FMath::SmoothStep(310.,1070.,FVector::Dist(Center,Player));
    const double Pulse=.5+.5*FMath::Sin(2.9*Time+I*1.51);
    const double Attuned=Target==I ? .9 : .32;
    const double Close=Harvested ? FMath::SmoothStep(.055,.78,SinceLanding) : 0.;
    const double Open=FMath::Lerp(.41+.28*Attuned+.26*Approach+.05*Pulse,.03,Close);
    const double Size=FMath::Lerp(.72+.22*Attuned+.12*Approach+.045*Pulse,.39,Close);
    const double Pop=Harvested ? FMath::Sin(UE_DOUBLE_PI*Close) : 0.;
    return {P,Open,Size,Pulse+1.7*Pop};
}

double FCanopyLife::Clearance(FVector Point,FVector Player,FVector Lens)
{
    const double Animal=FVector::Dist(Point,Player+FVector(0,0,42));
    const double Sight=FMath::PointDistToSegment(Point,Lens,Player+FVector(0,0,60));
    return FMath::Min(FMath::SmoothStep(153.,265.,Animal),FMath::SmoothStep(88.,213.,Sight));
}

void FCanopyLife::Pose(const FBird& B,bool Young,double Time,double Sight)
{
    const double Size=B.Scale*FMath::Max(.001,Sight);
    const double Air=B.Air;
    const double Wave=FMath::Sin(B.Beat);
    const double Rise=(Young ? 38. : 43.)+.9*FMath::Sin(Time*3.3+B.Scale)+Air*6.*Wave;
    const FTransform Frame(B.Facing,B.Feet+FCanopyTrail::Origin(),FVector(Size));
    const FVector Back(0,0,Rise);
    Poses[Chest].Add(FTransform(Back)*Frame);
    const FRotator Look(B.Nod,B.Turn,5.*FMath::Sin(B.Beat*.27));
    Poses[Face].Add(FTransform(Look,Back+FVector(29,0,22),FVector(Young ? 1.23 : 1.))*Frame);

    for (int S:{-1,1})
    {
        const double Swing=Air*(57.+7.*FMath::Sin(B.Beat+S));
        const FRotator Heel(-Swing,0,0);
        const FVector Hip(0,S*8.,Rise-13.);
        // Offset the upper end instead of moving the toes while perched.
        const FVector Toes=FMath::Lerp(FVector(0,S*8.,0),Hip-Heel.RotateVector(FVector(0,0,29)),Air);
        Poses[Foot].Add(FTransform(Heel,Toes)*Frame);

        // Fold at the shoulder, then let each primary lag the wrist slightly.
        const double Fluff=(Young ? 8. : 2.6)*FMath::Sin(B.Beat*.52);
        const double Lift=FMath::Lerp(Fluff,6.+41.*Wave,Air);
        const double Yaw=S*FMath::Lerp(69.,5.+5.*FMath::Cos(B.Beat),Air);
        const FVector Socket=Back+FVector(13,S*(18.-6.*Air),6);
        const FRotator Elbow(0,Yaw,-S*Lift);
        const FVector Fold(.39+.61*Air,.68+.32*Air,.84+.16*Air);
        const FTransform Wing(Elbow,Socket,Fold);
        Poses[S==1 ? Right : Left].Add(Wing*Frame);
        for (int J=0;J<7;++J)
        {
            const double V=J/6.;
            const FVector Wrist=Wing.TransformPosition(FVector(-7.-15.*V,S*(49.-30.*V),1.3));
            const double Spread=FMath::Lerp(5.+3.*V,70.-58.*V,Air);
            const double Flex=Air*(3.+51.*FMath::Sin(B.Beat-.69+.31*V));
            const FQuat Hinge=FRotator(0,0,-S*Flex).Quaternion();
            const FQuat Blade=FRotator(5.-V*3.,-S*Spread,-S*8.).Quaternion();
            const FVector Span((.49+.51*Air)*(1.-.32*V),.54+.46*Air,.81);
            Poses[Flight].Add(FTransform(Hinge*Blade,Wrist,Span)*Frame);
        }

        const double Length=Young ? .29 : .88+.12*Air;
        const double StreamYaw=S*(9.+3.*FMath::Cos(B.Beat*.36));
        const FRotator Root(11.+3.*Wave,StreamYaw,0);
        const FTransform Shaft(Root,Back+FVector(-32,S*4.,0),FVector(Length,1,1));
        Poses[Stream].Add(Shaft*Frame);
        const FRotator Fan(2.+10.*FMath::Sin(B.Beat*.39-1.),StreamYaw+4.*S,7.*S);
        Poses[Plume].Add(FTransform(Fan,Shaft.TransformPosition(FVector(-55,0,0)),
            FVector(Length,Young ? .57 : 1.,1.))*Frame);
    }
}

void FCanopyLife::Plant(const FBloom& B,bool Gold,double Time,double Sight)
{
    const double Size=FMath::Max(.001,Sight*B.Scale);
    const FTransform Frame(FRotator(0,B.Root.X*.05,2.6*FMath::Sin(Time*2.2+B.Root.Y)),
        FCanopyTrail::Origin()+B.Root,FVector(Size));
    Poses[Leaves].Add(Frame);
    for (int J=0;J<12;++J)
    {
        const bool Inside=J>=7;
        const double Yaw=Inside ? 36.+(J-7)*72. : J*360./7.;
        const double Stretch=Inside ? .76 : 1.;
        const double Pitch=78.-B.Open*(Inside ? 47. : 76.)+B.Pulse*6.+3.*FMath::Cos(Time*3.+J);
        const FVector Stem(0,0,Inside ? 73. : 68.);
        const FTransform Curl(FRotator(Pitch,Yaw,0.),Stem,FVector(Stretch,Stretch,.96));
        Poses[Gold ? SunPetal : MintPetal].Add(Curl*Frame);
    }
    const double Length=FMath::SmoothStep(.03,.47,B.Open);
    const FTransform Grain(FRotator(0,Time*64.,0),FVector(0,0,67.+12.*B.Open+6.*B.Pulse),
        FVector(.01+Length*(1.04+.12*B.Pulse)));
    Poses[Gold ? SunSeed : MintSeed].Add(Grain*Frame);
}

void FCanopyLife::Show(bool Visible,FVector Player,FVector Lens,float Time,int32 Visited,int Target,bool Home)
{
    if (!Meshes[Chest]) return;
    if (!Visible)
    {
        if (Shown) for (auto* M:Meshes) if (M) M->SetVisibility(false);
        Shown=false;
        return;
    }
    if (!Shown || Time<LastTime)
    {
        PriorBeds=Visited;
        for (double& T:Landed) T=-10.;
        Reunion=-1.;
    }
    if (!Home) Reunion=-1.;
    else if (Reunion<0) Reunion=Time;
    const double Joined=Reunion<0 ? -1. : Time-Reunion;
    for (auto& List:Poses) List.Reset();
    for (int I=0;I<Flock;++I)
    {
        const FBird B=Bird(I,Player,Time,Target,Joined);
        const double Room=Clearance(B.Feet+FVector(0,0,44),Player,Lens);
        Pose(B,I==Chick,Time,Room);
    }
    static_assert(UE_ARRAY_COUNT(Landed)==FCanopyTrail::Count);
    for (int I=1;I<FCanopyTrail::Count;++I)
    {
        if (I==FCanopyTrail::Goal) continue;
        const bool Taken=(Visited&(1<<I))!=0;
        if (Taken && !(PriorBeds&(1<<I))) Landed[I]=Time;
        const FBloom B=Flower(I,Player,Time,Target,Taken,Time-Landed[I]);
        const double Room=Clearance(B.Root+FVector(0,0,77),Player,Lens);
        Plant(B,FCanopyTrail::Gold(I),Time,Room);
    }
    for (int I=0;I<Parts;++I)
    {
        if (auto* M=Meshes[I])
        {
            if (!M->GetInstanceCount()) M->AddInstances(Poses[I],false,true,false);
            else M->BatchUpdateInstancesTransforms(0,Poses[I],true,true,true);
            if (!Shown) M->SetVisibility(true);
        }
    }
    LastTime=Time;
    PriorBeds=Visited;
    Shown=true;
}


