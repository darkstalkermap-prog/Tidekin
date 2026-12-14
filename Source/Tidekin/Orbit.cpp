#include "Orbit.h"
#include "Async/ParallelFor.h"
#include "Engine/Texture2D.h"
#include "GameFramework/HUD.h"
#include "Math/RandomStream.h"
#include "Misc/CoreDelegates.h"
#include "UObject/StrongObjectPtr.h"

namespace Orra
{
namespace
{
    using FRgb = FVector3f;
    constexpr float Margin = 1.20f;

    float Sat(float A) { return FMath::Clamp(A,0.f,1.f); }

    float Smooth(float A)
    {
        float T = Sat(A);
        return T*T*(3.f-2.f*T);
    }

    float Hash(int32 X,int32 Y)
    {
        uint32 Q = uint32(X)*0x81DADEF4u + uint32(Y)*0xD21AB455u;
        Q = (Q ^ (Q>>16)) * 0x7FEB352Du;
        Q = (Q ^ (Q>>15)) * 0x846CA68Bu;
        return float(Q >> 8) / 8388608.f - 1.f;
    }

    float Field(float X, float Y)
    {
        const int32 I = FMath::FloorToInt(X), J = FMath::FloorToInt(Y);
        float U = Smooth(X-I), V = Smooth(Y-J);
        return FMath::Lerp(FMath::Lerp(Hash(I,J),Hash(I+1,J),U),
                            FMath::Lerp(Hash(I,J+1),Hash(I+1,J+1),U),V);
    }

    float Terrain(float X,float Y,int32 Octaves,float Weight)
    {
        float Sum=0.f, Gain=.72f;
        for (int32 I=0; I<Octaves; ++I)
        {
            Sum+=Gain*Field(X,Y);
            float Next=1.73f*X-1.08f*Y+4.8f;
            Y=1.08f*X+1.73f*Y-6.7f;
            X=Next;
            Gain*=Weight;
        }
        return Sum;
    }

    FRgb Mix(FRgb A, FRgb B, float T) {return A+(B-A)*Sat(T);}

    FRgb Biosphere(float U,float V,float Day,float Sun,float Z)
    {
        float DX=Terrain(U*3.f+11.4f,V*3.f+12.f,4,.55f);
        float DY=Terrain(U*3.f+21.4f,V*3.f+8.f,4,.55f);
        float Height=Terrain(U*2.37f+.32f*DX+6.31f,V*2.37f+.39f*DY+1.2f,9,.60f)-.10f;
        float Relief=Terrain(49*U+12.f,49*V-20.f,5,.68f);
        float Ridges=1.f-FMath::Abs(Terrain(U*9.f+6.f+DX,V*12.f-3.f+DY,7,.61f));
        float Latitude=FMath::Abs(V+.19f*U+.04f*DX);

        FRgb Sea=Mix({8,30,58},{16,78,99},Height+.85f);
        Sea=Mix(Sea,{52,176,156},Smooth(1+Height*6.f));
        Sea+=FRgb(4,9,8)*Relief;
        FRgb Forest=Mix({31,68,52},{142,157,79},.52f+DX+.34f*Relief);
        float Desert=Smooth((.62f-FMath::Abs(Latitude-.38f))*3.f+DY-.96f);
        FRgb Land=Mix(Forest,{191,139,78},Desert);
        Land=Mix(Land,{95,82,76},(Ridges-.53f)*Height*3.1f);
        Land=Mix(Land,{222,232,221},(Height+Ridges+Relief*.25f-1.55f)*5.f);
        Land*=.84f+.32f*Relief+.19f*Ridges;
        Land=Mix({222,197,127},Land,Smooth(Height*23.f));
        FRgb Surface=Mix(Sea,Land,Smooth(Height*100.f+.45f));
        Surface=Mix(Surface,{220,237,241},Smooth((Latitude-.82f+.072f*Relief)*6.f));

        // Local circulation displaces the two cloud bands into a spiral storm.
        float P=U+.29f, Q=V-.23f;
        float S,C;
        FMath::SinCos(&S,&C,5.2f*FMath::Exp(-21.f*(P*P+Q*Q)));
        float A=P*C-Q*S+.081f*DX, B=P*S+Q*C+.062f*DY;
        float Vapor=Terrain(A*5.5f+4.5f,B*10.f+2.8f,8,.64f);
        float Wisp=Terrain(A*18.f-1.5f,B*36.f+7.1f,5,.58f);
        float Cloud=Smooth((Vapor+.19f*Wisp-.10f)*1.59f);
        float Cirrus=Smooth((Wisp+Vapor*.43f-.11f)*1.23f);
        FRgb Air=Mix({176,199,215},{255,248,225},.27f+.64f*Cloud+.22f*Wisp);
        Surface=Mix(Surface,Air,.87f*Cloud+.28f*Cirrus);
        Surface=Mix(Surface,{95,169,227},.43f*FMath::Square(1.f-Z));
        FRgb Night=FRgb(1.6f,6.f,14.f)+Surface*.045f;
        if (Height>0 && Height<.33f && Day<.94f)
        {
            float Cities=Smooth((Field(48*U,48*V)+DX-.22f)*2.f);
            float Glow=Smooth((Field(387*U,387*V)-.06f)*2.7f);
            Night+=FRgb(247,155,72)*((.17f+Glow)*Cities*(1.f-Height*3.f)*(1.f-Cloud));
        }
        FRgb Color=Mix(Night,Surface*(.40f+.72f*FMath::Sqrt(Sat(Sun))),Day);
        return Color+FRgb(71,54,41)*(Day*(1-Day)*1.2f);
    }

    FColor Pixel(float X,float Y,bool Moon)
    {
        float D=FMath::Sqrt(X*X+Y*Y);
        float Z=FMath::Sqrt(Sat(1-D*D));
        float Sun=-.67f*X-.58f*Y+.46f*Z;
        float Day=Smooth((Sun+.19f)*3.5f);
        float Edge=Sat(.29f+.92f*Sun);
        FRgb RGB;
        float Alpha=1.f;
        if (D>=1.f)
        {
            if (D>=Margin || Moon) return FColor(0,0,0,0);
            float Falloff=FMath::Exp(-18.f*(D-1.f));
            RGB=Mix({26,107,204},{177,242,255},FMath::Pow(Falloff,6.6f));
            Alpha=Edge*(.4f*Falloff+.60f*FMath::Pow(Falloff,4.f));
        }
        else
        {
            float U=X/(.52f+.48f*Z),V=Y/(.52f+.48f*Z);
            if (Moon)
            {
                float Crag=Terrain(5*U+19,5*V,6,.7f);
                RGB=FRgb(184,154,126)*(.85f+.34f*Crag)*(.09f+Day*(.29f+.70f*Sat(Sun)));
            }
            else
            {
                RGB=Biosphere(U,V,Day,Sun,Z);
                RGB=Mix(RGB,{100,184,255},Edge*FMath::Pow(1.f-Z,3.f));
                RGB+=FRgb(169,193,207)*(Edge*FMath::Pow(1.f-Z,9.f));
            }
        }
        auto Byte=[](float F){return uint8(FMath::Clamp(F+.5f,0.f,255.f));};
        return FColor(Byte(RGB.X),Byte(RGB.Y),Byte(RGB.Z),Byte(255.f*Alpha));
    }

    UTexture2D* Bake(int32 N,bool Moon)
    {
        TArray<FColor> Pixels;
        Pixels.SetNumUninitialized(N*N);
        ParallelFor(N,[&](int32 J)
        {
            for (int32 I=0; I<N; ++I)
                Pixels[J*N+I]=Pixel(Margin*((I+.5f)*2/N-1),Margin*((J+.5f)*2/N-1),Moon);
        });
        TConstArrayView64<uint8> Raw(reinterpret_cast<const uint8*>(Pixels.GetData()),Pixels.Num()*sizeof(FColor));
        return UTexture2D::CreateTransient(N,N,PF_B8G8R8A8,NAME_None,Raw);
    }
}

void Draw(AHUD& Hud, float W, float H, float K, float Time)
{
    // The first orbital view builds two atlases. Subsequent frames only transform them.
    static TStrongObjectPtr<UTexture2D> Planet;
    static TStrongObjectPtr<UTexture2D> Moon;
    if (!Planet.IsValid())
    {
        Planet.Reset(Bake(1344,false));
        Moon.Reset(Bake(160,true));
        FCoreDelegates::OnPreExit.AddLambda([]{Planet.Reset(); Moon.Reset();});
    }
    Hud.DrawRect(FLinearColor(.0011f,.0032f,.0084f),0,0,W*K,H*K);
    FRandomStream Sky(34012);
    for (int I=0; I<675; ++I)
    {
        float X=Sky.FRand()*W, Y=Sky.FRand()*H;
        float Bright=FMath::Pow(Sky.FRand(),6.f);
        float Pulse=.82f+.18f*FMath::Sin(Time*1.4f+I);
        float Size=(.77f+Bright*1.02f)*K;
        float A=(.08f+.78f*Bright)*Pulse*(X<W*.45f ? .21f : .88f);
        Hud.DrawRect(FLinearColor(.67f,.83f,1.f,A),X*K,Y*K,Size,Size);
    }
    const float CX=.73f*W, CY=.50f*H, R=FMath::Min(.418f*H,.25f*W);
    auto Disk=[&](UTexture2D* Sprite,float X,float Y,float Radius)
    {
        if (!Sprite) return;
        float Extent=Radius*Margin;
        Hud.DrawTexture(Sprite,(X-Extent)*K,(Y-Extent)*K,2*Extent*K,2*Extent*K,0,0,1,1);
    };
    Disk(Moon.Get(),CX-R*(.89f+.09f*FMath::Cos(Time*.035f)),CY-R*(.81f+.14f*FMath::Sin(Time*.035f)),R*.097f);
    Disk(Planet.Get(),CX,CY,R);
}
}

