#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/Crc.h"
#include "Misc/FileHelper.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"
#include <limits>

namespace
{
constexpr auto HerdRecordFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

struct FHerdTestSlot
{
    const FString Name=TEXT("TidekinHerd_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Name+TEXT(".sav"));
    ~FHerdTestSlot()
    {
        IFileManager::Get().Delete(*Path);
        IFileManager::Get().Delete(*(Path+TEXT(".bak")));
        IFileManager::Get().Delete(*(Path+TEXT(".tmp")));
    }

    // Use an independent slot with no fallback. Sign both the old layout and
    // the malformed current trailers to distinguish record errors from CRC failures.
    bool Write(FChronicle& S,FLineage& F,uint32 Version,FHerdRecord Score,uint8 Folded) const
    {
        TArray<uint8> Bytes;
        FMemoryWriter Out(Bytes);
        Out<<Version;
        S.Pack(Out,F); S.PackCoast(Out,F); S.PackEvents(Out,F);
        S.PackFrontier(Out,F); S.PackJourney(Out,F); S.PackTide(Out); S.PackFamily(Out);
        Out<<S.Style.Trials<<F.Power<<F.PowerRest;
        S.Style.Flights.Pack(Out);
        uint8 Sunwing=S.Style.Sunwing;
        Out<<Sunwing;
        if (Version==0x544B000E) Out<<Score.Crest<<Score.Hearts<<Score.Seconds<<Folded;
        uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
        Out<<Check;
        return !Out.IsError() && FFileHelper::SaveArrayToFile(Bytes,*Path);
    }
};
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHerdSave,"Tidekin.Sim.HerdSave",HerdRecordFlags)
bool FTidekinHerdSave::RunTest(const FString&)
{
    FHerdTestSlot Current,Empty;
    FChronicle S,Loaded;
    FLineage Family,Restored,Scene;
    S.ApplyOrigin(Family,2);
    Family.Meals=2;
    if (!TestTrue(TEXT("Partial progress saves only the highest meadow"),
        S.Herd.Record(2,3,18.f) && !S.Herd.Record(1,3,12.f) && S.Save(Family,Current.Name) &&
        Loaded.Load(Restored,Current.Name) && Loaded.Herd.Crest==2 && Loaded.Herd.Hearts==0 &&
        Loaded.Herd.Seconds==0 && !Loaded.Herd.Hidden)) return false;

    FHerdPass Escort;
    Escort.Begin(Scene,Family);
    TArray<uint8> Original,After;
    if (!TestTrue(TEXT("Read and preserve the pre-escort snapshot"),
        FFileHelper::LoadFileToArray(Original,*Current.Path))) return false;
    FMemoryReader In(Original);
    uint32 Version=0;
    In<<Version;
    TestTrue(TEXT("The herd archive identifies itself as revision 16"),Version==0x544B0010 && !In.IsError());
    TestTrue(TEXT("An active escort cannot create a save or overwrite a shore slot"),
        Scene.Escort && !S.Save(Scene,Empty.Name) && !IFileManager::Get().FileExists(*Empty.Path) &&
        Escort.Call(Scene) && !S.Save(Scene,Current.Name) && FFileHelper::LoadFileToArray(After,*Current.Path) &&
        Original==After && !IFileManager::Get().FileExists(*(Current.Path+TEXT(".bak"))));
    // Even a regular family with only the transient scene flag set is blocked.
    Family.Escort=true;
    TestFalse(TEXT("The scene flag alone prevents a save"),S.Save(Family,Current.Name));
    Family.Escort=false;

    S.Herd.Hidden=true;
    TestTrue(TEXT("More hearts beat speed and equal hearts keep the fastest time"),
        S.Herd.Record(3,1,21.f) && S.Herd.Record(3,3,32.f) && !S.Herd.Record(3,2,20.f) &&
        S.Herd.Record(3,3,30.25f) && !S.Herd.Record(3,3,31.f));
    if (!TestTrue(TEXT("Completion, crest visibility and shore state round trip"),
        S.Save(Family,Current.Name) && Loaded.Load(Restored,Current.Name) && Loaded.Herd.Crest==3 &&
        Loaded.Herd.Hearts==3 && Loaded.Herd.Seconds==30.25f && Loaded.Herd.Hidden &&
        !Restored.Escort && Restored.Meals==2 && Restored.Living()==3 && Restored.Eyespot)) return false;
    Loaded.NewKin(Restored);
    TestTrue(TEXT("The replacement family retains the coast's best rescue"),
        Loaded.Colonies==2 && Loaded.Herd.Crest==3 && Loaded.Herd.Hearts==3 &&
        Loaded.Herd.Seconds==30.25f && Loaded.Herd.Hidden && Loaded.Save(Restored,Current.Name) &&
        S.Load(Family,Current.Name) && S.Colonies==2 && S.Herd.Hidden && S.Herd.Seconds==30.25f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHerdLegacy,"Tidekin.Sim.HerdLegacy",HerdRecordFlags)
bool FTidekinHerdLegacy::RunTest(const FString&)
{
    FHerdTestSlot Current,Fixture;
    FChronicle S,Loaded;
    FLineage Family,Restored;
    S.ApplyOrigin(Family,1);
    Family.Ranks[0]=3;
    S.Style.Trials=6;
    S.Style.Flights={{6,7,8},{24.f,25.f,26.5f}};
    S.Style.Begin();
    S.Style.Draft=FReedStyle::Preset(4);
    const FHerdRecord Prize{3,2,34.5f,true};
    if (!TestTrue(TEXT("Signed current control with independent trailer loads"),
        S.Style.Finish(true)==1 && Family.Awaken() && S.Save(Family,Current.Name) &&
        Fixture.Write(S,Family,0x544B000E,Prize,1) && Loaded.Load(Restored,Fixture.Name) &&
        Loaded.Reef.Beds==0 && Loaded.Reef.Best==0 && Loaded.Herd.Hidden && Loaded.Herd.Crest==3 && Loaded.Herd.Seconds==34.5f)) return false;
    TArray<uint8> Tampered;
    if (!TestTrue(TEXT("Read the standalone signed record"),FFileHelper::LoadFileToArray(Tampered,*Fixture.Path)
        && Tampered.Num()>5)) return false;
    // Toggle the last byte before the checksum. The record remains legal,
    // so only signature verification should reject this modified file.
    Tampered[Tampered.Num()-5]^=1;
    TestTrue(TEXT("Changing crest visibility without updating the checksum is rejected"),
        FFileHelper::SaveArrayToFile(Tampered,*Fixture.Path) && !Loaded.Load(Restored,Fixture.Name) &&
        Loaded.Herd.Hidden && Loaded.Herd.Crest==3);
    if (!TestTrue(TEXT("A 0.13 coast without herd data clears prior crest state and retains its flight rewards"),
        Fixture.Write(S,Family,0x544B000D,Prize,1) && Loaded.Load(Restored,Fixture.Name) &&
        Loaded.Herd.Valid() && Loaded.Herd.Crest==0 && Loaded.Herd.Hearts==0 && Loaded.Herd.Seconds==0 &&
        !Loaded.Herd.Hidden && Loaded.Style.Sunwing && Loaded.Style.Trials==6 &&
        Loaded.Style.Flights.Count()==3 && Loaded.Style.Flights.Seconds[2]==26.5f &&
        Restored.Power==4 && Restored.Membrane && !Restored.Escort)) return false;

    const FHerdRecord Bad[]={
        {-1,0,0,false},{4,3,23.f,false},{0,0,0,true},{1,1,0,false},{2,0,16.f,true},
        {3,0,23.f,false},{3,4,23.f,false},{3,2,11.f,false},{3,3,121.f,true},
        {3,1,std::numeric_limits<float>::quiet_NaN(),false}
    };
    for (const FHerdRecord& Invalid:Bad)
    {
        S.Herd=Invalid;
        TestTrue(TEXT("Reject impossible signed herd records during both write and restore"),
            !Invalid.Valid() && !S.Save(Family,Current.Name) &&
            Fixture.Write(S,Family,0x544B000E,Invalid,Invalid.Hidden) && !Loaded.Load(Restored,Fixture.Name));
    }
    TestTrue(TEXT("Only a boolean fold byte is accepted"),
        Fixture.Write(S,Family,0x544B000E,Prize,2) && !Loaded.Load(Restored,Fixture.Name));
    TestTrue(TEXT("Invalid trailers cannot leak a reward or replace the loaded family"),
        Loaded.Herd.Crest==0 && !Loaded.Herd.Hidden && Loaded.Style.Sunwing &&
        Loaded.Style.Flights.Count()==3 && Restored.PowerRest==24 && Restored.Membrane);
    return true;
}
#endif
