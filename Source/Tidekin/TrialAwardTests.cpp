#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/Crc.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Serialization/MemoryWriter.h"

namespace
{
constexpr auto TrialAwardFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

struct FTrialAwardSlot
{
    const FString Slot=TEXT("TidekinTrial_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    ~FTrialAwardSlot()
    {
        IFileManager::Get().Delete(*Path);
        IFileManager::Get().Delete(*(Path+TEXT(".bak")));
        IFileManager::Get().Delete(*(Path+TEXT(".tmp")));
    }
};
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTrialReward,"Tidekin.Sim.TrialReward",TrialAwardFlags)
bool FTidekinTrialReward::RunTest(const FString&)
{
    FAtelier Studio;
    const FReedStyle Natural,Prize=FReedStyle::Preset(3);
    for (int Mask=0;Mask<7;++Mask)
    {
        Studio.Trials=Mask;
        TestFalse(TEXT("Any missing stamp keeps Tideglass locked"),Studio.HasTideglass());
        for (int Part:{FReedStyle::Hide,FReedStyle::Accent})
        {
            Studio.Begin();
            Studio.Cursor=Part;
            Studio.Adjust(99);
            TestEqual(TEXT("Manual color stops before reward"),Studio.Selection().Value[Part],8);
            Studio.Draft.Value[Part]=Prize.Value[Part];
            TestTrue(TEXT("A locked dye cannot be applied alone"),Studio.Finish(true)==-1 && Studio.Same(Natural));
        }
    }
    Studio.Trials=7;
    Studio.Begin();
    Studio.Draft=Prize;
    TestTrue(TEXT("Preview shows both dyes without changing family"),Studio.HasTideglass() &&
        Studio.Selection().Same(Prize) && Studio.Same(Natural));
    Studio.Comparing=true;
    TestTrue(TEXT("Compare shows prior appearance"),Studio.Selection().Same(Natural));
    TestTrue(TEXT("Cancel preserves reward and original appearance"),
        Studio.Finish(false)==-1 && Studio.Same(Natural) && Studio.HasTideglass());
    Studio.Begin();
    Studio.Draft=Prize;
    TestTrue(TEXT("Apply keeps the unlocked preset"),Studio.Finish(true)==1 && Studio.Same(Prize) && Studio.ValidAward());
    TestTrue(TEXT("Both extra swatches are available"),Studio.DyeLimit(FReedStyle::Hide)==9 &&
        Studio.DyeLimit(FReedStyle::Accent)==9 && Prize.Value[FReedStyle::Hide]==9 && Prize.Value[FReedStyle::Accent]==9);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinTrialSnapshot,"Tidekin.Sim.TrialSnapshot",TrialAwardFlags)
bool FTidekinTrialSnapshot::RunTest(const FString&)
{
    FTrialAwardSlot Current,Fixture;
    FChronicle S,Loaded;
    FLineage F,Restored;
    S.ApplyOrigin(F,2);
    S.Style.Trials=5;
    S.Memories=3;
    S.Rallies=2;
    if (!TestTrue(TEXT("Partial trial progress survives"),S.Save(F,Current.Slot) &&
        Loaded.Load(Restored,Current.Slot) && Loaded.Style.Trials==5 && !Loaded.Style.HasTideglass())) return false;
    S.Style.Trials|=2;
    S.Style.Begin();
    S.Style.Draft=FReedStyle::Preset(3);
    S.Style.Finish(true);
    if (!TestTrue(TEXT("Both dyes and all stamps survive"),S.Save(F,Current.Slot) &&
        Loaded.Load(Restored,Current.Slot) && Loaded.Style.HasTideglass() && Loaded.Style.Same(FReedStyle::Preset(3)))) return false;
    Loaded.NewKin(Restored);
    TestTrue(TEXT("Replacement family keeps unlock with a fresh appearance"),
        Loaded.Style.HasTideglass() && Loaded.Style.Same(FReedStyle{}));

    // A fresh slot has no backup to mask a failed read. Sign each fixture
    // normally so a bad award must be caught by validation, not the CRC.
    auto FixtureBytes=[&](uint32 Version)
    {
        TArray<uint8> Bytes;
        FMemoryWriter Out(Bytes);
        Out<<Version;
        S.Pack(Out,F); S.PackCoast(Out,F); S.PackEvents(Out,F);
        S.PackFrontier(Out,F); S.PackJourney(Out,F); S.PackTide(Out); S.PackFamily(Out);
        if (Version>=0x544B000B) Out<<S.Style.Trials;
        uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
        Out<<Check;
        return !Out.IsError() && FFileHelper::SaveArrayToFile(Bytes,*Fixture.Path);
    };
    for (int Mask:{-1,8,15,3,6})
    {
        S.Style=FAtelier{};
        S.Style.Trials=Mask;
        if (Mask==3) S.Style.Value[FReedStyle::Hide]=9;
        if (Mask==6) S.Style.Value[FReedStyle::Accent]=9;
        TestFalse(TEXT("Cannot write an invalid award"),S.Save(F,Current.Slot));
        if (!TestTrue(TEXT("Write a signed invalid award fixture"),FixtureBytes(0x544B000B))) return false;
        TestFalse(TEXT("Invalid mask or unearned dye cannot load"),Loaded.Load(Restored,Fixture.Slot));
        TestTrue(TEXT("Rejected file leaves prior family untouched"),Loaded.Style.HasTideglass() && Loaded.Colonies==2);
    }
    S.Style=FAtelier{};
    S.Style.Begin();
    S.Style.Draft=FReedStyle::Preset(2);
    S.Style.Finish(true);
    TestTrue(TEXT("Load the previous 0.10 layout without stamps"),FixtureBytes(0x544B000A) &&
        Loaded.Load(Restored,Fixture.Slot) && Loaded.Style.Trials==0 && Loaded.Style.Same(FReedStyle::Preset(2)) &&
        Loaded.Rallies==2 && Loaded.Memories==3 && Restored.Eyespot);
    return true;
}
#endif
