#include "Atelier.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Fauna.h"
#include "Misc/AutomationTest.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"

namespace
{
    constexpr EAutomationTestFlags StudioChecks=EAutomationTestFlags::EditorContext |
        EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext |
        EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinStudioTest,"Tidekin.Sim.AtelierEdits",StudioChecks)
bool FTidekinStudioTest::RunTest(const FString&)
{
    FAtelier Editor;
    Editor.Trials=7;
    FAnimalMotion Preview;
    const FReedStyle Original;
    Editor.Begin();
    for (int I=0;I<FReedStyle::Count;++I)
    {
        Editor.Cursor=I;
        Editor.Adjust(-90);
        TestEqual(TEXT("Clamp low"),Editor.Selection().Value[I],FReedStyle::MinValue(I));
        Editor.Adjust(90);
        TestEqual(TEXT("Clamp high"),Editor.Selection().Value[I],FReedStyle::MaxValue(I));
        TestTrue(TEXT("Preview stays in rig limits"),Editor.Selection().Valid());
    }
    Editor.Comparing=true;
    Preview.Style(&Editor);
    TestTrue(TEXT("Parent shape while comparing"),Preview.Form.Same(Original));
    Editor.Comparing=false;
    Preview.Style(&Editor);
    TestFalse(TEXT("Release restores unsaved sculpt"),Preview.Form.Same(Original));
    TestEqual(TEXT("Cancel returns to shore"),Editor.Finish(false),-1);
    TestTrue(TEXT("Cancel keeps original family"),Editor.Selection().Same(Original));
    Editor.Begin();
    Editor.Draft=FReedStyle::Preset(2);
    TestEqual(TEXT("Apply one preset"),Editor.Finish(true),1);
    Editor.Begin();
    Editor.Draft=FReedStyle::Preset(1);
    Editor.Motion=2;
    TArray<uint8> Save;
    FMemoryWriter Writer(Save);
    Editor.Pack(Writer);
    FMemoryReader Reader(Save);
    FAtelier Loaded;
    Loaded.Pack(Reader);
    TestTrue(TEXT("Only applied appearance persists"),Reader.AtEnd() && Loaded.Same(FReedStyle::Preset(2)));
    TestTrue(TEXT("Rest after loading"),Loaded.Pace()==0.f && Loaded.Selection().Same(Loaded));
    Loaded.Value[FReedStyle::Hide]=-1;
    TestFalse(TEXT("Reject unknown dye"),Loaded.Valid());
    Editor.Draft.Value[FReedStyle::Tail]=11;
    TestEqual(TEXT("Reject invalid anatomy"),Editor.Finish(true),-1);
    TestTrue(TEXT("Invalid edit leaves prior look intact"),Editor.Same(FReedStyle::Preset(2)));
    Preview.Style(nullptr);
    TestTrue(TEXT("Reset to founding creature for title"),Preview.Form.Same(Original));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinDyeTest,"Tidekin.Sim.AtelierDyes",StudioChecks)
bool FTidekinDyeTest::RunTest(const FString&)
{
    FReedStyle Color;
    using S=FReedStyle;
    TSet<int32> Seen;
    const FLinearColor Skin=S::Swatch(S::Hide,0);
    TestTrue(TEXT("Natural hide keeps the asset tint"),Color.Pigment(Skin,false,0).Equals(Skin));
    TestEqual(TEXT("Inherit Moonfleck"),Color.Pattern(2),2.f);
    for (int Body=0;Body<=S::MaxValue(S::Hide);++Body)
    for (int Accent=0;Accent<=S::MaxValue(S::Accent);++Accent)
    for (int Mark=0;Mark<=S::MaxValue(S::Markings);++Mark)
    for (int Intensity=-10;Intensity<=10;++Intensity)
    {
        Color.Value[S::Hide]=Body;
        Color.Value[S::Accent]=Accent;
        Color.Value[S::Markings]=Mark;
        Color.Value[S::Contrast]=Intensity;
        if (Seen.Contains(Color.ColorKey()) || Color.Grain()<.3f || Color.Grain()>1.7f ||
            Color.Pattern(1)<0 || Color.Pattern(1)>2 || !Color.Valid())
        {
            AddError(TEXT("Invalid or stale color cache key"));
            return false;
        }
        Seen.Add(Color.ColorKey());
    }
    TestEqual(TEXT("Every visible combination triggers a refresh"),Seen.Num(),10500);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinSculptTest,"Tidekin.Sim.AtelierClearance",StudioChecks)
bool FTidekinSculptTest::RunTest(const FString&)
{
    FAnimalRig Rig;
    if (!TestTrue(TEXT("Read Reedrunner model"),Rig.Init(false))) return false;
    if (!TestTrue(TEXT("The model has all four adjustment sites"),
        Rig.Plates.Num()==3 && Rig.Fans.Num()==2 && Rig.Head>=0 && Rig.Tip>=0)) return false;
    int Samples=0;
    double Worst=1.e6, Peak=0.;
    for (int Extreme:{-10,10})
    {
        FReedStyle Style;
        for (int Part=0;Part<=FReedStyle::Tail;++Part) Style.Value[Part]=Extreme;
        for (int Case=0;Case<3;++Case)
        {
            const double Size=Case==1 ? .58 : 1.;
            const FVector P=Case==0 ? FVector(9440.,0.,0.) : Case==1 ? FVector(-9820.,405.,0.) : FVector(9610.,-980.,0.);
            const FTransform Body(GroundMotion::Frame(P,Case*90),GroundMotion::Lift(P)+FVector(0.,0.,.52),
                FVector(1,Case==2 ? 1.27 : 1.,1.)*Size);
            for (const auto* Clip:{&Rig.Action,&Rig.Graze,&Rig.Walk,&Rig.Run})
            {
                for (int Frame=0;Frame<Clip->Frames;++Frame)
                {
                    const double Alpha=double(Frame)/(Clip->Frames-1);
                    TArray<FTransform> Pose;
                    for (int I=0;I<Rig.Ground.Parents.Num();++I) Pose.Add(Clip->Pose(I,Alpha));
                    if (Case==2)
                    {
                        Pose[Rig.Head].MultiplyScale3D(FVector(1.222,1.12,1.096));
                        Pose[Rig.Jaw].MultiplyScale3D(FVector(1.078,1.,1.18));
                    }
                    const auto Before=Pose;
                    Style.Sculpt(Rig,Pose);
                    const double Raw=Rig.MouthGap(Pose,Body);
                    Rig.ClearMuzzle(Pose,Body);
                    const double Gap=Rig.MouthGap(Pose,Body);
                    Peak=FMath::Max(Peak,Gap-Raw);
                    Worst=FMath::Min(Worst,Gap);
                    ++Samples;
                    for (int I=0;I<Pose.Num();++I)
                    {
                        if (Pose[I].ContainsNaN() || !Pose[I].IsRotationNormalized())
                        {
                            AddError(TEXT("Invalid transform after sculpt"));
                            return false;
                        }
                        if (I==Rig.Head || I==Rig.Neck || I==Rig.Tip || Rig.Fans.Contains(I) || Rig.Plates.Contains(I)) continue;
                        if (!Before[I].Equals(Pose[I]))
                        {
                            AddError(TEXT("Sculpt modified a locomotion or facial action joint"));
                            return false;
                        }
                    }
                }
            }
        }
    }
    AddInfo(FString::Printf(TEXT("Studio samples %d, minimum muzzle gap %.3f cm, peak lift %.3f cm"),Samples,Worst,Peak));
    TestTrue(TEXT("An extended jaw and muzzle clear the slope"),Worst>.67);
    TestTrue(TEXT("The test exercises an actual contact correction"),Peak>.01);
    return true;
}
#endif
