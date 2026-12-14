#include "Chronicle.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BasinScenery.h"
#include "Nursery.h"
#include "HAL/FileManager.h"
#include "Misc/AutomationTest.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "Misc/ScopeExit.h"
#include "Serialization/MemoryWriter.h"

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinLongShoreTest,"Tidekin.Sim.LongShore",
    EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter)

bool FTidekinLongShoreTest::RunTest(const FString&)
{
    const FString Slot=TEXT("LongShore_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString File=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    ON_SCOPE_EXIT
    {
        auto& Files=IFileManager::Get();
        Files.Delete(*File);
        Files.Delete(*(File+TEXT(".tmp")));
        Files.Delete(*(File+TEXT(".bak")));
    };

    // A binary fraction keeps all 15 crest crossings exact over the half hour.
    constexpr int Hz=16, Frames=1800*Hz;
    constexpr float Dt=1.f/Hz;
    FChronicle Story;
    FLineage F;
    Story.ApplyOrigin(F,1);
    auto Simulate=[&](FVector Input)
    {
        const float Prior=F.Breath;
        const bool Alive[]={F.Kin[0].Alive(),F.Kin[1].Alive(),F.Kin[2].Alive()};
        F.Update(Dt,Input,false);
        for (int32 I=0;I<3;++I)
        {
            if (Alive[I] && !F.Kin[I].Alive()) Story.Tree.Loss(I,F.DeathCause[I]);
            const float Size=52*F.Scale(I);
            F.Kin[I].Pos=FNurserySites::Resolve(BasinScenery::Resolve(F.Kin[I].Pos,Size),Size);
        }
        for (const auto& Hunter:F.State)
            if (Hunter.Catch>=0) Story.NoteHunt(F,Hunter.Catch);
        Story.Tick(F,Dt,false,Prior);
        if (F.Ended) Story.Tree.Record(F,Story);
    };

    int32 Harvested=0,Drinks=0;
    const FVector Refuge(-350,-25,0);
    for (int32 Frame=0;Frame<Frames;++Frame)
    {
        // Feed on three actual plants while the high water keeps the family
        // out of reach. Return to the middle of the pond as the shore drains.
        const float Phase=F.TidePhase();
        const int32 Trip=Frame/(120*Hz);
        const int32 Patch=Harvested%3;
        const bool Feeding=Phase>=58 && Phase<70 && Harvested<(Trip+1)*3;
        const FVector To=(Feeding ? F.Plants[Patch].Pos : Refuge)-F.Kin[F.Active].Pos;
        Simulate(To.Size2D()>15 ? To.GetSafeNormal2D() : FVector::ZeroVector);
        const int32 Fruit=F.Nearby();
        if (Feeding && Fruit==Patch)
        {
            F.Interact();
            Story.Forage(F,Fruit);
            ++Harvested;
            if (F.Generation==1 && F.Mature())
            {
                F.Draft=true;
                Story.Trait=1;
                Story.Advance(F,0);
                if (!TestTrue(TEXT("A fed heir inherits the deep gut and foraging"),
                    F.Generation==2 && F.Ranks[1]==1 && Story.Arts[0]==1 && Story.Page==EChapter::Leap))
                    return false;
                Story.Page=EChapter::Shore;
            }
        }
        else if (Fruit==INDEX_NONE && F.Water<=60 && F.Wet(F.Kin[F.Active].Pos,-85))
        {
            F.Interact();
            if (!TestEqual(TEXT("Drinking restores water"),F.Water,100.f)) return false;
            ++Drinks;
        }

        if (F.Ended || F.Living()!=3 || F.Food<=0 || F.Water<=0 || !FMath::IsFinite(F.Food+F.Water+F.Breath)
            || !(F.Tide>=0 && F.Tide<=1) || F.Kin[F.Active].Pos.ContainsNaN())
        {
            AddError(FString::Printf(TEXT("Unstable shore state at %.3fs, food %.2f, water %.2f, living %d"),
                F.Time,F.Food,F.Water,F.Living()));
            return false;
        }
        if ((Frame+1)%Hz==0)
        {
            // No camera actor is required for the two gameplay obstruction
            // sweeps. A clear ray must preserve both ends of the zoom range.
            const FVector Target=F.Kin[F.Active].Pos+FVector(0,0,70);
            const float Zoom=((Frame+1)/Hz)%2 ? 210.f : 745.f;
            const FVector Eye=Target-FRotator(-13,180,0).Vector()*Zoom;
            const FVector Cleared=FNurserySites::Camera(Target,BasinScenery::Camera(Target,Eye),0,0);
            if (!Cleared.Equals(Eye,.001))
            {
                AddError(FString::Printf(TEXT("Open-water camera drift at %.2fs"),F.Time));
                return false;
            }
        }
        if (Frame+1==Frames/2)
        {
            FChronicle Reload;
            FLineage Kin;
            if (!TestTrue(TEXT("Write the mid-rise checkpoint"),Story.Save(F,Slot)) ||
                !TestTrue(TEXT("Restore it into fresh state"),Reload.Load(Kin,Slot))) return false;
            if (!TestTrue(TEXT("The second half resumes on the same tide with the same family"),
                Kin.Time==900 && Kin.Tide==F.Tide && Kin.Tide>.9f && Reload.Floods==7 &&
                Kin.Generation==2 && Kin.Ranks[1]==1 && Reload.Arts[0]==1 && Reload.Tree.Count()==2 &&
                Kin.Food==F.Food && Kin.Water==F.Water && Kin.Kin[0].Pos==F.Kin[0].Pos &&
                Reload.Stock==Story.Stock && Reload.LostStock==Story.LostStock)) return false;
            Story=MoveTemp(Reload);
            F=MoveTemp(Kin);
        }
    }

    TestTrue(TEXT("Thirty minutes cover fifteen major crests"),F.Time==1800 && Story.Floods==15);
    TestTrue(TEXT("Feeding and drinking sustained both generations"),
        Harvested==45 && Drinks>=20 && F.Generation==2 && F.Mature());
    TestTrue(TEXT("Only flood losses reduce stores"),
        Story.LostStock>0 && Story.LostStock+Story.Stock==Harvested);

    // Trigger starvation through the normal survival step after the timed run.
    F.Food=0;
    for (auto& Member:F.Kin) Member.Health=.1f;
    Simulate(FVector::ZeroVector);
    if (!TestTrue(TEXT("The last cohort becomes extinct"),
        F.Ended && F.Living()==0 && F.DeathCause[0]==2 && F.DeathCause[1]==2 && F.DeathCause[2]==2))
        return false;
    TArray<uint8> Past,Continued;
    {
        FMemoryWriter Writer(Past);
        Story.Tree.Pack(Writer);
        if (!TestFalse(TEXT("The extinct family serializes"),Writer.IsError())) return false;
    }
    Story.NewKin(F);
    for (int I=0;I<Hz;++I) Simulate(FVector::ZeroVector);
    TestTrue(TEXT("A new colony can play in the same world"),
        !F.Ended && F.Living()==3 && F.Time==1 && F.Generation==1 && Story.Colonies==2 &&
        Story.Page==EChapter::Shore && Story.Floods==15);
    {
        FMemoryWriter Writer(Continued);
        Story.Tree.Pack(Writer);
        if (!TestFalse(TEXT("The next branch serializes"),Writer.IsError())) return false;
    }
    // Only the count prefix may change in the existing portion of the tree.
    constexpr int32 Prefix=sizeof(int32);
    TestTrue(TEXT("Both historical cohorts survive continuation byte for byte"),
        Story.Tree.Count()==3 && Story.Tree.Selected()==2 && Story.Tree.Pinned()==1 &&
        Past.Num()>Prefix && Continued.Num()>Past.Num() &&
        FMemory::Memcmp(Past.GetData()+Prefix,Continued.GetData()+Prefix,Past.Num()-Prefix)==0);
    return true;
}
#endif
