#include "Chronicle.h"
#include "ReefFloor.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "Misc/AutomationTest.h"
#include "Misc/Guid.h"
#include "Misc/Paths.h"
#include "HAL/FileManager.h"
#include "Serialization/MemoryReader.h"
#include "Serialization/MemoryWriter.h"
#include <limits>

namespace
{
constexpr auto DiveFlags=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefRoutes,"Tidekin.Sim.ReefRoutes",DiveFlags)
bool FTidekinReefRoutes::RunTest(const FString&)
{
    const FLineage F;
    int Routes=0;
    float Longest=0;
    for (int Rate:{15,30,60,120})
    for (int First=0;First<3;++First)
    for (int Second=0;Second<3;++Second) if (First!=Second)
    {
        FReefLog Log;
        FReefDive D;
        D.Start(Log);
        for (int Site:{First,Second,3-First-Second,3})
        {
            for (int I=0;I<3 && D.Target!=Site;++I) D.Cycle();
            int Steps=0;
            while (D.Moving() && (Site==3 || !(D.Visited&(1<<Site))) && Steps++<Rate*40)
            {
                const FVector To=D.Garden(Site)-D.Pos;
                D.Sonar();
                const bool Near=D.Near()>=0;
                FVector Move=Near ? FVector::ZeroVector : FVector::ForwardVector;
                if (!Near && To.Size2D()<160) Move=FVector(0,0,FMath::Sign(To.Z));
                D.Step(1.f/Rate,Move,To.Size()>920,Near,F,Log);
            }
            if ((Site!=3 && !(D.Visited&(1<<Site))) || D.Mode==FReefDive::Lost)
            {
                AddError(FString::Printf(TEXT("Order %d %d at %d Hz stopped at site %d, air %.1f, distance %.1f, z %.1f"),
                    First,Second,Rate,Site,D.Air,FVector::Dist(D.Pos,D.Garden(Site)),D.Pos.Z));
                return false;
            }
        }
        if (!TestTrue(TEXT("All routes race home"),D.Mode==FReefDive::Safe && Log.Beds==7 && D.Record &&
            Log.Valid() && D.Travel==Log.Best && D.Surge<32.f)) return false;
        Longest=FMath::Max(Longest,D.Travel);
        ++Routes;
    }
    AddInfo(FString::Printf(TEXT("Completed %d reef routes, longest %.2f s"),Routes,Longest));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefSafety,"Tidekin.Sim.ReefSafety",DiveFlags)
bool FTidekinReefSafety::RunTest(const FString&)
{
    FReefLog Log;
    FReefDive D;
    FLineage F;
    D.Start(Log,true);
    TestTrue(TEXT("Free swim locked until successful return"),D.Mode==FReefDive::Search);
    D.Pos=D.Garden(2);
    for (int I=0;I<32;++I) D.Step(.05f,FVector::ZeroVector,false,true,F,Log);
    TestTrue(TEXT("Restoring a different garden retains its specific reward"),Log.Beds==4 && D.Visited==4 && D.Grow>0 && D.Grow<1);
    D.Paused=true;
    const auto P=D.Pos;
    const float Old=D.Air;
    D.Step(.05f,FVector::UpVector,true,false,F,Log);
    TestTrue(TEXT("Pause freezes breath and movement"),D.Pos==P && D.Air==Old);
    D.Paused=false;
    D.Air=30;
    for (int I=0;I<130;++I) D.Step(.05f,FVector::UpVector,true,false,F,Log);
    TestTrue(TEXT("Surface refills the lungs"),D.Air==100 && D.Pos.Z==D.Surface);
    for (int I=0;I<1500 && D.Moving();++I) D.Step(.05f,-FVector::UpVector,false,false,F,Log);
    TestTrue(TEXT("Failure only loses the run"),D.Mode==FReefDive::Lost && !D.Washed && Log.Beds==4 && !Log.Best);
    D.Start(Log);
    TestTrue(TEXT("Fresh attempt keeps growth and resets markers"),D.Visited==0 && D.Grow==1 && D.Air==100);
    D.Mode=FReefDive::Escape; D.Target=3; D.Surge=3.5f;
    FReefDive Low=D;
    Low.Pos.Z=D.Bottom(Low.Pos);
    D.Pos.Z=1900;
    for (int I=0;I<9;++I)
    {
        D.Step(.05f,FVector::ZeroVector,false,false,F,Log);
        Low.Step(.05f,FVector::ZeroVector,false,false,F,Log);
    }
    TestTrue(TEXT("Terrain shelters a low swimmer"),Low.Speed.X<D.Speed.X*.3);
    D.Surge=31.99f;
    D.Step(.05f,FVector::ZeroVector,false,false,F,Log);
    TestTrue(TEXT("A surge timeout cannot grant a record"),D.Mode==FReefDive::Lost && D.Washed && !Log.Best);
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefLens,"Tidekin.Sim.ReefLens",DiveFlags)
bool FTidekinReefLens::RunTest(const FString&)
{
    FReefDive D;
    FRandomStream RNG(2711);
    double Shortest=600,Margin=500;
    for (int I=0;I<4800;++I)
    {
        D.Pos=FRotator(0,RNG.FRandRange(-180,180),0).Vector()*RNG.FRandRange(800,5000);
        D.Pos.Z=I%4==0 ? D.Surface : D.Bottom(D.Pos)+RNG.FRandRange(0,128);
        D.Tilt=RNG.FRandRange(-51,15);
        D.ViewYaw=RNG.FRandRange(-180,180);
        D.Reveal=RNG.FRand();
        D.CameraArm=490;
        const auto Lens=D.Lens(.033f);
        Shortest=FMath::Min(Shortest,FVector::Dist(Lens,D.Pos));
        Margin=FMath::Min(Margin,Lens.Z-FReefFloor::Top(Lens));
        if (Lens.Z>2550 || Lens.Z<FReefFloor::Top(Lens)+30 || FVector::Dist(Lens,D.Pos)<205)
        {
            AddError(FString::Printf(TEXT("Camera at %s from %s, shortest %.1f, margin %.1f"),*Lens.ToString(),*D.Pos.ToString(),Shortest,Margin));
            return false;
        }
    }
    AddInfo(FString::Printf(TEXT("4800 reef camera samples, shortest %.1f cm, clearance %.1f cm"),Shortest,Margin));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinReefArchive,"Tidekin.Sim.ReefArchive",DiveFlags)
bool FTidekinReefArchive::RunTest(const FString&)
{
    FChronicle S,Loaded;
    FLineage F,G;
    S.ApplyOrigin(F,1);
    const FString Slot=TEXT("ReefTest_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    S.Reef.Beds=5;
    TestTrue(TEXT("Partial save is unambiguous"),!S.Reef.Return(36) && S.Save(F,Slot) && Loaded.Load(G,Slot) &&
        Loaded.Reef.Beds==5 && Loaded.Reef.Count()==2 && Loaded.Reef.Best==0);
    S.Reef.Beds=7;
    TestTrue(TEXT("Successful return retains fastest time"),S.Reef.Return(42.5f) && !S.Reef.Return(45) &&
        S.Reef.Return(39) && S.Save(F,Slot) && Loaded.Load(G,Slot) && Loaded.Reef.Best==39);
    Loaded.NewKin(G);
    TestTrue(TEXT("New kin inherit growth"),Loaded.Reef.Count()==3 && Loaded.Reef.Best==39);
    for (FReefLog Bad:{FReefLog{-1,0},FReefLog{8,0},FReefLog{5,29},FReefLog{7,1},FReefLog{7,std::numeric_limits<float>::infinity()}})
    {
        TArray<uint8> Bytes;
        FMemoryWriter Out(Bytes);
        Out<<Bad.Beds<<Bad.Best;
        FMemoryReader In(Bytes);
        FReefLog Copy;
        Copy.Pack(In);
        S.Reef=Bad;
        TestTrue(TEXT("Invalid underwater records cannot replace a valid coast"),In.IsError() && !S.Save(F,Slot));
    }
    TestTrue(TEXT("Valid save remains intact"),Loaded.Load(G,Slot) && Loaded.Reef.Best==39);
    for (const FString& File:{Path,Path+TEXT(".bak"),Path+TEXT(".tmp")}) IFileManager::Get().Delete(*File);
    return true;
}
#endif
