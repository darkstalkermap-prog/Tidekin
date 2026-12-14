#include "Chronicle.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
#include "Misc/FileHelper.h"
#include "HAL/FileManager.h"
#include "Serialization/MemoryWriter.h"
#include "Serialization/MemoryReader.h"
#include "Settlements.h"

namespace
{
constexpr auto CallFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinScent,"Tidekin.Sim.YoungGuide",CallFlags)
bool FTidekinScent::RunTest(const FString&)
{
    const FSettlement Town;
    for (int Fps:{15,30,60,120})
    {
        FLineage F;
        const float Dt=1.f/Fps;
        auto Move=[&](FVector Direction)
        {
            F.Update(Dt,Direction,false);
            F.ResolveBodies(Town,0,Dt);
        };
        TestTrue(TEXT("Choose the first ripe fruit"),F.SeekFruit() && F.Guiding==0);
        TestFalse(TEXT("Parent must arrive as well"),F.CanShareFind(0));
        for (int Frame=0;Frame<Fps*2;++Frame) Move(FVector::ZeroVector);
        TestTrue(TEXT("Child goes first"),F.GuideHere && F.Kin[2].Pos.X>-1300);
        for (int Frame=0;Frame<Fps && F.Nearby()<0;++Frame) Move(FVector::ForwardVector);
        TestTrue(TEXT("Can share when both arrive"),F.Nearby()==0 && F.CanShareFind(0));
        F.Interact();
        Move(FVector::ZeroVector);
        TestTrue(TEXT("Eat once then return to the family"),F.Guiding<0 && F.Meals==1 && !F.CanShareFind(0));
        TestTrue(TEXT("Find another ripe cluster"),F.SeekFruit() && F.Guiding>0);
        F.Plants[F.Guiding].Cooldown=30;
        F.FollowScent(Dt);
        TestTrue(TEXT("A grazer took the fruit"),F.Guiding<0);
        F.SeekFruit();
        F.Chasing=true;
        F.FollowScent(Dt);
        TestTrue(TEXT("Abandon search in danger"),F.Guiding<0 && !F.SeekFruit());
        F.Chasing=false;
        F.Active=2;
        TestFalse(TEXT("The child cannot guide itself"),F.SeekFruit());
        F.Active=0; F.SurgeLimit=58;
        TestFalse(TEXT("No foraging trips in the storm"),F.SeekFruit());
    }
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCall,"Tidekin.Sim.Rally",CallFlags)
bool FTidekinCall::RunTest(const FString&)
{
    FLineage F; FChronicle S;
    S.ApplyOrigin(F,1);
    TestTrue(TEXT("Share an experience"),S.Remember(F,FChronicle::Find));
    TestFalse(TEXT("No duplicate reward"),S.Remember(F,FChronicle::Find));
    TestFalse(TEXT("A healthy family need not spend a call"),S.Rally(F));
    F.Kin[1].Pos=FVector(1000,0,0);
    F.Kin[1].Health=19; F.Kin[2].Health=51; F.Breath=18;
    TestTrue(TEXT("Call reaches only nearby kin"),S.Rally(F) && S.Rallies==0 && F.Kin[1].Health==19 &&
        F.Kin[2].Health==76 && F.Breath==100);
    S.Remember(F,FChronicle::Protect);
    TestFalse(TEXT("Cooldown blocks double tap"),S.Rally(F));
    S.Tick(F,6.1f,false,F.Breath);
    F.Kin[1].Health=0; F.Kin[1].Pos=F.Kin[0].Pos;
    TestTrue(TEXT("No resurrection or overhealing"),S.Rally(F) && F.Kin[2].Health==100 && !F.Kin[1].Alive());
    S.Remember(F,FChronicle::Roam);
    F.Draft=true; F.Meals=3;
    S.Advance(F,0);
    TestTrue(TEXT("Child becomes Pip the leader with a stored call"),!S.Memories && S.Rallies==1 &&
        S.Tree.MemberLabel(0)==TEXT("Pip") && S.Tree.MemberLabel(2)==TEXT("Sela"));
    S.Remember(F,FChronicle::Find);
    S.Remember(F,FChronicle::Roam);
    S.Remember(F,FChronicle::Protect);
    TestEqual(TEXT("Three call limit"),S.Rallies,3);
    S.NewKin(F);
    TestTrue(TEXT("Independent new family"),S.Rallies==0 && S.Memories==0);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCallSave,"Tidekin.Sim.FamilySnapshot",CallFlags)
bool FTidekinCallSave::RunTest(const FString&)
{
    FChronicle S,Next; FLineage F,Loaded;
    S.ApplyOrigin(F,2);
    S.Remember(F,FChronicle::Find); S.Remember(F,FChronicle::Roam);
    F.Breath=41;
    S.Rally(F);
    F.SeekFruit();
    const FString Slot=TEXT("TidekinFamily_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    TestTrue(TEXT("Calls saved"),S.Save(F,Slot) && Next.Load(Loaded,Slot));
    TestTrue(TEXT("Restore memories and charges without resuming a search"),
        Next.Memories==3 && Next.Rallies==1 && Next.RallyRest==6 && Loaded.Guiding==INDEX_NONE);
    TArray<uint8> Bytes;
    FMemoryWriter Out(Bytes);
    uint32 Version=0x544B0009;
    Out<<Version; S.Pack(Out,F); S.PackCoast(Out,F); S.PackEvents(Out,F);
    S.PackFrontier(Out,F); S.PackJourney(Out,F); S.PackTide(Out);
    uint32 Check=FCrc::MemCrc32(Bytes.GetData(),Bytes.Num()); Out<<Check;
    TestTrue(TEXT("Load 0.9 without spurious rewards"),FFileHelper::SaveArrayToFile(Bytes,*Path) &&
        Next.Load(Loaded,Slot) && !Next.Memories && !Next.Rallies && Next.Tree.MemberLabel(2)==TEXT("Pip"));
    IFileManager::Get().Delete(*Path);
    TArray<uint8> Bad;
    FMemoryWriter Writer(Bad);
    S.Rallies=4; S.PackFamily(Writer);
    TestTrue(TEXT("Reject impossible call count"),Writer.IsError());
    return true;
}
#endif
