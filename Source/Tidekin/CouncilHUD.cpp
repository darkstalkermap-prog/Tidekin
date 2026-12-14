#include "Council.h"

#include "BasinMode.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Styling/CoreStyle.h"

namespace CouncilChart
{
using V=FVector2D;
using C=FLinearColor;
C Dye(uint32 Hex)
{
    return C::FromSRGBColor(FColor((Hex>>16)&255,(Hex>>8)&255,Hex&255));
}

// Draw the district plate as a single canvas batch. All marks use map
// coordinates so the selection ring and the roof symbols scale together.
struct FPlate
{
    V Offset;
    double Zoom;
    TArray<FCanvasUVTri> Faces;
    void Tri(V A,V B,V D,C Ink)
    {
        FCanvasUVTri& T=Faces.AddDefaulted_GetRef();
        T.V0_Pos=(Offset+A)*Zoom;
        T.V1_Pos=(Offset+B)*Zoom;
        T.V2_Pos=(Offset+D)*Zoom;
        T.V0_Color=T.V1_Color=T.V2_Color=Ink;
    }
    void Quad(V A,V B,V D,V E,C Ink) { Tri(A,B,D,Ink); Tri(A,D,E,Ink); }
    void Stroke(V A,V B,double Span,C Ink)
    {
        const V D=(B-A).GetSafeNormal();
        const V N=V(D.Y,-D.X)*(.5*Span);
        Quad(A-N,B-N,B+N,A+N,Ink);
    }
    void Oval(V P,double R,double H,C Ink,double Cut=0,int Steps=18)
    {
        V Old(R,0);
        for (int I=1;I<=Steps;++I)
        {
            const double A=I*2.*UE_DOUBLE_PI/Steps;
            const V Next(R*FMath::Cos(A),H*FMath::Sin(A));
            if (Cut>0) Quad(P+Old,P+Next,P+Next*Cut,P+Old*Cut,Ink);
            else Tri(P,P+Old,P+Next,Ink);
            Old=Next;
        }
    }
    void House(V P,int Id,bool Working,bool Target,bool Pact)
    {
        const C Dark=Dye(0x192e2c), Yellow=Dye(0xffcc74), Paper=Dye(0xffedbe);
        const C Colors[]={Dye(0x91aa9c),Dye(0xee924a),Dye(0xe3be66),Dye(0x77cede)};
        const C Shade=Colors[Id];
        Oval(P+V(4,8),48,13,Dark);
        if (Target)
        {
            Oval(P+V(0,5),56,20,Yellow,.88,40);
            Oval(P+V(0,5),61,24,Yellow,.975,40);
        }
        if (Pact)
        {
            Stroke(P+V(-26,-2),P+V(-26,-72),3,Paper);
            Tri(P+V(-26,-72),P+V(-54,-66),P+V(-26,-59),Dye(0x56d7c0));
        }
        for (int I:{-1,1})
            Stroke(P+V(20*I,-12),P+V(24*I,8),5,Dye(0x84634c));
        Quad(P+V(-25,-33),P+V(0,-27),P+V(0,5),P+V(-25,-1),Dye(0xaf8057));
        Quad(P+V(0,-27),P+V(25,-32),P+V(25,-1),P+V(0,5),Dye(0x765146));
        for (int I:{-1,1})
        {
            Stroke(P+V(0,3),P+V(I*29,-4),3,Paper);
            Stroke(P+V(0,-2),P+V(I*29,-9),3,Shade);
        }
        Stroke(P+V(-12,-16),P+V(-12,-2),10,Dark);
        Stroke(P+V(13,-19),P+V(13,-12),8,Working ? Yellow : Dark);
        Tri(P+V(-36,-26),P+V(1,-56),P+V(2,-19),Shade);
        Tri(P+V(2,-19),P+V(1,-56),P+V(36,-26),Shade*.65f);
        Stroke(P+V(-36,-26),P+V(2,-19),3,Paper);
        Stroke(P+V(2,-19),P+V(36,-26),3,Shade);
        const V Top=P+V(1,-64);
        Stroke(P+V(1,-45),Top,4,Paper);
        if (Id==1)
        {
            for (int I:{-1,1,0})
            {
                const V Branch=Top+V(11*I,I==0 ? -6 : 0);
                Oval(Branch,11,10,I==0 ? Dye(0xaad871) : Dye(0x63ad67));
                Oval(Branch+V(3,4),4,4,Dye(0xff9d4a));
            }
        }
        if (Id==2)
        {
            for (int I=0;I<6;++I)
            {
                const V Tip=V(0,-20).GetRotated(I*60.+8.);
                Tri(Top,Top+Tip,Top+Tip.GetRotated(30.)*.86,I%2 ? Paper : Yellow);
            }
            Oval(Top,4,4,Dark);
        }
        if (Id==3)
        {
            Oval(Top,15,15,Paper,.86);
            Oval(Top,7,7,Shade);
            Stroke(Top+V(-22,7),Top+V(22,-7),3,Yellow);
        }
    }
    void Basin(const FCouncil& Jobs)
    {
        const C Deep=Dye(0x173c46), Wave=Dye(0x29606a), Sand=Dye(0xb29663);
        Quad({32,104},{658,104},{658,417},{32,417},Deep);
        FRandomStream Dice(366);
        for (int I=0;I<230;++I)
        {
            const V P(Dice.FRandRange(36,634),Dice.FRandRange(109,410));
            Stroke(P,P+V(Dice.FRandRange(3,18),0),1.2,Wave);
        }
        for (int Side:{-1,1})
        {
            const V Mid=V(345.+Side*165.,267.);
            static const V Shape[]={{-140,-48},{-67,-125},{16,-133},{119,-96},{135,-30},
                {112,0},{143,67},{95,106},{19,88},{-29,104},{-109,91},{-138,37},{-114,7}};
            for (int Layer=0;Layer<5;++Layer)
            {
                const double Scales[]={1.05,1.,.95,.92,.87};
                const C Palette[]={Wave,Dye(0x48918c),Sand,Dye(0x647751),Dye(0x425e47)};
                V Last=Mid+Shape[UE_ARRAY_COUNT(Shape)-1]*Scales[Layer];
                for (V Point:Shape)
                {
                    const V Now=Mid+Point*Scales[Layer];
                    Tri(Mid,Last,Now,Palette[Layer]);
                    Last=Now;
                }
            }
            for (int I=0;I<133;++I)
            {
                const V P=Mid+V(Dice.FRandRange(-92,92),Dice.FRandRange(-70,68));
                Oval(P,3,1.6,I%2 ? Dye(0x67794e) : Dye(0x385441),0,5);
            }
            for (int I:{-1,1})
                for (int J=0;J<6;++J)
                {
                    const V P=Mid+V(I*Dice.FRandRange(73,103),Dice.FRandRange(-52,-12));
                    Oval(P,10,4,Dye(0x2d493b));
                    Stroke(P,P+V(0,-13),4,Sand);
                    Tri(P+V(-9,-6),P+V(0,-30),P+V(9,-6),J%2 ? Dye(0x7eaa6b) : Dye(0x52916a));
                }
            for (V Q:{V(0,-52),V(-64,74),V(64,74),V(-126*Side,0)})
                Stroke(Mid,Mid+Q,4,Sand);
            const V Dock=Mid+V(-126*Side,0);
            Stroke(Dock,Dock+V(-28*Side,0),14,Dye(0xbf8c58));
            for (int I=0;I<5;++I)
                Stroke(Dock+V(-6*I*Side,7),Dock+V(-6*I*Side,-7),1,Dye(0x805841));
            if (Jobs.Allied)
            {
                Stroke(Dock,{345,267},15,Sand);
                for (int I=0;I<8;++I)
                    Stroke(Dock+V(-5*I*Side,7),Dock+V(-5*I*Side,-7),1,Dye(0x805841));
            }
        }
        // A Delta skiff moves closer with each gift. A raised sail marks
        // the permanent treaty that joins the two docks.
        const V Skiff=V(343.,381.-Jobs.Favor*20.);
        const C Sail=Dye(0xffdfa3), Reed=Dye(0x995531);
        for (int I=1;I<4;++I)
        {
            const V Wake=Skiff+V(9,3.+6.*I);
            Stroke(Wake,Wake-V(20.+4.*I,0),1.4,Wave);
        }
        Quad(Skiff+V(-25,-7),Skiff+V(24,-7),Skiff+V(13,2),Skiff+V(-13,2),Reed);
        Stroke(Skiff+V(-26,-7),Skiff+V(26,-7),2.2,Sail);
        Stroke(Skiff+V(3,-7),Skiff+V(3,-38),2,Sand);
        Tri(Skiff+V(1,-36),Skiff+V(-16,-13),Skiff+V(1,-10),Sail);
        Tri(Skiff+V(5,-31),Skiff+V(18,-11),Skiff+V(5,-11),Jobs.Allied ? Dye(0x60d0b6) : Dye(0xde8957));
        if (Jobs.Allied) Tri(Skiff+V(3,-42),Skiff+V(-12,-41),Skiff+V(3,-35),Dye(0x60d0b6));
        for (int I=0;I<3;++I)
        {
            const V Bird=V(326.+(I==1?31.:I*7.),158.+I*20.);
            Stroke(Bird,Bird+V(-8,-4),1.8,Sail);
            Stroke(Bird,Bird+V(8,-4),1.8,Sail);
        }
        for (int I=0;I<FCouncil::Count;++I)
        {
            const V Spot(I<3 ? 180. : 510.,0);
            House(Spot+V(I%3==0 ? 0 : I%3==1 ? -64 : 64,I%3==0 ? 217 : 347),
                Jobs.Sites[I],(Jobs.Staff&(1<<I))!=0,I==Jobs.Selected,Jobs.Allied);
        }
    }
};
}

void FCouncil::Draw(AHUD& Hud,float W,float H,float K,const FLineage&,const FChronicle& S) const
{
    using namespace CouncilChart;
    ABasinHUD* View=Cast<ABasinHUD>(&Hud);
    if (!View || !View->Canvas || !GEngine || K<=0) return;
    const float Left=(W-1160)*.5f, Top=(H-642)*.5f;
    const C Ink(.006f,.017f,.020f,.98f), Paper(.98f,.92f,.78f), Fern(.53f,.87f,.68f),
        Amber(.99f,.59f,.23f), Grey(.61f,.69f,.68f), Aqua(.33f,.72f,.84f),
        Divider(.50f,.70f,.67f,.28f), Panel(.035f,.077f,.08f,.98f), Wet(.057f,.159f,.14f);
    auto Box=[&](float X,float Y,float Span,float Rise,C InkColor)
    {
        Hud.DrawRect(InkColor,(Left+X)*K,(Top+Y)*K,Span*K,Rise*K);
    };
    auto Type=[&](const FString& Word,float X,float Y,int Size,C InkColor,bool Bold=false)
    {
        const auto Face=FCoreStyle::GetDefaultFontStyle(Bold ? TEXT("Bold") : TEXT("Regular"),
            FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Label(FVector2D((Left+X)*K,(Top+Y)*K),FText::FromString(Word),Face,InkColor);
        Label.Font=GEngine->GetMediumFont();
        Label.EnableShadow(FLinearColor(0,0,0,.72f));
        View->Canvas->DrawItem(Label);
    };
    Box(-Left,-Top,W,H,C(.004f,.013f,.016f,.62f));
    Box(0,0,1160,642,Ink);
    Box(0,0,1160,3,Fern);
    Type(TEXT("Council of the banks"),31,16,32,Paper,true);
    Type(FString::Printf(TEXT("ORRA     /     YEAR %d      /      %s"),S.Year,*S.Stage().ToUpper()),33,61,13,Fern,true);
    const int Used=FMath::CountBits(uint32(Staff));
    auto Number=[&](int X,const TCHAR* Name,int N,int Cap,C Shade)
    {
        Type(Name,X,21,13,Shade,true);
        Type(FString::Printf(TEXT("%d / %d"),N,Cap),X,43,22,Paper,true);
    };
    Number(463,TEXT("CREWS AT WORK"),Used,Crews(S.Level),Fern);
    Number(670,TEXT("TIMBER"),Timber,24,Amber);
    Number(826,TEXT("STORED FRUIT"),S.Stock,24,Amber);
    Number(998,TEXT("BANKS KNOWN"),S.Seen(),8,Aqua);
    Box(32,91,1096,1,Divider);
    FPlate Art{{Left,Top},K,{}};
    Art.Basin(*this);
    View->Canvas->K2_DrawTriangle(nullptr,MoveTemp(Art.Faces));
    Type(TEXT("WEST    /    Fertile soil"),43,111,14,Paper,true);
    Type(TEXT("EAST    /    Tall stands"),465,111,14,Paper,true);
    const TCHAR* Names[]={TEXT("House"),TEXT("Orchard"),TEXT("Workshop"),TEXT("School")};
    for (int I=0;I<Count;++I)
    {
        const int X=(I<3 ? 180 : 510)+(I%3==0 ? 0 : I%3==1 ? -64 : 64);
        const int Y=I%3==0 ? 245 : 374;
        const bool Chosen=I==Selected;
        Box(X-56,Y,112,25,Chosen ? Wet : Ink);
        if (Chosen) Box(X-56,Y,112,2,Amber);
        Type(FString::Printf(TEXT("%d   %s"),I%3+1,Names[Sites[I]]),X-47,Y+5,13,Chosen ? Amber : Paper,true);
        if (Sites[I] && !(Staff&(1<<I))) Type(TEXT("Idle"),X-12,Y-17,12,Amber,true);
    }
    const FOutput Next=Output();
    Type(TEXT("NEXT SHIFT"),33,435,14,Fern,true);
    Type(Next.Wood ? FString::Printf(TEXT("%d s on shore"),FMath::CeilToInt32(Shift-Elapsed)) :
         TEXT("Choose a building"),169,433,16,Paper,true);
    if (Next.Wood)
    {
        const int Banks=FMath::Min(8-S.Seen(),Next.Schools);
        Type(FString::Printf(TEXT("+%d timber     +%d fruit     +%d %s"),FMath::Min(24-Timber,Next.Wood),
            FMath::Min(24-S.Stock,Next.Fruit),Banks,Banks==1 ? TEXT("bank") : TEXT("banks")),361,435,15,Amber,true);
    }
    Box(32,465,626,3,Panel);
    if (Elapsed>0) Box(32,465,float(626.*Elapsed/Shift),3,Fern);
    Type(TEXT("Delta clan"),32,485,22,Paper,true);
    Type(Allied ? TEXT("Allied") : FString::Printf(TEXT("%d / 3 favor"),Favor),193,491,16,Amber,true);
    Type(Allied ? TEXT("One extra crew. Each shift restores 8 food and 8 water.") :
        TEXT("End a shift with 3 favor and all trades working across both banks."),33,522,16,Grey);
    Type(Allied ? TEXT("T     Trade 2 timber for 4 fruit") :
        TEXT("G     Gift 2 fruit for 1 favor        T     2 timber and 1 favor for 4 fruit"),33,555,15,Fern,true);

    constexpr int R=692;
    Type(FString::Printf(TEXT("%s house %d"),Selected<3 ? TEXT("West") : TEXT("East"),1+Selected%3),R,109,24,Paper,true);
    Type(TEXT("Left / Right    Select"),962,117,15,Fern,true);
    Type(TEXT("Build or replace for 2 timber. Idle crews join first."),R,151,16,Grey);
    const C Swatch[]={Dye(0xf39754),Dye(0xeac966),Aqua};
    for (int I=0;I<3;++I)
    {
        const int Y=192+I*66;
        const bool Here=Sites[Selected]==I+1;
        Box(R,Y,436,57,Here ? Wet : Panel);
        Box(R,Y,3,57,Here ? Amber : Swatch[I]);
        Type(FString::FromInt(I+1),R+16,Y+15,20,Swatch[I],true);
        Type(Names[I+1],R+53,Y+16,18,Paper,true);
        const TCHAR* Details[]={Selected<3 ? TEXT("+2 fruit per shift") : TEXT("+1 fruit per shift"),
            Selected<3 ? TEXT("+1 timber per shift") : TEXT("+2 timber per shift"),TEXT("Survey one new bank")};
        Type(Details[I],R+203,Y+18,15,Grey);
    }
    Type(Sites[Selected]==0 ? TEXT("Choose 1, 2 or 3 to start work.") :
        (Staff&(1<<Selected)) ? TEXT("Space    Release this crew") : TEXT("Space    Assign a crew here"),R,398,16,Fern,true);
    Box(R,441,436,1,Divider);
    Type(TEXT("Alliance"),R,462,18,Paper,true);
    Type(Allied ? TEXT("Your pennants fly together.") : TEXT("Earn a crew and supplies."),R+122,464,16,Grey);
    auto Mark=[&](int X,int Y,bool On,const TCHAR* Text)
    {
        Box(X,Y+6,9,9,On ? Fern : Panel);
        Type(Text,X+19,Y,15,On ? Fern : Grey,true);
    };
    Mark(R,507,Allied || Next.Kinds==7,TEXT("Three trades"));
    Mark(R+211,507,Allied || Next.Banks==3,TEXT("Both banks"));
    Mark(R,548,Favor==3,TEXT("Full favor"));
    Mark(R+211,548,Allied,TEXT("Joint shift"));
    Box(32,585,1096,1,Divider);
    Type(Notice.IsEmpty() ? TEXT("Gather 1 extra timber as driftwood each shift. Crews work while you explore.") : Notice,
         32,601,16,Notice.IsEmpty() ? Grey : Amber,true);
    Type(TEXT("C     Return to shore"),966,601,15,Fern,true);
}

