#include "Starflight.h"
#include "Async/ParallelFor.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Engine/Texture2D.h"
#include "GameFramework/HUD.h"
#include "Math/RandomStream.h"
#include "Misc/CoreDelegates.h"
#include "Styling/CoreStyle.h"
#include "UObject/StrongObjectPtr.h"

namespace TideSkyArt
{
using Color=FVector3f;
using P=FVector2D;
using Ink=FLinearColor;

static float Sat(float V) { return FMath::Clamp(V,0.f,1.f); }
static Color Mix(Color A,Color B,float Weight) { return A+(B-A)*Sat(Weight); }
static float Ramp(float X) { X=Sat(X); return X*X*(3.f-2.f*X); }
static float Hash(int X,int Y)
{
    uint32 A=uint32(X)*0x9e3779b9u+uint32(Y)*0x1b873593u;
    A=(A^(A>>16))*0x7feb352du;
    A=(A^(A>>15))*0x846ca68bu;
    return float(A^(A>>16))*(1.f/2147483648.f)-1.f;
}
static float Noise(float X,float Y)
{
    int I=FMath::FloorToInt(X),J=FMath::FloorToInt(Y);
    float U=Ramp(X-I),V=Ramp(Y-J);
    float A=FMath::Lerp(Hash(I,J),Hash(I+1,J),U);
    float B=FMath::Lerp(Hash(I,J+1),Hash(I+1,J+1),U);
    return FMath::Lerp(A,B,V);
}
static float Fractal(float X,float Y,int Octaves=6,float Fall=.59f)
{
    float Sum=0,Gain=.71f;
    for (int L=0;L<Octaves;++L)
    {
        Sum+=Gain*Noise(X,Y);
        float Next=1.71f*X+1.12f*Y+4.91f;
        Y=1.71f*Y-1.12f*X-6.43f;
        X=Next;
        Gain*=Fall;
    }
    return Sum;
}
static FColor Pixel(Color RGB,float Alpha=1.f)
{
    auto Byte=[](float V){return uint8(FMath::Clamp(V+.5f,0.f,255.f));};
    return FColor(Byte(RGB.X),Byte(RGB.Y),Byte(RGB.Z),Byte(Alpha*255));
}

// A seamless longitude strip. The dust lanes use a periodic warp so that
// travelling across the rear meridian never exposes a texture boundary.
static FColor Sky(float U,float V)
{
    float Sin,Cos;
    FMath::SinCos(&Sin,&Cos,2.f*UE_PI*U);
    float Drift=V-.49f-.15f*Sin+.043f*Cos*Sin;
    float X=4.2f*Cos+8.f*V+10.6f,Y=5.5f*Sin+5.f*V+2.9f;
    float Filament=Fractal(X*.78f,Y*.78f,7,.6f);
    float Shape=Fractal(X*2+Filament,Y*2+.25f*Filament,6,.66f);
    float Speck=Noise(X*245.f,Y*246.f);
    float Gas=FMath::Exp(-52.f*FMath::Square(Drift+.053f*Filament));
    float Lane=FMath::Exp(-1950.f*FMath::Square(Drift+.047f*Shape-.022f));
    float Cloud=Gas*(.35f+.72f*Sat(.42f+Filament*.7f+Shape*.49f))*(1-.68f*Lane);
    Color Tint=Mix({91,43,72},{17,101,125},Ramp(.31f+Cos*.37f+2.5f*Drift+.38f*Filament));
    Color RGB=Color(4,8,21)+Tint*(Cloud*(.44f+.2f*Shape+.07f*Speck));
    RGB+=Color(82,77,71)*(Cloud*Ramp((Shape+Filament-.33f)*.8f)*(.34f+.22f*Speck));
    return Pixel(RGB+Color(2,4,6)*Gas);
}

static float Extent(int I) { return I==2 ? 2.18f : 1.16f; }

static FColor Disc(int I,float X,float Y)
{
    const float RR=X*X+Y*Y;
    const float Z=FMath::Sqrt(Sat(1.f-RR));
    const float Light=-.70f*X-.40f*Y+.52f*Z;
    const float Sun=Ramp((Light+.15f)*3.85f);
    const float Edge=Sat(Light+.34f);
    Color RGB{};
    float A=0;
    if (RR>1.f)
    {
        float Glow=FMath::Exp(-13.f*(RR-1.f));
        RGB=Mix(I==0 ? Color(36,130,248) : I==3 ? Color(66,196,230) : Color(226,99,58),
                Color(220,246,255),FMath::Pow(Glow,4.f));
        A=Edge*Glow*(I==1 ? .20f : .86f);
    }
    else
    {
        const float U=X/(.55f+.45f*Z), V=Y/(.55f+.45f*Z);
        float Broad=Fractal(3.8f*U+1.f,4.2f*V-2.7f,5);
        float Detail=Fractal(27.f*U,29.f*V,6,.68f);
        Color Lit, Night(4,9,20);
        if (I==0)
        {
            float Height=Fractal(U*3.5f-4.8f+.25f*Broad,3.4f*V+10.7f+.16f*Broad,9,.62f)+.035f*Detail-.12f;
            float Ridge=FMath::Abs(Fractal(13*U,15*V+Broad,6,.69f));
            Color Forest=Mix({39,81,55},{190,155,92},.40f+.61f*Broad+Detail*.28f);
            Forest=Mix(Forest,{105,93,83},(Ridge-.4f)*Height*2.7f);
            Forest=Mix(Forest,{210,208,190},(Height+Ridge-1.28f)*4.f);
            Forest*=.92f+.26f*Detail;
            Color Sea=Mix({6,31,79},{11,125,154},.84f+Height);
            Sea=Mix(Sea,{85,200,176},Ramp((Height+.18f)*5.f));
            Lit=Mix(Sea,Mix({231,202,138},Forest,Ramp(Height*20)),Height*132.f+.52f);
            float Winter=Ramp((FMath::Abs(V-.21f*U)+Detail*.042f-.75f)*12);
            Lit=Mix(Lit,{204,226,232},Winter);
            float Dx=U+.30f,Dy=V-.31f,S,C;
            FMath::SinCos(&S,&C,5.6f*FMath::Exp(-18.f*(Dx*Dx+Dy*Dy)));
            float Weather=Fractal(8*(C*Dx-S*Dy)+Broad*.16f,12*(S*Dx+C*Dy)+Broad*.34f,8,.66f);
            float Cloud=Ramp(.18f+Weather*.96f+Detail*.42f);
            Lit=Mix(Lit,{247,240,220},.86f*Cloud);
            if (Height>0 && Height<.24f)
            {
                float Lights=Ramp(1.8f*(Detail+.65f*Broad+.17f))*Ramp((Noise(U*529,V*531)-.23f)*2.9f);
                Night+=Color(251,172,59)*(Lights*(1.f-.94f*Cloud)*(1.f-Height*4.f));
            }
        }
        else if (I==2)
        {
            float Dx=U-.26f,Dy=V+.28f*U-.19f,S,C;
            FMath::SinCos(&S,&C,4.7f*FMath::Exp(-29.f*(Dx*Dx*.34f+Dy*Dy)));
            float Band=Dy*C+.51f*Dx*S+.054f*Broad+.011f*Detail;
            float Marble=Fractal(4*U,68*Band,6,.66f);
            Lit=Mix({110,62,80},{247,172,92},.67f+.22f*Marble+Noise(32*Band,.17f)*.49f);
            Lit=Mix(Lit,{251,217,164},.23f+Noise(Band*11.f,6.3f)*.70f+.25f*Marble);
            Lit=Mix(Lit,{117,95,137},Ramp((FMath::Abs(Band+.22f)-.6f)*4.4f));
            Lit*=1.f+.09f*Detail+.053f*Noise(117*Band,6.f);
            if (V+.28f*U>.11f && V+.28f*U<.19f) Lit*=.69f;
        }
        else
        {
            float Fracture=FMath::Abs(Fractal(U*5.2f+.28f*Broad,V*5.4f,8,.58f));
            float Ice=Ramp(.85f+Broad*.5f+Detail*.25f-Fracture*.88f);
            Lit=I==1 ? Mix({51,36,37},{200,122,90},.48f+.45f*Broad+.34f*Detail)
                     : Mix({19,84,142},{224,248,246},Ice);
            Lit*=.95f+.22f*Detail+.11f*Fractal(U*95,V*95,3);
            float Glow=FMath::Exp(-100.f*Fracture)*Sat(Broad+.59f);
            Color Crack=I==1 ? Color(255,94,18) : Color(106,230,255);
            Lit=Mix(Lit,Crack,Glow*.9f);
            Night+=Crack*Glow;
        }
        RGB=Mix(Night+Lit*.058f,Lit*(.35f+.76f*FMath::Sqrt(Sat(Light))),Sun);
        RGB=Mix(RGB,I==0 || I==3 ? Color(90,177,239) : Color(238,151,101),Edge*FMath::Pow(1.f-Z,3.6f));
        RGB+=Color(174,204,234)*(Edge*FMath::Pow(1.f-Z,10.f));
        A=1.f;
    }
    if (I==2)
    {
        // The occluded back arc sits behind the disc, the near arc crosses it.
        const float Along=.966f*X-.259f*Y, Across=.259f*X+.966f*Y;
        const float D=FMath::Sqrt(Along*Along+14.8f*Across*Across);
        if (D>1.18f && D<2.07f && (RR>1.f || Across>0))
        {
            float Grain=.58f+.24f*Noise(D*73.f,2.1f)+.15f*Noise(D*198.f,1.7f);
            float Alpha=Grain*Ramp((D-1.18f)*7.f)*Ramp((2.07f-D)*8.f);
            if (D>1.72f && D<1.78f) Alpha*=.08f;
            else if (D<1.39f || D>1.93f) Alpha*=.46f;
            else Alpha*=1.38f;
            Color Dust=Mix({191,112,66},{253,235,203},Grain);
            if (Along>0 && FMath::Abs(Across-.12f*Along)<.32f) Dust*=.32f;
            RGB=Mix(RGB,Dust,A>0.9f ? Alpha : 1.f);
            A=FMath::Max(A,Sat(Alpha));
        }
    }
    return Pixel(RGB,A);
}

struct FArt
{
    TStrongObjectPtr<UTexture2D> Tex[6];
    FArt()
    {
        FCoreDelegates::OnPreExit.AddLambda([this]{for (auto& T:Tex) T.Reset();});
        for (int32 I=0;I<6;++I)
        {
            int32 Width=I==5 ? 128 : I==4 ? 2048 : I==2 ? 1536 : 896;
            int32 Height=I==4 ? 840 : Width;
            TArray<FColor> Pixels;
            Pixels.SetNumUninitialized(Width*Height);
            ParallelFor(Height,[&](int32 Y)
            {
                float V=(Y+.5f)/Height;
                for (int32 X=0;X<Width;++X)
                {
                    float U=(X+.5f)/Width;
                    float A=(U-.5f)*2,B=(V-.5f)*2;
                    Pixels[Y*Width+X]=I==5 ? Pixel({255,255,255},FMath::Square(Sat(1.f-FMath::Sqrt(A*A+B*B)))) :
                        I==4 ? Sky(U,V) : Disc(I,A*Extent(I),B*Extent(I));
                }
            });
            TConstArrayView64<uint8> Raw(reinterpret_cast<const uint8*>(Pixels.GetData()),Pixels.Num()*sizeof(FColor));
            Tex[I].Reset(UTexture2D::CreateTransient(Width,Height,PF_B8G8R8A8,NAME_None,Raw));
        }
    }
};

using V=FVector;

struct FBridge
{
    const FStarflight& S;
    AHUD& Hud;
    UCanvas* Surface;
    float W,H,K;
    const FArt& Art;

    void Box(float X,float Y,float DX,float DY,Ink Tint) const
    {
        Hud.DrawRect(Tint,X*K,Y*K,DX*K,DY*K);
    }
    void Line(P A,P B,Ink Tint,float Weight=1.f) const
    {
        Hud.DrawLine(float(A.X*K),float(A.Y*K),float(B.X*K),float(B.Y*K),Tint,Weight*K);
    }
    void Glow(P Center,float R,Ink Tint,float Stretch=1.f) const
    {
        Hud.DrawTexture(Art.Tex[5].Get(),float((Center.X-R)*K),float((Center.Y-R*Stretch)*K),
                        2*R*K,2*R*K*Stretch,0,0,1,1,Tint,BLEND_Translucent);
    }
    void Text(const FString& Copy,float X,float Y,int Size,Ink Tint,bool Strong=false) const
    {
        if (!Surface) { Hud.DrawText(Copy,Tint,X*K,Y*K,GEngine->GetMediumFont(),K*Size/14.f); return; }
        auto Face=FCoreStyle::GetDefaultFontStyle(Strong ? TEXT("Bold") : TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(P(X*K,Y*K),FText::FromString(Copy),Face,Tint);
        Item.Font=GEngine->GetMediumFont();
        Item.EnableShadow(Ink(.001f,.003f,.008f,.8f));
        Surface->DrawItem(Item);
    }

    void Vessel() const
    {
        if (!Surface) return;
        const float Tilt=S.Bank*.58f;
        const double Pitch=.53+.012*FMath::Cos(S.Clock*1.63);
        const double Origin=H*.757+FMath::Sin(S.Clock*1.77)*2.4;
        const double Size=FMath::Min(H/720.f,1.32f);
        auto Project=[&](V Point)
        {
            const double Z=Point.Z*FMath::Cos(Tilt)-Point.Y*FMath::Sin(Tilt);
            const double Y=Point.Y*FMath::Cos(Tilt)+Point.Z*FMath::Sin(Tilt);
            const double X=Point.X;
            double Scale=Size*480./(480.+X*FMath::Cos(Pitch)-Z*FMath::Sin(Pitch));
            return P(W*.5+Scale*(Y+X*S.Bank*.21),Origin-Scale*(X*FMath::Sin(Pitch)+Z*FMath::Cos(Pitch)));
        };
        TArray<FCanvasUVTri> Tris;
        Tris.Reserve(630);
        auto Tri=[&](V A,V B,V C,Ink Shade)
        {
            FCanvasUVTri T{};
            T.V0_Pos=Project(A)*K; T.V1_Pos=Project(B)*K; T.V2_Pos=Project(C)*K;
            T.V0_Color=T.V1_Color=T.V2_Color=Shade;
            Tris.Add(T);
        };
        auto Plate=[&](V A,V B,V C,V D,Ink Tone)
        {
            Tri(A,B,C,Tone);
            Tri(C,D,A,Tone);
        };

        const Ink Dark(.012f,.029f,.043f), Blue(.018f,.16f,.22f), Sea(.03f,.42f,.49f), Rim(.15f,.67f,.72f),
            White(.82f,.77f,.62f), Bronze(.49f,.19f,.04f), Burn(.99f,.42f,.07f), Steel(.10f,.18f,.22f),
            Light(.53f,.61f,.6f), Pearl(.99f,.95f,.81f), Jet(.54f,.98f,.98f);
        // Jointed fan sails, ribbed like the fronds of the founding animal.
        for (int32 Side : {-1,1})
        {
            double Flight=FMath::Cos(S.Clock*.91+Side*.36)*1.2;
            auto Sail=[&](double U,double Vv)
            {
                double Front=41-102*U*U;
                double Back=-32.-31*U+7*FMath::Sin(U*UE_PI);
                return V(FMath::Lerp(Front,Back,Vv),Side*(10+111*U),4+U*(11+Flight)+6*FMath::Sin(U*UE_PI)-8*Vv);
            };
            for (int32 I=0;I<14;++I)
            {
                double A=I/14.,B=(I+1)/14.;
                auto Span=[&](double F,double L,Ink ColorValue)
                {
                    Plate(Sail(A,F),Sail(B,F),Sail(B,L),Sail(A,L),ColorValue);
                };
                Span(0,.12,I>10 ? Burn : Pearl);
                Span(.12,.19,I>10 ? Bronze : Light);
                Span(.19,.23,Dark);
                Span(.23,.8,I>11 ? Bronze : I==10 ? Burn : I%2==0 ? Sea : Blue);
                Span(.8,.92,Steel);
                Span(.92,.99,I>10 ? Burn : Rim);
                Plate(Sail(A,.2),Sail(A+.012,.2),Sail(A+.012,.91),Sail(A,.91),Dark);
                if (I<10) Plate(Sail(A+.019,.28),Sail(B-.015,.28),Sail(B-.015,.34),Sail(A+.019,.34),Rim);
            }
            // Separate steering vanes rise above each nacelle.
            auto L=[&](double X,double Y,double Z){return V(X,Y*Side,Z);};
            Plate(L(40,15,4),L(-29,65,17),L(-58,67,10),L(-36,13,2),Steel);
            Plate(L(40,15,7),L(-10,51,16),L(-33,49,14),L(-13,14,6),Side==1 ? White : Pearl);
            Tri(L(-12,33,8),L(-33,62,14),L(-56,66,13),Dark);
            Plate(L(-10,32,8),L(-40,58,15),L(-44,61,11),L(-29,44,9),Burn);
            Plate(L(9,30,13),L(4,41,12),L(-53,44,6),L(-54,28,6),Dark);
            Plate(L(-3,30,14),L(-5,40,14),L(-46,42,10),L(-46,31,11),White);
            Tri(L(2,36,15),L(-46,41,11),L(-46,37,11),Bronze);
            Plate(L(-7,34,16),L(-45,49,38),L(-60,53,42),L(-48,35,12),Side==1 ? Blue : Steel);
            Plate(L(-42,47,36),L(-51,48,38),L(-60,53,42),L(-55,49,37),Burn);
            Plate(L(-9,33,15),L(-13,34,16),L(-51,48,38),L(-46,48,37),Rim);
        }
        // Faceted hull rings are drawn nose to tail and rim to keel.
        struct FRib { double X,R,H,Z; };
        static const FRib Hull[]={{84,1,1,1},{60,9,6,1},{34,14,12,2},{3,21,14,2},{-12,20,13,2},{-36,16,12,2},{-42,13,10,2},{-52,13,10,1},{-52,9,7,1}};
        for (int I=0;I<8;++I)
        {
            auto Shell=[&](int R,int Segment)
            {
                double A=UE_PI*Segment/12.;
                return V(Hull[R].X,Hull[R].R*FMath::Cos(A),Hull[R].Z+Hull[R].H*FMath::Sin(A));
            };
            for (int J=0;J<12;++J)
            {
                Ink Tone=J<3 ? Steel : J<5 ? Light : J<8 ? White : J<10 ? Pearl : Sea;
                if (J==5 || J==6) Tone=Burn;
                if (I==3 || I==5) Tone=J<5 ? Dark : Blue;
                if (I==7) Tone=J<4 ? Blue : Sea;
                Plate(Shell(I,J),Shell(I,J+1),Shell(I+1,J+1),Shell(I+1,J),Tone);
            }
        }
        for (int Side : {-1,1})
        {
            V Nose(52,0,9), Spine(12,0,24), Aft(-7,0,16), Edge(14,Side*12,13);
            Tri(Nose,Spine,Edge,Side<0 ? Sea : Blue);
            Tri(Spine,Aft,Edge,Dark);
            Tri(V(47,0,10),V(12,0,24),V(26,Side*3,19),Side<0 ? Jet : Sea);
            for (int I=0;I<3;++I)
            {
                double X=-15-I*6;
                Plate(V(X,Side*5,15),V(X+2,Side*13,11),V(X-1,Side*13,11),V(X-3,Side*5,15),Dark);
            }
        }
        Surface->K2_DrawTriangle(nullptr,MoveTemp(Tris));

        for (int Side : {-1,0,1})
        {
            const V Loc(-54,Side*36.,Side==0 ? 1. : 6.);
            P A=Project(Loc);
            double Radius=(Side==0 ? 9. : 5.)*Size;
            double Length=(10.+45.*S.Engine)*(Side==0 ? 1. : .8);
            P B=Project(Loc+V(-Length,0,0));
            Line(A,B,Ink(.09f,.73f,1,.19f),float(1.6*Radius));
            Line(A,FMath::Lerp(A,B,.66),Ink(.12f,.77f,1,.72f),float(.69*Radius));
            Line(A,FMath::Lerp(A,B,.30),Jet,float(.42*Radius));
            Glow(A,float(3.2*Radius),Ink(.07f,.76f,1,.72f));
            Glow(A,float(1.6*Radius),Ink(.86f,.94f,1));
        }
    }

    void Draw() const
    {
        const Ink Deep(.004f,.014f,.031f,.9f), Mint(.29f,.96f,.81f), Gold(1.f,.61f,.22f), Pearly(.97f,.95f,.83f), 
            Gray(.53f,.69f,.77f), Blue(.30f,.80f,1), Dim(.19f,.46f,.55f,.45f), Back(.003f,.013f,.024f,.82f);
        const float X=W*.5f,Y=H*.424f;
        const double Focal=H*.905;
        const double Longitude=S.Yaw/360.+.5;
        const float Height=H*2.82f,Width=Height*2.45f;
        const float Top=Y-Height*float(.5-S.Pitch/258.);
        Box(0,0,W,H,Ink(.001f,.003f,.01f));
        for (float Left=X-float(Longitude)*Width;Left<W;Left+=Width)
        {
            Hud.DrawTexture(Art.Tex[4].Get(),Left*K,Top*K,Width*K,Height*K,0,0,1,1);
            if (Left>0 && Left<Width)
                Hud.DrawTexture(Art.Tex[4].Get(),(Left-Width)*K,Top*K,Width*K,Height*K,0,0,1,1);
        }
        const FQuat Facing=FRotator(S.Pitch,S.Yaw,0).Quaternion();
        auto Local=[&](V D){return Facing.UnrotateVector(D);};
        auto Visible=[&](P PixelPos){return PixelPos.X>=0 && PixelPos.X<W && PixelPos.Y>=0 && PixelPos.Y<H;};
        auto Project=[&](V D){return P(X+D.Y*Focal/D.X,Y-D.Z*Focal/D.X);};

        // Stars are fixed unit directions, projected in exactly the same
        // frame as the planets. Nearby grains respond to linear velocity.
        static const TArray<V> Stars=[]()
        {
            TArray<V> Points;
            FRandomStream Random(81921);
            for (int I=0;I<4200;++I) Points.Add(Random.VRand());
            return Points;
        }();
        for (int I=0;I<Stars.Num();++I)
        {
            V D=Local(Stars[I]);
            if (D.X<.24) continue;
            P Point=Project(D);
            if (!Visible(Point)) continue;
            float Bright=FMath::Pow((I%127)/127.f,6.f);
            float R=.94f+Bright*1.36f;
            float Alpha=(.26f+.72f*Bright)*(.82f+.18f*FMath::Sin(I+1.32f*S.Clock));
            Box(float(Point.X),float(Point.Y),R,R,Ink(.67f,.87f,1.f,Alpha));
            if (Bright>.68f) Glow(Point+P(.6,.6),R*5,Ink(.54f,.80f,1,.48f));
        }

        struct FProjected { int32 Id; V Relative; double Distance; };
        TArray<FProjected,TInlineAllocator<4>> Order;
        for (int32 I=0;I<S.Bodies;++I)
        {
            V D=Local(S.Center(I)-S.Position);
            if (D.X>0.) Order.Add(FProjected{I,D,D.Size()});
        }
        Order.Sort([](const FProjected& A,const FProjected& B){return A.Distance>B.Distance;});
        for (const auto& Body:Order)
        {
            const V D=Body.Relative;
            // Size is derived from the apparent angular radius of a sphere.
            double Radius=S.Radius(Body.Id);
            double R=Focal*Radius/FMath::Sqrt(Body.Distance*Body.Distance-Radius*Radius);
            double Size=R*Extent(Body.Id);
            const P At=Project(D);
            if (At.X+Size<0 || At.Y+Size<0 || At.X-Size>W || At.Y-Size>H) continue;
            Hud.DrawTexture(Art.Tex[Body.Id].Get(),float((At.X-Size)*K),float((At.Y-Size)*K),
                float(2*Size*K),float(2*Size*K),0,0,1,1);
        }
        if (S.Velocity.Size()>40)
        {
            auto Wrap=[](double Coord){return FMath::Fmod(Coord+126000.,420.)-210.;};
            V Speed=Local(S.Velocity);
            for (int I=0;I<318;++I)
            {
                V D=Stars[I]*730.-S.Position;
                V A=Local(V(Wrap(D.X),Wrap(D.Y),Wrap(D.Z)));
                V B=A+Speed*.012;
                if (A.X<38 || B.X<28) continue;
                P Start=Project(A);
                if (!Visible(Start)) continue;
                float Bright=.49f*Ramp(float((210-A.Size())/120.))*Ramp(float((A.X-38.)/40.));
                P Tail=Project(B)-Start;
                Line(Start,Start+Tail.GetSafeNormal()*FMath::Min(42.,Tail.Size()),Ink(.47f,.81f,1,Bright),1.3f);
            }
        }

        Vessel();
        if (!S.Chart) return;
        V To=Local(S.Center(S.Target)-S.Position);
        const float Range=float(To.Size());
        const float Arrival=Range-3.34f*float(S.Radius(S.Target));
        const bool Found=S.Known(S.Target), Caught=S.Echoed(S.Target);
        const Ink Tint=Found ? Mint : Gold;
        const bool Near=Arrival<=0;
        P At=To.X>0 ? Project(To) : P(To.Y>=0 ? W*2. : -W,Y);
        const bool Onscreen=At.X>54 && At.Y>116 && At.X<W-54 && At.Y<H-128;
        if (!Onscreen)
        {
            P D=At-P(X,Y);
            At=P(X,Y)+D*FMath::Min((X-53)/FMath::Max(.01,FMath::Abs(D.X)),(Y-122)/FMath::Max(.01,FMath::Abs(D.Y)));
        }
        auto Arc=[&](P C,float R,float A,float B,Ink Tone,float Thickness)
        {
            auto End=[&](float T){return C+P(FMath::Cos(T),FMath::Sin(T))*R;};
            int N=FMath::Max(1,FMath::CeilToInt(R*(B-A)/5));
            for (int I=1;I<=N;++I)
                Line(End(A+(B-A)*(I-1)/N),End(A+(B-A)*I/N),Tone,Thickness);
        };
        if (Onscreen)
        {
            for (int I=0;I<4;++I)
                Arc(At,21.f,1.570796f*I+.21f,1.570796f*I+1.36f,Tint,1.6f);
            if (!Found && S.Signal>0)
                Arc(At,30,-1.57f,-1.57f+S.Signal*6.2832f,Mint,4.f);
            if (S.EchoFlash>0)
            {
                const float R=31+67*(1-S.EchoFlash);
                Arc(At,R,0,6.2832f,Ink(.4f,1,.83f,S.EchoFlash),2.5f);
                Glow(At,R*1.2f,Ink(.38f,1,.81f,.58f*S.EchoFlash));
            }
        }
        else
        {
            P Dir=(At-P(X,Y)).GetSafeNormal(),Side(-Dir.Y,Dir.X);
            for (int Sign : {-1,1}) Line(At,At-Dir*16+Side*(Sign*11),Tint,3);
        }
        Line(P(X-8,Y),P(X+8,Y),Pearly,1.3f);
        Line(P(X,Y-8),P(X,Y+8),Pearly,1.3f);

        // Cockpit. Reserve the central window for the landscape.
        Box(0,0,W,76,Deep);
        Box(0,75,W,1,Dim);
        Text(TEXT("T H E    L O N G    T I D E"),34,14,14,Mint,true);
        Text(FString::Printf(TEXT("Worlds  %d / 4       Echoes  %d / 4"),S.Count(),S.EchoCount()),34,38,17,Pearly,true);
        for (int I=0;I<S.Bodies;++I)
        {
            const float L=X-289+I*147;
            const bool Selected=S.Target==I;
            if (Selected)
            {
                Box(L,0,138,75,Ink(.022f,.063f,.09f,.92f));
                Box(L,73,138,3,Tint);
            }
            Text(S.Name(I),L+18,13,17,Selected ? Pearly : Gray,true);
            Text(S.Echoed(I) ? TEXT("Echo  +3 s") : S.Known(I) ? TEXT("Mapped") :
                FString::Printf(TEXT("%.0f km"),(S.Center(I)-S.Position).Size()),L+18,39,14,S.Echoed(I) ? Gold : S.Known(I) ? Mint : Gray);
        }
        Text(S.Assisted ? TEXT("ASSISTED FLIGHT") : TEXT("MANUAL FLIGHT"),W-207,14,13,Blue,true);
        Text(FString::Printf(TEXT("%04.0f km/s"),S.Velocity.Size()),W-207,37,19,Pearly,true);

        const float L=36,B=H-201;
        Box(L,B,300,118,Back);
        Box(L,B,3,118,Tint);
        Text(FString::Printf(TEXT("%02d    /    %s"),S.Target+1,S.Name(S.Target)),L+18,B+12,23,Pearly,true);
        const TCHAR* Classes[]={TEXT("Ocean world"),TEXT("Volcanic moon"),TEXT("Ringed giant"),TEXT("Ice moon")};
        Text(FString::Printf(TEXT("%s    /    %.0f km"),Classes[S.Target],Range),L+18,B+45,14,Gray);
        FString Hint=FString::Printf(TEXT("%.0f km to scan range"),Arrival);
        if (Found && S.Complete())
            Hint=!S.EchoCount() ? TEXT("P    Warn your family") :
                Caught && S.EchoCount()<S.Bodies ? TEXT("T    Choose a missing echo") :
                FString::Printf(TEXT("Family warning    +%d seconds"),S.EchoCount()*3);
        else if (Found) Hint=S.Assisted ? TEXT("Course set for next world") : TEXT("T    Choose next destination");
        else if (Near) Hint=S.InRange() ? FString::Printf(TEXT("Receiving    %.0f%%"),S.Signal*100.f) :
                S.Velocity.Size()>=140 ? TEXT("Space    Brake to scan") : TEXT("Align the gold ring to scan");
        if (S.Correction>0) Hint=TEXT("Safety limit    /    Hold E to steer");
        Text(Hint,L+18,B+71,15,Tint,true);
        Box(L+18,B+100,263,3,Dim);
        Box(L+18,B+100,263*(Found ? 1.f : FMath::Max(.003f,S.Signal)),3,Tint);

        const float R=W-375;
        if (!Caught)
        {
            // The pointer and tap position always use the same frame of
            // reference as the input test. Brackets mark the target by shape.
            const float Span=301, Start=R+19;
            const float Goal=Start+Span*S.EchoCenter(), Radius=Span*S.EchoMargin();
            const float Tip=Start+Span*S.EchoPointer();
            const bool Active=S.InRange(), Pressed=S.EchoTap>=0;
            const bool Ready=Active && !Pressed && S.InBand(S.EchoPointer());
            const bool Locked=Pressed && S.InBand(S.EchoTap);
            const Ink Mark=Locked ? Mint : Gold;
            Box(R,B,339,118,Back);
            Box(R,B,3,118,Mark);
            Text(TEXT("OPTIONAL    /    TIDE ECHO"),R+17,B+9,13,Mark,true);
            const TCHAR* Prompt=Locked ? TEXT("In sync! Finish the scan") :
                Pressed ? (S.EchoTap<S.EchoCenter() ? TEXT("Too early. Try the next pass") : TEXT("Too late. Try the next pass")) :
                Ready ? TEXT("Tap Q now!") : TEXT("Tap Q as white crosses gold");
            Text(Prompt,R+17,B+30,17,Ready ? Gold : Locked ? Mint : Pearly,true);
            const float Base=B+70;
            Box(Start,Base-12,Span,24,Deep);
            Box(Goal-Radius,Base-12,2*Radius,24,Ink(Mark.R,Mark.G,Mark.B,Ready ? .76f : .30f));
            for (int Sign : {-1,1})
                Box(Goal+Sign*Radius-1,Base-13,2,26,Mark);
            for (int I=0;I<=75;++I)
            {
                const float Place=Start+I*4;
                const float Strength=FMath::Exp(-FMath::Square((Place-Goal)/Radius));
                const float Amplitude=1+(2+8*Strength)*FMath::Abs(FMath::Sin(.73f*I+.72f*S.Target));
                Box(Place,Base-Amplitude,1.5f,2*Amplitude,Strength>.36f ? Mark : Dim);
            }
            if (Active || Pressed)
            {
                const float Cursor=Pressed ? Start+Span*S.EchoTap : Tip;
                Box(Cursor-3,Base-14,6,28,Deep);
                Box(Cursor-1.5f,Base-15,3,30,Pressed ? (Locked ? Mint : Ink(1,.29f,.14f)) : Pearly);
                if (Ready || Locked) Glow(P(Cursor,Base),21,Ink(.98f,.93f,.65f,.88f));
            }
            Text(TEXT("Give your family 3 extra seconds to flee."),R+17,B+91,14,Gray);
        }
        if (Found)
        {
            const TCHAR* Samples[]={TEXT("The river runs backward"),TEXT("Cinder crosses the sun"),TEXT("A shadow on the rings"),TEXT("A fracture in the ice")};
            const TCHAR* Finding[]={TEXT("Salt water has reached the delta."),TEXT("The Long Tide follows this eclipse."),TEXT("The alignment reveals the flood path."),TEXT("The ice splits at the peak of the tide.")};
            const float TopLine=Caught ? B : B-100;
            Box(R,TopLine,339,Caught ? 118 : 90,Back);
            Box(R,TopLine,3,Caught ? 118 : 90,Mint);
            Text(Caught ? TEXT("ECHO CAPTURED    /    +3 SECONDS") :
                S.Report>0 ? TEXT("MAPPED    /    PROVISIONS SENT") : TEXT("SURVEY RECEIVED"),R+17,TopLine+9,13,Mint,true);
            Text(Samples[S.Target],R+17,TopLine+31,17,Pearly,true);
            Text(Finding[S.Target],R+17,TopLine+58,15,Gray);
            if (Caught) Text(S.Complete() && S.EchoCount()<4 ? TEXT("T   Find missing echoes     E   Approach") :
                S.Report>0 ? TEXT("Fruit sent    /    Food and water restored") : TEXT("Record sent to the basin"),R+17,B+86,14,Gold);
        }
        Box(0,H-59,W,59,Deep);
        Box(0,H-59,W,1,Dim);
        Text(S.Complete() ? TEXT("Hold E    Approach target") : TEXT("Hold E    Approach and scan"),32,H-39,15,Mint,true);
        Text(TEXT("T   Target      W S   Thrust      A D   Turn      Up / Down   Pitch      Shift   Boost      Space   Brake"),X-355,H-39,14,Pearly);
        Text(S.Complete() ? TEXT("P    Return for the tide") : TEXT("H   View      P   Shore"),W-203,H-39,14,S.Complete() ? Gold : Gray,true);
    }
};
}

void FStarflight::Draw(AHUD& Hud,float W,float H,float K,UCanvas* Surface) const
{
    static const TideSkyArt::FArt Artwork;
    const TideSkyArt::FBridge Bridge{*this,Hud,Surface,W,H,K,Artwork};
    Bridge.Draw();
}

