#include "Highlands.h"
#include "BasinScenery.h"
#include "Terrain.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInterface.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace Highlands
{
namespace
{
constexpr float Tau=2.f*UE_PI;
using V=FVector3f;
using C=FLinearColor;
const V Up(0,0,1);
V Ray(float Angle) { return V(FMath::Cos(Angle),FMath::Sin(Angle),0); }
C Dye(uint32 RGB) { return C(FColor((RGB>>16)&255,(RGB>>8)&255,RGB&255)); }
C Mix(C A,C B,float T) { return FMath::Lerp(A,B,FMath::Clamp(T,0.f,1.f)); }
float Noise(V P,float Scale)
{
    return FMath::PerlinNoise2D(FVector2D(P.X/Scale,P.Y/Scale));
}

struct FShape
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Group;
    const FName Slot=TEXT("Ridge");

    explicit FShape(int32 Count)
    {
        Attributes.Register();
        Attributes.GetVertexInstanceUVs().SetNumChannels(1);
        Group=Data.CreatePolygonGroup();
        Attributes.GetPolygonGroupMaterialSlotNames()[Group]=Slot;
        Data.ReserveNewVertices(Count);
        Data.ReserveNewVertexInstances(Count);
        Data.ReserveNewEdges(3*Count);
        Data.ReserveNewTriangles(2*Count);
        Data.ReserveNewPolygons(2*Count);
    }

    FVertexInstanceID Point(FVector3f P,FLinearColor Color,FVector3f Normal=FVector3f(0,0,1))
    {
        const auto Vertex=Data.CreateVertex();
        const auto Corner=Data.CreateVertexInstance(Vertex);
        Attributes.GetVertexPositions()[Vertex]=P;
        Attributes.GetVertexInstanceUVs().Set(Corner,0,FVector2f(P.X,P.Y)/128.f);
        Attributes.GetVertexInstanceNormals()[Corner]=Normal;
        Attributes.GetVertexInstanceTangents()[Corner]=FVector3f::CrossProduct(FMath::Abs(Normal.Y)>.95f ? FVector3f(1,0,0) : FVector3f(0,1,0),Normal).GetSafeNormal();
        Attributes.GetVertexInstanceBinormalSigns()[Corner]=1.f;
        Attributes.GetVertexInstanceColors()[Corner]=FVector4f(Color.R,Color.G,Color.B,Color.A);
        return Corner;
    }

    void Triangle(FVertexInstanceID A,FVertexInstanceID B,FVertexInstanceID C)
    {
        const FVertexInstanceID Face[]={A,B,C};
        Data.CreateTriangle(Group,Face);
    }

    using Ring=TArray<FVertexInstanceID>;
    void Join(Ring& Before,Ring& After)
    {
        if (Before.Num())
        {
            for (int I=0;I<Before.Num();++I)
            {
                const int J=(I+1)%Before.Num();
                Triangle(Before[I],Before[J],After[J]);
                Triangle(Before[I],After[J],After[I]);
            }
        }
        Swap(Before,After);
        After.Reset();
    }

    UStaticMesh* Finish(UMaterialInterface* Material)
    {
        auto* Shape=NewObject<UStaticMesh>(GetTransientPackage(),NAME_None,RF_Transient);
        auto& Surface=Shape->GetStaticMaterials().Emplace_GetRef(Material,Slot);
        Surface.UVChannelData=FMeshUVChannelInfo(128.f);
        UStaticMesh::FBuildMeshDescriptionsParams Options;
        Options.bFastBuild=true;
        Options.bCommitMeshDescription=false;
        Options.bMarkPackageDirty=false;
        const TArray<const FMeshDescription*> LODs{&Data};
        return Shape->BuildFromMeshDescriptions(LODs,Options) ? Shape : nullptr;
    }
};


using Ring=FShape::Ring;

// Reuse the coast material's tiled silt and mineral detail. These broad
// vertex pigments follow contour lines, wet ground and the beaten paths.
C GroundColor(V P,V Normal)
{
    const float R=P.Size2D();
    const float Wash=Noise(P,761)+.59f*Noise(P,291)+.35f*Noise(P,149);
    const float Morning=FMath::SmoothStep(-1350.f,1350.f,P.X+Wash*936);
    const float Wind=FMath::Sin(.0032f*P.X)*112.f+Wash*71.f;
    const float Path=FMath::Abs(P.Y+Wind);
    const float Road=1.f-FMath::SmoothStep(67.f,397.f,Path);
    const float Crossing=1.f-FMath::SmoothStep(86.f,477.f,FMath::Abs(P.X+154.f*FMath::Sin(.003f*P.Y)));
    const float Traverse=FMath::Max(Road,Crossing*.76f);
    const float Grade=1.f-FMath::SmoothStep(.951f,.992f,Normal.Z);
    const float Layer=.14f*FMath::Sin(P.Z*.071f+Noise(P,615)*3.f)+.075f*FMath::Cos(P.Z*.21f+Wash);
    const float Cloud=.52f+Wash*.83f;

    C Earth=Mix(Dye(0x765541),Dye(0xc59c6f),Cloud);
    C Green=Mix(Dye(0x404629),Dye(0x88813d),Cloud);
    C Tone=Mix(Earth,Green,.74f+Wash*.74f-.65f*Road);
    Tone=Mix(Dye(0x877355),Tone,FMath::SmoothStep(820.f,1180.f,R+Wash*55));
    Tone=Mix(Dye(0x3f5740),Tone,FMath::SmoothStep(692.f,801.f,R));
    if (R>3780)
    {
        const float Edge=FMath::SmoothStep(3970.f,5580.f,R+Wash*280);
        C Mid=Mix(Dye(0x65513a),Dye(0x9e8246),Cloud);
        const C Wood=Mix(Dye(0x402718),Dye(0xad592e),Cloud);
        const C Fen=Mix(Dye(0x30473d),Dye(0x839368),Cloud);
        Mid=Mix(Mid,Wood,FMath::SmoothStep(2790.f,4510.f,P.Y));
        Mid=Mix(Mid,Fen,FMath::SmoothStep(2810.f,4340.f,-P.Y));
        Mid=Mix(Mid,Earth,Traverse*.82f);
        Tone=Mix(Tone,Mid,Edge);

        if (P.Y<-4020.f)
        {
            auto Bank=[&](float X,float Y,float Radius)
            {
                return (P-V(X,Y,0)).Size2D()-Radius;
            };
            const float Offset=FMath::Min3(Bank(0,-6600,1050),Bank(-2380,-6110,420),Bank(2460,-6850,460));
            Tone=Mix(Mix(Dye(0x606e69),Dye(0xb9bfab),Cloud),Tone,FMath::SmoothStep(89.f,462.f,Offset));
            Tone=Mix(Dye(0x35555b),Tone,FMath::SmoothStep(-110.f,86.f,Offset));
        }

        C Day=Mix(Dye(0x9a4f31),Dye(0xe5b766),Cloud);
        C Night=Mix(Dye(0x24243c),Dye(0x43767a),Cloud);
        Day=Mix(Day,Dye(0xe8ba79),Road*.69f);
        Night=Mix(Night,Dye(0x768598),Road*.57f);
        const float Frontier=FMath::SmoothStep(8650.f,9870.f,R+240*Wash);
        Tone=Mix(Tone,Mix(Night,Day,Morning),Frontier);

        // Expose banded bedrock on steeper slopes. Keep a warm, narrow
        // tread across the east terrace and pale quartz dust on the west.
        const C Cliff=Mix(Mix(Dye(0x3e3552),Dye(0x927b88),Cloud+Layer),
                          Mix(Dye(0x874329),Dye(0xd8945b),Cloud+Layer),Morning);
        Tone=Mix(Tone,Cliff,Grade*(.65f-.51f*Traverse));
        const float Dust=Edge*Road*(1.f-FMath::SmoothStep(12640.f,14100.f,R));
        const C Trail=Mix(Earth,Mix(Dye(0x979cab),Dye(0xf3cd8a),Morning),.65f+.28f*Wash);
        Tone=Mix(Tone,Trail,Dust*(.52f+.15f*Wash));
    }
    if (R>12600)
    {
        const float Margin=FMath::SmoothStep(12600.f,14350.f,R+126*Wash);
        const float Alpine=FMath::SmoothStep(-1400.f,1400.f,P.X);
        C Loam=Mix(Dye(0x20352e),Dye(0x89a951),Cloud+.2f*Layer);
        if (P.X<-14000)
        {
            const float Bend=float(Terrain::RiverDistance(FVector(P)));
            Loam=Mix(Mix(Dye(0x2b6463),Dye(0xc3b691),FMath::SmoothStep(160.f,394.f,Bend)),
                     Loam,FMath::SmoothStep(334.f,613.f,Bend+Wash*61));
        }
        Loam=Mix(Loam,Dye(0xb29a73),Road*.67f*FMath::SmoothStep(-16200.f,-15500.f,P.X));
        const float Ice=FMath::SmoothStep(645.f,1070.f,P.Z-435*Grade+220*Wash);
        const C Cold=Mix(Mix(Dye(0x344051),Dye(0x868b92),Cloud+Layer*.35f),
                         Mix(Dye(0xadc9e3),Dye(0xfff6e7),Cloud+.28f),Ice);
        Tone=Mix(Tone,Mix(Loam,Cold,Alpine),Margin);
    }
    if (R>19500)
    {
        const float Rim=FMath::SmoothStep(19500.f,24800.f,R);
        const C Stone=Mix(Mix(Dye(0x434769),Dye(0xad6746),Morning),Dye(0xa5acb4),P.Z/3900.f+Layer);
        Tone=Mix(Tone,Stone,Rim);
        Tone=Mix(Tone,Dye(0x8c9bb2),.56f*Rim);
        Tone=Mix(Tone,Dye(0xe2e6ea),(P.Z-3600+Wash*420)/1400);
    }
    return Tone*(1.f+.23f*Wash);
}

UStaticMesh* Plateau(UMaterialInterface* Material)
{
    // The walkable grid covers the maximum camera boom as well. Beyond it
    // the same rows gradually spread out to the distant, unwalkable peaks.
    constexpr int Limit=Terrain::HalfCells+40;
    constexpr int RowSize=2*Limit+1;
    auto Axis=[](int Index)
    {
        const int Beyond=FMath::Abs(Index)-Terrain::HalfCells;
        if (Beyond<=0) return float(Index*Terrain::Cell);
        return float(FMath::Sign(Index)*(Terrain::Extent+Beyond*(118+Beyond*10)));
    };
    FShape M(RowSize*RowSize);
    TArray<FVertexInstanceID> Previous,Row;
    Previous.Reserve(RowSize);
    Row.Reserve(RowSize);
    for (int J=-Limit;J<=Limit;++J)
    {
        for (int I=-Limit;I<=Limit;++I)
        {
            FVector P(Axis(I),Axis(J),0);
            P.Z=Terrain::Height(P);
            const V N(Terrain::Normal(P));
            Row.Add(M.Point(V(P),GroundColor(V(P),N),N));
            if (I==-Limit || J==-Limit) continue;
            const int Left=I+Limit-1;
            M.Triangle(Previous[Left],Row[Left],Previous[Left+1]);
            M.Triangle(Previous[Left+1],Row[Left],Row[Left+1]);
        }
        Swap(Previous,Row);
        Row.Reset();
    }
    return M.Finish(Material);
}

// Wind-scoured flutes cross bands of soft ochre and harder red caprock.
UStaticMesh* Tower(UMaterialInterface* Material,bool Wide)
{
    FShape M(920);
    Ring Old,Row;
    constexpr int Sides=21;
    for (int K=0;K<=38;++K)
    {
        const float U=K/38.f;
        const float Flare=FMath::Exp(-FMath::Square((U-.87f)*12));
        const float Core=Wide ? .76f-.17f*U+.13f*Flare : .69f-.36f*U+.24f*Flare;
        const float Band=.046f*FMath::Sin(45*U)+.032f*FMath::Sin(124*U);
        const float Top=FMath::SmoothStep(.91f,1.f,U);
        const float Width=(Core+.15f*FMath::Exp(-U*10)+Band)*(1-.994f*Top);
        for (int I=0;I<Sides;++I)
        {
            const float A=-Tau*I/Sides;
            const V D=Ray(A);
            const float Flute=.91f+.076f*FMath::Sin(A*5+U)+.06f*FMath::Cos(A*8+U*3);
            V P=D*(350*Width*Flute);
            P.X+=37*U+24*FMath::Sin(U*8);
            P.Y+=47*U;
            P.Z=U*1700-38+(17*FMath::Cos(A*2+U*7)+28*D.X)*(1-Top);
            const float Layer=.49f+.22f*FMath::Sin(47*U)+.23f*FMath::Cos(18*U)+.12f*FMath::Sin(A*7);
            C Rock=Mix(Dye(0x7b3026),Dye(0xe79b51),Layer);
            Rock=Mix(Rock,Dye(0xf5cf87),K==12 || K==25 || K==32 ? .68f : Top*.87f);
            Row.Add(M.Point(P,Rock,(D*(1-Top)+Up*(Top+.09f+Band*2)).GetSafeNormal()));
        }
        M.Join(Old,Row);
    }
    return M.Finish(Material);
}

UStaticMesh* Span(UMaterialInterface* Material)
{
    FShape M(1024);
    Ring Old,Row;
    for (int I=0;I<=48;++I)
    {
        const float T=I/48.f, A=T*UE_PI;
        const float Y=FMath::Cos(A), Z=FMath::Sin(A);
        const V Base(38*FMath::Sin(2*A),900*Y,915+584*Z);
        for (int J=0;J<20;++J)
        {
            const float B=Tau*J/20;
            const V N(FMath::Cos(B),Y*FMath::Sin(B),Z*FMath::Sin(B));
            V P=Base+N*((270-136*Z)*(1+.072f*FMath::Sin(28*A)+.08f*FMath::Cos(B*7+5*A)));
            const float Layer=.48f+.25f*FMath::Sin(P.Z*.057f)+.14f*FMath::Sin(P.Z*.092f)+.15f*N.Z;
            Row.Add(M.Point(P,Mix(Dye(0x86331e),Dye(0xf3b260),Layer),N));
        }
        M.Join(Old,Row);
    }
    return M.Finish(Material);
}

// A bent stem opens into a pleated underside, then curls over a mottled cap.
UStaticMesh* Crown(UMaterialInterface* Material,bool Indigo)
{
    FShape M(1488);
    Ring Old,Row;
    constexpr float Rad[]={154,106,78,87,66,71,82,123,212,334,443,468,457,415,345,224,107,1};
    constexpr float Z[]={-20,74,202,339,546,725,831,891,915,948,1021,1074,1103,1170,1241,1316,1348,1360};
    for (int K=0;K<UE_ARRAY_COUNT(Rad);++K)
    {
        const float R=Rad[K], U=Z[K]*.001f;
        const bool Vein=K>=7 && K<=11;
        const C Base=Dye(Indigo ? 0x2f2765 : 0x164f75);
        const C Edge=Dye(Indigo ? 0xc792f2 : 0x7de1de);
        for (int I=0;I<76;++I)
        {
            const float A=-Tau*I/76, Pleat=I%2 ? 1.f : 0.f;
            const V D=Ray(A);
            V P=D*(R*(1+.076f*FMath::Sin(4*A+.7f)+.049f*FMath::Sin(7*A)+.032f*FMath::Cos(13*A)));
            P.Z=Z[K]+R*(.088f*FMath::Sin(3*A)+.047f*FMath::Cos(7*A))-(Vein ? Pleat*12 : 0);
            P.X+=44*FMath::Sin(U*6);
            P.Y+=55*U;
            const float Rib=.5f+.32f*FMath::Cos(11*A+U*4)+.13f*FMath::Sin(8*A);
            C Color=Mix(Dye(0x302946),Dye(0x89a2ca),.16f+.42f*Rib+.31f*U);
            float Tilt=.1f;
            if (Vein)
            {
                Color=Mix(Base,Edge,.24f+.53f*Pleat+.25f*Rib);
                Tilt=-1.7f;
            }
            if (K>=11)
            {
                const float Spot=Noise(P,93);
                Color=Mix(Base,Edge,(K<=12 ? .91f : .26f)+.51f*Spot+.22f*Rib);
                if (K>=13 && Spot>.42f) Color=Mix(Color,Dye(0xd5f6ff),.76f);
                Tilt=K==11 ? 0.f : .62f+5*FMath::Square((K-12)*.2f);
            }
            Row.Add(M.Point(P,Color,(D+Up*Tilt).GetSafeNormal()));
        }
        M.Join(Old,Row);
    }
    return M.Finish(Material);
}

UStaticMesh* Quartz(UMaterialInterface* Material)
{
    FShape M(512);
    for (int I=0;I<9;++I)
    {
        const float A=I*2.39996f;
        const V D=Ray(A);
        const float Height=I==0 ? 617 : 188+215*FMath::Abs(FMath::Sin(I*5.3f));
        const float Width=I==0 ? 72 : 22+14*FMath::Abs(FMath::Cos(I*5.3f));
        // Duplicate the edges so each face catches a different reflection.
        for (int J=0;J<6;++J)
        {
            const float Angle=A+Tau*J/6;
            const V Face=Ray(Angle+Tau/12);
            FVertexInstanceID Left,Right;
            for (int K=0;K<4;++K)
            {
                const float U=K==0 ? 0 : K==1 ? .37f : K==2 ? .81f : 1.f;
                const V Center=Up*(Height*U-21)+D*(I==0 ? U*24 : 67+85*U);
                const float W=Width*(K==3 ? .01f : K==0 ? .87f : 1.f);
                const V N=(Face+Up*(K==3 ? .96f : .05f)).GetSafeNormal();
                C Color=Mix(Dye(0x372a67),Dye(0x5be9f1),U*.84f+.21f*FMath::Sin(Angle*3.35f));
                if (K==3) Color=Dye(0xe3fffd);
                const auto L=M.Point(Center+Ray(Angle)*W,Color,N);
                const auto R=M.Point(Center+Ray(Angle+Tau/6)*W,Color*.81f,N);
                if (K)
                {
                    M.Triangle(Left,L,R);
                    M.Triangle(Left,R,Right);
                }
                Left=L; Right=R;
            }
        }
    }
    return M.Finish(Material);
}

// Vertex alpha pins the root and increases wind displacement up the stem.
UStaticMesh* Tussock(UMaterialInterface* Material,bool Gold)
{
    FShape M(460);
    auto Blade=[&](V Base,V Tip,V Bend,float W,C Root,C Head,float Lift)
    {
        const V Side=Ray(FMath::Atan2(Tip.Y-Base.Y,Tip.X-Base.X)+Tau*.25f);
        FVertexInstanceID Left,Right;
        for (int J=0;J<4;++J)
        {
            const float T=J/3.f;
            const V P=Base+(Tip-Base)*T+Bend*(4.f*T*(1-T));
            const V Across=Side*W*(J==3 ? .03f : J==0 ? .59f : 1.f);
            C Color=Mix(Root,Head,T);
            Color.A=Lift+T*(1-Lift);
            const auto L=M.Point(P-Across,Color);
            const auto R=M.Point(P+Across,Color);
            if (J)
            {
                M.Triangle(Left,R,L);
                M.Triangle(Left,Right,R);
            }
            Left=L; Right=R;
        }
    };
    for (int I=0;I<15;++I)
    {
        const V D=Ray(I*2.4f);
        const float H=31+14*FMath::Cos(3.54f*I);
        const V Base=D*(9+I%7)-Up*3;
        const V Blow=Gold ? V(18,7,0) : V(0,0,0);
        const V Tip=Base+D*(Gold ? 13 : 29)+Up*H+Blow;
        Blade(Base,Tip,Up*(Gold ? 6 : 18)-Blow*.36f,Gold ? 1.7f : 4.9f,
              Dye(Gold ? 0x7b4323 : 0x233454),Dye(Gold ? 0xeab747 : 0x549ea1),0);
        if (I%5) continue;
        const V CrownPoint=Base+D*7+Blow+Up*(H+31);
        Blade(Base,CrownPoint,Up*4-Blow*.28f,1.07f,Dye(Gold ? 0x805429 : 0x324961),Dye(Gold ? 0xe7af4a : 0xb1e1e2),0);
        for (int J=0;J<5;++J)
        {
            const V Petal=Ray(J*Tau/5+I);
            const V Bud=Gold ? CrownPoint+V(J*2,0,J*2) : CrownPoint;
            const V End=Gold ? Bud+Petal*3+V(6,1,9) : Bud+Petal*10+Up*4;
            Blade(Bud,End,Up*3,Gold ? 1.6f : 3.7f,Dye(Gold ? 0xf5a926 : 0x9874db),Dye(Gold ? 0xffdf82 : 0xe4fff6),1);
        }
    }
    return M.Finish(Material);
}

#include "SkyRange.inl"

enum EForm { Ground,Needle,Mesa,Bridge,Indigo,Azure,Shard,Wheat,Bloom,SmallStone,Rock,
             HillGrass,HillFlowers,Pine,Snowpine,River,Cave,FormCount };
struct FPlan
{
    TArray<FTransform> Parts[FormCount];
    TArray<FFootprint> Solids;
    FRandomStream Seed{616227};
    float R(float A,float B) { return Seed.FRandRange(A,B); }
    void Place(EForm Form,FVector P,FVector Size,float Angle)
    {
        FQuat Rotation=FRotator(0,Angle,0).Quaternion();
        if (Form==Bridge)
        {
            // The arch is a crown fitted into the two sandstone towers.
            const FVector D(0,900,0);
            P.Z=.5*(Terrain::Height(P+D)+Terrain::Height(P-D));
        }
        else if (Form!=Ground)
        {
            P.Z=Terrain::Height(P);
            const FVector N=Terrain::Normal(P);
            if (Form==Pine || Form==Snowpine) P.Z-=8.;
            else if (Form==Needle || Form==Mesa || Form==Indigo || Form==Azure)
            {
                // Bury the downhill lip of a broad base. Keep the trunk plumb.
                const double Foot=(Form==Needle || Form==Mesa) ? 349. : 167.;
                P.Z-=Foot*Size.X*N.Size2D();
            }
            else
            {
                Rotation=FQuat::FindBetweenNormals(FVector::UpVector,N)*Rotation;
                if (Form==Rock || Form==SmallStone) P.Z-=Size.Z*2.;
            }
        }
        Parts[Form].Emplace(Rotation,P,Size);
    }
    void Hillside(EForm Form,V P,FVector Scale)
    {
        Place(Form,FVector(P),Scale,R(-180,180));
    }

    // None of the larger groups is inside the maximum camera orbit.
    // Vary the height and spacing of each outcrop, leaving gaps down the
    // center of both trails to frame the bloom against the distant pass.
    void Outcrop(V Center,float H,float S)
    {
        const bool East=Center.X>0;
        Hillside(East ? Needle : Indigo,Center,FVector(S,S,H));
        const V Fan=Ray(R(0,Tau));
        for (int I=0;I<3;++I)
        {
            const float Width=S*R(.27f,.64f);
            V Offset=Fan*(S*(I==0 ? -365.f : 280.f+213.f*I));
            Offset+=Ray(R(0,Tau))*115.f;
            Hillside(East ? (I ? Needle : Mesa) : (I ? Azure : Indigo),Center+Offset,
                     FVector(Width,Width,H*R(.21f,.73f)));
        }
        for (int I=0;I<7;++I)
        {
            const V P=Center+Ray(I*2.4f)*R(115,518);
            const float Size=S*R(1.4f,4.5f);
            if (!East && I%3==0) Hillside(Shard,P,FVector(Size*.15f));
            else Hillside(Rock,P,FVector(Size,Size*.73f,Size*.62f));
        }
    }
    void Backdrop()
    {
        for (int I=0;I<73;++I)
        {
            const V Axis=Ray(Tau*(I+R(-.33f,.33f))/73);
            Outcrop(Axis*R(21580,29100),R(1.23f,3.12f),R(.77f,1.9f));
        }
    }

    void Borderlands()
    {
        Parts[River].Emplace(FTransform::Identity);
        Parts[Cave].Emplace(FTransform::Identity);
        auto Tree=[&](FVector P,bool Mineral)
        {
            const bool Cold=P.X>0.;
            const double Scale=R(.88f,1.63f);
            const double Foot=(Mineral ? 172. : 65.)*Scale;
            if (P.Size2D()-Foot<13500 || P.Size2D()+Foot>19000 || FMath::Abs(P.Y)<Foot+410) return;
            if (!Cold && (Terrain::RiverDistance(P)<Foot+385 || (P.X<-13600 && P.X>-16150 && FMath::Abs(P.Y)<1610))) return;
            if (Cold && FMath::Abs(P.X-17700)<1680 && FMath::Abs(P.Y)<1600) return;
            for (const auto& Other:Solids)
                if (FVector::DistSquared2D(P,Other.Base)<FMath::Square(Other.Radius+Foot+260.)) return;
            Solids.Add({P,Foot,Terrain::Height(P)+Scale*(Mineral ? 643. : 1010.)});
            Place(Mineral ? Shard : Cold ? Snowpine : Pine,P,FVector(Scale),R(0,360));
        };
        for (int I=0;I<970;++I)
        {
            const FVector P=FVector(Ray(R(0,Tau)))*R(13600,18900);
            Tree(P,P.X>0 && I%4==0);
        }
        // Leave the path beneath the stone arch unobstructed. Quartz lines
        // both walls, with the feet of the crystals sunk into the bedrock.
        for (int S:{-1,1})
        {
            for (int J=0;J<18;++J)
            {
                const float Size=R(.2f,.53f);
                Place(Shard,FVector(-14190-78*J,S*R(492,549),0),FVector(Size*.8,Size*.8,Size),R(0,360));
            }
            for (int J=0;J<23;++J)
            {
                const float Y=R(-4120,4180);
                const float Size=R(.15f,.44f);
                Place(Shard,FVector(Terrain::RiverX(Y)+S*R(270,407),Y,0),FVector(Size*.37,Size*.37,Size*.48),R(0,360));
            }
            for (int J=0;J<7;++J)
                Place(Shard,FVector(17830+124*J,S*R(550,723),0),FVector(.71,.71,R(.53f,1.5f)),R(0,360));
        }
        for (int I=0;I<4900;++I)
        {
            const V P=Ray(R(0,Tau))*R(13300,20330);
            if (P.X<-14000 && (Terrain::RiverDistance(FVector(P))<294 || (P.X>-15850 && FMath::Abs(P.Y)<1240))) continue;
            const bool Ice=P.X>0;
            const float Size=R(.29f,.98f);
            const float Tall=FMath::Abs(P.Y)<385 ? .22f : R(.71f,1.38f);
            for (int J=0;J<(Ice ? 2 : 4);++J)
            {
                const V At=P+Ray(R(0,Tau))*R(0,109);
                Hillside(Ice ? SmallStone : Bloom,At,FVector(Size,Size,(Ice ? .35f : 1.38f)*Size*Tall));
            }
        }
    }

    bool Landmark(EForm Form,FVector P,float S,float H,float Yaw)
    {
        const bool East=P.X>0;
        const double Foot=S*(East ? 360 : Form==Shard ? 182 : 195);
        const double Distance=P.Size2D();
        if (Distance-Foot<9440 || Distance+Foot+125>13200.) return false;
        if (FMath::Abs(P.Y)<Foot+430 || FMath::Abs(P.X)<Foot+370) return false;
        if (FVector::Dist2D(P,FVector(East ? 11100 : -11100,0,0))<Foot+625) return false;
        for (const auto& Other:Solids)
            if (FVector::DistSquared2D(P,Other.Base)<FMath::Square(Other.Radius+Foot+248.)) return false;
        Solids.Add({P,Foot,Terrain::Height(P)+H*(East ? 1710. : Form==Shard ? 617. : 1370.)});
        Place(Form,P,FVector(S,S,H),Yaw);
        return true;
    }

    FPlan()
    {
        Place(Ground,FVector::ZeroVector,FVector(1),0);
        Place(Bridge,FVector(9970,0,0),FVector(1),0);
        for (int Side:{-1,1})
        {
            Landmark(Mesa,{9970,900.*Side,0},1,Side>0 ? 1.21f : .94f,Side*35);
            Landmark(Needle,{11550,1120.*Side,0},1.19f,Side>0 ? 1.77f : 1.4f,Side*89);
            Landmark(Mesa,{12470,720.*Side,0},.86f,.73f,Side*95);
            Landmark(Indigo,{-10030,780.*Side,0},1,Side>0 ? 1.55f : 1.31f,Side*126);
            Landmark(Azure,{-11580,1150.*Side,0},1.62f,Side>0 ? 1.71f : 1.49f,Side*66);
            Landmark(Shard,{-12225,699.*Side,0},1.31f,Side>0 ? 1.42f : 1.1f,Side*96);
        }
        for (int I=0;I<1020;++I)
        {
            const FVector P=FVector(Ray(R(0,Tau)))*R(9480,12950);
            const bool East=P.X>0;
            const EForm Kind=East ? (I%3 ? Needle : Mesa) : I%4==0 ? Shard : I%2 ? Indigo : Azure;
            const float S=East ? R(.47f,1.23f) : R(.69f,1.51f);
            const float H=East ? R(.39f,1.55f) : Kind==Shard ? R(.44f,1.45f) : R(1.06f,1.67f);
            Landmark(Kind,P,S,H,R(-180,180));
        }
        Backdrop();
        Borderlands();
        for (int I=0;I<4300;++I)
        {
            const FVector P=FVector(Ray(R(0,Tau)))*R(9180,14070);
            const bool East=P.X>0;
            const double Open=FMath::Abs(P.Y+FMath::Sin(.0032*P.X)*112);
            const bool Trail=Open<390 || FMath::Abs(P.X)<390;
            const float Height=Trail ? R(.09f,.24f) : R(.48f,1.24f);
            const float Scale=R(.62f,1.46f);
            for (int J=0;J<5;++J)
            {
                const FVector Leaf=P+FVector(Ray(R(0,Tau)))*R(1,87);
                Place(East ? Wheat : Bloom,Leaf,FVector(Scale,Scale,Height*R(.63f,1.1f)),
                      East ? R(-34,10) : R(-180,180));
            }
            if (I%3==0)
            {
                const float Span=R(.09f,.51f);
                Place(SmallStone,P,FVector(Span,Span*.71,Span*(Trail ? .12 : .42)),R(-180,180));
            }
        }
    }
};

const FPlan& Layout()
{
    static const FPlan Data;
    return Data;
}
} // namespace

const TArray<FFootprint>& Obstacles()
{
    return Layout().Solids;
}

void Build(AActor* Owner)
{
    if (!FApp::CanEverRender()) return;
    auto* Earth=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    auto* Breeze=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Breeze.M_Breeze"));
    auto* Glass=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Lagoon.M_Lagoon"));
    if (!ensure(Earth && Breeze && Glass)) return;
    UStaticMesh* Shapes[FormCount]={
        Plateau(Earth),Tower(Earth,false),Tower(Earth,true),Span(Earth),
        Crown(Earth,true),Crown(Earth,false),Quartz(Glass),Tussock(Breeze,true),Tussock(Breeze,false),
        LoadObject<UStaticMesh>(nullptr,TEXT("/Game/Basin/Habitat/Pebble.Pebble")),
        LoadObject<UStaticMesh>(nullptr,TEXT("/Game/Basin/Habitat/Boulder.Boulder")),
        nullptr,nullptr,Fir(Earth,false),Fir(Earth,true),Torrent(Glass),Vault(Earth)
    };
    Shapes[HillGrass]=Shapes[Wheat];
    Shapes[HillFlowers]=Shapes[Bloom];
    for (int I=0;I<FormCount;++I)
    {
        if (!ensure(Shapes[I])) continue;
        auto* Mesh=NewObject<UInstancedStaticMeshComponent>(Owner);
        Mesh->SetupAttachment(Owner->GetRootComponent());
        Mesh->SetMobility(EComponentMobility::Static);
        Mesh->SetStaticMesh(Shapes[I]);
        Mesh->SetCanEverAffectNavigation(false);
        Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Mesh->SetGenerateOverlapEvents(false);
        Mesh->SetVisibleInRayTracing(false);
        Mesh->SetAffectDistanceFieldLighting(false);
        const bool Small=I==Wheat || I==Bloom || I==SmallStone;
        if (I==Wheat || I==Bloom) Mesh->ComponentTags.Add(TEXT("SoftPlants"));
        const bool Meadow=I==HillGrass || I==HillFlowers;
        Mesh->SetCastShadow(!Small && !Meadow && I!=Ground && I!=River);
        if (I==Pine || I==Snowpine) Mesh->SetCullDistances(13000,15900);
        if (Small) Mesh->SetCullDistances(2700,3950);
        if (Meadow) Mesh->SetCullDistances(7800,9700);
        Mesh->AddInstances(Layout().Parts[I],false,false,false);
        Mesh->RegisterComponent();
    }
}
} // namespace Highlands
