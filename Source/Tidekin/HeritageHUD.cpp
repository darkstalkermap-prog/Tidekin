#include "Heritage.h"

#include "BasinMode.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Styling/CoreStyle.h"

void FHeritage::Draw(ABasinHUD& HUD,const ABasinMode& Game,float W,float H,float K) const
{
    if (!HUD.Canvas || !GEngine || K<=0) return;
    const float Left=(W-1172)*.5f, Top=(H-646)*.5f;
    const FLinearColor Ink(.006f,.017f,.02f,.97f), Linen(.98f,.92f,.78f), Fern(.53f,.87f,.68f),
        Amber(.99f,.59f,.23f), Grey(.61f,.69f,.68f), Coral(.97f,.41f,.30f),
        Line(.50f,.70f,.67f,.28f), Leaf(.20f,.46f,.36f), Dim(.30f,.40f,.40f);
    const TCHAR* Skills[]={TEXT("Foraging"),TEXT("Listening"),TEXT("Endurance"),TEXT("Guarding")};
    auto Box=[&](float X,float Y,float Width,float Height,FLinearColor Color)
    {
        HUD.DrawRect(Color,(Left+X)*K,(Top+Y)*K,Width*K,Height*K);
    };
    auto Type=[&](const FString& Text,float X,float Y,int Size,FLinearColor Color,bool Heavy=false)
    {
        const auto Face=FCoreStyle::GetDefaultFontStyle(Heavy ? TEXT("Bold") : TEXT("Regular"),
            FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(FVector2D((Left+X)*K,(Top+Y)*K),FText::FromString(Text),Face,Color);
        Item.Font=GEngine->GetMediumFont();
        Item.EnableShadow(FLinearColor(0,0,0,.76f));
        HUD.Canvas->DrawItem(Item);
    };
    auto Rule=[&](float X,float Y,float Width){Box(X,Y,Width,1,Line);};
    auto Origin=[](const FCohort& R)
    {
        return R.Origin==1 ? TEXT("Salt membrane") : R.Origin==2 ? TEXT("Eyespot") : TEXT("Shore colony");
    };
    auto FamilyId=[](const FCohort& R)
    {
        return FString::Printf(TEXT("F%d   G%02d"),R.Family,R.Generation);
    };
    Box(-Left,-Top,W,H,FLinearColor(.004f,.013f,.016f,.59f));
    Box(0,0,1172,646,Ink);
    Box(0,0,1172,3,Leaf);
    Type(TEXT("Family tree"),30,15,33,Linen,true);
    Type(TEXT("L"),1016,598,16,Fern,true);
    Type(TEXT("Close"),1050,598,16,Linen);
    if (!Rows.IsValidIndex(Cursor) || !Rows.IsValidIndex(Reference))
    {
        Type(TEXT("Your first family will appear when you reach the shore."),30,122,18,Grey);
        return;
    }
    const FCohort& A=Rows[Reference];
    const FCohort& B=Rows[Cursor];
    Type(FString::Printf(TEXT("Record %d of %d    /    F  Family    G  Generation"),Cursor+1,Count()),31,58,14,Grey);
    auto Badge=[&](float X,const TCHAR* Title,const FCohort& R,FLinearColor Color)
    {
        Box(X,20,3,55,Color);
        Type(Title,X+14,18,14,Color,true);
        Type(FamilyId(R),X+111,16,16,Linen,true);
        Type(FString::Printf(TEXT("%s   /   %s"),R.Change<0 ? (R.Generation>1 ? TEXT("Same form") : Origin(R)) : FLineage::TraitName(R.Change),
            R.Lesson<0 ? TEXT("No lesson") : Skills[R.Lesson]),X+14,49,15,Grey);
    };
    Badge(512,TEXT("PINNED"),A,Fern);
    Badge(839,TEXT("SELECTED"),B,Amber);
    Rule(28,93,1116);
    Box(487,107,1,450,Line);

    // Each generation has two adult nodes and one heir. The heir's path
    // loops to the first parent below, stopping at every colony boundary.
    Type(TEXT("FAMILY"),39,110,13,Grey,true);
    Type(TEXT("PARENTS"),157,110,13,Grey,true);
    Type(TEXT("HEIR"),267,110,13,Grey,true);
    Type(TEXT("BIRTHPLACE"),349,110,13,Grey,true);
    constexpr int32 Visible=5;
    const int32 First=FMath::Clamp(Cursor-Visible/2,0,FMath::Max(0,Count()-Visible));
    const int32 Stop=FMath::Min(Count(),First+Visible);
    constexpr float Step=84, Start=136;
    if (Count()>Visible)
    {
        Box(469,Start,3,Step*Visible,Line);
        Box(469,Start+Step*Visible*First/Count(),3,Step*Visible*Visible/Count(),Fern);
    }
    for (int32 Index=First;Index<Stop;++Index)
    {
        const FCohort& R=Rows[Index];
        const float Y=Start+(Index-First)*Step;
        const bool Picked=Index==Cursor, PinnedHere=Index==Reference;
        if (Picked || PinnedHere)
        {
            Box(27,Y+1,435,Step-3,Picked ? FLinearColor(.25f,.13f,.04f,.48f) : FLinearColor(.04f,.17f,.13f,.49f));
            Box(27,Y+1,3,Step-3,Picked ? Amber : Fern);
        }
        if (PinnedHere) Box(33,Y+5,19,3,Fern);
        Type(FamilyId(R),39,Y+18,15,Picked ? Amber : PinnedHere ? Fern : Linen,true);
        Type(FString::Printf(TEXT("Year %d"),R.Year),39,Y+44,14,Grey);
        Type(FLineage::RegionName(R.Region),349,Y+18,15,Linen);
        if (!R.Living) Type(TEXT("Extinct"),349,Y+43,14,Coral,true);
        else if (Index==Count()-1) Type(TEXT("Present"),349,Y+43,14,Fern,true);
        else Type(R.Coat ? FLineage::CoatName(R.Coat) : Origin(R),349,Y+43,13,Grey);

        const bool Promoted=Index+1<Count() && R.Family==Rows[Index+1].Family &&
            R.Generation==Rows[Index+1].Generation-1;
        if (Promoted) Type(FString::Printf(TEXT("Led G%02d"),R.Generation+1),266,Y+51,12,Fern,true);
        else if (R.Living&4) Type(R.Meals==3 ? TEXT("Ready") :
            FString::Printf(TEXT("%d / 3"),int(R.Meals)),266,Y+51,12,Fern,true);

        // The branch meets at the midpoint of the parents' two stems.
        Box(210,Y+26,16,2,Leaf);
        Box(210,Y+54,16,2,Leaf);
        Box(225,Y+26,2,30,Leaf);
        Box(226,Y+40,31,2,Leaf);
        if (Index+1<Stop && Promoted)
        {
            Box(255,Y+43,2,33,Leaf);
            Box(137,Y+75,120,2,Leaf);
            Box(137,Y+75,2,Step-47,Leaf);
            Box(137,Y+Step+26,9,2,Leaf);
        }
        for (int32 I=0;I<3;++I)
        {
            const bool Child=I==2, Lost=(R.Living&(1<<I))==0;
            const float X=Child ? 256 : 147, Node=Y+(Child ? 41 : I ? 55 : 27);
            const bool Active=Index==Count()-1 && Game.Family.Active==I && !Lost;
            const FLinearColor Tint=Lost ? Coral : Active ? Amber : Child ? Fern : Linen;
            Box(X-4,Node-4,8,8,Tint);
            if (Lost) Box(X-2,Node-2,4,4,Ink);
            Type(R.Label(I),X+10,Node-10,14,Tint,Active);
        }
    }
    if (Stop-First<=4)
    {
        const float Y=Start+(Stop-First)*Step+12.f;
        Rule(38,Y,407);
        if (Game.Family.Ended || !Game.Family.Kin[2].Alive())
        {
            Type(Game.Family.Ended ? TEXT("The branch ends here") : TEXT("A sibling can still take the lead"),38,Y+13,17,Coral,true);
            Type(Game.Family.Ended ? TEXT("Your next family keeps this history.") :
                TEXT("Gather two fruit or hatch at a cradle."),38,Y+40,15,Grey);
        }
        else
        {
            int Ready=0, Last=0, Mastered=0;
            for (int I=0;I<4;++I)
            {
                if (Game.Story.Arts[I]>=3) ++Mastered;
                else if (Game.Story.Practice[I]>=2) { ++Ready; Last=I; }
            }
            const FString Teaching=Mastered==4 ? TEXT("All four skills mastered") :
                Ready==1 ? FString::Printf(TEXT("%s can learn %s"),*MemberLabel(2),Skills[Last]) :
                Ready>1 ? FString::Printf(TEXT("%s can choose from %d skills"),*MemberLabel(2),Ready) :
                FString::Printf(TEXT("What will you teach %s?"),*MemberLabel(2));
            Type(Teaching,38,Y+13,17,Fern,true);
            Type(Mastered==4 ? TEXT("Your family carries all four skills forward.") :
                TEXT("Show a skill twice. Pass one on at succession."),38,Y+40,15,Grey);
            if (Stop-First<=3)
            {
                Type(TEXT("Your journal tracks what your heir has seen."),38,Y+66,15,Grey);
                Type(TEXT("Food, cradles and counters help your heir grow."),38,Y+100,15,Linen);
                Type(TEXT("At full growth, press G to pass on a trait."),38,Y+125,15,Fern);
            }
        }
    }

    // Measurements are base movement speed and sensory radii, in metres.
    // Display both values to preserve meaningful comparisons across colonies.
    auto Metric=[&](float X,const TCHAR* Label,uint16 Before,uint16 After)
    {
        Type(Label,X,109,13,Grey,true);
        Type(FString::Printf(TEXT("%.2f"),Before*.01),X,133,20,Fern,true);
        Type(TEXT("to"),X+73,137,15,Grey);
        Type(FString::Printf(TEXT("%.2f"),After*.01),X+103,133,20,Amber,true);
    };
    Metric(512,TEXT("BASE SPEED    m/s"),A.Speed,B.Speed);
    Metric(729,TEXT("SENSE    m"),A.Sense,B.Sense);
    Metric(943,TEXT("HEARING    m"),A.Hearing,B.Hearing);
    Rule(512,171,632);

    auto RankHeader=[&](float X,const TCHAR* Label)
    {
        Type(Label,X,185,13,Linen,true);
        Type(TEXT("PIN"),X+145,185,13,Fern,true);
        Type(TEXT("SEL"),X+198,185,13,Amber,true);
        Type(TEXT("DIFF"),X+254,185,13,Grey,true);
    };
    auto Rank=[&](float X,float Y,const TCHAR* Label,int32 Before,int32 After,bool Chosen)
    {
        const int32 Difference=After-Before;
        if (Chosen) Box(X-3,Y-4,295,27,FLinearColor(.31f,.18f,.06f,.38f));
        Type(Label,X,Y,15,Chosen ? Amber : Linen,Chosen);
        Type(FString::FromInt(Before),X+151,Y,16,Before ? Fern : Dim);
        Type(FString::FromInt(After),X+204,Y,16,After ? Amber : Dim);
        if (Difference)
            Type(FString::Printf(TEXT("%+d"),Difference),X+255,Y,16,Difference>0 ? Fern : Coral,true);
        else Type(TEXT("-"),X+264,Y,15,Dim);
    };
    RankHeader(512,TEXT("TRAITS"));
    RankHeader(846,TEXT("SKILLS"));
    for (int32 I=0;I<FLineage::TraitCount;++I)
        Rank(512,213+I*32,FLineage::TraitName(I),A.Ranks[I],B.Ranks[I],B.Change==I);
    for (int32 I=0;I<4;++I)
        Rank(846,213+I*32,Skills[I],A.Skills[I],B.Skills[I],B.Lesson==I);

    Rule(846,343,298);
    Type(TEXT("LOSSES"),846,358,13,Linen,true);
    Type(TEXT("Hunter"),935,358,13,Grey,true);
    Type(TEXT("Hunger"),1008,358,13,Grey,true);
    Type(TEXT("Thirst"),1086,358,13,Grey,true);
    for (int32 Member=0;Member<3;++Member)
    {
        const float Y=389+Member*32;
        const FString Label=Member==2 ? FString(TEXT("Heirs")) : B.Label(Member);
        Type(Label,846,Y,15,B.Losses(Member)>0 ? Coral : Linen);
        for (int32 Cause=0;Cause<3;++Cause)
        {
            const int32 Total=B.Lost[Member][Cause];
            Type(FString::FromInt(Total),950+Cause*75,Y,16,Total ? Coral : Dim);
        }
    }
    Rule(512,494,632);
    Type(FString::Printf(TEXT("%s    /    %s"),Origin(B),FLineage::CoatName(B.Coat)),512,512,16,Fern);
    const bool Next=Cursor+1<Count() && B.Family==Rows[Cursor+1].Family &&
        B.Generation==Rows[Cursor+1].Generation-1;
    const FString Child=B.Label(2);
    FString Status;
    if (!B.Living) Status=TEXT("Family lost");
    else if (!(B.Living&4)) Status=FString::Printf(TEXT("%s was lost"),*Child);
    else if (Next) Status=FString::Printf(TEXT("%s led generation %d"),*Child,B.Generation+1);
    else if (B.Meals==3) Status=FString::Printf(TEXT("%s is ready to lead"),*Child);
    else Status=FString::Printf(TEXT("%s    /    Growth %d of 3"),*Child,int32(B.Meals));
    Type(Status,846,512,16,!(B.Living&4) ? Coral : Linen,true);
    const FString Lesson=Next && Rows[Cursor+1].Lesson>=0 ?
        FString::Printf(TEXT("%s carried %s into the next generation."),*Child,Skills[Rows[Cursor+1].Lesson]) :
        TEXT("Hollow red marks show losses. Amber marks the animal you control.");
    Type(Lesson,512,540,14,Grey);

    Rule(28,576,1116);
    Type(TEXT("Left  /  Right"),37,598,16,Fern,true);
    Type(TEXT("Browse generations"),159,598,16,Linen);
    Type(TEXT("Enter"),429,598,16,Fern,true);
    Type(TEXT("Pin the selected generation for comparison"),495,598,16,Linen);
}
