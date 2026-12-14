#include "Heritage.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Chronicle.h"
#include "Misc/AutomationTest.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"

namespace
{
    constexpr EAutomationTestFlags HeritageFlags=EAutomationTestFlags::EditorContext
        | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
        | EAutomationTestFlags::ProductFilter;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHeritageTest,"Tidekin.Sim.Heritage",HeritageFlags)
bool FTidekinHeritageTest::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    FHeritage& Tree=S.Tree;
    Tree.Loss(2,1);
    Tree.Navigate(10,true);
    TestEqual(TEXT("Empty trees ignore navigation"),Tree.Selected(),INDEX_NONE);
    S.ApplyOrigin(F,2);
    Tree.Open(F,S);
    Tree.Open(F,S);
    if (!TestEqual(TEXT("One record per generation"),Tree.Count(),1)) return false;
    Tree.Loss(-1,1);
    Tree.Loss(3,2);
    Tree.Loss(0,0);
    Tree.Loss(1,4);
    TestTrue(TEXT("Invalid loss events have no effect"),Tree.Rows[0].Living==7);

    const uint16 FirstHeir=Tree.Rows[0].Name[2];
    F.Kin[2].Health=0;
    Tree.Loss(2,1);
    ++S.Brood;
    Tree.Open(F,S);
    TestTrue(TEXT("The fallen heir keeps its name"),Tree.Rows[0].Name[2]==FirstHeir);
    for (int32 I=0;I<2;++I)
    {
        F.Kin[0].Pos=F.Plants[I].Pos;
        F.Interact();
    }
    Tree.Open(F,S);
    const uint16 LaterHeir=Tree.Rows[0].Name[2];
    TestTrue(TEXT("A replacement hatchling has a new identity"),F.Kin[2].Alive() && LaterHeir!=FirstHeir);
    F.Kin[1].Health=0;
    Tree.Loss(1,3);
    Tree.Loss(1,3);
    F.Meals=3;
    F.Draft=true;
    S.Practice[1]=2;
    S.Trait=0;
    S.Advance(F,1);
    Tree.Open(F,S);
    if (!TestEqual(TEXT("Succession appends one generation"),Tree.Count(),2)) return false;
    TestTrue(TEXT("Adult and heir losses retain their different causes"),
        Tree.Rows[0].Lost[2][0]==1 && Tree.Rows[0].Lost[1][2]==1 && Tree.Rows[0].Living==5);
    TestTrue(TEXT("A mature heir becomes the next generation's parent"),
        Tree.Rows[0].Name[2]==LaterHeir && Tree.Rows[1].Name[0]==LaterHeir && Tree.Rows[0].Meals==3);
    TestTrue(TEXT("Teaching, mutation, year and actual measurements follow succession"),
        Tree.Rows[1].Lesson==1 && Tree.Rows[1].Skills[1]==1 && Tree.Rows[1].Change==0
        && Tree.Rows[1].Ranks[0]==1 && Tree.Rows[1].Year==S.Year && Tree.Rows[1].Region==F.Region(F.Kin[0].Pos)
        && Tree.Rows[1].Speed==F.Speed() && Tree.Rows[1].Sense==F.SenseRadius() && Tree.Rows[1].Hearing==F.Hearing());
    for (int32 I=0;I<3;++I)
    {
        F.Kin[I].Health=0;
        Tree.Loss(I,2);
    }
    F.Ended=true;
    S.NewKin(F);
    Tree.Open(F,S);
    if (!TestEqual(TEXT("Choosing another colony preserves the prior family"),Tree.Count(),3)) return false;
    TestTrue(TEXT("The extinct family retains all its losses"),
        !Tree.Rows[1].Living && Tree.Rows[1].Lost[0][1]==1 && Tree.Rows[1].Lost[1][1]==1 && Tree.Rows[1].Lost[2][1]==1);
    TestTrue(TEXT("A new branch starts with no lesson"),Tree.Rows[2].Family==2 && Tree.Rows[2].Generation==1
        && Tree.Rows[2].Lesson==INDEX_NONE && Tree.Rows[2].Living==7);
    TestTrue(TEXT("Comparison defaults to the previous generation"),Tree.Pinned()==1 && Tree.Selected()==2);
    Tree.Navigate(MIN_int32,true);
    Tree.Navigate(MAX_int32,false);
    TestTrue(TEXT("Navigation clamps and leaves the first entry pinned"),Tree.Pinned()==0 && Tree.Selected()==2);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHeritageNames,"Tidekin.Sim.HeritageNames",HeritageFlags)
bool FTidekinHeritageNames::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    FHeritage& Tree=S.Tree;
    TestTrue(TEXT("An empty tree has no member names"),Tree.MemberLabel(0).IsEmpty());
    S.ApplyOrigin(F,1);
    TestTrue(TEXT("The shore and tree share the same first heir"),Tree.MemberLabel(2)==TEXT("Pip") &&
        Tree.MemberLabel(2)==S.Hatchling(F));
    TestTrue(TEXT("Invalid slots have no labels"),Tree.MemberLabel(-1).IsEmpty() && Tree.MemberLabel(3).IsEmpty());
    const FString FirstPartner=Tree.MemberLabel(1);
    F.Draft=true; F.Meals=3; S.Trait=1; S.Practice[0]=2;
    S.Advance(F,0);
    if (!TestEqual(TEXT("Two generations recorded"),Tree.Count(),2)) return false;
    TestTrue(TEXT("Pip led the next generation and learned foraging"),
        Tree.MemberLabel(0)==TEXT("Pip") && Tree.MemberLabel(0)==Tree.Rows[0].Label(2) &&
        Tree.Rows[1].Lesson==0 && Tree.MemberLabel(2)==TEXT("Sela"));
    F.Kin[2].Health=0;
    Tree.Loss(2,1); ++S.Brood;
    Tree.Open(F,S);
    TestTrue(TEXT("The lost sibling remains named before the next hatch"),Tree.MemberLabel(2)==TEXT("Sela"));
    F.Kin[2].Health=100;
    Tree.Record(F,S);
    TestTrue(TEXT("Only the new hatchling changes name"),Tree.MemberLabel(2)==TEXT("Kiri") &&
        Tree.MemberLabel(2)==S.Hatchling(F) && Tree.MemberLabel(0)==TEXT("Pip"));
    F.Draft=true; F.Meals=3;
    S.Advance(F,-1);
    Tree.Navigate(-2,true);
    TestTrue(TEXT("Tab labels use the live family even when an ancestor is pinned"),
        Tree.MemberLabel(0)==TEXT("Kiri") && Tree.MemberLabel(2)==TEXT("Luma") &&
        Tree.Rows[0].Label(1)==FirstPartner && Tree.Rows[1].Label(2)==Tree.MemberLabel(0));
    TArray<uint8> Bytes;
    FMemoryWriter Writer(Bytes);
    Tree.Pack(Writer);
    FMemoryReader Reader(Bytes);
    FHeritage Copy;
    Copy.Pack(Reader);
    TestTrue(TEXT("Old fixed record size and promoted names survive reload"),
        !Reader.IsError() && Reader.AtEnd() && Bytes.Num()==4+67*Tree.Count() &&
        Copy.MemberLabel(0)==TEXT("Kiri") && Copy.MemberLabel(2)==S.Hatchling(F));
    S.NewKin(F);
    TestTrue(TEXT("A new family starts a distinct branch"),Tree.MemberLabel(2)==TEXT("Rill") &&
        Tree.MemberLabel(2)==S.Hatchling(F) && Tree.MemberLabel(0)!=TEXT("Luma"));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHeritageArchiveTest,"Tidekin.Sim.HeritageArchive",HeritageFlags)
bool FTidekinHeritageArchiveTest::RunTest(const FString&)
{
    FChronicle S;
    FLineage F;
    for (int32 I=1;I<=FHeritage::Capacity+7;++I)
    {
        S.Year=I*3;
        F.Generation=I;
        F.Coat=I%3;
        S.Tree.Record(F,S);
    }
    if (!TestEqual(TEXT("Entry count stays bounded"),S.Tree.Count(),FHeritage::Capacity)) return false;
    TestEqual(TEXT("Only the oldest records drop off"),S.Tree.Rows[0].Generation,8);
    S.Tree.Loss(1,3);
    TArray<uint8> Bytes;
    {
        FMemoryWriter Writer(Bytes);
        S.Tree.Pack(Writer);
        if (!TestFalse(TEXT("A full history serializes"),Writer.IsError())) return false;
    }
    FHeritage Copy;
    {
        FMemoryReader Reader(Bytes);
        Copy.Pack(Reader);
        if (!TestTrue(TEXT("A valid archive reads to the end"),!Reader.IsError() && Reader.AtEnd()
            && Copy.Count()==FHeritage::Capacity)) return false;
    }
    TestTrue(TEXT("Names, loss records and recent generation survive a round trip"),
        Copy.Rows[0].Name[2]==S.Tree.Rows[0].Name[2] && Copy.Rows.Last().Lost[1][2]==1
        && Copy.Rows.Last().Generation==F.Generation && Copy.Selected()==Copy.Count()-1);

    TArray<uint8> Coats;
    {
        FMemoryWriter Writer(Coats);
        S.Tree.PackCoats(Writer);
    }
    {
        FMemoryReader Reader(Coats);
        Copy.PackCoats(Reader);
        TestTrue(TEXT("Study coats and stride readouts persist across history rollover"),
            Reader.AtEnd() && !Reader.IsError() && Copy.Rows[0].Coat==2 && Copy.Rows[1].Coat==0 &&
            Copy.Rows[2].Coat==1 && Copy.Rows.Last().Coat==F.Coat &&
            Copy.Rows.Last().Speed==FMath::RoundToInt(F.Speed()));
    }
    Coats.Last()=3;
    {
        FMemoryReader Reader(Coats);
        Copy.PackCoats(Reader);
        TestTrue(TEXT("Invalid recorded patterns are rejected"),Reader.IsError());
    }

    // Read each bad payload into an existing history to test atomic failure.
    auto Rejected=[&](const TArray<uint8>& Bad)
    {
        FMemoryReader Reader(Bad);
        Copy.Pack(Reader);
        return Reader.IsError() && Copy.Count()==FHeritage::Capacity
            && Copy.Rows[0].Generation==8 && Copy.Rows.Last().Lost[1][2]==1;
    };
    for (int32 Count:{-1,FHeritage::Capacity+1,MAX_int32})
    {
        TArray<uint8> Bad;
        FMemoryWriter Writer(Bad);
        Writer<<Count;
        TestTrue(TEXT("An invalid count is rejected before allocation"),Rejected(Bad));
    }
    TArray<uint8> Truncated=Bytes;
    Truncated.Pop();
    TestTrue(TEXT("A truncated final row leaves the original history intact"),Rejected(Truncated));
    TArray<uint8> BadFamily=Bytes;
    {
        FMemoryWriter Writer(BadFamily);
        int32 InvalidFamily=0;
        Writer.Seek(sizeof(int32)); // Count precedes the first family ID.
        Writer<<InvalidFamily;
    }
    TestTrue(TEXT("An invalid family ID is rejected"),Rejected(BadFamily));
    TArray<uint8> BadName=Bytes;
    {
        FMemoryWriter Writer(BadName);
        uint16 InvalidId=256;
        Writer.Seek(4+12+4+8); // Count, family/generation/year, four flags, change/lesson.
        Writer<<InvalidId;
    }
    TestTrue(TEXT("Out-of-range names are still rejected"),Rejected(BadName));
    TArray<uint8> BadRank;
    FMemoryWriter Writer(BadRank);
    S.Tree.Rows.Last().Ranks[0]=4;
    S.Tree.Pack(Writer);
    TestTrue(TEXT("Impossible ranks fail both validation passes"),Writer.IsError() && Rejected(BadRank));
    return true;
}
#endif
