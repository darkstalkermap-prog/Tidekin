#include "CanopyForest.h"
#include "CanopyTrail.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInterface.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace CloudForest
{
constexpr float Tau=2.f*UE_PI;

using V=FVector3f;
using C=FLinearColor;
const V Up(0,0,1);
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }
C Dye(uint32 RGB) { return C(FColor((RGB>>16)&255,(RGB>>8)&255,RGB&255)); }
C Mix(C A,C B,float T) { return FMath::Lerp(A,B,FMath::Clamp(T,0.f,1.f)); }
struct FSurface
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Group;
    const FName Slot=TEXT("Cloudvine");
    explicit FSurface(int Count=1800)
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
        Group=Data.CreatePolygonGroup();
        Attributes.GetPolygonGroupMaterialSlotNames()[Group]=Slot;
        Data.ReserveNewVertices(Count);
        Data.ReserveNewVertexInstances(Count);
        Data.ReserveNewEdges(Count*3);
        Data.ReserveNewTriangles(Count*2);
        Data.ReserveNewPolygons(Count*2);
    }
    FVertexInstanceID Point(V P,C Color,V Normal)
    {
        const auto ID=Data.CreateVertex();
        const auto Corner=Data.CreateVertexInstance(ID);
        Attributes.GetVertexPositions()[ID]=P;
        Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(P.X+P.Z*.3f,P.Y)/128.f);
        Attributes.GetVertexInstanceNormals()[Corner]=Normal;
        const V Basis=FMath::Abs(Normal.Y)>.9f ? V(0,0,1) : V(0,1,0);
        Attributes.GetVertexInstanceTangents()[Corner]=V::CrossProduct(Basis,Normal).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
        Attributes.GetVertexInstanceColors()[Corner]=FVector4f(Color.R,Color.G,Color.B,Color.A);
        return Corner;
    }
    void Tri(FVertexInstanceID A,FVertexInstanceID B,FVertexInstanceID D)
    {
        const FVertexInstanceID Face[]={A,B,D};
        Data.CreateTriangle(Group,Face);
    }

    // Negative winding around a growing tip faces outward. The sample
    // derivative follows twists and folds without hard seams across a blade.
    template<int Sides,class Shape,class Pigment>
    void Tube(int Length,Shape At,Pigment Color)
    {
        FVertexInstanceID Rows[2][Sides];
        for (int I=0;I<=Length;++I)
        {
            const float T=float(I)/Length;
            auto& Row=Rows[I%2];
            auto& Last=Rows[1-I%2];
            for (int J=0;J<Sides;++J)
            {
                const float A=-Tau*J/Sides;
                const V Along=At(FMath::Min(1.f,T+.002f),A)-At(FMath::Max(0.f,T-.002f),A);
                const V Across=At(T,A+.02f)-At(T,A-.02f);
                Row[J]=Point(At(T,A),Color(T,A),V::CrossProduct(Across,Along).GetSafeNormal(1.e-15f,Up));
            }
            if (I==0) continue;
            for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                Tri(Last[J],Last[K],Row[K]);
                Tri(Last[J],Row[K],Row[J]);
            }
        }
    }

    UStaticMesh* Bake(UMaterialInterface* Mat)
    {
        auto* Asset=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        auto& Material=Asset->GetStaticMaterials().Emplace_GetRef(Mat,Slot);
        Material.UVChannelData=FMeshUVChannelInfo(128.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Asset->BuildFromMeshDescriptions(LODs,Options) ? Asset : nullptr;
    }
};

float Noise(float X,float Y,float Scale)
{
    return FMath::PerlinNoise2D(FVector2D(X/Scale,Y/Scale));
}


constexpr int Sides=FCanopyForest::Segments;
double PadEdge(int Site)
{
    // Circumscribe the walking circle. The middle of every chord is
    // tangent to the same disk used by the movement simulation.
    return FCanopyTrail::Radius(Site)/FMath::Cos(UE_DOUBLE_PI/Sides);
}
}

FVector FCanopyForest::RimPoint(int Site,int Vertex)
{
    const double A=-2.*UE_DOUBLE_PI*Vertex/Segments;
    return FCanopyTrail::Pad(Site)+FVector(FMath::Cos(A),FMath::Sin(A),0)*CloudForest::PadEdge(Site);
}

double FCanopyForest::FoliageScale(FVector P,FVector Player,FVector Lens,double Reach)
{
    const double Gap=FMath::PointDistToSegment(P,Player,Lens);
    const double View=FMath::SmoothStep(39.,Reach+109.,Gap);
    const double Near=FMath::SmoothStep(112.,Reach+147.,FVector::Distance(P,Player));
    return FMath::Min(View,Near);
}

namespace CloudForest
{
// The bark gets narrower beneath a shelf and swells near the buttress.
// Radial furrows follow the grain of the tree instead of world height.
float Rib(float A,float T,float Seed)
{
    const float Grain=A+T*.67f+.042f*FMath::Sin(4.f*A+Seed+3.f*T)+Seed;
    return .57f*FMath::Sin(7.f*Grain)+.30f*FMath::Cos(11.f*Grain+Seed)+
        .21f*FMath::Sin(21.f*Grain+2*T)+.10f*FMath::Cos(37.f*Grain+Seed);
}
C Bark(float A,float T,float Seed)
{
    const float Grain=Rib(A,T,Seed);
    const float Crack=.5f+.5f*FMath::Sin(35*A+T*23.f+Seed+1.1f*Grain);
    const float Tint=.44f+.37f*Grain+.19f*Crack+.094f*FMath::Sin(17.f*A+Seed);
    C Wood=Mix(Dye(0x2a1823),Dye(0x9e5432),Tint);
    Wood=Mix(Wood,Dye(0xd4904d),.58f*FMath::SmoothStep(.57f,.91f,Grain));
    const float Lichen=FMath::SmoothStep(.52f,.89f,FMath::Cos(Seed+9*A+5*T)+.43f*Grain-.14f*Crack);
    return Mix(Wood,Dye(0x344e31),Lichen*.76f);
}
C DiskColor(V P,float U,float A,int Site)
{
    const float D=Noise(P.X,P.Y,134)+.53f*Noise(P.X,P.Y,54)+.3f*Noise(P.X,P.Y,31);
    const float Scar=U+.024f*FMath::Cos(A*4.f+Site)*U+.018f*FMath::Sin(A*7.f)*U+.039f*D;
    const float Annual=.5f+.5f*FMath::Sin(70.f*Scar+3.f*FMath::Sin(Scar*12.f));
    const float Fleck=Noise(P.X,P.Y,22);
    const float Moss=FMath::SmoothStep(.29f,.79f,U+D*.66f+.06f*FMath::Cos(6.f*A+Site));
    const C Timber=Mix(Dye(0x78442a),Dye(0xd99954),.25f+.46f*Annual+.32f*D);
    C Green=Mix(Dye(0x174329),Dye(0x91ab33),.56f+.67f*D+.25f*Fleck);
    Green=Mix(Green,Dye(0x277347),FMath::SmoothStep(.13f,.69f,-D+Fleck*.65f));
    C Ground=Mix(Timber,Green,Moss);
    // Tiny flecks of sun between the leaves. The crown rim is a brighter
    // band of new growth that remains readable when landing from above.
    Ground=Mix(Ground,Dye(0xf1cc65),.37f*FMath::SmoothStep(.23f,.64f,Fleck+.52f*D));
    const float Verge=FMath::SmoothStep(.89f,1.f,U+.07f*D);
    return Mix(Ground,FCanopyTrail::Gold(Site) ? Dye(0xf5a83c) : Dye(0xb4cd50),Verge*.87f);
}

void WoodLimb(FSurface& M,V Begin,V End,V Bow,float Base,float Tip,float Seed)
{
    const V Axis=(End-Begin).GetSafeNormal();
    const V Across=V::CrossProduct(Axis,FMath::Abs(Axis.Z)>.85f ? V(0,1,0) : Up).GetSafeNormal();
    const V Other=V::CrossProduct(Axis,Across);
    M.Tube<10>(8,[=](float T,float A)
    {
        const float R=FMath::Lerp(Base,Tip,T)*(1.f+.09f*FMath::Sin(A*4.f+Seed+T*3.f));
        return FMath::Lerp(Begin,End,T)+Bow*(4.f*T*(1.f-T))+
            R*(Across*FMath::Cos(A)+Other*(FMath::Sin(A)*1.14f));
    },[=](float T,float A)
    {
        return Mix(Bark(A,T,Seed),Dye(0x69802d),.45f*FMath::SmoothStep(.6f,.95f,FMath::Sin(A)));
    });
}

UStaticMesh* Platforms(UMaterialInterface* Mat)
{
    constexpr int Levels=38,Disk=23;
    FSurface M((Levels+Disk+8)*Sides*FCanopyTrail::Count);
    for (int S=0;S<FCanopyTrail::Count;++S)
    {
        const V Center(FCanopyTrail::Pad(S));
        const float Seed=1.713f*S;
        const float R=float(PadEdge(S));
        const float Depth=Center.Z+3310.f;
        FVertexInstanceID Rows[2][Sides];
        auto Join=[&](int Index)
        {
            auto& Row=Rows[Index%2];
            auto& Prev=Rows[1-Index%2];
            for (int J=0;J<Sides;++J)
            {
                const int K=(J+1)%Sides;
                M.Tri(Prev[J],Prev[K],Row[K]);
                M.Tri(Prev[J],Row[K],Row[J]);
            }
        };
        for (int I=0;I<=Levels;++I)
        {
            const float U=1.f-float(I)/Levels;
            const float T=U*(.22f+.78f*U);
            const float H=T*Depth;
            const V Lean=Ray(Seed+T*3.f)*(T*R*.54f);
            const float Hood=FMath::SmoothStep(.012f,.54f,H/R);
            const float Lip=FMath::SmoothStep(.0f,.145f,H/R);
            const float Profile=1.f-.42f*Hood+.16f*T*T;
            for (int J=0;J<Sides;++J)
            {
                const float A=-Tau*J/Sides;
                const V Out=Ray(A);
                const float Flute=Rib(A,T,Seed);
                const float Width=R*FMath::Min(1.f,Profile*(1.f+Flute*(.165f*Hood+.036f*Lip)));
                V P=Center+Lean+Out*Width-Up*H;
                if (I==Levels) P=V(FCanopyForest::RimPoint(S,J));
                const V Side(-Out.Y,Out.X,0);
                const float Ridge=Rib(A-.03f,T,Seed)-Rib(A+.03f,T,Seed);
                const V N=(Out+Side*(Ridge*2.4f*Hood)-Up*(1.19f*Lip*(1.f-Hood))).GetSafeNormal();
                C Tone=Bark(A,T,Seed);
                const float Coat=1.f-FMath::SmoothStep(.03f,.31f,H/R+.10f*Flute+.08f*FMath::Cos(9*A));
                Tone=Mix(Tone,Mix(Dye(0x28572c),Dye(0x8ca733),.54f+.46f*Flute),Coat);
                Rows[I%2][J]=M.Point(P,Tone,N);
            }
            if (I) Join(I);
        }

        for (int I=0;I<Disk;++I)
        {
            const float U=1.f-float(I)/Disk;
            for (int J=0;J<Sides;++J)
            {
                const float A=-Tau*J/Sides;
                const V P=FMath::Lerp(Center,V(FCanopyForest::RimPoint(S,J)),U);
                Rows[I%2][J]=M.Point(P,DiskColor(P,U,A,S),Up);
            }
            if (I) Join(I);
        }
        const auto Hub=M.Point(Center,DiskColor(Center,0,0,S),Up);
        auto& Last=Rows[(Disk-1)%2];
        for (int J=0;J<Sides;++J) M.Tri(Last[J],Last[(J+1)%Sides],Hub);

        // Tapered climbing ribs run up from the trunk and split beneath
        // the moss shelf. Their tips disappear back into the wooden lip.
        for (int J=0;J<9;++J)
        {
            const float A=Tau*J/9.f+Seed;
            const V Out=Ray(A),Side(-Out.Y,Out.X,0);
            const V Start=Center+R*(Ray(A-.36f)*.37f-Up*(1.38f+.48f*FMath::Cos(Seed+A*3)));
            const V End=Center+R*(Out*.89f-Up*.124f);
            WoodLimb(M,Start,End,R*(Side*.16f-Out*.09f+Up*.18f),R*.175f,R*.061f,A);
            WoodLimb(M,Center+R*(Out*.42f-Up*.57f),End+R*Side*.23f,
                R*(Side*.08f+Up*.13f),R*.124f,R*.044f,A+.47f);
        }
    }
    return M.Bake(Mat);
}
// Flexible ribbed blades have a bright middle vein and a turned edge.
// A wind mask is encoded in the vertex alpha for the shared leaf shader.
void Leaf(FSurface& M,V P,V Forward,V Side,float Width,float Curve,C Dark,C Bright)
{
    const V Lift=V::CrossProduct(Forward,Side).GetSafeNormal(1.e-6f,Up);
    M.Tube<6>(6,[=](float T,float A)
    {
        const float W=.18f+Width*FMath::Sin(UE_PI*T)*(.8f+.37f*T);
        const float U=FMath::Cos(A);
        return P+Forward*T+Side*(W*U)+Lift*(Curve*FMath::Sin(T*UE_PI)+W*(.53f*U*U+.11f*FMath::Sin(A)));
    },[=](float T,float A)
    {
        const float Vein=FMath::Abs(FMath::Cos(A));
        C Color=Mix(Dark,Bright,.26f+.71f*T-.21f*Vein+.12f*FMath::Sin(17*T+A));
        Color.A=.13f+.87f*T*T;
        return Color;
    });
}

UStaticMesh* Palm(UMaterialInterface* Mat)
{
    FSurface M;
    for (int I=0;I<9;++I)
    {
        const float A=(I-4)*.39f;
        const V Out=Ray(A),Side(-Out.Y,Out.X,0);
        const float Reach=79.f+31.f*FMath::Cos(2.4f*A);
        const float Rise=I%2 ? 62.f-14.f*FMath::Abs(A) : -62.f;
        const V Tip=Out*Reach+Up*Rise;
        Leaf(M,-Up*4.f,Tip,Side,19.f,27.f,Dye(0x0b3531),I%2 ? Dye(0x8dc936) : Dye(0x1a9f64));
        for (int Sign:{-1,1})
        {
            const V Start=Tip*.45f+Up*23.f;
            Leaf(M,Start,Tip*.36f+Side*(Sign*24.f)-Up*9.f,Side,8.f,6.f,Dye(0x16563c),Dye(0x74bc3a));
        }
    }
    return M.Bake(Mat);
}

UStaticMesh* Fern(UMaterialInterface* Mat)
{
    FSurface M;
    auto Spine=[](float T){return V(128.f*T,0,56.f*FMath::Sin(3.6f*T)-16.f*T);};
    M.Tube<6>(15,[=](float T,float A)
    {
        return Spine(T)+V(0,FMath::Cos(A),FMath::Sin(A))*(2.67f-2.32f*T);
    },[](float T,float){return Mix(Dye(0x35652e),Dye(0xd9e653),T);});
    for (int I=0;I<12;++I)
        for (int Sign:{-1,1})
        {
            const float T=.09f+.074f*I+.012f*Sign;
            const float Reach=10.f+34.f*FMath::Sin(UE_PI*T);
            const V Dir(Reach*.45f,Reach*Sign,-Reach*.39f);
            Leaf(M,Spine(T),Dir,V(float(-Sign),0,0),6.f,6.f,Dye(0x155139),I%2 ? Dye(0xa9c849) : Dye(0x6aab2e));
        }
    return M.Bake(Mat);
}

V Strand(float T)
{
    const float Sway=FMath::Sin(T*7.2f);
    return V(52.f*FMath::Sin(T*UE_PI)+17.f*Sway,24.f*T*FMath::Sin(9.f*T),-T*684.f);
}
UStaticMesh* Hanging(UMaterialInterface* Mat)
{
    FSurface M;
    M.Tube<7>(28,[](float T,float A)
    {
        return Strand(T)+Ray(-A)*(8.1f-7.7f*T);
    },[](float T,float A)
    {
        C Tone=Mix(Dye(0x44331b),Dye(0x88ad38),.36f*T+.37f*FMath::Cos(A));
        Tone.A=T;
        return Tone;
    });
    for (int I=0;I<23;++I)
    {
        const float T=.023f+.0425f*I;
        const V Out=Ray(I*2.39996f),Side(-Out.Y,Out.X,0);
        const float L=44.f-22.f*T;
        Leaf(M,Strand(T),Out*(L*.82f)-Up*L,Side,L*.36f,10.f,Dye(0x15482c),I%3 ? Dye(0x65a83b) : Dye(0xb5b738));
    }
    return M.Bake(Mat);
}

UStaticMesh* Blossom(UMaterialInterface* Mat)
{
    FSurface M;
    for (int I=0;I<3;++I)
    {
        const V Base=V(9,0,-4);
        const V Tip(23.f+11.f*I,(I-1)*24.f,46.f-I*9.f);
        M.Tube<6>(6,[=](float T,float A)
        {
            return FMath::Lerp(Base,Tip,T)+Up*(7.f*FMath::Sin(UE_PI*T))+Ray(A)*2.7f;
        },[](float T,float){return Mix(Dye(0x1b4c2a),Dye(0xe25036),T);});
        for (int J=0;J<7;++J)
        {
            const V Out=Ray(Tau*J/7.f+I);
            const V Side(-Out.Y,Out.X,0);
            Leaf(M,Tip,Out*(28.f-I*3.f)+Up*(J%2 ? 14.f : 5.f),Side,12.f,8.f,
                Dye(0xb00f45),I==1 ? Dye(0xff9926) : Dye(0xff4585));
        }
        M.Tube<8>(5,[=](float T,float A)
        {
            return Tip+Up*(19.f*T)+Ray(A)*(.27f+9.f*FMath::Sin(T*UE_PI));
        },[](float T,float){return Mix(Dye(0xff7046),Dye(0xffee74),T);});
    }
    return M.Bake(Mat);
}

// Tiny sunlit leaf fragments on the moss lie flush with the clearing.
UStaticMesh* Mulch(UMaterialInterface* Mat)
{
    FSurface M(160);
    for (int I=0;I<7;++I)
    {
        const V Out=Ray(2.39996f*I),Side(-Out.Y,Out.X,0);
        const V Base=Out*(2.f+2.4f*I);
        const C Tint=I%3==0 ? Dye(0xe0a037) : I%2 ? Dye(0x6c9b2d) : Dye(0xbb5c25);
        M.Tube<4>(4,[=](float T,float A)
        {
            return Base+Out*(T*(23.f-I*1.51f))+Side*(6.1f*FMath::Cos(A)*FMath::Sin(UE_PI*T))+
                Up*(.42f+T*.91f+.17f*FMath::Sin(A)+.83f*FMath::Sin(UE_PI*T));
        },[=](float T,float A){return Mix(Dye(0x513321),Tint,T+.26f*FMath::Cos(A));});
    }
    return M.Bake(Mat);
}

// A forest of irregular, overlapping crowns, each sculpted from several
// asymmetrical clusters. Distant versions omit the smallest leaf whorls.
UStaticMesh* Foliage(UMaterialInterface* Mat,bool Bright)
{
    FSurface M;
    const C Base=Bright ? Dye(0x144634) : Dye(0x072e31);
    const C Tint=Bright ? Dye(0x94b92e) : Dye(0x3d9654);
    for (int I=0;I<7;++I)
    {
        const float A0=I*2.39996f;
        const V P=Ray(A0)*(I ? 196.f+64.f*FMath::Sin(A0) : 0.f)+Up*(I ? 38.f*FMath::Sin(I*3.8f) : 105.f);
        const float Size=I ? 171.f+45.f*FMath::Cos(A0) : 223.f;
        M.Tube<12>(7,[=](float T,float A)
        {
            const float Bump=1.f+.14f*FMath::Cos(5.f*A+A0+6.f*T)+.11f*FMath::Cos(3.f*A-8.f*T);
            const float R=Size*FMath::Sin(T*UE_PI)*Bump+.6f;
            return P+Ray(A)*R+Up*(Size*(T-.44f)*1.16f+R*.18f*FMath::Sin(5.f*A+A0+2.f*T));
        },[=](float T,float A)
        {
            const float Dapple=.29f*FMath::Cos(5.f*A+A0+17.f*T)+.16f*FMath::Sin(7.f*A+I);
            C Tone=Mix(Base,Tint,T*T+.10f+Dapple);
            Tone=Mix(Tone,Dye(0xceca4c),FMath::SmoothStep(.91f,1.56f,T+Dapple)*.49f);
            return Tone;
        });
        if (!Bright) continue;
        for (int J=0;J<7;++J)
        {
            const V Out=Ray(Tau*J/7.f+A0),Side(-Out.Y,Out.X,0);
            const V At=P+Out*(Size*.69f)+Up*(Size*.19f);
            Leaf(M,At,Out*(Size*.72f)+Up*(Size*.12f),Side,Size*.19f,32.f,Base,Tint);
        }
    }
    return M.Bake(Mat);
}

UStaticMesh* Sentinel(UMaterialInterface* Mat)
{
    FSurface M(3000);
    M.Tube<36>(31,[](float T,float A)
    {
        const float R=(.46f+361.f*(1.f-T*.54f)*(T>.99f ? 0.f : 1.f))*(1.f+.19f*Rib(A,T,.7f));
        return Ray(A)*R+Ray(6.f*T)*((1.f-T)*331.f)-Up*((1.f-T)*6160.f);
    },[](float T,float A){return Bark(A,T,.7f);});
    for (int J=0;J<7;++J)
    {
        const V Out=Ray(2.39996f*J);
        const V Base=-Up*(470.f+J*210.f);
        const V End=Out*(553.f+61.f*J)-Up*(J*194.f);
        WoodLimb(M,Base,End,Out*109.f-Up*84.f,137.f,19.f,J*.8f);
    }
    return M.Bake(Mat);
}

UStaticMesh* Understory(UMaterialInterface* Mat)
{
    constexpr int Half=71;
    FSurface M((Half*2+1)*(Half*2+1));
    FVertexInstanceID Rows[2][Half*2+1];
    for (int J=0;J<=2*Half;++J)
    {
        auto& Row=Rows[J%2];
        auto& Prev=Rows[1-J%2];
        for (int I=0;I<=2*Half;++I)
        {
            const float X=395.f*(I-Half),Y=395.f*(J-Half);
            const float Ripple=Noise(X,Y,851.f);
            const float Ridge=Noise(X,Y,3920.f)+Ripple*.34f;
            const float Edge=FMath::SmoothStep(5900.f,17700.f,FVector2f(X*.61f,Y).Size());
            const float Height=-2420.f+482.f*Ridge+Edge*(3010.f+3210.f*Ridge);
            C Tone=Mix(Dye(0x063130),Dye(0x397043),.27f+Ripple+.41f*Ridge);
            Tone=Mix(Tone,Dye(0x568580),Edge*.64f);
            Row[I]=M.Point(V(X,Y,Height),Tone,V(.23f*Ripple,.2f*Ridge,1).GetSafeNormal());
            if (I && J)
            {
                M.Tri(Prev[I-1],Row[I-1],Prev[I]);
                M.Tri(Prev[I],Row[I-1],Row[I]);
            }
        }
    }
    return M.Bake(Mat);
}
enum ELayer { Wood, Valley, Spire, Shade, Canopy, Duff, Sash, Fan, Frond, Orchid, LayerCount };
constexpr float MaxRange[LayerCount]={0,0,0,0,0,4100,7700,6250,4700,6700};

struct FNursery
{
    TArray<FTransform> Instances[LayerCount];
    FRandomStream Stream{713556};
    float Rand(float A,float B){return Stream.FRandRange(A,B);}
    void Add(ELayer Kind,FVector P,double Yaw,FVector Size)
    {
        Instances[Kind].Emplace(FRotator(0,Yaw,0),P,Size);
    }
    void Tree(FVector P,float Width,bool Near)
    {
        const double Heading=Rand(0,360);
        const FVector Scale(Width,Width,(P.Z+3450.)/6160.);
        const FTransform Stem(FRotator(0,Heading,0),P,Scale);
        Instances[Spire].Add(Stem);
        const double Spread=Width*Rand(1.31f,1.89f);
        Add(Near ? Canopy : Shade,P,Heading+60.,FVector(Spread,Spread*1.09,Spread*1.42));
        for (int J=0;J<7;++J)
        {
            const FVector Branch=FVector(Ray(2.39996f*J))*(553.+61.*J)-FVector(0,0,J*194.);
            const FVector Tip=Stem.TransformPosition(Branch);
            const double R=Width*Rand(.71f,1.44f);
            Add(Near && J%3==1 ? Canopy : Shade,Tip,Rand(0,360),FVector(R,R*1.05,R*1.28));
            if (Near && J%2==0)
            {
                const FVector Vine=Tip+FVector(Ray(Rand(0,Tau)))*R*210.;
                Add(Sash,Vine,(Vine-P).Rotation().Yaw,FVector(Rand(1.1f,2.1f)));
            }
        }
    }

    FNursery()
    {
        Instances[Wood].Add(FTransform::Identity);
        Instances[Valley].Add(FTransform::Identity);
        // Deep overlapping layers, seen from the loftiest part of the trail.
        for (int J=-9;J<=9;++J)
        for (int I=-13;I<=13;++I)
        {
            const float X=I*786.f+Rand(-287,287);
            const float Y=J*814.f+Rand(-271,271);
            const double H=-2130.+398.*Noise(X,Y,3920)+Rand(-126,119);
            const double R=Rand(1.32f,2.23f);
            Add((I+J*2)%7==0 ? Canopy : Shade,FVector(X,Y,H),Rand(0,360),FVector(R,R*.93,R*1.84));
        }
        for (int I=0;I<72;++I)
        {
            const float A=I*2.39996f;
            const double Radius=Rand(9300,19500);
            const FVector P(Radius*1.13*FMath::Cos(A),Radius*FMath::Sin(A),
                Rand(1320,6630)+1020.*FMath::Cos(A*6.));
            Tree(P,Rand(1.12f,2.17f),false);
        }
        // Keep all tall trees to the sides. The nearest spires trail the
        // climb and change elevation along with the playable route.
        for (int Side:{-1,1})
        {
            for (int I=0;I<14;++I)
            {
                const double X=-9270.+I*1405.+Rand(-300,300);
                const double Y=Side*Rand(4850,7710);
                const double Z=1120.+X*.203+Rand(-535,2880);
                Tree(FVector(X,Y,Z),Rand(.81f,1.28f),true);
            }
            for (int I=0;I<7;++I)
                Tree(FVector(Side*Rand(9430,11200),-4360.+1380.*I,Rand(1560,5270)),Rand(.75f,1.34f),true);
        }

        // Under the path, smaller tree crowns show the fall distance.
        for (int I=0;I<28;++I)
        {
            const double X=Rand(-7960,7960);
            const double Y=Rand(-3310,3310);
            Tree(FVector(X,Y,Rand(-1540,-1060)),Rand(.58f,.95f),true);
        }
        for (int I=0;I<FCanopyTrail::Count;++I)
        {
            const FVector P=FCanopyTrail::Pad(I);
            const double R=FCanopyTrail::Radius(I);
            for (int J=0;J<45;++J)
            {
                const double A=J*2.39996+I;
                const FVector Radial(FMath::Cos(A),FMath::Sin(A),0);
                Add(Duff,P+Radial*R*Rand(.43f,.88f),Rand(0,360),FVector(Rand(.46f,1.16f)));
            }
            // Outward lianas begin below the rim. They flow down the side
            // of the trunk without crossing the flat landing surface.
            for (int J=0;J<12;++J)
            {
                const double A=J*2.39996+I+Rand(-.17f,.17f);
                const FVector Radial(FMath::Cos(A),FMath::Sin(A),0);
                const FVector Root=P+Radial*(R-11.)-FVector(0,0,19.);
                const double Size=Rand(.57f,1.32f);
                Add(Sash,Root,FMath::RadiansToDegrees(A),FVector(Size,Size,Size*Rand(.69f,1.41f)));
            }
        }
    }
};
}

void FCanopyForest::Create(USceneComponent* Root)
{
    namespace CF=CloudForest;
    if (!Root || !Root->GetOwner() || Layers.Num() || !FApp::CanEverRender()) return;
    auto* Solid=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    auto* Leaf=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Breeze.M_Breeze"));
    if (!ensure(Solid && Leaf)) return;
    static TWeakObjectPtr<UStaticMesh> Assets[CF::LayerCount];
    if (!Assets[CF::Wood].IsValid()) Assets[CF::Wood]=CF::Platforms(Solid);
    if (!Assets[CF::Valley].IsValid()) Assets[CF::Valley]=CF::Understory(Solid);
    if (!Assets[CF::Spire].IsValid()) Assets[CF::Spire]=CF::Sentinel(Solid);
    if (!Assets[CF::Shade].IsValid()) Assets[CF::Shade]=CF::Foliage(Solid,false);
    if (!Assets[CF::Canopy].IsValid()) Assets[CF::Canopy]=CF::Foliage(Solid,true);
    if (!Assets[CF::Duff].IsValid()) Assets[CF::Duff]=CF::Mulch(Solid);
    if (!Assets[CF::Sash].IsValid()) Assets[CF::Sash]=CF::Hanging(Leaf);
    if (!Assets[CF::Fan].IsValid()) Assets[CF::Fan]=CF::Palm(Leaf);
    if (!Assets[CF::Frond].IsValid()) Assets[CF::Frond]=CF::Fern(Leaf);
    if (!Assets[CF::Orchid].IsValid()) Assets[CF::Orchid]=CF::Blossom(Leaf);
    for (const auto& Asset:Assets) if (!ensure(Asset.IsValid())) return;
    const CF::FNursery Grove;
    Layers.SetNum(CF::LayerCount);
    for (int I=0;I<CF::LayerCount;++I)
    {
        auto* Batch=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        Batch->SetupAttachment(Root);
        Batch->SetMobility(EComponentMobility::Movable);
        Batch->SetRelativeLocation(FCanopyTrail::Origin());
        Batch->SetStaticMesh(Assets[I].Get());
        Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Batch->SetGenerateOverlapEvents(false);
        Batch->SetCanEverAffectNavigation(false);
        Batch->SetCastShadow(I!=CF::Valley && I!=CF::Duff && I!=CF::Shade);
        Batch->SetVisibleInRayTracing(false);
        Batch->SetAffectDistanceFieldLighting(false);
        Batch->SetReceivesDecals(false);
        Batch->SetVisibility(false);
        if (CF::MaxRange[I]>0) Batch->SetCullDistances(int32(CF::MaxRange[I]*.72f),int32(CF::MaxRange[I]));
        if (Grove.Instances[I].Num()) Batch->AddInstances(Grove.Instances[I],false,false,false);
        Batch->RegisterComponent();
        Layers[I].Mesh=Batch;
    }

    for (const auto& Vine:Grove.Instances[CF::Sash])
    {
        const FVector Scale=Vine.GetScale3D();
        Layers[CF::Sash].Plants.Add({Vine.GetLocation(),Vine.GetRotation().Rotator().Yaw,Scale.X,0,Scale.Z/Scale.X});
    }

    FRandomStream Random(976204);
    for (int I=0;I<FCanopyTrail::Count;++I)
    {
        const FVector Center=FCanopyTrail::Pad(I);
        const double R=FCanopyTrail::Radius(I);
        const int Number=FMath::RoundToInt32(R*.046);
        for (int J=0;J<Number;++J)
        {
            // Stagger the spacing and the depth of the leaves. A single
            // rosette is shared by the fern and its season of flowers.
            const double A=I*1.96+CF::Tau*(J+Random.FRandRange(-.25f,.25f))/Number;
            const FVector Out(FMath::Cos(A),FMath::Sin(A),0);
            const FVector Side(-Out.Y,Out.X,0);
            const FVector P=Center+Out*(R-8.)-FVector(0,0,4.);
            const double Yaw=FMath::RadiansToDegrees(A);
            const double Size=Random.FRandRange(.61f,1.16f);
            if (J%3!=1) Layers[CF::Fan].Plants.Add({P,Yaw,Size,I});
            Layers[CF::Frond].Plants.Add({P+Side*17.,Yaw+31.,Size*1.03,I});
            Layers[CF::Orchid].Plants.Add({P-Side*13.,Yaw-35.,Size,I});
        }
    }
    Bloom.Init(0,FCanopyTrail::Count);
    Poses.Reserve(450);
}

void FCanopyForest::Show(bool Visible,float Time,FVector Player,FVector Lens,int32 Visited)
{
    namespace CF=CloudForest;
    if (!Layers.Num()) return;
    if (Shown!=Visible)
    {
        Shown=Visible;
        for (const auto& Layer:Layers) Layer.Mesh->SetVisibility(Visible);
        LastTime=-1;
    }
    if (!Visible) return;
    const bool Reset=Time<LastTime || LastTime<0 || (LastSites&~Visited)!=0;
    const float Dt=Reset ? 0.f : Time-LastTime;
    for (int I=0;I<FCanopyTrail::Count;++I)
    {
        const bool Open=(Visited&(1<<I))!=0;
        if (Reset || !Open) Bloom[I]=Open ? 1.f : 0.f;
        else Bloom[I]=FMath::Min(1.f,Bloom[I]+Dt*1.18f);
    }
    LastSites=Visited;
    LastTime=Time;
    for (int K=CF::Sash;K<=CF::Orchid;++K)
    {
        const bool Flowers=K==CF::Orchid;
        auto& Layer=Layers[K];
        Poses.Reset();
        for (const FPlant& Plant:Layer.Plants)
        {
            const double Phase=Plant.Heading*.01745329252+Plant.Site*1.42;
            const double Breeze=Time*1.94+Phase+Plant.Base.X*.0027+Plant.Base.Y*.0031;
            if (K==CF::Sash)
            {
                // A camera can approach the underside of a higher crown
                // during a leap. Compress the sweep of any hanging vine
                // that comes close to the sight line, retaining its root.
                const double Length=684.*Plant.Size*Plant.Vertical;
                const FVector End=Plant.Base-FVector(0,0,Length);
                FVector OnVine,OnRay;
                FMath::SegmentDistToSegmentSafe(Plant.Base,End,Player,Lens,OnVine,OnRay);
                const double Gap=FVector::Distance(OnVine,OnRay);
                const double Width=FMath::SmoothStep(27.,115.+Plant.Size*122.,Gap);
                const double S=Plant.Size*FMath::Max(.001,Width);
                const double Roll=FMath::Sin(Breeze*.67)*1.67*Width;
                Poses.Emplace(FRotator(0,Plant.Heading,Roll),Plant.Base,FVector(S,S,S*Plant.Vertical));
                continue;
            }
            const double Delay=.27*(.5+.5*FMath::Cos(Phase-1.2));
            const double Open=FMath::SmoothStep(Delay,.71+Delay,double(Bloom[Plant.Site]));
            const double Distance=FVector::Distance(Plant.Base,Lens);
            double Weight=0.;
            if (Distance<CF::MaxRange[K])
            {
                const double Far=FMath::SmoothStep(.74*CF::MaxRange[K],double(CF::MaxRange[K]),Distance);
                const double Reach=Flowers ? 106. : 151.;
                Weight=FoliageScale(Plant.Base,Player,Lens,Reach*Plant.Size)*(1.-Far);
            }
            const double Rise=Flowers ? -32.+47.*Open : -8.+9.*Open;
            const double Pitch=Rise+4.5*FMath::Sin(Breeze)+1.7*FMath::Sin(Breeze*2.35);
            const double Yaw=Plant.Heading+3.8*FMath::Cos(Breeze*1.2);
            const double Scale=Plant.Size*Weight*(Flowers ? 1.25*Open : .9+.1*Open);
            Poses.Emplace(FRotator(Pitch,Yaw,4.8*FMath::Sin(Breeze)),Plant.Base,FVector(FMath::Max(.001,Scale)));
        }
        if (Layer.Mesh->GetInstanceCount()==0) Layer.Mesh->AddInstances(Poses,false,false,false);
        else Layer.Mesh->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
    }
}
