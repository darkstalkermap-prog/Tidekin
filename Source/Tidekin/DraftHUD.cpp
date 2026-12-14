#include "BasinMode.h"
#include "InheritanceAdvice.h"
#include "WildTrial.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Styling/CoreStyle.h"

void ABasinHUD::DraftPanel(const ABasinMode& Game,float W,float H,float K)
{
    const FLineage& F=Game.Family;
    const int Pick=Game.PreviewTrait, Rank=F.Ranks[Pick];
    const FLinearColor Ink(.006f,.017f,.021f,.96f), Panel(.02f,.052f,.05f,.88f), Selected(.054f,.17f,.144f),
        Linen(.99f,.93f,.80f), Quiet(.55f,.67f,.66f), Fern(.53f,.87f,.68f), Gold(1.f,.61f,.23f);
    auto Box=[&](float A,float B,float Width,float Height,FLinearColor Color)
    {
        DrawRect(Color,A*K,B*K,Width*K,Height*K);
    };
    auto Type=[&](FString Text,float A,float B,int Size,FLinearColor Color,bool Bold=false)
    {
        auto Face=FCoreStyle::GetDefaultFontStyle(Bold?TEXT("Bold"):TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(FVector2D(A*K,B*K),FText::FromString(Text),Face,Color);
        Item.Font=GEngine->GetMediumFont();
        Item.EnableShadow(FLinearColor(0,0,0,.61f));
        Canvas->DrawItem(Item);
    };
    const float L=W*.04f,T=H*.5f-313,R=W*.72f-252;
    const FInheritanceAdvice Tip=FInheritanceAdvice::Suggest(F,Game.Story);
    const FInheritancePreview Card=FInheritancePreview::Compare(F,Pick,Game.Story.PendingCoat);
    Box(L,T,518,626,Ink);
    Box(L,T,518,3,Fern);
    Type(FString::Printf(TEXT("I N H E R I T A N C E     /     GENERATION   %02d"),F.Generation+1),L+31,T+16,14,Fern,true);
    Type(FString::Printf(TEXT("What will %s inherit?"),Game.Story.Hatchling(F)),L+30,T+42,29,Linen,true);
    Box(L+21,T+90,476,63,FLinearColor(.037f,.103f,.096f));
    Type(Tip.Trait==INDEX_NONE ? FString(TEXT("Family advice")) :
        FString::Printf(TEXT("Worth trying    /    %s"),F.TraitName(Tip.Trait)),L+33,T+97,16,Fern,true);
    Type(Tip.Reason,L+33,T+124,15,Linen);
    for (int i=0;i<F.TraitCount;++i)
    {
        const float Y=T+162+i*41;
        const bool Open=F.Eligible(i), Active=i==Pick;
        if (Active || i%2==0) Box(L+21,Y,476,38,Active?Selected:Panel);
        if (Active) Box(L+21,Y,3,38,Fern);
        Type(FString::FromInt(i+1),L+40,Y+8,17,Open?Gold:Quiet,true);
        Type(F.TraitName(i),L+79,Y+8,17,Open?Linen:Quiet,true);
        if (!Open) Type(TEXT("Locked"),L+372,Y+9,15,Quiet);
        else for (int j=0;j<3;++j)
            Box(L+354+38*j,Y+16,31,6,F.Ranks[i]>j ? Fern :
                Active && F.Ranks[i]==j && !Game.PreviewOriginal ? Gold : FLinearColor(.1f,.21f,.2f));
    }
    Type(TEXT("Up / Down   Browse        Enter or 1 - 9   Inherit"),L+31,T+544,16,Linen,true);
    Type(TEXT("0    Keep this body        G    Keep exploring"),L+31,T+580,15,Fern,true);
    const int Next=FMath::Min(3,Rank+1);
    const bool Before=Game.PreviewOriginal;
    const bool Future=Game.PreviewFuture && !Before;
    const FBodyPlan Plan=Before ? FBodyPlan(F.Ranks) : FBodyPlan::Forecast(F.Ranks,Pick,Future);
    Box(R,T,504,70,Ink);
    Type(Before ? TEXT("CURRENT FORM") : Future ? TEXT("FULL PREVIEW") : F.Eligible(Pick) ? TEXT("HEIR PREVIEW") : TEXT("LOCKED PREVIEW"),R+21,T+11,13,Fern,true);
    Type(FString::Printf(TEXT("%s     /     Rank %d of 3"),F.TraitName(Pick),Before ? Rank : Future ? 3 : Next),R+20,T+33,20,Linen,true);
    Type(TEXT("Left / Right   Rotate      Shift   Compare"),R+211,T+11,13,Fern);
    const int Skin=Before ? F.Coat : Game.Story.PendingCoat;
    Box(R,T+73,504,53,Ink);
    if (F.Patterns)
    {
        Type(FString::Printf(TEXT("V    Coat    /    %s"),F.CoatName(Skin)),R+20,T+78,15,Fern,true);
        Type(Skin==1 ? TEXT("20% less thirst, 8% more hunger") : Skin==2 ? TEXT("22% shorter detection range, 6% slower stride") :
             TEXT("No changes to thirst, hunger or stride"),R+20,T+100,14,Linen);
    }
    else Type(TEXT("Study Veilwings in the highlands for new coats."),R+20,T+88,15,Fern,true);
    Box(R,T+129,504,37,Ink);
    Type(Plan.Full() ? FString::Printf(TEXT("%s    /    %s"),Plan.Name(),Plan.Skill()) :
        FString::Printf(TEXT("%s    /    %d of 3 ranks"),Plan.Name(),Plan.Total),R+20,T+138,15,Gold,true);
    Type(Future ? TEXT("Release Space to return") : TEXT("Hold Space   Full form"),R+290,T+138,15,Fern,true);
    const int Trial=1<<FWildTrial::Course(Pick);
    const int Trials=Game.Story.Style.Trials;
    Box(R,T+496,504,130,Ink);
    if (Future)
    {
        Type(FBodyPlan::Change(Pick),R+20,T+504,18,Gold,true);
        Type(FString::Printf(TEXT("X    %s    /    %s"),Plan.Skill(),Plan.Effect()),R+20,T+538,15,Linen);
        Type(Rank<3 ? TEXT("Rank 3 preview. Inherit one rank at a time.") : TEXT("This trait is already at its maximum rank."),R+20,T+575,15,Fern,true);
        Type(TEXT("Release Space to inherit or try the next rank."),R+20,T+599,14,Quiet);
        return;
    }
    Type(Card.Gain,R+20,T+504,17,Gold,true);
    Type(Card.Tradeoff,R+20,T+532,15,Linen);
    Type(Card.Hint,R+20,T+556,15,F.Eligible(Pick) ? Quiet : Fern);
    Box(R,T+584,504,42,Selected);
    Box(R+12,T+591,28,28,Fern);
    Type(TEXT("X"),R+20,T+594,17,Ink,true);
    Type(FString::Printf(TEXT("%s %s"),Trials&Trial ? TEXT("Replay") : TEXT("Try"),FWildTrial::Name(Pick)),R+52,T+594,17,Linen,true);
    Type(FString::Printf(TEXT("Tideglass   %d / 3"),int(FMath::CountBits(uint32(Trials&7)))),R+337,T+595,15,Fern,true);
}

void ABasinHUD::RevealPanel(const ABasinMode& Game,float W,float H,float K)
{
    const FLineage& F=Game.Family;
    const FChronicle& S=Game.Story;
    const FLinearColor Ink(.006f,.017f,.021f,.96f), Panel(.02f,.052f,.05f,.88f), Selected(.054f,.17f,.144f),
        Linen(.99f,.93f,.80f), Quiet(.55f,.67f,.66f), Fern(.53f,.87f,.68f), Gold(1.f,.61f,.23f);
    auto Box=[&](float A,float B,float Width,float Height,FLinearColor Color)
    {
        DrawRect(Color,A*K,B*K,Width*K,Height*K);
    };
    auto Type=[&](FString Text,float A,float B,int Size,FLinearColor Color,bool Bold=false)
    {
        auto Face=FCoreStyle::GetDefaultFontStyle(Bold?TEXT("Bold"):TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(FVector2D(A*K,B*K),FText::FromString(Text),Face,Color);
        Item.Font=GEngine->GetMediumFont();
        Item.EnableShadow(FLinearColor(0,0,0,.61f));
        Canvas->DrawItem(Item);
    };
    const FBodyPlan Body(F.Ranks), Previous=Game.AncestorPlan();
    const float L=W*.04f,T=H*.5f-313,R=.715f*W-252;
    const bool Before=Game.PreviewOriginal;
    const int Lesson=S.Log[0]%10-1;
    const TCHAR* Arts[]={TEXT("Foraging"),TEXT("Listening"),TEXT("Endurance"),TEXT("Guarding")};
    const TCHAR* Branches[]={TEXT("Skysail"),TEXT("Crownback"),TEXT("Tidefin")};
    const FLinearColor Colors[]={Fern,Gold,FLinearColor(.41f,.76f,1.f)};
    Box(L,T,472,626,Ink);
    Box(L,T,472,3,Fern);
    Type(FString::Printf(TEXT("GENERATION    %02d     /     YEAR   %d     /     %s"),F.Generation,S.Year,*FString(S.Season()).ToUpper()),L+24,T+20,14,Fern,true);
    Type(FString::Printf(TEXT("%s takes the lead"),*S.Tree.MemberLabel(0)),L+23,T+48,28,Linen,true);
    Type(Body.Total==Previous.Total ? TEXT("Family form retained") : FBodyPlan::Change(S.Trait),L+24,T+91,18,Gold,true);
    Type(Lesson>=0 && Lesson<4 ? FString::Printf(TEXT("Learned %s    /    %s coat"),Arts[Lesson],F.CoatName(F.Coat)) :
        FString::Printf(TEXT("%s coat    /    %d years have passed"),F.CoatName(F.Coat),S.YearsSkipped),L+24,T+121,15,Quiet);
    Box(L+16,T+158,440,211,Panel);
    Type(Body.Full() ? TEXT("FAMILY FORM") : TEXT("GROWTH"),L+30,T+171,14,Fern,true);
    Type(Body.Full() ? FString::Printf(TEXT("X    %s"),Body.Skill()) : FString::Printf(TEXT("%d / 3 ranks"),Body.Total),L+285,T+169,16,Gold,true);
    for (int I=0;I<3;++I)
    {
        const float Y=T+202+I*31;
        Type(Branches[I],L+30,Y,16,Body.Kind==I ? Linen : Quiet,true);
        for (int J=0;J<9;++J)
            Box(L+163+J*28,Y+7,23,7,J<Body.Marks[I] ? Colors[I] : FLinearColor(.08f,.14f,.14f));
        Type(FString::FromInt(Body.Marks[I]),L+422,Y,15,Colors[I],true);
    }
    Type(Body.Full() ? Body.Effect() : TEXT("Your third rank unlocks a family ability."),L+30,T+301,15,Linen,true);
    Type(Body.Full() ? TEXT("The leading branch sets your ability. Ties give Veil.") :
        TEXT("Lead with one branch or tie to grow a Prismcrest."),L+30,T+332,15,Quiet);
    Type(TEXT("WHILE YOU GREW"),L+24,T+391,14,Fern,true);
    Type(FString::Printf(TEXT("Grazers   %d to %d      /      Wary   %d%% to %d%%"),
        S.PreviousPopulation,S.Total(),S.LastWary,S.Wary),L+24,T+421,16,Linen);
    Type(FString::Printf(TEXT("Bankstalkers   %d to %d      /      %s to %s"),
        S.PreviousStalkers,S.Stalkers,F.PredatorName(S.PriorForm),F.PredatorName(S.PredatorForm)),L+24,T+454,15,Linen);
    Type(FString::Printf(TEXT("Successful hunts    %d     /     Driven off    %d"),S.LastHunts,S.LastResistance),L+24,T+486,15,Quiet);
    if (Body.Total>0) Type(TEXT("V    Glide with the windrays when you return to shore"),L+24,T+519,14,Fern,true);
    Box(L+17,T+551,438,54,Selected);
    Type(TEXT("Enter    Follow your family"),L+35,T+565,19,Fern,true);
    Box(R,T,504,79,Ink);
    Type(Before ? TEXT("PARENT") : Game.FromBase && Game.RevealPhase()<1 ? TEXT("FROM THE FIRST REEDRUNNER") : Body.Full() ? TEXT("EVOLVED FORM") : TEXT("NEW GENERATION"),R+22,T+11,13,Fern,true);
    Type(Before ? Previous.Name() : Body.Name(),R+21,T+30,29,Linen,true);
    if (!Before && S.Trait!=F.KeepForm)
        Type(FString::Printf(TEXT("%s    /    %d of 3"),F.TraitName(S.Trait),F.Ranks[S.Trait]),R+255,T+40,16,Gold,true);
    Box(R,T+76,504*(Before ? 0 : Game.RevealPhase()),3,Gold);
    Box(R,T+569,504,57,Ink);
    Type(TEXT("Shift  Parent      R  Replay      F  Full growth      Arrows  Turn"),R+17,T+587,15,Fern,true);
}
