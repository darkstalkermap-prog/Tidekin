#include "ReefFloor.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "MeshDescription.h"
#include "MeshUVChannelInfo.h"
#include "Misc/App.h"
#include "StaticMeshAttributes.h"

namespace TideReef
{
constexpr int Half=174,Width=Half*2+1;
constexpr int Cell=FReefFloor::Cell,Extent=Half*Cell;
constexpr float Tau=2.f*UE_PI;
const FVector Origin(0,0,65000);
using V=FVector3f;
using C=FLinearColor;
const V Up(0,0,1);
V Ray(float A) { return V(FMath::Cos(A),FMath::Sin(A),0); }
C Dye(uint32 RGB) { return C(FColor((RGB>>16)&255,(RGB>>8)&255,RGB&255)); }
C Mix(C A,C B,float T) { return FMath::Lerp(A,B,FMath::Clamp(T,0.f,1.f)); }
double RouteDistance(double X,double Y)
{
    const double A=FMath::Abs(X), B=FMath::Abs(Y);
    return FMath::Min3(A,B,FMath::Abs(A-B)*.7071067811865475);
}

// Dune trains follow a gradually curving current. The channels between
// shelves are made of the same triangles and remain open for swimming.
double Dune(double X,double Y)
{
    return X*.0201+Y*.0146+2.8*FMath::Sin(.0034*Y-.0015*X)+1.1*FMath::Cos(.0052*X+.002*Y);
}

double Relief(double X,double Y)
{
    const double R=FMath::Sqrt(X*X+Y*Y);
    const double D=Dune(X,Y);
    const double Wrinkle=4.4*FMath::Sin(D)+1.5*FMath::Sin(2.*D-.4);
    const double Sand=34.+Wrinkle+9.*FMath::Cos(Y*.0031+X*.0016)+8.*FMath::Sin(X*.0049-Y*.002);
    const double Swell=FMath::Sin(.0019*Y+.0011*X)+.61*FMath::Cos(.0013*X-.0021*Y);
    const double Cross=FMath::Sin(Y*.0028-X*.0015);
    const double Rise=FMath::SmoothStep(360.,2600.,R);
    const double Bank=FMath::SmoothStep(54.,FMath::Clamp(R*.32,370.,1060.),RouteDistance(X,Y));
    const double Radius=R+238.*Swell+77.*Cross;
    const double Tiers=134.*FMath::SmoothStep(830.,1590.,Radius)
                       +93.*FMath::SmoothStep(1960.,2520.,Radius)
                       -84.*FMath::SmoothStep(2620.,3300.,Radius)
                       +151.*FMath::SmoothStep(3300.,4020.,Radius);
    const double Bed=Sand+Rise*(63.+17.*Swell+18.*Cross)+Tiers*(.12+.88*Bank);
    const double Far=FMath::SmoothStep(5190.,7480.,R);
    return Bed+Far*(193.+75.*Swell+83.*Cross);
}

struct FRelief
{
    float H[Width][Width];
    FRelief()
    {
        for (int J=0;J<Width;++J)
            for (int I=0;I<Width;++I)
                H[J][I]=float(Relief(I*Cell-Extent,J*Cell-Extent));
    }

    double Z(FVector P) const
    {
        const double X=FMath::Clamp((P.X+Extent)/Cell,0.,double(Width-1));
        const double Y=FMath::Clamp((P.Y+Extent)/Cell,0.,double(Width-1));
        const int I=FMath::Min(FMath::FloorToInt32(X),Width-2);
        const int J=FMath::Min(FMath::FloorToInt32(Y),Width-2);
        const double A=X-I,B=Y-J;
        // Match the two faces in BedMesh exactly, including the diagonal.
        if (A+B<=1.) return H[J][I]*(1.-A-B)+H[J][I+1]*A+H[J+1][I]*B;
        return H[J+1][I+1]*(A+B-1.)+H[J][I+1]*(1.-B)+H[J+1][I]*(1.-A);
    }
};

const FRelief& ReliefGrid()
{
    static const FRelief Grid;
    return Grid;
}

enum EKind { Rock, Antler, SeaFan, Plate, Sponge, Bell, Blade, Grass, Pieces };

// Bounds include curling tips, the entire swept angle of moving plants
// and the vertex wind in M_Breeze. Base geometry extends into the sand.
struct FBounds { double Radius,Height; };
constexpr FBounds Limits[Pieces]={
    {135,113}, {166,237}, {169,259}, {164,207},
    {113,187}, {111,138}, {176,471}, {114,107}
};
struct FFootprint
{
    FVector P;
    double Foot,Peak,Feather;
};
struct FGarden
{
    static constexpr int Rows=44;
    TArray<int32> Bins[Rows][Rows];
    TArray<FFootprint> Solids;
    TArray<FTransform> Plants[Pieces];
    FRandomStream Stream{7234068};
    float Rand(float L,float H) { return Stream.FRandRange(L,H); }
    static int Bin(double A) { return FMath::Clamp(FMath::FloorToInt32((A+8800.)/400.),0,Rows-1); }

    bool Plant(EKind Kind,FVector P,double Scale,double Yaw,double Buried=0.,double Pedestal=0.)
    {
        P.Z=ReliefGrid().Z(P)+Pedestal-Buried;
        const auto& Bounds=Limits[Kind];
        Scale=FMath::Min(Scale,(1340.-P.Z-14.)/Bounds.Height);
        if (Scale<.21) return false;
        const double Foot=Scale*Bounds.Radius+16.;
        const double Peak=P.Z+Scale*Bounds.Height+12.;
        const double Feather=FMath::Clamp(Scale*Bounds.Height*.7,76.,338.);
        const double E=Foot+Feather;
        const double R=P.Size2D();
        if (R-E<854. || R+Foot>8130.) return false;
        if (R-E<4350. && RouteDistance(P.X,P.Y)<305.+E) return false;

        const int Id=Solids.Add({P,Foot,Peak,Feather});
        for (int Y=Bin(P.Y-E);Y<=Bin(P.Y+E);++Y)
            for (int X=Bin(P.X-E);X<=Bin(P.X+E);++X)
                Bins[Y][X].Add(Id);
        Plants[Kind].Emplace(FRotator(0,Yaw,0),P,FVector(Scale));
        return true;
    }

    // Each outcrop is a small colony. A central table carries the crown.
    // Smaller growths and buried limestone knobs break up its base.
    void Outcrop(FVector P,int Variation,double Size)
    {
        const float Twist=Rand(0,360);
        if (!Plant(Rock,P,Size,Twist,Size*25.)) return;
        const EKind Tops[]={Antler,SeaFan,Plate,Sponge,Blade,Bell};
        const EKind Crown=Tops[Variation%6];
        const double Yaw=(P.Rotation().Yaw+Rand(-42,42));
        Plant(Crown,P,Size*Rand(.73f,1.04f),Yaw,0.,Size*45.);
        for (int I=0;I<7;++I)
        {
            const float Phase=I*2.39996f+Twist;
            const FVector Radial(Ray(Phase));
            const FVector At=P+Radial*(Size*Rand(96,185));
            const double Weight=Size*Rand(.29f,.63f);
            if (I%3==0) Plant(Rock,At,Weight*1.21,Twist+I*53.,Weight*26.);
            else
            {
                const EKind Kind=I%3==1 ? Tops[(I+Variation+2)%6] : Grass;
                Plant(Kind,At,Weight,Twist+I*81.,4.);
            }
        }
    }

    FGarden()
    {
        // Preserve eight unobstructed bearings to the animal encounters.
        // Offset the neighboring shelves and avoid repeating a single palette.
        for (int Sector=0;Sector<8;++Sector)
        {
            const float Axis=(Sector+.5f)*(UE_PI/4.f);
            for (int J=0;J<4;++J)
            {
                const float A=Axis+Rand(-.027f,.027f)*(J+1);
                const float D=1480.f+J*987.f+Rand(-87,132);
                const FVector P=FVector(Ray(A))*D;
                Outcrop(P,2*Sector+J,(.52+.35*J)*Rand(.88f,1.14f));
            }
        }
        for (int I=0;I<48;++I)
        {
            const float Angle=I*2.39996f+Rand(-.18f,.18f);
            const FVector P=FVector(Ray(Angle))*Rand(2110,5140);
            Outcrop(P,I, Rand(.48f,1.21f));
        }
        // Distant spurs and forests soften the edge beyond playable water.
        for (int I=0;I<56;++I)
        {
            const double Distance=Rand(5860,7710);
            const FVector P=FVector(Ray(Tau*I/56.f+Rand(-.034f,.034f)))*Distance;
            Outcrop(P,I+2,Rand(1.29f,2.81f));
        }
        // Uneven perimeter colonies overlap in perspective. Their gaps
        // alternate with high kelp stands beyond the swimmer's turn line.
        for (int I=0;I<23;++I)
        {
            const float A=I*2.39996f;
            const float D=Rand(5820,7380);
            const int PlantsInStand=I%3==1 ? 9 : 5;
            for (int J=0;J<PlantsInStand;++J)
            {
                const FVector P=FVector(Ray(A+Rand(-.099f,.099f)))*(D+Rand(-320,320));
                Plant(J%4==0 ? SeaFan : J%3==0 ? Sponge : Blade,P,
                    Rand(1.21f,2.82f),Rand(0,360),8.);
            }
        }
        for (int I=0;I<168;++I)
        {
            const FVector Start=FVector(Ray(I*2.39996f))*Rand(1080,5740);
            const float Size=Rand(.38f,1.04f);
            for (int J=0;J<7;++J)
            {
                const FVector P=Start+FVector(Ray(J*2.39996f))*Rand(0,176);
                const EKind Kind=J==0 ? (I%2 ? Bell : Sponge) : J==2 ? Rock : Grass;
                Plant(Kind,P,Size*Rand(.62f,1.29f),Rand(0,360),Size*(Kind==Rock ? 61. : 9.));
            }
        }
        for (int I=0;I<910;++I)
        {
            const FVector P=FVector(Ray(Rand(0,Tau)))*Rand(1250,6730);
            const double Size=Rand(.28f,.69f);
            Plant(I%4==0 ? Rock : Grass,P,Size,Rand(0,360),Size*(I%4==0 ? 48. : 9.));
        }
    }

    // Soft, cool contact under each colony. Use the existing footprint
    // bins so baking these colors scales with nearby plants only.
    float Shade(FVector P) const
    {
        float Result=0;
        for (int32 Id:Bins[Bin(P.Y)][Bin(P.X)])
        {
            const auto& G=Solids[Id];
            const double R=G.Foot+FMath::Min(G.Feather*.91,155.);
            const double D=FVector::DistSquared2D(P,G.P);
            if (D<R*R)
                Result=FMath::Max(Result,float(1.-FMath::SmoothStep(G.Foot*.4,R,FMath::Sqrt(D))));
        }
        return Result;
    }

    double Clearance(FVector P) const
    {
        const double Floor=ReliefGrid().Z(P);
        double Result=Floor;
        for (int32 Id:Bins[Bin(P.Y)][Bin(P.X)])
        {
            const auto& G=Solids[Id];
            const double Dist2=FVector::DistSquared2D(P,G.P);
            const double Reach=G.Foot+G.Feather;
            if (Dist2>=Reach*Reach) continue;
            const double T=FMath::SmoothStep(G.Foot,Reach,FMath::Sqrt(Dist2));
            Result=FMath::Max(Result,FMath::Lerp(G.Peak,Floor,T));
        }
        return Result;
    }
};

const FGarden& Garden()
{
    static const FGarden Layout;
    return Layout;
}
}

double FReefFloor::Height(FVector P)
{
    return TideReef::ReliefGrid().Z(P);
}
double FReefFloor::Top(FVector P)
{
    return TideReef::Garden().Clearance(P);
}
namespace TideReef
{
struct FSurface
{
    FMeshDescription Data;
    FStaticMeshAttributes Attributes{Data};
    FPolygonGroupID Group;
    const FName Slot=TEXT("Lagoon");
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

// A pair of warped wave families meet in broken caustic crescents.
float Lace(float X,float Y)
{
    const float A=FMath::Sin(X*.0101f+Y*.0035f+1.9f*FMath::Sin(Y*.0074f));
    const float B=FMath::Cos(Y*.0121f-X*.0022f+.97f*FMath::Cos(X*.0093f));
    const float D=FMath::Abs(A+B+.32f*FMath::Sin((X+Y)*.0148f));
    return 1.f-FMath::SmoothStep(.04f,.37f,D);
}

C Sediment(V P,V N)
{
    const float X=P.X,Y=P.Y;
    const float Gravel=Noise(X,Y,233.f)+.42f*Noise(X,Y,81.f);
    const float MixZone=Noise(X,Y,618.f);
    const float Ripple=FMath::Sin(float(Dune(X,Y))+.78f);
    const float Line=FMath::Sin(P.Z*.095f+Gravel);
    const float Shoal=FMath::SmoothStep(.07f,.39f,1.f-N.Z+.24f*Gravel+.00025f*P.Z);
    C Sand=Mix(Dye(0x298b8b),Dye(0xe8c389),.59f+.15f*Ripple+.74f*MixZone+.24f*Gravel);
    const C Marl=Mix(Dye(0x274366),Dye(0x379487),.53f+.41f*Line+.26f*MixZone);
    C Tone=Mix(Sand,Marl,Shoal);
    const float Mottle=Noise(X+154.f*Gravel,Y,396.f);
    const float Pool=FMath::SmoothStep(.035f,.53f,Mottle+.69f*MixZone+.25f*Gravel);
    Tone=Mix(Tone,Dye(0x176c7e),Pool*.68f);
    Tone*=.89f+.14f*Ripple+.21f*Gravel;
    const float Light=Lace(X*.8f+MixZone*134.f,Y*.8f+Gravel*31.f);
    Tone=Mix(Tone,Dye(0xe0fff3),Light*(.30f+.38f*Mottle+.18f*MixZone));
    Tone=Mix(Tone,Dye(0x0f4858),.77f*Garden().Shade(FVector(P)));
    Tone=Mix(Tone,Dye(0x12507a),.82f*FMath::SmoothStep(4800.f,8210.f,P.Size2D()));
    Tone.A=1;
    return Tone;
}

UStaticMesh* BedMesh(UMaterialInterface* Mat)
{
    const auto& Grid=ReliefGrid();
    FSurface M(Width*Width);
    TArray<FVertexInstanceID> Prev,Row;
    Prev.Reserve(Width);
    Row.Reserve(Width);
    for (int J=0;J<Width;++J)
    {
        for (int I=0;I<Width;++I)
        {
            const V P(float(I*Cell-Extent),float(J*Cell-Extent),Grid.H[J][I]);
            const float DX=Grid.H[J][FMath::Max(I-1,0)]-Grid.H[J][FMath::Min(I+1,Width-1)];
            const float DY=Grid.H[FMath::Max(J-1,0)][I]-Grid.H[FMath::Min(J+1,Width-1)][I];
            const V N=V(DX,DY,2.f*Cell).GetSafeNormal();
            Row.Add(M.Point(P,Sediment(P,N),N));
            if (!I || !J) continue;
            M.Tri(Prev[I-1],Row[I-1],Prev[I]);
            M.Tri(Prev[I],Row[I-1],Row[I]);
        }
        Swap(Prev,Row);
        Row.Reset();
    }
    return M.Bake(Mat);
}

UStaticMesh* Skylight(UMaterialInterface* Mat)
{
    // A single inward-facing surface curves all the way from the deep
    // water column to the sun. The quarter ellipse blends normals and
    // pigment across what would otherwise be a sharp waterline.
    constexpr int Sides=320,Vertical=15,Arch=24,RoofRings=68;
    constexpr int Crown=Vertical+Arch,End=Crown+RoofRings;
    FSurface M(Sides*End+1);
    FVertexInstanceID Rows[2][Sides];
    for (int J=0;J<End;++J)
    {
        auto& Row=Rows[J%2];
        auto& Prev=Rows[1-J%2];
        const float Bend=UE_HALF_PI*FMath::Clamp(float(J-Vertical)/Arch,0.f,1.f);
        const float Cos=FMath::Cos(Bend),Sin=FMath::Sin(Bend);
        const float Inward=FMath::Max(0.f,float(J-Crown)/RoofRings);
        const float Z=J<Vertical ? -180.f+1310.f*J/Vertical : 1130.f+1520.f*Sin;
        for (int I=0;I<Sides;++I)
        {
            const float A=Tau*I/Sides;
            const V Dir=Ray(A);
            const float Variation=FMath::Cos(7*A)+.6f*FMath::Sin(13*A);
            const float R=(6890.f+(1520.f+98.f*Variation)*Cos)*(1.f-Inward);
            const float X=Dir.X*R,Y=Dir.Y*R;
            const float T=FMath::Clamp((Z+180.f)/2830.f,0.f,1.f);
            const float Spread=FMath::Sin(32*A+.73f*T+FMath::Cos(9*A));
            const float Shafts=FMath::Pow(.5f+.5f*Spread,5.f)+.72f*FMath::Pow(.5f+.5f*FMath::Cos(A*57.f+T),7.f);
            const float Stripe=Noise(X+Z*.31f,Y-Z*.18f,712.f);
            C Deep=Mix(Dye(0x051337),Dye(0x075688),T+.14f*Variation+.24f*Stripe);
            Deep=Mix(Deep,Dye(0x28b9ca),FMath::SmoothStep(.36f,1.12f,T+.097f*Stripe));
            Deep=Mix(Deep,Dye(0x99fff5),.125f*Shafts*T*T);
            const float Tide=FMath::Sin(X*.009f+Y*.003f+.5f*FMath::Sin(Y*.006f));
            const float Curl=Noise(X,Y,449.f);
            const float Sun=1.f-FMath::SmoothStep(70.f,3850.f,FVector2f(X-960.f,Y+1570.f).Size());
            const float Wave=.41f+.28f*Tide+.47f*Curl+.28f*Lace(.51f*X,.51f*Y)+.22f*Sun;
            C Sky=Mix(Dye(0x046d9d),Dye(0x7ffdf6),Wave);
            Sky=Mix(Sky,Dye(0xf9fff1),.79f*Sun*Sun+.22f*Wave);
            const float Blend=FMath::SmoothStep(.42f,1.23f,Sin+.82f*Inward);
            const V N=(-Dir*Cos-Up*Sin+V(.09f*Tide,.085f*Curl,0)*Blend).GetSafeNormal();
            Row[I]=M.Point(Dir*R+Up*(Z+Blend*(12.f*Tide+15.f*Curl)),Mix(Deep,Sky,Blend),N);
        }
        if (!J) continue;
        for (int I=0;I<Sides;++I)
        {
            const int K=(I+1)%Sides;
            M.Tri(Prev[I],Prev[K],Row[K]);
            M.Tri(Prev[I],Row[K],Row[I]);
        }
    }
    const auto Center=M.Point(Up*2650.f,Dye(0xc2f7ee),-Up);
    auto& Last=Rows[(End-1)%2];
    for (int I=0;I<Sides;++I) M.Tri(Last[I],Last[(I+1)%Sides],Center);
    return M.Bake(Mat);
}
UStaticMesh* Limestone(UMaterialInterface* Mat)
{
    FSurface M;
    M.Tube<22>(18,[](float T,float A)
    {
        const float Crown=1.f-FMath::SmoothStep(.77f,1.f,T);
        const float Layer=.86f+.065f*FMath::Cos(34.f*T)+.04f*FMath::Cos(57.f*T+A);
        const float Flute=1.f+.074f*FMath::Cos(5*A+T*3.f)+.039f*FMath::Sin(9*A-4*T);
        const float R=(.42f+104.f*Crown)*Layer*Flute;
        return V(FMath::Cos(A)*R+12.f*T,FMath::Sin(A)*R*.79f,T*151.f-54.f+
            (5.f*FMath::Cos(A*4.f+T)+3.4f*FMath::Sin(A*8.f))*(1.f-T*T*T*T));
    },[](float T,float A)
    {
        const float Layer=FMath::Sin(33.f*T+.89f*FMath::Sin(4*A));
        const C Slate=Mix(Dye(0x173454),Dye(0x68769d),.23f+.26f*T+.21f*Layer);
        return Mix(Slate,Mix(Dye(0x157970),Dye(0x62aa87),.38f+.36f*FMath::Sin(9*A)),
                   FMath::SmoothStep(.63f,.97f,T+.05f*FMath::Cos(5*A)));
    });
    return M.Bake(Mat);
}

void Branch(FSurface& M,V Base,V End,V Bend,float Root,float Tip,C Dark,C Bright,bool Polyp)
{
    const V Dir=(End-Base).GetSafeNormal();
    const V Across=V::CrossProduct(Dir,FMath::Abs(Dir.Y)>.9f ? Up : V(0,1,0)).GetSafeNormal();
    const V Other=V::CrossProduct(Dir,Across);
    M.Tube<6>(5,[=](float T,float A)
    {
        const float Cap=Polyp && T>.99f ? .045f : 1.f;
        const float R=Cap*FMath::Lerp(Root,Tip,T)*(1.f+.08f*FMath::Sin(3.f*A+T*8.f));
        return FMath::Lerp(Base,End,T)+Bend*(4.f*T*(1.f-T))+
            R*(Across*FMath::Cos(A)+Other*FMath::Sin(A));
    },[=](float T,float A)
    {
        const C Tone=Mix(Dark,Bright,T+.08f*FMath::Cos(A*3.f));
        return Polyp ? Mix(Tone,Dye(0xffeaba),FMath::SmoothStep(.72f,.96f,T)) : Tone;
    });
}

UStaticMesh* Staghorn(UMaterialInterface* Mat)
{
    FSurface M(3000);
    const C Base=Dye(0x971f52),Orange=Dye(0xff592a),Rose=Dye(0xff8979);
    Branch(M,-Up*28.f,Up*65.f,V(4,4,0),29,20,Base,Orange,false);
    for (int I=0;I<7;++I)
    {
        const V Out=Ray(2.39996f*I);
        const V Side(-Out.Y,Out.X,0);
        const V Root=Up*(I*6.f+16.f);
        const V Fork=Root+Out*(78.f-7.f*I)+Up*(33.f+I*7.f);
        const V Tip=Fork+Out*(11.f+I)+Up*(44.f+6.f*I)+Side*12.f;
        Branch(M,Root,Fork,Out*13.f-Up*9.f,19,12,Base,Orange,false);
        Branch(M,Fork-Up*5.f,Tip,-Side*7.f,14,9,Orange,Rose,true);
        for (int Sign:{-1,1})
        {
            const V To=Fork+Side*(Sign*(31.f+3.f*I))+Out*27.f+Up*(48.f+3.f*I+Sign*8.f);
            Branch(M,Fork-Up*2.f,To,Side*(Sign*11.f)-Up*9.f,13,7,Orange,Rose,true);
            Branch(M,FMath::Lerp(Fork,To,.53f)+Side*(Sign*9.f)-Up*9.f,
                To+Out*22.f-Up*5.f,Out*6.f,7,5,Orange,Rose,true);
        }
    }
    return M.Bake(Mat);
}

UStaticMesh* Gorgonian(UMaterialInterface* Mat)
{
    FSurface M(3650);
    const C Plum=Dye(0x701353),Pink=Dye(0xec3279),Tip=Dye(0xffad6f);
    Branch(M,V(0,0,-22),V(0,0,57),V(4,0,0),18,11,Plum,Pink,false);
    auto Point=[](float L,float U)
    {
        const float T=L*.26f;
        const float Z=42.f+U*(185.f-74.f*T*T);
        return V(17.f*FMath::Sin(U*4.4f+T*2.f)*U,137.f*U*T+8.f*T,Z);
    };
    for (int I=-4;I<=4;++I)
    {
        const V A=Point(float(I),0),B=Point(float(I),1);
        Branch(M,A,B,V(9,3.f*I,0),10.f,4.f,Plum,Pink,true);
        for (int K=0;K<5;++K)
        {
            const float U=.18f+.156f*K;
            const V From=FMath::Lerp(A,B,U)+V(9,3.f*I,0)*(4.f*U*(1.f-U));
            const int Sign=I==4 ? -1 : 1;
            const V C0=Point(float(I+Sign),0),C1=Point(float(I+Sign),1);
            const float V0=U+.135f;
            const V To=FMath::Lerp(C0,C1,V0)+V(9,3.f*(I+Sign),0)*(4.f*V0*(1.f-V0));
            if (I<4) Branch(M,From,To,V(3,6,-5),5.f,3.f,Pink,Tip,false);
            if (K>=3)
                Branch(M,From,From+V(4,16.f*Sign,34.f),V(2,6,-3),5.f,3.f,Pink,Tip,true);
        }
    }
    return M.Bake(Mat);
}

UStaticMesh* Tables(UMaterialInterface* Mat)
{
    FSurface M;
    const C Base=Dye(0x723349),Lip=Dye(0xffdb6f);
    Branch(M,V(0,0,-25),V(0,0,145),V(4,3,0),28,16,Base,Dye(0xc26338),false);
    for (int I=0;I<7;++I)
    {
        const float Angle=I*2.39996f;
        const float Span=I==6 ? 72.f : 82.f-4.f*I;
        const V Center=Ray(Angle)*(I==6 ? 0.f : Span*.62f)+Up*(26.f+I*20.f);
        M.Tube<20>(9,[=](float T,float A)
        {
            const float R=.24f+FMath::Sin(UE_PI*T)*Span*(1.f+.11f*FMath::Sin(A*6.f+Angle)+.07f*FMath::Cos(A*9.f));
            return Center+Ray(A)*R+Up*(T*21.f-13.f+R*(.21f+.09f*FMath::Sin(A*3.f+Angle)));
        },[=](float T,float A)
        {
            const float Rib=FMath::Sin(10.f*A+T*2.f+Angle);
            C Tone=Mix(Base,I%2 ? Dye(0xff9041) : Dye(0xf66d62),.33f+.37f*T+.17f*Rib);
            return Mix(Tone,Lip,1.f-FMath::SmoothStep(.06f,.135f,FMath::Abs(T-.5f)));
        });
    }
    return M.Bake(Mat);
}

UStaticMesh* Flutes(UMaterialInterface* Mat)
{
    FSurface M;
    for (int I=0;I<10;++I)
    {
        const float Phase=I*2.39996f;
        const V Out=Ray(Phase);
        const float H=169.f-9.f*I+6.f*FMath::Sin(Phase);
        const float Size=I==0 ? 27.f : 21.f-6.f*FMath::Cos(Phase);
        M.Tube<12>(10,[=](float T,float A)
        {
            const float Wall=T<=.70f ? T/.70f : 1.f-(T-.70f)*1.35f;
            const float R=T<.99f ? Size*(.64f+.33f*Wall*Wall+.067f*FMath::Sin(3.f*A+Phase)+.08f*FMath::Cos(T*23.f))*
                (T>.75f ? .68f : 1.f) : .1f;
            return Out*(I==0 ? 0.f : 20.f+I*3.1f+25.f*Wall*Wall)+Ray(A)*R+
                Up*((H+21.f)*Wall-21.f+4.f*FMath::Sin(A*2+Phase)*Wall);
        },[=](float T,float A)
        {
            const C Body=Mix(Dye(0x411e67),Dye(0x9e68ec),.15f+T+.16f*FMath::Sin(6.f*A));
            return T>.81f ? Dye(0x301245) : Mix(Body,Dye(0x81fff6),FMath::SmoothStep(.57f,.75f,T));
        });
    }
    return M.Bake(Mat);
}

UStaticMesh* Polyps(UMaterialInterface* Mat)
{
    FSurface M;
    for (int I=0;I<29;++I)
    {
        const float A0=2.399963f*I;
        const V Out=Ray(A0);
        const V Side(-Out.Y,Out.X,0);
        const float Ring=FMath::Sqrt(I/29.f);
        M.Tube<6>(9,[=](float T,float A)
        {
            const float R=(T>.99f ? .16f : 6.8f+2.9f*FMath::Cos(T*7.f));
            return Out*(34.f*Ring+T*T*Ring*40.f+FMath::Sin(T*6.f+A0)*T*9.f)+
                Side*(11.f*T*FMath::Sin(T*5.f+A0*3.f))+
                Up*(-11.f+T*(132.f-50.f*Ring+7.f*FMath::Sin(A0)))+Ray(A)*R;
        },[=](float T,float)
        {
            C Tone=Mix(Dye(0x371857),Dye(0xfc4385),T+.18f*FMath::Sin(A0));
            Tone=Mix(Tone,Dye(0xffe582),FMath::SmoothStep(.69f,.87f,T));
            Tone.A=T*T;
            return Tone;
        });
    }
    return M.Bake(Mat);
}

UStaticMesh* Fronds(UMaterialInterface* Mat,bool Tall)
{
    FSurface M;
    const int Number=Tall ? 7 : 8;
    for (int I=0;I<Number;++I)
    {
        const float Arc=I*2.39996f;
        const V Out=Ray(Arc);
        const V Side(-Out.Y,Out.X,0);
        const float Span=Tall ? 79.f+10.f*FMath::Cos(Arc) : 49.f+19.f*FMath::Cos(Arc);
        const float H=Tall ? 424.f-I*32.f : 95.f-I*4.5f;
        M.Tube<6>(Tall ? 16 : 5,[=](float T,float A)
        {
            const float R=.33f+FMath::Sin(T*UE_PI)*(Tall ? 18.f : 9.f)*
                (1.f+.19f*FMath::Cos(T*27.f+Arc));
            const float U=FMath::Cos(A);
            const float Roll=T*(Tall ? 4.5f : 1.9f)+Arc;
            const V Across=Ray(Roll);
            const V Back(-Across.Y,Across.X,0);
            const V Axis=Out*(T*T*Span)+Side*(T*(Tall ? 21.f : 6.f)*FMath::Sin(Arc+T*9.f));
            return Axis+Up*(T*(H+18.f)-18.f)+Across*(R*U)+Back*(R*(.34f*U*U+.13f*FMath::Sin(A)));
        },[=](float T,float A)
        {
            const float Vein=FMath::Cos(A);
            C Tone=Mix(Dye(0x053f4a),Tall ? Dye(0x13be9f) : Dye(0xb2ce64),T+.16f*Vein);
            Tone=Mix(Tone,Tall ? Dye(0xbae668) : Dye(0x59e7bd),FMath::SmoothStep(.66f,1.f,T));
            Tone.A=T*T;
            return Tone;
        });
    }
    return M.Bake(Mat);
}

// Fine shell gravel and short, flexible eelgrass scattered in current
// streaks. These sit entirely inside the camera's 45 cm ground margin.
UStaticMesh* Litter(UMaterialInterface* Mat)
{
    FSurface M(200);
    for (int J=0;J<5;++J)
    {
        const V Out=Ray(J*2.39996f);
        const V Side(-Out.Y,Out.X,0);
        M.Tube<4>(3,[=](float T,float A)
        {
            const float W=.2f+5.1f*FMath::Sin(T*UE_PI);
            return Out*(7.f+15.f*T*T)+V(7.f*T*T,0,T*(34.f-2.f*J)-11.f)+
                Side*(W*FMath::Cos(A))+Out*(.21f*W*FMath::Sin(A));
        },[](float T,float A)
        {
            return Mix(Dye(0x06414a),Dye(0x7eca7e),T+.19f*FMath::Cos(A));
        });
    }
    for (int J=0;J<3;++J)
    {
        const V Base=Ray(J*2.39996f+1.6f)*(16.f+6.f*J);
        M.Tube<7>(4,[=](float T,float A)
        {
            const float W=.15f+FMath::Sin(T*UE_PI)*(11.f-2.f*J);
            return Base+V(FMath::Cos(A)*W,FMath::Sin(A)*W*.82f,T*17.f-10.f);
        },[=](float T,float A)
        {
            return Mix(Dye(0x1b4456),J==1 ? Dye(0xffc88c) : Dye(0x79918c),T+.08f*FMath::Cos(3.f*A));
        });
    }
    return M.Bake(Mat);
}

void Scatter(UInstancedStaticMeshComponent* Batch)
{
    FRandomStream R(302801);
    TArray<FTransform> Tufts;
    Tufts.Reserve(2000);
    for (int I=0;I<430;++I)
    {
        const FVector Center=FVector(Ray(I*2.39996f))*R.FRandRange(125,5520);
        for (int J=0;J<6;++J)
        {
            FVector P=Center+FVector(R.FRandRange(-178,178),R.FRandRange(-73,73),0);
            const double Sand=ReliefGrid().Z(P);
            const double Scale=R.FRandRange(.48f,1.12f);
            if (Garden().Clearance(P)>Sand+20.) continue;
            const double Reach=Scale*39.;
            double Low=Sand;
            for (int K=0;K<8;++K)
                Low=FMath::Min(Low,ReliefGrid().Z(P+FVector(Ray(.25f*UE_PI*K))*Reach));
            if (Low<Sand-11.) continue;
            P.Z=FMath::Min(Sand,Low+4.);
            Tufts.Emplace(FRotator(0,R.FRandRange(-69,69),0),P,FVector(Scale));
        }
    }
    Batch->AddInstances(Tufts,false,false,false);
    Batch->SetCullDistances(2600,3830);
}

UStaticMesh* Spark(UMaterialInterface* Mat)
{
    FSurface M(16);
    M.Tube<5>(2,[](float T,float A)
    {
        const float R=.02f+1.6f*FMath::Sin(T*UE_PI);
        return Ray(A)*R+Up*(T-.5f)*5.f;
    },[](float,float){return C::White;});
    return M.Bake(Mat);
}
}

void FReefFloor::Create(USceneComponent* Root)
{
    using namespace TideReef;
    if (!Root || !Root->GetOwner() || !Layers.IsEmpty() || !FApp::CanEverRender()) return;
    auto* Stone=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Habitat.M_Habitat"));
    auto* Water=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Lagoon.M_Lagoon"));
    auto* Soft=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/Habitat/M_Breeze.M_Breeze"));
    auto* Light=LoadObject<UMaterialInterface>(nullptr,TEXT("/Game/Basin/M_Wild.M_Wild"));
    if (!ensure(Stone && Water && Soft && Light)) return;

    enum EExtra { Bed=Pieces, Roof, Debris, Dust, Count };
    static TWeakObjectPtr<UStaticMesh> Resources[Count];
    if (!Resources[Bed].IsValid()) Resources[Bed]=BedMesh(Stone);
    if (!Resources[Roof].IsValid()) Resources[Roof]=Skylight(Water);
    if (!Resources[Debris].IsValid()) Resources[Debris]=Litter(Stone);

    if (!Resources[Rock].IsValid()) Resources[Rock]=Limestone(Stone);
    if (!Resources[Antler].IsValid()) Resources[Antler]=Staghorn(Stone);
    if (!Resources[SeaFan].IsValid()) Resources[SeaFan]=Gorgonian(Stone);
    if (!Resources[Plate].IsValid()) Resources[Plate]=Tables(Stone);
    if (!Resources[Sponge].IsValid()) Resources[Sponge]=Flutes(Stone);
    if (!Resources[Bell].IsValid()) Resources[Bell]=Polyps(Soft);
    if (!Resources[Blade].IsValid()) Resources[Blade]=Fronds(Soft,true);
    if (!Resources[Grass].IsValid()) Resources[Grass]=Fronds(Soft,false);
    if (!Resources[Dust].IsValid()) Resources[Dust]=Spark(Light);
    for (const auto& Resource:Resources) if (!ensure(Resource.IsValid())) return;
    for (int I=0;I<Count;++I)
    {
        auto* Batch=NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
        Batch->SetupAttachment(Root);
        Batch->SetMobility(EComponentMobility::Movable);
        Batch->SetRelativeLocation(TideReef::Origin);
        Batch->SetStaticMesh(Resources[I].Get());
        Batch->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Batch->SetGenerateOverlapEvents(false);
        Batch->SetCanEverAffectNavigation(false);
        Batch->SetVisibleInRayTracing(false);
        Batch->SetAffectDistanceFieldLighting(false);
        Batch->SetReceivesDecals(false);
        Batch->SetCastShadow(I<Pieces && I!=Grass);
        Batch->SetVisibility(false);
        if (I==Blade) Kelp=Batch;
        if (I==Bell) Anemones=Batch;
        if (I==Grass) Batch->SetCullDistances(3550,5150);
        if (I==Dust)
        {
            Sparks=Batch;
            SparkDye=UMaterialInstanceDynamic::Create(Light,Sparks);
            SparkDye->SetScalarParameterValue(TEXT("Grain"),0.f);
            Sparks->SetMaterial(0,SparkDye);
        }
        else if (I==Debris) Scatter(Batch);
        else if (I<Pieces) Batch->AddInstances(Garden().Plants[I],false,false,false);
        else Batch->AddInstance(FTransform::Identity);
        Batch->RegisterComponent();
        Layers.Add(Batch);
    }
    Poses.Reserve(240);
}

void FReefFloor::Show(bool Visible,float Time,int Season)
{
    using namespace TideReef;
    if (Layers.IsEmpty()) return;
    if (Shown!=Visible)
    {
        Shown=Visible;
        for (auto* Layer:Layers) Layer->SetVisibility(Shown);
        LastTime=-1;
    }
    if (!Shown || (LastSeason==Season && LastTime<=Time && Time-LastTime<1.f/50.f)) return;
    LastTime=Time;
    const int Weather=FMath::Clamp(Season,0,3);
    if (LastSeason!=Season)
    {
        const C Tints[]={{.45f,2.12f,1.92f},{.32f,1.82f,2.65f},{2.45f,1.82f,.43f},{.83f,1.42f,2.91f}};
        SparkDye->SetVectorParameterValue(TEXT("Tint"),Tints[Weather]);
        LastSeason=Season;
    }

    // Bend from the rooted end. The material adds a finer second wave on
    // the blade and tentacle tips. Neither operation moves the root anchor.
    const double Clock=Time;
    const auto& Layout=Garden();
    auto Drift=[&](EKind Kind,UInstancedStaticMeshComponent* Batch,double Swing)
    {
        Poses.Reset();
        for (const auto& Rest:Layout.Plants[Kind])
        {
            const FVector P=Rest.GetLocation();
            const double Phase=Clock*(1.08+.09*Weather)+P.X*.0031+P.Y*.0021;
            const double Pitch=Swing*(.71*FMath::Sin(Phase)+.28*FMath::Cos(2.4*Phase));
            const double Roll=Swing*.47*FMath::Sin(Phase*1.7);
            const FQuat Q=FRotator(Pitch,0,Roll).Quaternion()*Rest.GetRotation();
            Poses.Emplace(Q,P,Rest.GetScale3D());
        }
        if (Poses.Num()) Batch->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
    };
    Drift(Blade,Kelp,5.5);
    Drift(Bell,Anemones,4.8);

    // Scattered, gently rising photophores. The tips appear and fade by
    // changing physical size rather than relying on translucent sorting.
    Poses.Reset();
    for (int I=0;I<230;++I)
    {
        const double Phase=I*2.399963+Clock*.022;
        const double Pulse=I*.1373+Clock*(.039+.003*Weather);
        const double U=Pulse-FMath::FloorToDouble(Pulse);
        const double R=420.+FMath::Fmod(1367.45*I,5100.);
        FVector P(R*FMath::Cos(Phase)+74.*FMath::Sin(Pulse*4.),R*FMath::Sin(Phase),0);
        const double H=Top(P);
        P.Z=FMath::Lerp(H+48.,2390.,U);
        const double Size=.025+(.52+.45*FMath::Sin(Clock*2.41+I)) * FMath::Sin(U*UE_DOUBLE_PI);
        Poses.Emplace(FQuat::Identity,P,FVector(Size));
    }
    if (!Sparks->GetInstanceCount()) Sparks->AddInstances(Poses,false,false,false);
    else Sparks->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
}
