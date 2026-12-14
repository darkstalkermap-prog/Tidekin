#include "BasinMode.h"
#include "Terrain.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "CanvasItem.h"
#include "Styling/CoreStyle.h"

namespace
{
struct FIsoline
{
    FVector2D A,B;
    bool Major;
};

// Trace the same diagonal as the walkable height grid and keep only
// shoreline-chart detail. The terrain is static, so cache these once.
const TArray<FIsoline>& Contours()
{
    static const TArray<FIsoline> Lines=[]
    {
        TArray<FIsoline> Out;
        auto Triangle=[&](FVector A,FVector B,FVector C)
        {
            const double Low=FMath::Min3(A.Z,B.Z,C.Z);
            const double High=FMath::Max3(A.Z,B.Z,C.Z);
            for (int I=FMath::FloorToInt(Low/150.)+1;I*150.<=High;++I)
            {
                const double H=I*150.;
                FVector2D Points[2];
                int N=0;
                auto Cross=[&](FVector P,FVector Q)
                {
                    if ((P.Z<H)==(Q.Z<H)) return;
                    const FVector M=FMath::Lerp(P,Q,(H-P.Z)/(Q.Z-P.Z));
                    Points[N++]=FVector2D(M.Y,-M.X)*.0109;
                };
                Cross(A,B); Cross(B,C); Cross(C,A);
                if (N==2 && Points[0].SizeSquared()<209.*209. && Points[1].SizeSquared()<209.*209.)
                    Out.Add({Points[0],Points[1],I%2==0});
            }
        };
        constexpr int Step=3*Terrain::Cell;
        for (int X=-19200;X<19200;X+=Step)
            for (int Y=-19200;Y<19200;Y+=Step)
            {
                const FVector A=GroundMotion::Lift(FVector(X,Y,0));
                const FVector B=GroundMotion::Lift(FVector(X+Step,Y,0));
                const FVector C=GroundMotion::Lift(FVector(X,Y+Step,0));
                const FVector D=GroundMotion::Lift(FVector(X+Step,Y+Step,0));
                Triangle(A,B,C);
                Triangle(C,B,D);
            }
        return Out;
    }();
    return Lines;
}
}

void ABasinHUD::CoastPanel(const ABasinMode& Game,float W,float H,float K)
{
    const auto& F=Game.Family;
    const auto& S=Game.Story;
    const auto& Lead=F.Kin[F.Active];
    const float X=W*.5f,Y=H*.5f;
    const FLinearColor Back(.005f,.017f,.021f,.96f),Light(.96f,.92f,.80f),Jade(.47f,.89f,.71f),
        Gold(.99f,.59f,.21f),Muted(.56f,.66f,.65f),Lake(.19f,.60f,.80f),Line(.10f,.21f,.20f),Tile(.021f,.054f,.056f);
    auto Box=[&](float A,float B,float D,float E,FLinearColor C) { DrawRect(C,A*K,B*K,D*K,E*K); };
    auto Type=[&](FString T,float A,float B,int Size,FLinearColor Color,bool Heavy=false)
    {
        const auto Face=FCoreStyle::GetDefaultFontStyle(Heavy?TEXT("Bold"):TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(.78f*Size*K)));
        FCanvasTextItem Item(FVector2D(A*K,B*K),FText::FromString(T),Face,Color);
        Item.Font=GEngine->GetMediumFont();
        Item.EnableShadow(FLinearColor(.001f,.005f,.009f,.8f));
        Canvas->DrawItem(Item);
    };
    auto Segment=[&](FVector2D A,FVector2D B,FLinearColor C,float D)
    {
        DrawLine(A.X*K,A.Y*K,B.X*K,B.Y*K,C,D*K);
    };
    Box(0,0,W,H,FLinearColor(.002f,.008f,.01f,.52f));
    if (S.Page==EChapter::Roost)
    {
        const int I=S.RoostIndex, Tier=S.Nests[I];
        const float L=X-359;
        Box(X-395,Y-258,790,516,Back);
        Box(X-395,Y-258,790,3,Jade);
        Type(FString::Printf(TEXT("S I L T    B A S I N      /      %s"),*FString(S.NestName(I)).ToUpper()),L,Y-226,14,Jade,true);
        Type(S.NestStage(Tier),L,Y-187,34,Light,true);
        Type(FString::Printf(TEXT("Stored fruit   %d"),S.Stock),L+535,Y-179,18,Gold,true);
        for (int i=0;i<3;i++) Box(L+i*242,Y-124,234,4,i<Tier?Jade:Line);
        auto Action=[&](int N,FString Name,FString Detail,FString Cost)
        {
            const float T=Y-94+(N-1)*91;
            const bool Ready=S.CanTend(F,I,N);
            Box(L,T,45,45,Ready ? Line : Tile);
            Type(FString::FromInt(N),L+16,T+10,19,Ready?Gold:Muted,true);
            Type(Name,L+67,T,19,Ready?Light:Muted,true);
            Type(Detail,L+67,T+32,15,Muted);
            Type(Cost,L+563,T+2,16,Ready?Gold:Muted,true);
        };
        const TCHAR* Benefits[]={TEXT("Raise your heir and get this bank ready for the flood."),TEXT("The pantry supplies a meal each time you rest."),
            TEXT("The collector refills your water when you rest."),TEXT("Your descendants inherit this shelter.")};
        Action(1,Tier<3?FString::Printf(TEXT("Build   /   %s"),S.NestStage(Tier+1)):FString(TEXT("Nest complete")),
            Benefits[Tier],Tier<3 ? FString::Printf(TEXT("%d fruit"),S.UpgradeCost(I)):FString(TEXT("3 / 3")));
        Action(2,TEXT("Rest for a quarter day"),
            Tier==0 ? TEXT("Build the woven cradle first.") : Tier==3?TEXT("Restore 40 health, food, breath and water."):TEXT("Restore 40 health, food and breath. Use 6 water."),
            S.RestLock[I]>0 ? FString::Printf(TEXT("Ready in %ds"),FMath::CeilToInt(S.RestLock[I])):FString(Tier>=2?TEXT("Pantry meal"):TEXT("1 fruit")));
        Action(3,TEXT("Hatch a surviving egg"),F.Kin[2].Alive()?TEXT("Your heir is alive."):Tier<1?TEXT("Requires a woven cradle."):TEXT("A new hatchling joins the family. Teach it from birth."),TEXT("1 fruit"));
        Box(L,Y+174,718,1,Line);
        Type(TEXT("F    Return to shore"),L,Y+202,16,Jade,true);
        Type(TEXT("Nest upgrades last across generations."),L+357,Y+202,15,Muted);
        return;
    }
    const float L=X-487,R=X+72;
    Box(X-523,Y-312,1046,624,Back);
    Box(X-523,Y-312,1046,3,Jade);
    Type(TEXT("O R R A      /      T H E   T I D A L   C O A S T"),L,Y-281,14,Jade,true);
    Type(FString::Printf(TEXT("%s      /      %s      /      %s"),F.RegionName(F.Region(Lead.Pos)),S.Light(F),S.Season()),R,Y-281,16,Light,true);
    Box(L,Y-243,974,1,Line);
    const FVector2D C(X-235,Y+1);
    auto Project=[&](FVector P) { return C+FVector2D(P.Y,-P.X)*(.0109); };
    auto Disc=[&](FVector2D Mid,int Radius,FLinearColor Color)
    {
        for (int j=-Radius;j<=Radius;j++)
        {
            float Span=FMath::Sqrt(float(Radius*Radius-j*j));
            Box(Mid.X-Span,Mid.Y+j,2*Span+1,1.05f,Color);
        }
    };
    auto Radial=[&](double A,double D) { return C+FVector2D(FMath::Sin(A),-FMath::Cos(A))*D; };
    Disc(C,214,Tile);
    for (int j=-208;j<=208;j+=2)
    {
        const double Span=FMath::Sqrt(210.*210.-j*j);
        const double Middle=FMath::Sqrt(FMath::Max(0.,FMath::Square(.0109*9100)-j*j));
        const double Inside=FMath::Sqrt(FMath::Max(0.,FMath::Square(.0109*4550)-j*j));
        const FLinearColor Outer=j<0 ? FLinearColor(.21f,.112f,.038f) : FLinearColor(.07f,.045f,.152f);
        Box(C.X+Middle,C.Y+j,Span-Middle,2,Outer);
        Box(C.X-Span,C.Y+j,Span-Middle,2,Outer);
        const double Rim=FMath::Sqrt(FMath::Max(0.,FMath::Square(.0109*13500)-j*j));
        const FLinearColor Crown=j<0 ? FLinearColor(.155f,.24f,.33f) : FLinearColor(.04f,.17f,.14f);
        Box(C.X+Rim,C.Y+j,Span-Rim,2,Crown);
        Box(C.X-Span,C.Y+j,Span-Rim,2,Crown);
        Box(C.X+Inside,C.Y+j,Middle-Inside,2,FLinearColor(.109f,.054f,.030f));
        Box(C.X-Middle,C.Y+j,Middle-Inside,2,FLinearColor(.021f,.091f,.116f));
    }
    for (const auto& Isoline:Contours())
    {
        const bool North=Isoline.A.Y<0.;
        const FLinearColor Color=North ? FLinearColor(.45f,.274f,.10f) : FLinearColor(.24f,.195f,.36f);
        Segment(C+Isoline.A,C+Isoline.B,Isoline.Major ? Color : Color*.68f,Isoline.Major ? 1.15f : 1.f);
    }
    Type(FString::Printf(TEXT("Elevation   %.1f m"),Terrain::Height(Lead.Pos)*.01),L+357,Y-281,14,Light,true);
    Type(TEXT("1.5 m contours"),L,Y+201,13,Muted);
    for (int i=0;i<8;i++)
    {
        const double Start=(i-.5)*PI*.25;
        Segment(Radial(Start,29),Radial(Start,210),Line,1);
        const bool Known=(S.Known&(1<<i))!=0;
        for (int j=0;j<16;j++)
        {
            const double A=Start+PI/64.*j;
            Segment(Radial(A,214),Radial(A+PI/64.,214),Known?Jade:Line,3);
            Segment(Radial(A,50),Radial(A+PI/64.,50),Line,1);
            Segment(Radial(A,99),Radial(A+PI/64.,99),Line,1);
        }
        const auto Key=Radial(Start+PI/8.,i%4==0 ? 86 : 194);
        Type(FString::FromInt(i+1),Key.X-5,Key.Y-10,14,Known?Jade:Muted,true);
    }
    Disc(C,FMath::RoundToInt(8.72f+9.3f*F.Tide),Lake);
    Disc(Project(FVector(0,-6600,0)),FMath::RoundToInt(11.44f+3.92f*F.Tide),Lake);
    Disc(Project(FVector(-2380,-6110,0)),FMath::RoundToInt(4.57f+1.97f*F.Tide),Lake);
    Disc(Project(FVector(2460,-6850,0)),FMath::RoundToInt(5.01f+1.97f*F.Tide),Lake);
    for (int i=0;i<2;i++)
    {
        const auto P=Project(FNurserySites::Center(i));
        Disc(P,8,Back);
        Disc(P,5,Gold);
        Type(i==0?TEXT("W"):TEXT("E"),P.X+(i==0 ? -18 : 11),P.Y-9,13,Gold,true);
    }
    if (S.NeedsCargo())
    {
        const auto Goal=Project(S.WorkTarget(F)), Start=Project(Lead.Pos);
        for (int i=0;i<12;++i)
            Segment(Start+(Goal-Start)*(i/12.),Start+(Goal-Start)*((i+.52)/12.),Jade,1.5f);
        Disc(Goal,8,Back);
        Box(Goal.X-5,Goal.Y-5,10,10,Jade);
    }
    for (int J=-20;J<20;++J)
    {
        auto Stream=[&](double Offset){ return Project(FVector(Terrain::RiverX(Offset),Offset,0)); };
        Segment(Stream(J*220.),Stream((J+1)*220.),Lake,5.5f);
    }
    for (int Zone=3;Zone<=6;Zone++)
    {
        const auto Goal=Project(F.Destination(Zone));
        const FLinearColor Color=Zone==3 ? Gold : Zone==5 ? Lake : Zone==6 ? Jade : FLinearColor(.52f,.65f,1.f);
        if (F.Trail==Zone)
        {
            const auto Start=Project(Lead.Pos);
            for (int i=0;i<20;++i)
                Segment(Start+(Goal-Start)*(i/20.),Start+(Goal-Start)*((i+.55)/20.),Color,2.f);
            Disc(Goal,11,Color);
        }
        Disc(Goal,8,Back);
        for(int s:{-1,1})
            Segment(Goal+FVector2D(-5,s*5),Goal+FVector2D(5,-s*5),Color,2.6f);
        Type(F.RegionName(Zone),Goal.X+18,Goal.Y-9,14,Color,true);
    }
    // A bearing points in the active creature's direction. The numbered rim
    // uses the exact same angular sectors as research and local populations.
    const auto P=Project(Lead.Pos);
    const double Angle=FMath::DegreesToRadians(Lead.Heading);
    const auto D=Radial(Angle,1)-C, Side=Radial(Angle+PI/2.,1)-C;
    Disc(P,8,Back);
    Segment(P+D*10,P-D*6+Side*6,Light,3);
    Segment(P+D*10,P-D*6-Side*6,Light,3);
    Segment(P-D*6+Side*6,P-D*6-Side*6,Light,3);
    Type(TEXT("Glass Fen"),L+108,Y-33,13,Lake,true);
    Type(TEXT("Rustwood"),X-155,Y-33,13,Gold,true);
    Type(TEXT("Coast map"),R,Y-221,30,Light,true);
    Type(FString::Printf(TEXT("%s   /   %d%%"),F.TideName(),FMath::RoundToInt(F.Tide*100)),R+202,Y-211,15,Lake,true);
    Type(FString::Printf(TEXT("Bank %d    /    %d of 8 surveyed"),S.Sector(Lead.Pos)+1,S.Seen()),R,Y-166,17,Jade,true);
    Type(S.NeedsCargo() ? (F.Carrying ? TEXT("B    Deliver reeds at the green square.") : TEXT("B    Gather reeds at the green square.")) :
         TEXT("Q    Survey a new bank on dry ground."),R,Y-137,16,S.NeedsCargo()?Jade:Muted);
    Type(FString::Printf(TEXT("Next crest in %ds    /    %d fruit lost to tides"),F.CrestIn(),S.LostStock),R,Y-110,15,Lake);
    Type(TEXT("FAMILY NESTS"),R,Y-78,14,Gold,true);
    for (int i=0;i<2;i++)
    {
        const float Row=Y-53+i*32;
        Type(S.NestName(i),R,Row,16,Light,true);
        Type(S.NestStage(S.Nests[i]),R+121,Row,16,Muted);
        Type(FString::Printf(TEXT("%.0f m"),FVector::Dist(Lead.Pos,FNurserySites::Center(i))/100.),R+341,Row,16,Gold);
    }
    Type(S.Protected==3 ? TEXT("Both banks now keep their fruit at high tide.") :
        S.Protected ? (S.Protected==1 ? TEXT("West stores are safe. F to raise the east nest.") : TEXT("East stores are safe. F to raise the west nest.")) :
        TEXT("F    Raise a nest to protect that bank."),R,Y+17,15,Muted);
    Type(TEXT("SUNSKIMMER CALLS"),R,Y+51,14,Jade,true);
    for (int i=0;i<3;i++)
    {
        Type(F.RegionName(i),R,Y+68+i*21,15,Light);
        Type((F.Calls&(1<<i)) ? TEXT("Learned") : TEXT("Listen near the flock"),R+181,Y+68+i*21,15,(F.Calls&(1<<i)) ? Jade : Muted);
    }
    Type(TEXT("TRAILS     /     Q    Study at the destination"),R,Y+134,14,Jade,true);
    for (int i=0;i<4;++i)
    {
        const bool Done=i<2 ? (F.Patterns&(1<<i))!=0 : (F.RidgeLore&(1<<(i-2)))!=0;
        const float Row=Y+153+i*20;
        Type(F.RegionName(i+3),R,Row,15,F.Trail==i+3?Gold:Light,true);
        const TCHAR* Learned=i<2 ? F.CoatName(i+1) : i==2 ? TEXT("Pace +7.5%") : TEXT("Thirst -12%");
        Type(Done ? Learned : i==2 ? TEXT("Find windrays") : i==3 ? TEXT("Find the river") : TEXT("Study wings"),R+137,Row,14,Done?Jade:Muted);
        Type(FString::Printf(TEXT("%.0f m"),FVector::Dist2D(F.Destination(i+3),Lead.Pos)/100.),R+341,Row,15,Gold);
    }
    Box(L,Y+240,974,1,Line);
    Type(TEXT("M    Close map         J    Family record"),L,Y+262,16,Jade,true);
    Type(FString::Printf(TEXT("T    Change trail     /     %s"),F.Trail ? F.RegionName(F.Trail) : TEXT("No trail selected")),R,Y+262,15,Light,true);
}

