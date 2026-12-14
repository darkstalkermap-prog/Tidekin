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
constexpr auto WindRecordFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;

struct FWindRecordSlot
{
    const FString Slot=TEXT("TidekinWind_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    ~FWindRecordSlot()
    {
        IFileManager::Get().Delete(*Path);
        IFileManager::Get().Delete(*(Path+TEXT(".bak")));
        IFileManager::Get().Delete(*(Path+TEXT(".tmp")));
    }

    // Serialize the trailer independently to exercise the reader even for values
    // rejected by the writer. No backup can hide a failed read in this slot.
    bool Write(FChronicle& S,FLineage& F,uint32 Version,FWindLog Log,uint8 Gold) const
    {
        TArray<uint8> Bytes;
        FMemoryWriter Out(Bytes);
        Out<<Version;
        S.Pack(Out,F); S.PackCoast(Out,F); S.PackEvents(Out,F);
        S.PackFrontier(Out,F); S.PackJourney(Out,F); S.PackTide(Out); S.PackFamily(Out);
        Out<<S.Style.Trials<<F.Power<<F.PowerRest;
        if (Version>=0x544B000D)
        {
            for (int I=0;I<3;++I) Out<<Log.Best[I]<<Log.Seconds[I];
            Out<<Gold;
            if (Version>=0x544B000E) S.Herd.Pack(Out);
            if (Version>=0x544B000F) S.Reef.Pack(Out);
            if (Version>=0x544B0010) S.Canopy.Pack(Out);
            if (Version>=0x544B0011) S.Grove.Pack(Out);
        }
        uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num());
        Out<<Check;
        return !Out.IsError() && FFileHelper::SaveArrayToFile(Bytes,*Path);
    }
};

FWindway WindLanding(FWindLog& Log,int Route,int Hits,float Seconds)
{
    FWindway Ride;
    Ride.Choose(Route);
    Ride.Mode=FWindway::EFlight::Home;
    Ride.Next=Ride.Gates();
    Ride.Hits=Hits;
    Ride.HitMask=(1<<Hits)-1;
    Ride.Time=Seconds;
    Ride.Complete(Log);
    return Ride;
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWindRecords,"Tidekin.Sim.WindRecords",WindRecordFlags)
bool FTidekinWindRecords::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    S.ApplyOrigin(F,1);
    FAtelier& Studio=S.Style;
    FWindLog& Book=Studio.Flights;
    const FReedStyle Prize=FReedStyle::Preset(4);
    TestTrue(TEXT("A fresh coast offers only First light"),Book.Valid() && !Book.Open(-1) &&
        Book.Open(0) && !Book.Open(1) && !Book.Open(2) && !Book.Open(3) && S.SecondsToCrest()==58);
    TestTrue(TEXT("An unfinished course earns nothing"),!WindLanding(Book,0,3,19.f).Record &&
        !WindLanding(Book,1,7,21.f).Record && Book.Count()==0 && Book.Best[0]==0 && Book.Best[1]==0);
    FWindway Ride=WindLanding(Book,0,4,26.f);
    TestTrue(TEXT("Reaching the first goal opens the second course and earns two seconds"),
        Ride.Record && Ride.First && Book.Valid() && Book.Open(1) && !Book.Open(2) && S.SecondsToCrest()==60);
    Ride=WindLanding(Book,0,5,29.f);
    TestTrue(TEXT("More rings win even on a slower run"),Ride.Record && !Ride.First &&
        Book.Best[0]==5 && Book.Seconds[0]==29.f && !WindLanding(Book,0,4,19.f).Record);
    TestTrue(TEXT("A faster tie improves the record without another bonus"),
        WindLanding(Book,0,5,24.f).Record && !WindLanding(Book,0,5,24.f).Record &&
        !WindLanding(Book,0,5,25.f).Record && Book.Seconds[0]==24.f && S.SecondsToCrest()==60);
    WindLanding(Book,1,5,23.f);
    Studio.Begin();
    Studio.Draft=Prize;
    TestTrue(TEXT("A missing rescue prevents applying Sunwing"),Prize.Sunwing && Book.Open(2) &&
        Studio.Finish(true)==-1 && !Studio.Sunwing && Book.Count()==2 && S.SecondsToCrest()==62);
    WindLanding(Book,2,6,27.f);
    Studio.Begin();
    Studio.Draft=Prize;
    TestTrue(TEXT("Three rescues unlock Sunwing independently of Tideglass"),
        Studio.Selection().Same(Prize) && !Studio.Sunwing && Studio.Finish(true)==1 && Studio.Same(Prize) &&
        Studio.ValidAward() && !Studio.HasTideglass() && S.SecondsToCrest()==64);
    Studio.Begin();
    Studio.Cursor=FReedStyle::Accent;
    Studio.Adjust(1);
    TestTrue(TEXT("Choosing a dye removes the glow and cancelling restores it"),
        !Studio.Selection().Sunwing && Studio.Finish(false)==-1 && Studio.Sunwing);
    S.Trait=0;
    F.Draft=true;
    F.Meals=3;
    S.Advance(F,-1);
    TestTrue(TEXT("Inheritance keeps the three rescues and adult plumage"),
        F.Generation==2 && Studio.Same(Prize) && Book.Count()==3 && S.SecondsToCrest()==64);
    S.Won=true;
    S.Level=4;
    S.Stars.Scans=S.Stars.Echoes=15;
    S.Page=EChapter::Crossing;
    F.Patterns=1;
    TestTrue(TEXT("Four echoes and three rescues grant the full crossing time"),
        S.SecondsToCrest()==76 && S.SetOut(F,3) && S.Run.Limit==76.f);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinWindSave,"Tidekin.Sim.WindSave",WindRecordFlags)
bool FTidekinWindSave::RunTest(const FString&)
{
    FWindRecordSlot Current,Fixture;
    FChronicle S,Loaded;
    FLineage F,Restored;
    S.ApplyOrigin(F,2);
    F.Ranks[0]=3;
    S.Style.Trials=5;
    S.Level=4;
    S.Won=true;
    S.Stars.Scans=S.Stars.Echoes=15;
    F.Patterns=1;
    if (!TestTrue(TEXT("A partial record survives a reload"),F.Awaken() &&
        WindLanding(S.Style.Flights,0,6,20.25f).Record && S.Save(F,Current.Slot) &&
        Loaded.Load(Restored,Current.Slot) && Loaded.Style.Flights.Count()==1 &&
        Loaded.Style.Flights.Open(1) && !Loaded.Style.Flights.Open(2) && Loaded.SecondsToCrest()==72)) return false;

    if (!TestTrue(TEXT("The signed 0.12 layout preserves powers and stamps with no wind records"),
        Fixture.Write(S,F,0x544B000C,FWindLog{},0) && Loaded.Load(Restored,Fixture.Slot) &&
        Loaded.Style.Flights.Count()==0 && !Loaded.Style.Sunwing && Loaded.Style.Trials==5 &&
        Loaded.SecondsToCrest()==70 && Restored.Power==4 && Restored.PowerRest==24)) return false;

    WindLanding(S.Style.Flights,1,7,22.5f);
    WindLanding(S.Style.Flights,2,8,24.75f);
    S.Style.Begin();
    S.Style.Draft=FReedStyle::Preset(4);
    S.ReturnSafe({3,2,75.75f,76.f});
    if (!TestTrue(TEXT("A late successful crossing and all rescues survive 0.13"),
        S.Style.Finish(true)==1 && S.Save(F,Current.Slot) && Loaded.Load(Restored,Current.Slot) &&
        Loaded.Style.Same(FReedStyle::Preset(4)) && Loaded.Style.Trials==5 && Loaded.SecondsToCrest()==76 &&
        Loaded.BestTime[0]==75.75f && Loaded.Protected==2)) return false;
    TArray<uint8> Bytes;
    if (!TestTrue(TEXT("Read this test's current archive"),FFileHelper::LoadFileToArray(Bytes,*Current.Path))) return false;
    FMemoryReader In(Bytes);
    uint32 Version=0;
    In<<Version;
    TestTrue(TEXT("Family records use revision 17"),!In.IsError() && Version==0x544B0011);
    for (int I=0;I<3;++I)
        TestTrue(TEXT("The exact hit counts and times round trip"),Loaded.Style.Flights.Best[I]==6+I &&
            Loaded.Style.Flights.Seconds[I]==20.25f+2.25f*I);

    FWindLog All=S.Style.Flights,Partial=All;
    if (!TestTrue(TEXT("A valid control trailer passes the same signed fixture path"),
        Fixture.Write(S,F,Version,All,1) && Loaded.Load(Restored,Fixture.Slot) &&
        Loaded.Style.Sunwing && Loaded.BestTime[0]==75.75f)) return false;
    Loaded.Canopy.Seeds=31;
    S.Reef.Beds=5;
    if (!TestTrue(TEXT("Revision 15 retains reef progress without inheriting a later grove"),
        Fixture.Write(S,F,0x544B000F,All,1) && Loaded.Load(Restored,Fixture.Slot) &&
        Loaded.Reef.Beds==5 && Loaded.Canopy.Count()==0 && Loaded.Canopy.Best==0 &&
        Loaded.Style.Sunwing && Loaded.BestTime[0]==75.75f)) return false;
    S.Canopy.Seeds=21;
    if (!TestTrue(TEXT("Revision 16 keeps the canopy without adding star flowers"),
        Fixture.Write(S,F,0x544B0010,All,1) && Loaded.Load(Restored,Fixture.Slot) &&
        Loaded.Reef.Beds==5 && Loaded.Canopy.Seeds==21 && Loaded.Grove.Blooms==0)) return false;
    Partial.Best[2]=0;
    Partial.Seconds[2]=0;
    S.Style.Flights=Partial;
    S.Style.Sunwing=false;
    TestTrue(TEXT("A crossing beyond the unlocked time fails on write and read"),
        !S.Save(F,Current.Slot) && Fixture.Write(S,F,Version,Partial,0) && !Loaded.Load(Restored,Fixture.Slot));

    S.BestTime[0]=50.f;
    S.Style.Sunwing=true;
    TestTrue(TEXT("A signed but unearned Sunwing cannot be written or loaded"),
        !S.Save(F,Current.Slot) && Fixture.Write(S,F,Version,Partial,1) && !Loaded.Load(Restored,Fixture.Slot));
    TestTrue(TEXT("The selection byte is strictly boolean"),
        Fixture.Write(S,F,Version,All,2) && !Loaded.Load(Restored,Fixture.Slot));

    S.Style.Sunwing=false;
    for (int I=0;I<8;++I)
    {
        FWindLog Bad=All;
        if (I==0) { Bad.Best[0]=0; Bad.Seconds[0]=0; }
        if (I==1) Bad.Best[2]=9;
        if (I==2) Bad.Best[1]=4;
        if (I==3) Bad.Best[2]=0;
        if (I==4) Bad.Seconds[0]=-1;
        if (I==5) Bad.Seconds[1]=std::numeric_limits<float>::quiet_NaN();
        if (I==6) Bad.Seconds[0]=121.f;
        if (I==7) Bad.Best[1]=-1;
        S.Style.Flights=Bad;
        TestTrue(TEXT("Reject impossible, unordered or nonfinite records with a valid checksum"),
            !Bad.Valid() && !S.Save(F,Current.Slot) && Fixture.Write(S,F,Version,Bad,0) &&
            !Loaded.Load(Restored,Fixture.Slot));
    }
    TestTrue(TEXT("Rejected records leave the active coast intact"),
        Loaded.Style.Sunwing && Loaded.BestTime[0]==75.75f && Loaded.SecondsToCrest()==76);
    Loaded.NewKin(Restored);
    TestTrue(TEXT("Replacement kin keep the course unlocks and can still save a late crossing"),
        Loaded.Style.Flights.Count()==3 && Loaded.SecondsToCrest()==76 && Loaded.Save(Restored,Current.Slot));
    Loaded=FChronicle();
    Restored=FLineage();
    Loaded.ApplyOrigin(Restored,1);
    TestTrue(TEXT("A new game clears the records, reward, rescues and time bonuses"),
        Loaded.Style.Flights.Count()==0 && !Loaded.Style.Sunwing && Loaded.SecondsToCrest()==58 &&
        !Loaded.Shelters && Loaded.BestTime[0]==0 && !Loaded.Style.Flights.Open(1));
    return true;
}
#endif
