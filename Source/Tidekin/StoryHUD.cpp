#include "BasinMode.h"
#include "Orbit.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "Styling/CoreStyle.h"

bool ABasinHUD::Chapter(const ABasinMode& Game,float W,float H,float K)
{
    const FChronicle& S=Game.Story;
    const FLineage& F=Game.Family;
    if (S.Page==EChapter::Shore) return false;
    if (S.Page==EChapter::Leap) { RevealPanel(Game,W,H,K); return true; }
    if (S.Page==EChapter::Studio) { S.Style.Draw(*this,W,H,K); return true; }
    if (S.Page==EChapter::Council) { S.Council.Draw(*this,W,H,K,F,S); return true; }
    if (S.Page==EChapter::Flight) { S.Stars.Draw(*this,W,H,K,Canvas); return true; }
    if (S.Page==EChapter::Heritage) { S.Tree.Draw(*this,Game,W,H,K); return true; }
    if (S.Page==EChapter::Chart || S.Page==EChapter::Roost) { CoastPanel(Game,W,H,K); return true; }
    const FLinearColor Ink(.006f,.017f,.02f,.93f), Linen(.98f,.92f,.78f), Fern(.53f,.87f,.68f),
        Amber(.99f,.59f,.23f), Grey(.61f,.69f,.68f), Shade(.004f,.013f,.016f,.61f);
    const float X=W/2,Y=H/2;
    auto Box=[&](float A,float B,float Width,float Height,FLinearColor Color)
    {
        DrawRect(Color,A*K,B*K,Width*K,Height*K);
    };
    auto Type=[&](FString Text,float A,float B,int Size,FLinearColor Color,bool Heavy=false)
    {
        auto Face=FCoreStyle::GetDefaultFontStyle(Heavy ? TEXT("Bold") : TEXT("Regular"),FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(FVector2D(A*K,B*K),FText::FromString(Text),Face,Color);
        Item.Font=GEngine->GetMediumFont(); // UE 5.8 also checks the runtime UFont when a Slate face is supplied.
        Item.EnableShadow(FLinearColor(0,0,0,.76f));
        Canvas->DrawItem(Item);
    };
    auto Rule=[&](float A,float B,float Width){ Box(A,B,Width,1,FLinearColor(.5f,.7f,.67f,.31f)); };
    auto Option=[&](FString Key,FString Text,float A,float B,bool Bright)
    {
        Box(A,B,60,30,Bright ? FLinearColor(.18f,.34f,.26f,.86f) : FLinearColor(.055f,.091f,.09f,.87f));
        Type(Key,A+10,B+6,13,Bright ? Linen : Fern,true);
        Type(Text,A+79,B+3,17,Bright ? Linen : Grey);
    };
    if (S.Page==EChapter::Title)
    {
        for (int i=0;i<96;i++)
        {
            float U=i/96.f;
            const int Start=FMath::RoundToInt(i*W*K/128);
            const int End=FMath::RoundToInt((i+1)*W*K/128);
            Box(Start/K,0,(End-Start)/K,H,FLinearColor(.003f,.011f,.014f,.96f*(1-FMath::SmoothStep(.21f,1.f,U))));
        }
        const float A=W*.073f;
        Type(TEXT("O R R A      /      T H E   T I D A L   C O A S T"),A,Y-226,14,Fern,true);
        Type(TEXT("TIDEKIN"),A-4,Y-195,79,Linen,true);
        Type(TEXT("The Long Tide will flood this coast."),A,Y-90,20,Linen,true);
        Type(TEXT("Raise a family. Find high ground. Get them there in time."),A,Y-56,16,Fern);
        Rule(A,Y-24,343);
        float Row=Y+9;
        if (Game.HasSave)
        {
            Option(TEXT("Enter"),TEXT("Continue your lineage"),A,Row,true);
            Row+=53;
        }
        Option(TEXT("1"),TEXT("From a single cell"),A,Row,!Game.HasSave);
        Option(TEXT("2"),TEXT("Start as a Reedrunner"),A,Row+53,false);
        if (Game.Confirm)
        {
            Type(TEXT("A new family replaces the saved lineage."),A,Row+109,15,Amber);
            Type(TEXT("Choose again to confirm. Backspace cancels."),A,Row+134,14,Linen);
        }
        Box(A,Y+225,412,43,Shade);
        Type(TEXT("F2   Guide & settings"),A+14,Y+236,15,Fern,true);
        Type(TEXT("F11   Fullscreen"),A+227,Y+236,15,Linen,true);
        Type(TEXT("F10    Quit"),A,H-60,14,Grey);
        Type(TEXT("Orra     /     The Long Tide     /     Starfall    0.17"),A+115,H-60,14,Fern);
        return true;
    }
    if (S.Page==EChapter::Cell)
    {
        Game.Microbe.Draw(*this,W,H,K);
        if (F.Paused)
        {
            Box(0,0,W,H,Shade);
            Type(TEXT("Paused    /    P  Resume     M  Return to title"),X-222,Y-20,21,Linen);
        }
        return true;
    }
    if (S.Page==EChapter::Launch)
    {
        Box(0,0,W,63,Ink); Box(0,H-63,W,63,Ink);
        Type(TEXT("ORRA    /    FIRST SURVEY"),48,20,15,Fern,true);
        Type(FString::Printf(TEXT("T + %04.1f s"),S.Flight),W-176,20,15,Linen);
        Type(TEXT("Enter    Skip flight"),W-192,H-44,14,Grey);
        return true;
    }
    if (S.Page==EChapter::Crossing)
    {
        Orra::Draw(*this,W,H,K,Game.Clock);
        const float L=X-398;
        Box(L-36,Y-284,868,568,FLinearColor(.003f,.013f,.023f,.96f));
        Box(L-36,Y-284,868,3,Amber);
        Type(TEXT("O R R A      /      T H E   L O N G   T I D E"),L,Y-256,14,Fern,true);
        Type(FString::Printf(TEXT("Get %s to high ground"),S.Hatchling(F)),L,Y-219,36,Linen,true);
        Type(TEXT("The tide towers are calling. Lead your heir to a flower and press Q once you both arrive."),L,Y-158,17,Linen);
        Type(TEXT("You can stop within 5 m of either nest and call with Q to send that bank uphill too."),L,Y-125,16,Grey);
        const int Mask=S.Council.Allied ? 3 : S.AlarmMask();
        Type(FString::Printf(TEXT("%ds to climb    /    Echoes +%ds    /    Windrays +%ds"),S.SecondsToCrest(),3*S.Stars.EchoCount(),2*S.Style.Flights.Count()),L,Y-79,17,Amber,true);
        Type(FString::Printf(TEXT("West    %s       East    %s"),Mask&1 ? TEXT("Ready") : TEXT("Needs call"),Mask&2 ? TEXT("Ready") : TEXT("Needs call")),L+398,Y-79,16,Fern,true);
        for (int I=0;I<2;++I)
        {
            const bool Known=(F.Patterns&(1<<I))!=0;
            const float U=L+I*406;
            Box(U,Y-35,389,157,Known ? FLinearColor(.022f,.084f,.082f) : FLinearColor(.022f,.038f,.05f));
            Box(U,Y-35,389,3,I ? FLinearColor(.33f,.49f,.95f) : Amber);
            Type(FString::Printf(TEXT("%d      %s"),I+1,F.RegionName(3+I)),U+21,Y-16,22,Known?Linen:Grey,true);
            Type(I ? TEXT("96 m    /    Through the western arch") : TEXT("125 m    /    Skirt the launch tower"),U+21,Y+31,15,Grey);
            Type(I ? TEXT("Reward     Recover breath 25% faster") : TEXT("Reward     Store two fruit per harvest"),U+21,Y+59,15,Linen);
            Type(!Known ? TEXT("T    Find trail    /    Q    Scout first") :
                S.BestTime[I]>0 ? FString::Printf(TEXT("Best crossing    %.2f s"),S.BestTime[I]) :
                TEXT("Route scouted    /    Ready to run"),U+21,Y+88,15,Known?Fern:Amber,true);
        }
        Type(!Game.Setback.IsEmpty() ? Game.Setback : !F.Kin[2].Alive() ?
            TEXT("Return with P and hatch another heir before the crossing.") :
            S.Council.Allied ? TEXT("Your Delta allies have already warned both banks.") :
            TEXT("Raised cradles send their bank uphill automatically. You can prepare on shore first."),
            L,Y+139,16,Game.Setback.IsEmpty() ? Grey : Amber);
        Rule(L,Y+184,796);
        Type(TEXT("1 / 2    Start on a scouted route         P    Prepare on shore"),L,Y+202,17,Fern,true);
        Type(TEXT("Only the crossing is timed. You can retry without losing your family or supplies."),L,Y+238,14,Grey);
        return true;
    }
    if (S.Page==EChapter::Homecoming)
    {
        Orra::Draw(*this,W,H,K,Game.Clock);
        const float A=W*.065f;
        const auto& Run=Game.Debrief;
        Box(A-26,Y-266,585,532,FLinearColor(.004f,.012f,.025f,.89f));
        Box(A-26,Y-266,585,3,Fern);
        Type(TEXT("T I D E K I N      /      T H E   L O N G   T I D E"),A,Y-235,14,Fern,true);
        Type(FString::Printf(TEXT("%s made it"),S.Hatchling(F)),A-2,Y-196,43,Linen,true);
        Type(FString::Printf(TEXT("From %s, your heir hears the last tower go quiet."),F.RegionName(Run.Zone)),A,Y-119,16,Linen);
        Type(Run.Warned==3 ? TEXT("Two calls answer from the hills. Both banks got out.") :
            Run.Warned ? (Run.Warned&1 ? TEXT("A call from the west. Those families made it too.") :
             TEXT("A call from the east. Those families made it too.")) :
            TEXT("No call answers. Your family reached shelter alone."),A,Y-86,16,Fern);
        Rule(A,Y-42,520);
        Type(FString::Printf(TEXT("%.2f s to shelter     /     %.2f s before the crest"),Run.Elapsed,Run.Limit-Run.Elapsed),A,Y-20,19,Amber,true);
        Type(FString::Printf(TEXT("Year %d    /    Generation %d    /    %s"),S.Year,F.Generation,F.CoatName(F.Coat)),A,Y+24,16,Linen);
        Type(FString::Printf(TEXT("Best time   %.2f s     /     Routes run   %d of 2"),S.BestTime[Run.Zone-3],int(FMath::CountBits(uint32(S.Shelters)))),A,Y+57,16,Grey);
        Type(S.Protected==3 ? TEXT("Future tides can no longer take stored fruit.") :
            S.Protected ? TEXT("The bank you warned now keeps its fruit at high tide.") :
            TEXT("Warn a bank next time to keep its fruit safe."),A,Y+105,16,Fern);
        Type(Run.Zone==3 ? TEXT("Dawn harvest    /    Each fruit picked stores two.") :
            TEXT("Moonwood    /    Recover breath 25% faster."),A,Y+136,16,Linen);
        Type(TEXT("B    Try another crossing from shore"),A,Y+164,14,Grey);
        Option(TEXT("Enter"),TEXT("Continue with your family"),A,Y+188,true);
        return true;
    }
    if (S.Page==EChapter::Orbit)
    {
        Orra::Draw(*this,W,H,K,Game.Clock);
        Type(FString::Printf(TEXT("YEAR %d     /     ORRA"),S.Year),83,Y-160,15,Fern,true);
        Type(TEXT("First orbit"),80,Y-116,58,Linen,true);
        Type(TEXT("Four worlds pull on one tide."),83,Y-15,20,Linen);
        Type(TEXT("Chart their orbits to warn the coast."),83,Y+16,20,Linen);
        Type(FString::Printf(TEXT("Generation %d    /    Family %d    /    %d grazers"),F.Generation,S.Colonies,S.Total()),83,Y+79,16,Grey);
        if (S.Log[0])
            Type(FString::Printf(TEXT("Last inheritance    /    %s"),F.TraitName(S.Log[0]/10-1)),83,Y+109,16,Fern);
        Option(TEXT("O"),TEXT("Pilot the survey ship"),83,Y+153,true);
        Option(TEXT("Enter"),TEXT("Return to the basin"),83,Y+209,false);
        return true;
    }
    Box(0,0,W,H,Shade);

    const float A=X-366;

    const TCHAR* Skills[]={TEXT("Foraging"),TEXT("Listening"),TEXT("Endurance"),TEXT("Guarding")};
    const TCHAR* Gains[]={TEXT("Fruit ripens 3 seconds earlier"),TEXT("Sense range grows by 1.25 m"),TEXT("Recover breath 12% faster"),TEXT("Easier counters, cheaper blocks")};

    // The journal has a wider reading area than the short transition panels.
    // The same header and footer anchor both views when the player presses V.
    if (S.Page==EChapter::Journal)
    {
        const float L=X-470, R=X+22;
        const bool Notes=Game.FieldNotes;
        const int Here=F.Region(F.Kin[F.Active].Pos);
        auto Marks=[&](float Left,float Top,int Rank,bool Available=true)
        {
            for (int j=0;j<3;++j)
                Box(Left+j*25,Top+9,21,5,j<Rank ? Fern : FLinearColor(.18f,.28f,.27f,Available ? .87f : .34f));
        };
        Box(X-512,Y-300,1024,638,Ink);
        Box(X-512,Y-300,1024,3,Fern);
        Type(FString::Printf(TEXT("T I D E K I N     /     %s     /     YEAR %d     /     GEN %02d"),
            *S.Stage().ToUpper(),S.Year,F.Generation),L,Y-270,14,Fern,true);
        Type(Notes ? TEXT("Field notes") : TEXT("Family record"),L,Y-232,32,Linen,true);
        Type(FString::Printf(TEXT("%s     /     %s"),F.RegionName(Here),S.Season()),L+272,Y-218,16,Grey);
        Box(X+253,Y-236,217,41,FLinearColor(.062f,.157f,.139f,.98f));
        Type(Notes ? TEXT("V      Family record     1 / 2") : TEXT("V      Field notes          2 / 2"),X+269,Y-226,15,Fern,true);
        Rule(L,Y-175,940);
        if (Notes)
        {
            Type(TEXT("INHERITED TRAITS"),L,Y-151,14,Fern,true);
            Type(TEXT("RANK"),L+245,Y-151,14,Fern,true);
            for (int i=0;i<F.TraitCount;++i)
            {
                float T=Y-120+30*i;
                bool Known=F.Eligible(i);
                Type(FString::FromInt(i+1),L,T+1,14,Grey);
                Type(F.TraitName(i),L+32,T,17,Known ? Linen : Grey);
                Marks(L+245,T,F.Ranks[i],Known);
                if (Known) Type(FString::Printf(TEXT("%d / 3"),F.Ranks[i]),L+344,T,16,Fern);
                else Type(TEXT("Locked"),L+344,T,15,Amber);
            }
            Type(TEXT("REGIONS"),R,Y-151,14,Fern,true);
            Type(TEXT("T   Track blooms, windrays or river. Study with Q."),R,Y-120,16,Linen);
            Type(FString::Printf(TEXT("Coat   %s    /    V    Change at succession"),F.CoatName(F.Coat)),R,Y-94,16,Grey);
            for (int i=1;i<=2;++i)
            {
                const float T=Y-58+(i-1)*30;
                Type(i==1 ? TEXT("East") : TEXT("West"),R,T,15,Grey);
                Type(F.RegionName(i),R+65,T,16,Linen,true);
                Type(F.TraitName(i+5),R+194,T,16,Linen);
                Type(F.Eligible(i+5) ? TEXT("Known") : TEXT("Q   Survey"),R+345,T,15,F.Eligible(i+5) ? Fern : Amber);
            }
            Type(TEXT("Q   Learn the three Sunskimmer calls for ear fans."),R,Y+5,15,Grey);
            Rule(R,Y+44,448);
            Type(FString::Printf(TEXT("BANKSTALKERS    /    %d    /    %s"),S.Stalkers,*FString(F.PredatorName(S.PredatorForm)).ToUpper()),R,Y+57,14,Fern,true);
            Type(F.PredatorEffect(S.PredatorForm),R,Y+80,15,Amber);
            Type(TEXT("Left click to bite. Hold right click to brace."),R,Y+103,15,Linen);
            Type(TEXT("Brace near kin to protect them. Space dodges."),R,Y+126,15,Linen);
            Rule(L,Y+158,940);
            Type(FString::Printf(TEXT("Bite power  %.0f     /     Reach  %.1f m     /     Breath cost  %.0f"),
                F.BitePower(),F.BiteRange()/100.f,F.BiteCost()),L,Y+184,16,Amber,true);
            Type(FString::Printf(TEXT("Repelled  %d     /     Braces  %d     /     Counters  %d"),
                F.Repelled,F.Defenses,F.Counters),R,Y+184,16,Linen);
        }
        else
        {
            Type(TEXT("LEARNED SKILLS"),L,Y-151,14,Fern,true);
            Type(TEXT("RANK"),L+156,Y-151,14,Fern,true);
            Type(TEXT("WITNESSED"),L+292,Y-151,14,Fern,true);
            for (int i=0;i<4;++i)
            {
                float T=Y-119+i*30;
                Type(Skills[i],L,T,17,Linen);
                Marks(L+156,T,S.Arts[i]);
                Type(FString::Printf(TEXT("%d / 2"),FMath::Min(2,S.Practice[i])),L+292,T,16,S.Practice[i]>=2 ? Amber : Grey);
            }
            Type(F.Kin[2].Alive() ? FString::Printf(TEXT("%s can learn a skill after seeing it twice."),S.Hatchling(F)) :
            FString(TEXT("Hatch an heir to start teaching again.")),L,Y+7,15,Grey);
            Type(TEXT("THE LONG TIDE     /     SAVE YOUR COAST"),R,Y-151,14,Fern,true);
            const FString Steps[]={
                S.Level ? TEXT("You founded a tribe") : FString::Printf(TEXT("Raise three heirs     %d / 3"),FMath::Min(3,F.Generation-1)),
                F.Patterns ? FString::Printf(TEXT("Refuge     %s"),F.Patterns==3 ? TEXT("Both trails") : F.RegionName(F.Patterns==1 ? 3 : 4)) : TEXT("Scout a highland refuge"),
                FString::Printf(TEXT("Build the warning system     %d / 3"),FMath::Max(0,S.Level-1)),
                FString::Printf(TEXT("Chart the four worlds     %d / 4"),S.Stars.Count()),
                S.Shelters ? FString::Printf(TEXT("Banks saved     %d / 2"),int(FMath::CountBits(uint32(S.Protected)))) : TEXT("Get your heir to high ground")};
            const bool Done[]={S.Level>0,F.Patterns!=0,S.Level==4,S.Stars.Complete(),S.Shelters>0};
            for (int I=0;I<5;++I)
            {
                const float T=Y-119+I*29;
                Box(R+2,T+4,10,10,Done[I] ? Fern : Shade);
                if (!Done[I]) Box(R+2,T+13,10,1,Grey);
                Type(Steps[I],R+29,T,16,Done[I] ? Fern : Linen);
            }
            Rule(L,Y+44,940);
            const bool Ready=S.Level>0 && S.Delivered && S.Stock>=S.NeedFood() && S.Findings>=S.NeedFindings();
            Type(Ready && !S.Won ? FString::Printf(TEXT("Project ready    /    %d fruit and %d surveys"),S.NeedFood(),S.NeedFindings()) : S.Goal(F),L,Y+60,19,Amber,true);
            Type(S.Purpose(F),L,Y+98,16,Linen);
            if (S.Won)
                Type(FString::Printf(TEXT("O    Pilot again       /       Echoes    %d of 4       /       Time to escape    %ds"),S.Stars.EchoCount(),S.SecondsToCrest()),L,Y+143,16,Fern);
            else if (S.Level==0)
                Type(FString::Printf(TEXT("Stored fruit   %d     /     E   Feed    Q   Study a flower    F   Weave a cradle    /    Counters also help growth"),S.Stock),L,Y+143,15,Grey);
            else if (S.Level==4)
            {
                if (F.Patterns) Option(TEXT("Enter"),TEXT("Launch the survey ship"),L,Y+140,true);
                else Type(TEXT("T    Choose a trail on the shore    /    M    See the flowers on your map"),L,Y+143,15,Fern);
            }
            else if (!Ready)
            {
                Type(FString::Printf(TEXT("Reeds %d / 1        Fruit %d / %d        Surveys %d / %d"),S.Delivered,S.Stock,S.NeedFood(),S.Findings,S.NeedFindings()),L,Y+142,16,Grey);
                Type(S.HelpAvailable(F) ? TEXT("B    Spend 2 timber on delivery") : TEXT("B   Reeds     E   Fruit     Q   New bank"),R,Y+142,16,Fern,true);
            }
            else if (S.Level==1)
            {
                Option(TEXT("1"),TEXT("Shared harvest    /    Use less fruit"),L,Y+139,true);
                Option(TEXT("2"),TEXT("Second call    /    Fewer surveys"),R,Y+139,true);
            }
            else Option(TEXT("Enter"),TEXT("Complete this project"),L,Y+139,true);
            Type(TEXT("U    Creature studio"),L,Y+196,15,Fern,true);
            if (S.Level>=1)
                Type(S.Council.Allied ? TEXT("C    Council    /    Delta alliance") : TEXT("C    Council    /    Assign crews and trade"),L+246,Y+196,15,Fern,true);
            else Type(TEXT("Found a tribe to unlock the council."),L+246,Y+196,15,Grey);
            Type(FString::Printf(TEXT("Trail skills    %d / 2"),int(bool(F.RidgeLore&1))+int(bool(F.RidgeLore&2))),R+311,Y+196,15,Amber,true);
        }
        Rule(L,Y+228,940);
        const TCHAR* Ways[]={TEXT("Q then E   Share a find"),TEXT("Q   Study a flower"),TEXT("New cradle or counter")};
        Type(FString::Printf(TEXT("Z   Rally    %d / 3"),S.Rallies),L,Y+239,15,Amber,true);
        for (int I=0;I<3;++I)
        {
            const float U=L+200+I*220;
            const bool Done=(S.Memories&(1<<I))!=0;
            Box(U,Y+244,11,11,Done ? Fern : Shade);
            if (!Done) Box(U,Y+254,11,1,Grey);
            Type(Ways[I],U+22,Y+238,15,Done?Fern:Grey);
        }
        Type(TEXT("Earn one call per activity each generation. Spend one to refill breath and heal nearby kin by 25."),L,Y+263,14,Grey);
        Rule(L,Y+289,940);
        Type(TEXT("J    Close journal"),L,Y+301,15,Fern,true);
        Type(Notes ? TEXT("V    View family record") : TEXT("V    View field notes"),L+213,Y+301,15,Fern,true);
        Type(TEXT("L    Ancestry"),R+61,Y+301,15,Fern,true);
        Type(TEXT("M    Coast map"),R+310,Y+301,15,Grey);
        return true;
    }
    Box(X-418,Y-266,836,532,Ink);
    Box(X-418,Y-266,836,3,Fern);
    Type(FString::Printf(TEXT("T I D E K I N      /      %s      /      YEAR  %d"),*S.Stage().ToUpper(),S.Year),A,Y-224,14,Fern,true);
    if (S.Page==EChapter::Origin)
    {
        Type(TEXT("Life takes root"),A,Y-171,38,Linen,true);
        Type(TEXT("Three divisions. A colony grows. Which trait survives the tides?"),A,Y-101,19,Grey);
        Rule(A,Y-44,725);
        Option(TEXT("1"),TEXT("Salt membrane       /       Use 10% less water"),A,Y+9,true);
        Option(TEXT("2"),TEXT("Eyespot                    /       Sense 2.4 m farther"),A,Y+70,true);
        Type(FString::Printf(TEXT("Blue seeds    %d / 3      /      Start on shore with %d stored fruit"),Game.Microbe.Gifts(),Game.Microbe.Gifts()),A,Y+147,16,Fern);
        Type(TEXT("Both traits pass to every heir. Your first young one is called Pip."),A,Y+185,16,Grey);
    }
    if (S.Page==EChapter::Legacy)
    {
        Type(FString::Printf(TEXT("What did %s learn?"),S.Hatchling(F)),A,Y-177,33,Linen,true);
        Type(FString::Printf(TEXT("Selected trait     /     %s"),F.TraitName(S.Trait)),A,Y-119,17,Amber,true);
        Type(TEXT("Pass on one skill your heir witnessed twice. Each skill has three ranks."),A,Y-82,16,Grey);
        for (int i=0;i<4;i++)
        {
            bool Can=S.Practice[i]>=2;
            Option(FString::FromInt(i+1),Skills[i],A,Y-42+48*i,Can);
            Type(!Can ? TEXT("Needs more practice") : S.Arts[i]>=3 ? TEXT("Mastered") : Gains[i],A+309,Y-38+48*i,17,Can ? Linen : Grey);
        }
        Type(TEXT("Enter    Skip teaching          G    Return to mutations"),A,Y+175,16,Fern);
    }
    if (S.Page==EChapter::Forecast)
    {
        const int Years=S.LeapLength(S.PendingLesson);
        FChronicle Future=S;
        Future.EvolvePatches(F.Generation+1);
        Type(TEXT("How far will they travel in time?"),A,Y-178,32,Linen,true);
        Type(FString::Printf(TEXT("Next season    /    %s      /      %s"),Future.Season(),F.TraitName(S.Trait)),A,Y-117,18,Amber,true);
        Type(FString::Printf(TEXT("Projected grazers    %d to %d       /       Wary offspring    %d%% to %d%%"),
            S.Total(),Future.Total(),S.Wary,Future.Wary),A,Y-76,17,Linen);
        Type(FString::Printf(TEXT("Bankstalkers    %d to %d       /       %s    /    %s"),S.Stalkers,Future.Stalkers,
                F.PredatorName(Future.PredatorForm),F.PredatorEffect(Future.PredatorForm)),A,Y-43,15,Fern);
        Rule(A,Y-10,725);
        Option(TEXT("Enter"),FString::Printf(TEXT("Leap %d years    /    %s"),Years,S.Level==0 ? TEXT("Found the first tribe") : TEXT("Enter a new era")),A,Y+2,true);
        Option(TEXT("2"),TEXT("Stay for another generation    /    Advance 3 years"),A,Y+62,false);
        Type(S.Council.Output().Schools ? TEXT("Your school preserves surveys on either path.") : TEXT("Both paths pass on the trait. A staffed school can preserve surveys."),A,Y+132,16,Grey);
        Type(TEXT("G    Return to mutations"),A,Y+185,16,Fern,true);
    }
    return true;
}

