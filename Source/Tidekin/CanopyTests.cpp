#include "Chronicle.h"
#include "CanopyTrail.h"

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
constexpr auto CanopyChecks=EAutomationTestFlags::EditorContext | EAutomationTestFlags::ClientContext |
    EAutomationTestFlags::CommandletContext | EAutomationTestFlags::ProductFilter;
}
IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCanopyRoutes,"Tidekin.Sim.CanopyRoutes",CanopyChecks)
bool FTidekinCanopyRoutes::RunTest(const FString&)
{
    using C=FCanopyTrail;
    int Finished=0,Landings=0;
    float Longest=0;
    for (int Rate:{15,30,60,120})
    for (int Mask=0;Mask<32;++Mask)
    {
        const float Dt=1.f/Rate;
        FLineage F;
        if (Mask%3==0) for (int& Rank:F.Ranks) Rank=3;
        FCanopyRecord Log;
        C T; T.Start(Log);
        for (int I=1;I<=C::Goal;++I)
        {
            const int Alt=C::Fork(I);
            const bool Gold=Alt>=0 && (Mask&(1<<(Alt-13)));
            if (Gold) T.Choose();
            if (T.Target!=(Gold ? Alt : I)) {AddError(TEXT("Incorrect fork")); return false;}
            while (T.Charge+Dt*.5f/T.CycleTime()<T.Optimum(F) && T.Hold<1.5f)
                T.Step(Dt,FVector::ZeroVector,true,false,F,Log);
            T.Step(Dt,FVector::ZeroVector,false,false,F,Log);
            while (T.State==C::Aloft)
            {
                const FVector Forward=(C::Pad(T.Target)-T.From).GetSafeNormal2D();
                const FVector Error=C::Pad(T.Target)-T.Mark-T.Steer;
                const double Side=Error.Dot(FVector(-Forward.Y,Forward.X,0));
                T.Step(Dt,FVector(0,FMath::Abs(Side)>11 ? FMath::Sign(Side) : 0.,0),false,false,F,Log);
                if (C::Obstructed(T.Pos,-.1))
                {
                    AddError(FString::Printf(TEXT("Trajectory inside a trunk at %s"),*T.Pos.ToString()));
                    return false;
                }
            }
            if (T.Current!=(Gold ? Alt : I) || T.Faults || T.Pos.Z!=C::Pad(T.Current).Z)
            {
                AddError(FString::Printf(TEXT("Route %d at %d Hz missed level %d. Offset %.1f"),Mask,Rate,I,
                    FVector::Dist2D(T.Mark+T.Steer,C::Pad(T.Target))));
                return false;
            }
            ++Landings;
            for (int J=0;J<Rate/3;++J) T.Step(Dt,FVector::ZeroVector,false,false,F,Log);
        }
        if (!TestTrue(TEXT("Call needed at the nest"),T.State==C::Nest && Log.Best==0)) return false;
        T.Step(Dt,FVector::ZeroVector,false,true,F,Log);
        if (!TestTrue(TEXT("Finished all twelve jumps with the chosen seed record"),T.State==C::Home &&
            T.NewBest && Log.Best==T.Timer && Log.Seeds==Mask && Log.Valid() && Log.Clean>=6)) return false;
        Longest=FMath::Max(Longest,T.Timer); ++Finished;
    }
    AddInfo(FString::Printf(TEXT("Cloudroot %d paths, %d safe landings, longest %.2f s"),Finished,Landings,Longest));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCanopyControl,"Tidekin.Sim.CanopyControl",CanopyChecks)
bool FTidekinCanopyControl::RunTest(const FString&)
{
    FCanopyTrail T;
    FCanopyRecord Book;
    FLineage F;
    T.Start(Book);
    for (int I=0;I<60;++I) T.Step(.05f,FVector::ForwardVector,false,false,F,Book);
    TestTrue(TEXT("Walking stops on a secure rim"),T.Pos.X-T.Pad(0).X<=T.Radius(0)-164.9 && T.Pos.X-T.Pad(0).X>200);
    T.Choose();
    T.Step(.05f,FVector::ZeroVector,true,false,F,Book);
    const FVector Start=T.Pos;
    T.Step(.05f,FVector::ZeroVector,false,false,F,Book);
    T.Paused=true;
    const float Before=T.Timer;
    T.Step(.05f,FVector::ForwardVector,false,false,F,Book);
    TestTrue(TEXT("Pause freezes airborne animal"),T.Pos==Start && Before==T.Timer);
    T.Paused=false;
    double LastStep=0.;
    for (int J=0;J<260;++J)
    {
        const FVector Prior=T.Pos;
        const bool OnVine=T.State==T.Recover;
        T.Step(.0125f,FVector::ZeroVector,false,false,F,Book);
        if (OnVine && T.State==T.Ready) LastStep=FVector::Distance(Prior,T.Pos);
    }
    TestTrue(TEXT("Smooth handoff from the vine to the ground"),LastStep>0 && LastStep<9.);
    TestTrue(TEXT("An early release returns to takeoff with no seed"),T.Faults==1 && T.Current==0 &&
        T.State==T.Ready && Book.Seeds==0 && !Book.Best && Start.Equals(T.Pos,.01));
    // Jump from the closest walkable point toward the far side of each
    // landing disk. Include an overshoot and follow the vine all the way back.
    double Clearance=1e6;
    int Edges=0;
    for (int A=0;A<T.Count;++A)
    for (int B=1;B<T.Count;++B)
    {
        if (T.Level(B)!=T.Level(A)+1) continue;
        ++Edges;
        const FVector Axis=(T.Pad(B)-T.Pad(A)).GetSafeNormal2D();
        for (int Rate:{15,60,120})
        for (bool Fail:{false,true})
        {
            FCanopyTrail Leap;
            FCanopyRecord Local;
            Leap.Start(Local);
            Leap.Current=A; Leap.Target=B; Leap.State=Leap.Aloft;
            Leap.From=Leap.Pos=T.Pad(A)+Axis*(T.Radius(A)-165.);
            Leap.Arc=0;
            Leap.Duration=float(FMath::Sqrt(8.*(285.+Leap.Gap()*.097)/2600.));
            Leap.Mark=T.Pad(B)+Axis*(Leap.SafeRadius()+(Fail ? 1. : -1.));
            for (int Tick=0;Tick<3*Rate && (Leap.State==Leap.Aloft || Leap.State==Leap.Recover);++Tick)
            {
                Leap.Step(1.f/Rate,FVector::ZeroVector,false,false,F,Local);
                if (Leap.Pos.Z<T.Pad(B).Z)
                    Clearance=FMath::Min(Clearance,FVector::Dist2D(Leap.Pos,T.Pad(B))-T.Radius(B));
            }
            if (Leap.Current!=(Fail ? A : B) || Leap.Faults!=int(Fail) || Clearance<165.)
            {
                AddError(FString::Printf(TEXT("Unsafe edge %d to %d, clearance %.2f cm"),A,B,Clearance));
                return false;
            }
        }
    }
    AddInfo(FString::Printf(TEXT("Cloudroot %d rim approaches, minimum lateral clearance %.2f cm"),Edges,Clearance));
    int Views=0; double Nearest=1e6;
    for (int I=0;I<T.Count;++I)
    for (int Yaw=-180;Yaw<180;Yaw+=6)
    for (int Pitch:{-42,-16,-7})
    {
        T.Current=I; T.Target=FMath::Min(T.Goal,T.Level(I)+1);
        T.Pos=T.Pad(I)+FRotator(0,Yaw+75,0).Vector()*(T.Radius(I)-165.);
        T.View=Yaw; T.Pitch=Pitch;
        T.CameraArm=595;
        const FVector Lens=T.Camera(0,false);
        Nearest=FMath::Min(Nearest,FVector::Dist(T.Pos,Lens));
        if (T.Obstructed(Lens,30.) || Nearest<264.)
        {
            AddError(FString::Printf(TEXT("Crown %d obstructed view at yaw %d"),I,Yaw));
            return false;
        }
        ++Views;
    }
    AddInfo(FString::Printf(TEXT("Cloudroot %d camera sweeps, minimum boom %.2f cm"),Views,Nearest));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinCanopyArchive,"Tidekin.Sim.CanopyArchive",CanopyChecks)
bool FTidekinCanopyArchive::RunTest(const FString&)
{
    FChronicle S,L;
    FLineage F,G;
    S.ApplyOrigin(F,2);
    S.Reef.Beds=7;
    S.Herd.Crest=2;
    const FString Slot=TEXT("CloudTest_")+FGuid::NewGuid().ToString(EGuidFormats::Digits);
    const FString Path=FPaths::ProjectSavedDir()/TEXT("SaveGames")/(Slot+TEXT(".sav"));
    S.Canopy.Seeds=26;
    TestTrue(TEXT("Distinct seed history coexists with crest and reef"),S.Save(F,Slot) && L.Load(G,Slot) &&
        L.Canopy.Seeds==26 && L.Canopy.Stage()==2 && L.Reef.Count()==3 && L.Herd.Crest==2);
    S.Canopy.Seeds=31;
    TestTrue(TEXT("Record time and best aim are independent"),S.Canopy.Arrive(49,8) && !S.Canopy.Arrive(50,11) &&
        S.Canopy.Best==49 && S.Canopy.Clean==11 && S.Save(F,Slot) && L.Load(G,Slot));
    L.NewKin(G);
    TestTrue(TEXT("Adaptations survive succession"),L.Canopy.Stage()==3 && L.Canopy.Clean==11);
    for (FCanopyRecord Invalid:{FCanopyRecord{-1,0,0},FCanopyRecord{32,28,7},FCanopyRecord{0,0,2},
        FCanopyRecord{1,3,0},FCanopyRecord{2,50,13},FCanopyRecord{0,std::numeric_limits<float>::infinity(),0}})
    {
        S.Canopy=Invalid;
        TestTrue(TEXT("Reject invalid history before replacing a good record"),!S.Save(F,Slot));
    }
    TestTrue(TEXT("Previous record is intact"),L.Load(G,Slot) && L.Canopy.Seeds==31 && L.Canopy.Best==49);
    for (const FString& File:{Path,Path+TEXT(".bak"),Path+TEXT(".tmp")}) IFileManager::Get().Delete(*File);
    FLineage A,B;
    B.CanopyStage=3;
    TestTrue(TEXT("Dodge consumes less and recovers sooner"),A.Evade(FVector::ForwardVector) && B.Evade(FVector::ForwardVector) &&
        FMath::IsNearlyEqual(A.DodgeRest-B.DodgeRest,.18f) && B.Breath-A.Breath==4);
    return true;
}
#endif
