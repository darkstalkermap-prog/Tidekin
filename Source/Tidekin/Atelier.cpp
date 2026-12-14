#include "Atelier.h"
#include "BasinMode.h"
#include "CanvasItem.h"
#include "Engine/Canvas.h"
#include "Engine/Engine.h"
#include "GameFramework/PlayerController.h"
#include "Styling/CoreStyle.h"

namespace
{
    // Paint from a dark saddle, a lighter flank and the original hard scales.
    // Retain variations between parents, offspring and the two regional coats.
    struct FDye { const TCHAR* Name; FColor Sample; };
    const FDye BodyDyes[]={
        {TEXT("Natural"),FColor(75,100,84)}, {TEXT("Lagoon"),FColor(42,148,141)},
        {TEXT("Reef"),FColor(46,105,164)}, {TEXT("Iris"),FColor(110,83,157)},
        {TEXT("Cinder"),FColor(81,86,97)}, {TEXT("Clay"),FColor(165,74,57)},
        {TEXT("Ochre"),FColor(182,133,61)}, {TEXT("Lichen"),FColor(137,162,83)},
        {TEXT("Pearl"),FColor(184,187,173)}, {TEXT("Abyss"),FColor(14,62,110)} };
    const FDye FanDyes[]={
        {TEXT("Natural"),FColor(185,105,64)}, {TEXT("Coral"),FColor(246,85,69)},
        {TEXT("Amber"),FColor(248,164,46)}, {TEXT("Honey"),FColor(245,213,112)},
        {TEXT("Lime"),FColor(174,221,61)}, {TEXT("Mint"),FColor(74,228,186)},
        {TEXT("Glacier"),FColor(102,203,247)}, {TEXT("Orchid"),FColor(195,137,251)},
        {TEXT("Blush"),FColor(245,116,161)}, {TEXT("Seafoam"),FColor(99,255,210)} };
    const TCHAR* MarkNames[]={TEXT("Inherited"),TEXT("Fine scales"),TEXT("Banded"),TEXT("Dappled"),TEXT("Broken bars")};
    const TCHAR* PresetNames[]={TEXT("Estuary"),TEXT("Ember"),TEXT("Dusk"),TEXT("Tideglass")};
    static_assert(UE_ARRAY_COUNT(BodyDyes)==UE_ARRAY_COUNT(FanDyes));
}

int FReedStyle::MinValue(int Part)
{
    return Part==Hide || Part==Accent || Part==Markings ? 0 : -10;
}

int FReedStyle::MaxValue(int Part)
{
    if (Part==Hide || Part==Accent) return UE_ARRAY_COUNT(BodyDyes)-1;
    if (Part==Markings) return UE_ARRAY_COUNT(MarkNames)-1;
    return 10;
}

bool FReedStyle::Valid() const
{
    for (int I=0;I<Count;++I)
        if (Value[I]<MinValue(I) || Value[I]>MaxValue(I)) return false;
    return true;
}

bool FReedStyle::Same(const FReedStyle& Other) const
{
    if (Sunwing!=Other.Sunwing) return false;
    for (int I=0;I<Count;++I) if (Value[I]!=Other.Value[I]) return false;
    return true;
}

FReedStyle FReedStyle::Preset(int Index)
{
    static const FReedStyle Looks[]={
        {{ 2, 5,-4, 6, 1,1,3, 2}},
        {{ 8,-5, 7,-6, 5,3,2, 6}},
        {{ 5, 8,-2, 7, 3,6,4, 3}},
        {{ 9, 9,-6, 8, 9,9,3, 6}},
        {{ 6, 9, 3, 5, 4,3,4, 8},true} };
    return Looks[FMath::Clamp(Index,0,4)];
}

FLinearColor FReedStyle::Swatch(int Part,int Index)
{
    const FDye* Color=Part==Hide ? BodyDyes : FanDyes;
    return FLinearColor::FromSRGBColor(Color[Index].Sample);
}

int FReedStyle::ColorKey() const
{
    return (Sunwing ? 65536 : 0)+Value[Hide]+16*Value[Accent]+256*Value[Markings]+2048*Value[Contrast];
}

FLinearColor FReedStyle::Pigment(FLinearColor Original,bool Copper,int Coat) const
{
    FLinearColor Target=Original;
    if (Coat==1) Target=Copper ? FLinearColor(.88f,.46f,.07f) : Original*FLinearColor(3.32f,1.35f,.46f);
    if (Coat==2) Target=Copper ? FLinearColor(.06f,.56f,.77f) : Original*FLinearColor(1.08f,.55f,2.35f);
    const int Part=Copper ? Accent : Hide;
    if (!Value[Part]) return Target;

    FLinearColor Dye=Swatch(Part,Value[Part]);
    if (Sunwing)
    {
        const float Light=FMath::SmoothStep(.04f,.175f,Original.GetLuminance());
        if (Copper) Dye=FMath::Lerp(FLinearColor(1.f,.23f,.02f),FLinearColor(1.f,.94f,.32f),Light);
        else Dye=FMath::Lerp(FLinearColor(.078f,.026f,.12f),FLinearColor(.93f,.34f,.076f),Light);
    }
    if (!Copper && Value[Hide]==9)
    {
        // A deep blue mantle shades through turquoise at the lighter flanks.
        const float Edge=FMath::SmoothStep(.052f,.145f,Original.GetLuminance());
        Dye=FMath::Lerp(Dye,FLinearColor(.018f,.57f,.54f),Edge);
    }
    if (!Copper)
    {
        // The saddle remains darker than the hide, and the raised scales
        // catch the light. Keep a touch of the inherited coat underneath.
        const float Ratio=FMath::Clamp(Original.GetLuminance()/.112f,.22f,1.56f);
        Dye*=Ratio;
        Dye.A=1.f;
    }
    return FMath::Lerp(Target,Dye,Coat==0 ? .955f : .79f);
}

float FReedStyle::Pattern(int Coat) const
{
    constexpr float Patterns[]={0.f,0.f,1.f,2.f,1.5f};
    return Value[Markings] ? Patterns[Value[Markings]] : float(Coat);
}

void FReedStyle::Sculpt(const FAnimalRig& Rig,TArray<FTransform>& Pose) const
{
    // Each joint's authored Y points to its distal end. Keep scale local to
    // the decorative branches. In particular, never multiply the whole spine.
    for (int I:Rig.Plates)
        Pose[I].MultiplyScale3D(FVector(1.,1.+.05*Value[Crest],1.));
    for (int I:Rig.Fans)
        Pose[I].MultiplyScale3D(FVector(1.+.02*Value[Fans],1.+.034*Value[Fans],1.+.025*Value[Fans]));
    if (Rig.Head>=0)
        Pose[Rig.Head].MultiplyScale3D(FVector(1.+.004*Value[Muzzle],1.+.012*Value[Muzzle],1.+.004*Value[Muzzle]));
    // Shape only the distal rudder. No compounded length through the chain.
    if (Rig.Tip>=0)
        Pose[Rig.Tip].MultiplyScale3D(FVector(1.+.022*Value[Tail],1.+.031*Value[Tail],1.+.026*Value[Tail]));
}

int FAtelier::DyeLimit(int Part) const
{
    return MaxValue(Part)-int((Part==Hide || Part==Accent) && !HasTideglass());
}

bool FAtelier::ValidAward() const
{
    return (!Sunwing || Flights.Count()==3) && Flights.Valid() && Trials>=0 && Trials<=7 && Value[Hide]<=DyeLimit(Hide) && Value[Accent]<=DyeLimit(Accent);
}

void FAtelier::Begin()
{
    Editing=true;
    GrowthTime=4.f;
    Comparing=false;
    Draft=*this;
    Motion=Cursor=Direction=0;
    Repeat=Angle=0;
}

void FAtelier::Adjust(int Delta)
{
    if (!Editing || Comparing) return;
    if (Cursor==Hide || Cursor==Accent) Draft.Sunwing=false;
    Draft.Value[Cursor]=FMath::Clamp(Draft.Value[Cursor]+Delta,MinValue(Cursor),DyeLimit(Cursor));
}

int FAtelier::Finish(bool Apply)
{
    if (Editing && Apply && (!Draft.Sunwing || Flights.Count()==3) && Draft.Valid() && Draft.Value[Hide]<=DyeLimit(Hide) && Draft.Value[Accent]<=DyeLimit(Accent)) static_cast<FReedStyle&>(*this)=Draft;
    else Apply=false;
    Editing=Comparing=false;
    Draft=*this;
    return Apply ? 1 : -1;
}

void FAtelier::Pack(FArchive& Ar)
{
    // Draft edits, camera and pose selection are intentionally transient.
    for (int32& Step:Value) Ar<<Step;
    if (Ar.IsLoading())
    {
        Editing=Comparing=false;
        Motion=Cursor=Direction=0;
        Repeat=Angle=0;
        Draft=*this;
    }
}

int FAtelier::Input(APlayerController& PC,float Dt)
{
    auto Tap=[&](FKey Key){return PC.WasInputKeyJustPressed(Key);};
    auto Held=[&](FKey Key){return PC.IsInputKeyDown(Key);};
    if (Tap(EKeys::U) || Tap(EKeys::P)) return Finish(false);
    if (Tap(EKeys::Enter)) return Finish(true);

    Angle=FMath::UnwindDegrees(Angle+(int(Held(EKeys::E))-int(Held(EKeys::Q)))*Dt*86.f);
    GrowthTime=Tap(EKeys::F) ? 0.f : FMath::Min(4.f,GrowthTime+Dt);
    if (Tap(EKeys::SpaceBar)) Motion=(Motion+1)%3;
    Comparing=Held(EKeys::LeftShift) || Held(EKeys::RightShift);
    const int Row=int(Tap(EKeys::Down))-int(Tap(EKeys::Up));
    Cursor=(Cursor+Count+Row)%Count;
    if (Row || Comparing) Direction=0;
    if (Comparing) return 0;

    if (Tap(EKeys::R)) Draft=FReedStyle{};
    if (Tap(EKeys::One)) Draft=Preset(0);
    if (Tap(EKeys::Two)) Draft=Preset(1);
    if (Tap(EKeys::Three)) Draft=Preset(2);
    if (Tap(EKeys::Four) && HasTideglass()) Draft=Preset(3);
    if (Tap(EKeys::Five) && Flights.Count()==3) Draft=Preset(4);
    const int Step=int(Tap(EKeys::Right))-int(Tap(EKeys::Left));
    const int Hold=int(Held(EKeys::Right))-int(Held(EKeys::Left));
    if (Step)
    {
        Adjust(Step);
        Repeat=.32f;
        Direction=Step;
    }
    else if (!Hold || Hold!=Direction) Direction=0;
    else
    {
        Repeat-=Dt;
        if (Repeat<=0)
        {
            Adjust(Direction);
            Repeat=MinValue(Cursor)==0 ? .17f : .067f;
        }
    }
    return 0;
}

void FAtelier::Draw(ABasinHUD& Hud,float W,float H,float K) const
{
    if (!Hud.Canvas || !GEngine || K<=0) return;
    const FLinearColor Ink(.005f,.017f,.021f,.963f), Dark(.015f,.044f,.048f),
        Selected(.049f,.143f,.127f), Muted(.54f,.68f,.67f), Mint(.48f,.92f,.71f),
        Rule(.093f,.194f,.184f), Cream(.99f,.94f,.83f), Gold(1.f,.62f,.21f);
    const float L=W*.035f,T=(H-640.f)*.5f,R=W*.72f-274.f;
    auto Box=[&](float X,float Y,float SizeX,float SizeY,FLinearColor C)
    {
        Hud.DrawRect(C,X*K,(T+Y)*K,SizeX*K,SizeY*K);
    };
    auto Type=[&](const FString& Text,float X,float Y,int Size,FLinearColor C,bool Bold=false)
    {
        const auto Font=FCoreStyle::GetDefaultFontStyle(Bold ? TEXT("Bold") : TEXT("Regular"),
            FMath::Max(8,FMath::RoundToInt(Size*K*.78f)));
        FCanvasTextItem Item(FVector2D(X*K,(T+Y)*K),FText::FromString(Text),Font,C);
        Item.Font=GEngine->GetMediumFont();
        Item.EnableShadow(FLinearColor(0,0,0,.67f));
        Hud.Canvas->DrawItem(Item);
    };
    const FReedStyle& View=Selection();
    const TCHAR* Names[]={TEXT("Crest height"),TEXT("Cheek fans"),TEXT("Muzzle"),TEXT("Tail paddle"),
        TEXT("Hide"),TEXT("Accents"),TEXT("Markings"),TEXT("Contrast")};
    const TCHAR* Notes[]={
        TEXT("Raise or lower the three rows of dorsal plates."),
        TEXT("Shape both fans from the roots to the tips."),
        TEXT("Taper or lengthen the face around the jaw."),
        TEXT("Adjust the flexible rudder at the tip of the tail."),
        TEXT("Tint the skin while keeping the belly pale."),
        TEXT("Color the cheek fans, dorsal tips and tail."),
        TEXT("Blend bands and flecks over the scales."),
        TEXT("Soften or deepen the markings on the skin.")};
    const TCHAR* Poses[]={TEXT("At rest"),TEXT("Walk"),TEXT("Gallop")};
    Box(L,0,504,640,Ink);
    Box(L,0,504,3,Mint);
    Type(TEXT("O R R A     /     R E E D R U N N E R"),L+28,20,13,Mint,true);
    Type(TEXT("Family appearance"),L+27,44,30,Cream,true);
    if (Flights.Count()==3)
        Type(View.Sunwing ? TEXT("Sunwing    /    Change a dye to remove the glow") : TEXT("5    Sunwing    /    Windray rescue reward"),L+28,89,15,Gold,true);
    else Type(TEXT("These changes pass to your heirs. Traits stay the same."),L+28,89,15,Muted);
    for (int I=0;I<Count;++I)
    {
        const float Y=125+I*47+(I>=Hide ? 17 : 0);
        const bool Focus=I==Cursor;
        if (Focus || !(I%2)) Box(L+18,Y,468,43,Focus ? Selected : Dark);
        if (Focus) Box(L+18,Y,3,43,Mint);
        Type(Names[I],L+31,Y+11,16,Focus ? Mint : Cream,true);
        const int V=View.Value[I];
        const FLinearColor Mark=Focus ? Gold : Mint;
        const float Start=L+174;
        if (I==Hide || I==Accent)
        {
            for (int J=0;J<=DyeLimit(I);++J)
            {
                const float X=Start+J*20;
                if (J==V) Box(X-2,Y+8,22,27,Mark);
                Box(X,Y+10,18,23,Swatch(I,J));
            }
            Type(View.Sunwing ? (I==Hide ? TEXT("Plum") : TEXT("Sunfire")) : (I==Hide ? BodyDyes : FanDyes)[V].Name,L+388,Y+12,15,Cream,true);
        }
        else if (I==Markings)
        {
            for (int J=0;J<=MaxValue(I);++J)
                Box(Start+J*36,Y+19,30,6,V==J ? Mark : Rule);
            Type(MarkNames[V],L+365,Y+12,15,Cream,true);
        }
        else
        {
            const float Thumb=Start+115+V*11.5f;
            Box(Start,Y+20,230,4,Rule);
            Box(Start+114,Y+14,2,16,Muted);
            Box(FMath::Min(Start+115,Thumb),Y+20,FMath::Abs(V)*11.5f,4,Mark);
            Box(Thumb-3,Y+12,6,20,Mark);
            Type(FString::Printf(TEXT("%+d"),V),L+428,Y+11,16,Focus ? Gold : Cream,true);
        }
        if (I==Tail) Box(L+28,Y+53,448,1,Rule);
    }
    Type(TEXT("Up / Down    Select         Left / Right    Adjust"),L+28,536,16,Mint,true);
    Box(L+28,577,448,1,Rule);
    Type(TEXT("Enter    Apply"),L+28,594,17,Gold,true);
    Type(TEXT("R    Reset"),L+207,596,15,Cream,true);
    Type(TEXT("U    Cancel"),L+347,596,15,Cream,true);

    Box(R,0,548,96,Ink);
    Box(R,0,548,3,Comparing ? Gold : Mint);
    Type(Comparing ? TEXT("CURRENT FAMILY") : Growth()<1.f ? TEXT("EVOLVING") : TEXT("LIVE PREVIEW"),R+23,17,14,Comparing ? Gold : Mint,true);
    Type(Poses[Motion],R+22,44,24,Cream,true);
    Type(TEXT("Q / E    Rotate        Space    Change gait"),R+180,20,15,Cream,true);
    Type(TEXT("Shift    Compare       F    Replay evolution"),R+180,53,15,Muted);

    Box(R,479,548,33,Ink);
    Type(HasTideglass() ? TEXT("All trials complete     /     4    Tideglass     +     two new dyes") :
        FString::Printf(TEXT("Tideglass    %d / 3      Complete all three trials at inheritance"),FMath::CountBits(uint32(Trials))),
        R+20,486,15,HasTideglass() ? Mint : Gold,true);
    Box(R,512,548,128,Ink);
    Type(Notes[Cursor],R+20,529,17,Cream,true);
    if (!HasTideglass()) Type(TEXT("Try a look"),R+20,583,16,Mint,true);
    for (int J=0;J<(HasTideglass()?4:3);++J)
    {
        const FReedStyle Look=Preset(J);
        const float X=R+(HasTideglass()?10+J*134:122+J*137);
        Box(X,572,128,44,View.Same(Look) ? Selected : Dark);
        Box(X,572,128,3,Swatch(Hide,Look.Value[Hide]));
        Box(X+100,572,28,3,Swatch(Accent,Look.Value[Accent]));
        Type(FString::FromInt(J+1),X+13,584,15,Gold,true);
        Type(PresetNames[J],X+33,584,15,Cream,true);
    }
}
