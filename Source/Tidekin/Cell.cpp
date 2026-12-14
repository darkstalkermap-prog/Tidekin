#include "Cell.h"
#include "Engine/Engine.h"
#include "Engine/Texture2D.h"
#include "GameFramework/HUD.h"

namespace Micro
{
using V = FVector2D;
using C = FLinearColor;
constexpr float FissionTime=1.9f;

V Axis(double A)
{
    return V(FMath::Cos(A), FMath::Sin(A));
}

V Tide(V Point,float Time)
{
    return V(21*FMath::Sin(.011*Point.Y + Time*.42) + 7*FMath::Sin(.013*Point.X + Time*.67),
             14*FMath::Cos(.009*Point.X - Time*.47));
}

V Constrain(V P)
{
    V N(P.X/572.,P.Y/237.);
    return N.SizeSquared()>1 ? P/N.Size() : P;
}

// A procedural soft-edged brush atlas. Each quadrant supplies a different
// alpha profile, so rings, granules and halos can share a texture batch.
UTexture2D* Texture(bool Landscape)
{
    const int32 W=Landscape ? 640 : 256, H=Landscape ? 360 : 256;
    TArray64<uint8> Bytes;
    Bytes.SetNumUninitialized(W*H*4);
    FRandomStream Seed(17895);
    for (int32 Y=0;Y<H;++Y)
    for (int32 X=0;X<W;++X)
    {
        FColor Color;
        if (Landscape)
        {
            V P((X+.5-W*.5)/292.,(Y+.5-H*.5)/125.);
            float R=P.Size();
            float Fine=FMath::PerlinNoise2D(P*V(22,12));
            float Light=FMath::Clamp(.61f+.31f*FMath::PerlinNoise2D(P*V(4,2))+.11f*Fine
                +.07f*Seed.FRand()-.33f*R*R,0.f,1.f);
            float Rim=FMath::Exp(-1450.f*FMath::Square(R-1.018f));
            float Mask=1.f-.72f*FMath::SmoothStep(.995f,1.075f,R);
            Color=FColor(uint8(4+Light*10*Mask+Rim*5),uint8(14+Light*79*Mask+Rim*13),
                uint8(23+Light*88*Mask+Rim*15),255);
        }
        else
        {
            float R=V(((X%128)+.5)/63.5-1.,((Y%128)+.5)/63.5-1.).Size();
            const int32 Tile=(X/128)+2*(Y/128);
            float A=1.f-FMath::SmoothStep(.89f,.966f,R);
            if (Tile==1) A*=FMath::SmoothStep(.8f,.89f,R);
            if (Tile==2) A*=FMath::Square(FMath::Max(0.f,1.f-R));
            if (Tile==3) A*=.11f+.77f*R*R+.09f*Seed.FRand();
            Color=FColor(255,255,255,uint8(A*255.f));
        }
        FMemory::Memcpy(Bytes.GetData()+4*(Y*W+X),&Color,4);
    }
    UTexture2D* T=UTexture2D::CreateTransient(W,H,PF_B8G8R8A8,NAME_None,Bytes);
    T->SRGB=true;
    T->Filter=TF_Bilinear;
    T->UpdateResource();
    return T;
}
}

FVector2D FCell::Morsel(int32 Index) const
{
    using namespace Micro;
    static const V Map[9]={
        {-315,-99},{128,156},{399,-94},
        {-405,80},{-139,-171},{382,110},
        {130,-180},{-415,-61},{-85,192}
    };
    return Map[Stage()*3+Index]+Axis(Time*.39+Index*2.15)*19+Axis(Time*.8-Index)*6;
}

// One per division, inside the newest hunter's patrol but off the direct
// routes between clusters. The final gold meal closes the current window.
FVector2D FCell::BlueSeed() const
{
    static const FVector2D Beds[3]={{161,-72},{-219,135},{-26,-191}};
    return Beds[Stage()]+Micro::Axis(.61*Time+Stage())*9;
}

void FCell::Update(float Dt,FVector2D Input,bool Sprint)
{
    using namespace Micro;
    if (Meals>=9 || Dt<=0) return;
    Dt=FMath::Min(Dt,.1f);
    Time+=Dt;
    Hurt=FMath::Max(0.f,Hurt-Dt);
    Bloom=FMath::Max(0.f,Bloom-Dt);
    SeedFlash=FMath::Max(0.f,SeedFlash-Dt);
    if (Split>0)
    {
        Split=FMath::Max(0.f,Split-Dt);
        if (Split<=0)
        {
            ++Meals;
            Eaten=0;
            Energy=1;
            for (FTendril& H : Hunters)
            {
                H.Center=H.Home;
                H.Rush=H.Windup=0;
                H.Cooldown=2.f;
            }
        }
        return;
    }

    if (Energy>.35f || !Sprint) Exhausted=false;
    Boost=Sprint && !Exhausted && !Input.IsNearlyZero();
    Energy=FMath::Clamp(Energy+Dt*(Boost ? -.48f : .23f),0.f,1.f);
    if (!Energy) Exhausted=true;
    const V Drive=Input.GetSafeNormal()*(Boost ? 189 : 97)+Tide(Pos,Time);
    Velocity+=(Drive-Velocity)*(1-FMath::Exp(-6.2*Dt));
    Pos=Constrain(Pos+Velocity*Dt);
    if (Velocity.SizeSquared()>25)
    {
        const double Target=FMath::Atan2(Velocity.Y,Velocity.X);
        double A=FMath::Atan2(Forward.Y,Forward.X);
        Forward=Axis(A+FMath::FindDeltaAngleRadians(A,Target)*FMath::Min(1.,9.*Dt));
    }

    if (!HasSeed() && (Pos-BlueSeed()).SizeSquared()<=36*36)
    {
        SeedMask|=1u<<Stage();
        SeedFlash=1.8f;
        Energy=1.f;
        Exhausted=false;
    }
    for (int32 i=0;i<3;++i)
    {
        if ((Eaten & (1<<i)) || (Pos-Morsel(i)).Size()>36) continue;
        Eaten|=1<<i;
        Last=i;
        Bloom=.74f;
        Energy=FMath::Min(1.f, Energy+.30f);
        if (Eaten==7)
        {
            // Only commit a division after the membrane has separated.
            Split=FissionTime;
            Boost=false;
            Velocity=V::ZeroVector;
            return;
        }
        ++Meals;
    }
    for (int32 i=0;i<=Stage();++i)
    {
        FTendril& H=Hunters[i];
        H.Cooldown-=Dt;
        if (H.Rush>0)
        {
            H.Center=Constrain(H.Center+H.Aim*322*Dt);
            H.Rush-=Dt;
        }
        else if (H.Windup>0)
        {
            H.Windup-=Dt;
            if (H.Windup<=0)
            {
                H.Rush=.72f;
                H.Cooldown=3.5f;
            }
        }
        else
        {
            const V Delta=Pos-H.Center;
            const V Home=H.Home+Axis(Time*.53+2.1*i)*118;
            const bool Threat=Delta.Size()<248 && H.Cooldown<=0 && Hurt<=0;
            H.Aim=(Threat ? Delta : Home-H.Center).GetSafeNormal();
            H.Center=Constrain(H.Center+H.Aim*(Threat ? 52 : 43)*Dt);
            if (Threat && Delta.Size()<177) H.Windup=.78f;
        }
        if (Hurt<=0 && (Pos-H.Center).Size()<41)
        {
            LostMeal=Eaten!=0;
            if (LostMeal)
            {
                Eaten &= ~(1<<Last);
                --Meals;
                Last=(Eaten & 1) ? 0 : (Eaten & 2) ? 1 : 2;
            }
            const V Push=(Pos-H.Center).GetSafeNormal();
            H.Center=Constrain(H.Center-Push*62);
            H.Rush=H.Windup=0;
            H.Cooldown=4;
            Velocity=Push*380;
            Hurt=3.6f;
            Bloom=0;
        }
    }
}


void FCell::Draw(AHUD& Hud,float W,float H,float K) const
{
    using namespace Micro;
    if (!Brush.IsValid()) Brush.Reset(Texture(false));
    if (!Bed.IsValid()) Bed.Reset(Texture(true));
    const V Origin(W*.5,H*.5);
    const C Kelp(.32f,.95f,.71f), Gold(1,.62f,.17f), Pearl(.88f,.96f,.89f);
    const C Coral(1,.23f,.19f), Black(.005f,.023f,.037f), Blue(.12f,.68f,.86f);
    const C Azure(.16f,.62f,1.f);
    const auto Fade=[](C Color,float Alpha)
    {
        Color.A=FMath::Clamp(Alpha,0.f,1.f);
        return Color;
    };
    auto Spot=[&](V P,float Radius,C Color,int32 Tile=0,float Aspect=1.f,float Angle=0.f)
    {
        V Q=(P+Origin-V(Radius,Radius*Aspect))*K;
        Hud.DrawTexture(Brush.Get(),Q.X,Q.Y,2*Radius*K,2*Radius*Aspect*K,
            (Tile%2)*.5f,(Tile/2)*.5f,.492f,.492f,Color,BLEND_Translucent,1,false,
            Angle,V(.5,.5));
    };
    auto Label=[&](FString S,float X,float Y,float Size,C Color,bool Center=false)
    {
        auto* Font=GEngine->GetMediumFont();
        float TW,TH;
        Hud.GetTextSize(S,TW,TH,Font,Size*K);
        const float Left=X*K-(Center ? TW*.5f : 0);
        Hud.DrawText(S,Black,Left+K,Y*K+K,Font,Size*K);
        Hud.DrawText(S,Color,Left,Y*K,Font,Size*K);
    };
    auto Measure=[&](float X,float Y,float Length,float Height,C Color)
    {
        Hud.DrawRect(Color,X*K,Y*K,Length*K,Height*K);
    };

    Hud.DrawRect(C(.0012f,.0043f,.011f),0,0,W*K,H*K);
    Hud.DrawTexture(Bed.Get(),(Origin.X-640)*K,(Origin.Y-360)*K,1280*K,720*K,
                    0,0,1,1,C::White,BLEND_Opaque);
    // Material suspended in the water. The shortest streaks sample the
    // same velocity field that pushes the organism around the pool.
    FRandomStream Seed(9355);
    for (int32 i=0;i<209;++i)
    {
        V P=Axis(Seed.FRand()*2*PI)*FMath::Sqrt(Seed.FRand())*V(575,245);
        P+=Axis(Time*.26+i)*8;
        const float R=Seed.FRand();
        if (i<25)
        {
            Spot(P,9+R*30,Fade(Blue,.13f),2);
            Spot(P,4+R*10,Fade(Pearl,.08f),3,.82f);
            Spot(P-V(2,2),1.8f,Fade(Pearl,.14f));
        }
        else
        {
            const V Drift=Tide(P,Time);
            const float T=FMath::Frac(Time*.45f+R);
            P+=Drift*(T-.5f)*2;
            const float Bright=.38f*FMath::Sin(PI*T);
            const float Angle=FMath::RadiansToDegrees(FMath::Atan2(Drift.Y,Drift.X));
            Spot(P,1.1f+.2f*Drift.Size(),Fade(Kelp,Bright),0,.23f,Angle);
            Spot(P+Drift*.16,1.3f,Fade(Pearl,Bright));
        }
    }
    for (int32 i=0;i<3;++i)
    {
        if (Eaten & (1<<i)) continue;
        const V P=Morsel(i);
        const float Pulse=FMath::Sin(Time*2.3f+i);
        Spot(P,56+7*Pulse,Fade(Gold,.41f),2);
        Spot(P,19+Pulse,Fade(Gold,.71f),3);
        Spot(P,13,Fade(Gold,.57f));
        for (int32 j=0;j<5;++j)
        {
            const V D=Axis(j*2.513+Time*.72);
            Spot(P+D*6,4.6f,Gold);
            Spot(P+D*6-V(1,2),1.8f,Pearl);
        }
        Spot(P,5.3f,Gold);
        Spot(P-V(1.5,1.5),2.84f,Pearl);
    }

    if (!HasSeed() && Split<=0)
    {
        const V P=BlueSeed();
        const float Pulse=.5f+.5f*FMath::Sin(3.7f*Time);
        Spot(P,63+9*Pulse,Fade(Azure,.78f),2);
        Spot(P,26+5*Pulse,Fade(Azure,.54f-.29f*Pulse),1);
        // A pair of long cyan lobes distinguishes the seed from round gold clusters.
        for (int Sign=-1;Sign<=1;Sign+=2)
        {
            const V Leaf=P+V(Sign*6,-4);
            Spot(Leaf,16,Azure,0,.46f,-Sign*56.f);
            Spot(Leaf,12,Pearl,0,.18f,-Sign*56.f);
        }
        Spot(P+V(0,8),9,Azure);
        Spot(P+V(0,8),5,Pearl);
    }
    else if (SeedFlash>1.f)
    {
        const float Rise=1.8f-SeedFlash;
        Spot(Pos,25+Rise*63,Fade(Azure,.8f-Rise),1);
        for (int i=0;i<9;++i)
            Spot(Pos+Axis(i*2*PI/9+Rise*2)*(37+Rise*29),3.5f,Fade(Azure,1-Rise));
    }

    for (int32 i=0;i<=Stage();++i)
    {
        const FTendril& Danger=Hunters[i];
        const V P=Danger.Center;
        const bool Strike=Danger.Windup>0 || Danger.Rush>0;
        const C Edge=Strike ? C(1,.5f,.23f) : Coral;
        if (Danger.Windup>0)
        {
            for (int j=0;j<14;++j)
                Spot(Constrain(P+Danger.Aim*(36+j*13)),2.5f,Fade(Coral,.52f-.029f*j));
            Spot(P,34+19*Danger.Windup,Fade(Coral,.6f),1);
        }
        Spot(P,81,Fade(Coral,Strike ? .6f : .28f),2);
        for (int32 j=0;j<19;++j)
        {
            const double A=j*2*PI/19+Time*.42;
            const double L=9+5*FMath::Cos(7*Time+j);
            V D=Axis(A);
            Spot(P+D*(19+.5*L),L,Fade(Edge,.73f),0,.146f,FMath::RadiansToDegrees(A));
            Spot(P+D*(19+L),1.94f,Edge);
        }
        Spot(P,24,Black);
        Spot(P,25,Fade(Edge,.92f),3);
        Spot(P,23,Fade(Coral,.65f),1);
        for (int32 j=0;j<7;++j)
            Spot(P+Axis(j*2.35+Time)*14,4,Fade(Edge,.5f),3);
        Spot(P+Danger.Aim*5,10.5f,Coral);
        Spot(P+Danger.Aim*7,7,Black);
        Spot(P+Danger.Aim*9-V(2,1),2.4f,Pearl);
    }

    const V Side(-Forward.Y,Forward.X);
    const double Facing=FMath::RadiansToDegrees(FMath::Atan2(Forward.Y,Forward.X));
    const float Phase=Split>0 ? 1-Split/FissionTime : 0;
    const float Stretch=FMath::SmoothStep(0.f,.84f,Phase);
    const float Radius=(26+1.65f*Stage()+2.2f*(Meals%3))*(1-.26f*Stretch);
    auto Cellule=[&](V Center,float R,C Edge,float Opacity,float PhaseOffset)
    {
        const float Now=Time+PhaseOffset;
        const float Pulse=1+.038f*FMath::Sin(Now*5);
        const float A=Opacity;
        Spot(Center,R*2.65f,Fade(Edge,A*.34f),2);
        // Two flagella use a traveling wave. Their frequency reflects speed.
        for (int32 j=-1;j<=1;j+=2)
        for (int32 n=0;n<19;++n)
        {
            const float T=n/18.f;
            const float Curl=FMath::Sin((Boost ? 14.f : 8.f)*Now-7*T+j)*(.9f+T*6.f);
            const V Root=Center-Forward*(R*.68+T*52)+Side*(j*(7+4*T)+Curl);
            Spot(Root,4.6f-T*2.5f,Fade(Edge,A*(.81f-.58f*T)),0,.68f,Facing);
        }
        Spot(Center,R*1.18f,Fade(Black,A*.73f),0,.84f*Pulse,Facing);
        Spot(Center,R*1.18f,Fade(Edge,A*.95f),3,.84f*Pulse,Facing);
        Spot(Center,R*1.09f,Fade(Edge,A*.44f),1,.84f*Pulse,Facing);
        for (int32 j=0;j<14;++j)
        {
            auto D=Axis(j*2.39+Now*.26);
            V N=Center+(Forward*D.X+Side*D.Y*.8)*(R*(.52+.23*FMath::Cos(j*2.2+Now)));
            Spot(N,j%3==0 ? 4.6f : 2.5f,Fade(Edge,.62f*A),3);
        }
        V Core=Center+Forward*(R*.12)+Side*(1.9*FMath::Cos(Now*2));
        Spot(Core,R*.44f,Fade(Edge,A*.72f));
        Spot(Core,R*.32f,Fade(C(.012f,.22f,.21f),A));
        Spot(Core-V(1,2),R*.21f,Fade(Pearl,A*.88f),2);
        Spot(Center+Forward*(R*.83),5,Fade(Pearl,A));
    };
    if (Split>0)
    {
        const float Dissolve=FMath::SmoothStep(.8f,1.f,Phase);
        Cellule(Pos+Side*(Stretch*59+42*Dissolve),Radius,Kelp,1-Dissolve,1.7f);
    }
    if (Bloom>0)
    {
        for (int j=0;j<15;++j)
            Spot(Pos+Axis(j*2.399)*((1-Bloom)*58+5),3.1f,Fade(Gold,Bloom));
    }
    Cellule(Pos,Radius,Hurt>2.8f ? Coral : Kelp,1.f,0);
    if (Hurt>.1f) Spot(Pos,42,Fade(Pearl,.44f*FMath::Min(Hurt,1.f)),1);

    Label(TEXT("O R R A    /    TIDAL FILM"),39,27,1.08f,Kelp);
    Label(FString::Printf(TEXT("Division   %d / 3"),Stage()+1),39,49,1.45f,Pearl);
    Label(TEXT("GROWTH"),W-227,33,1.04f,Gold);
    Label(FString::Printf(TEXT("FRUIT ON SHORE    +%d"),Gifts()),W-227,56,1.04f,Azure);
    for (int i=0;i<3;++i)
        Spot(V(W-115+i*30,42)-Origin,9,Gold,(Eaten & (1<<i)) ? 0 : 1);
    Measure(42,H-39,146,4,Fade(Kelp,.21f));
    Measure(42,H-39,146*Energy,4,Exhausted ? Coral : Kelp);
    Label(TEXT("SHIFT    Burst"),42,H-65,1,Kelp);
    Label(TEXT("WASD    Swim"),W-144,H-53,1,Pearl);
    if (Split>0)
        Label(Stage()==2 ? TEXT("Your family is ready for shore") : TEXT("Cell dividing"),W*.5f,H-65,1.3f,Kelp,true);
    else
    {
        if (Hurt>1.45f)
            Label(LostMeal ? TEXT("You lost a gold cluster. Swim clear and try again.") :
                TEXT("Swim clear while your membrane heals."),W*.5f,H-69,1.18f,Coral,true);
        else
            Label(TEXT("Gather 3 gold clusters to divide. Dodge the red spines."),W*.5f,H-69,1.18f,Pearl,true);
        if (SeedFlash>0)
            Label(TEXT("Burst refilled    /    +1 fruit for your family"),W*.5f,H-42,1.12f,Azure,true);
        else if (!HasSeed())
            Label(TEXT("Optional    Grab the blue seed for a full burst and 1 fruit on shore."),W*.5f,H-42,1.06f,Azure,true);
    }
}

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCellTest, "Tidekin.Sim.Cell",
    EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter)

void FCell::SwimTest(FVector2D& Input,bool& Sprint) const
{
    FVector2D Goal=FVector2D::ZeroVector;
    double Best=1.e10;
    for (int32 i=0;i<3;++i)
    {
        if (Eaten & (1<<i)) continue;
        const FVector2D D=Morsel(i)-Pos;
        if (D.SizeSquared()<Best)
        {
            Best=D.SizeSquared();
            Goal=D;
        }
    }
    FVector2D Dir=(Goal-Velocity*.12).GetSafeNormal();
    for (int32 i=0;i<=Stage();++i)
    {
        const auto& Hunter=Hunters[i];
        if (Hunter.Windup<=0 && Hunter.Rush<=0) continue;
        const FVector2D Difference=Pos-Hunter.Center;
        const FVector2D Side(-Hunter.Aim.Y,Hunter.Aim.X);
        const double Distance=FVector2D::DotProduct(Difference,Side);
        if (FMath::Abs(Distance)<62 && FVector2D::DotProduct(Difference,Hunter.Aim)>0)
            Dir=(Dir+Side*(Distance<0 ? -1.8 : 1.8)).GetSafeNormal();
    }
    auto Key=[](double Axis){ return FMath::Abs(Axis)>.38 ? FMath::Sign(Axis) : 0.; };
    Input=Split>0 ? FVector2D::ZeroVector : FVector2D(Key(Dir.X),Key(Dir.Y));
    Sprint=Best>135*135 && Energy>.36f;
}

bool FTidekinCellTest::RunTest(const FString&)
{
    FCell Sim;
    constexpr float Dt=1.f/60.f;
    FVector2D Input=FVector2D::ZeroVector;
    bool Sprint=false;
    int32 Divisions=0, Hits=0;
    double Travel=0;
    TestEqual(TEXT("Starts as a single unfed cell"), Sim.Meals, 0);
    // The bot reads positions and presses one of eight WASD combinations.
    // All movement, collection, damage and fission come through Update.
    for (int32 Frame=0;Frame<180*60 && Sim.Meals<9;++Frame)
    {
        if (Frame%6==0)
        {
            Sim.SwimTest(Input,Sprint);
        }
        const FVector2D Before=Sim.Pos;
        const bool Dividing=Sim.Split>0;
        const int32 EatenBefore=Sim.Meals;
        Sim.Update(Dt,Input,Sprint);
        Travel+=(Sim.Pos-Before).Size();
        if (Sim.Meals<EatenBefore) ++Hits;
        if (Dividing && Sim.Split<=0)
        {
            ++Divisions;
            TestEqual(TEXT("A complete split locks in three meals"),Sim.Meals,3*Divisions);
        }
        if (Sim.Meals<Divisions*3)
        {
            AddError(TEXT("A collision erased a completed division"));
            return false;
        }
    }
    AddInfo(FString::Printf(TEXT("Swam %.0f units in %.1f s, lost %d meals."),Travel,Sim.Time,Hits));
    TestTrue(TEXT("Bot crossed the pool by swimming"),Travel>1500.);
    TestEqual(TEXT("All three visible divisions completed"),Divisions,3);
    TestEqual(TEXT("Nine meals transition to the next stage"),Sim.Meals,9);
    const FVector2D FinalPosition=Sim.Pos;
    Sim.Update(Dt,FVector2D(1,0),true);
    TestTrue(TEXT("The finished cell stage stops moving"),Sim.Pos.Equals(FinalPosition));
    return true;
}
#endif
