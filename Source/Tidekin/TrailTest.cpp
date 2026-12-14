#include "BasinMode.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "Misc/CommandLine.h"

// Run with -TidekinJourney -TidekinTrail in a fresh process. Use the normal
// shore entry, trail selector, movement and interactions without writing a save.
void ABasinMode::TrailTest(APlayerController& PC,float Dt)
{
    static TArray<FKey> Held;
    static int Visits=0;
    static bool Sprint=true;
    static const bool Extended=FParse::Param(FCommandLine::Get(),TEXT("TidekinRange"));
    static constexpr int Order[]={3,5,4,6};
    const int Count=Extended ? 4 : 2;
    auto Site=[&](int I){ return Extended ? Order[I] : 3+I; };
    static float Timer=0;
    Timer+=Dt;
    if (Timer<.085f) return;
    Timer=0;

    const auto& F=Family;
    const FVector Pos=F.Kin[F.Active].Pos;
    const int Stop=Site(Visits);
    if (Stop>=5 && (F.RidgeLore&(1<<(Stop-5))) && FVector::Dist2D(F.Destination(Stop),Pos)<320)
    {
        UE_LOG(LogTemp,Display,TEXT("TidekinTrail learned at %s at %.2fs, %s, %d kin, wet %d"),
            F.RegionName(Stop),Clock,*Pos.ToString(),F.Living(),int(F.Wet(Pos)));
        ++Visits;
    }
    else if (Stop<5 && (F.Patterns&(1<<(Stop-3))) && F.NearBloom(245)==Stop &&
        F.BloomRest[Stop-3]>37 && F.Water>98 && F.Breath>98)
    {
        UE_LOG(LogTemp,Display,TEXT("TidekinTrail studied %s and shared nectar at %.2fs, %s, %d kin"),
            F.RegionName(Stop),Clock,*Pos.ToString(),F.Living());
        ++Visits;
    }
    const bool Success=Visits==Count && F.Patterns==3 && !F.Trail && !F.Ended && (!Extended || (F.RidgeLore==3 && F.Wet(Pos)));
    const bool Finished=Visits==Count || Clock>(Extended ? 215 : 155) || F.Ended;
    TArray<FKey> Next;
    auto Press=[&](FKey Key) { if (!Held.Contains(Key)) Next.Add(Key); };
    if (!Finished && Story.Page==EChapter::Title && Clock>1.2f)
        Press(EKeys::Two);
    else if (!Finished && Story.Page==EChapter::Shore)
    {
        const int Zone=Site(Visits);
        const FVector Delta=F.Destination(Zone)-Pos;
        const double Range=Delta.Size2D();
        const bool Studied=Zone>=5 ? (F.RidgeLore&(1<<(Zone-5)))!=0 : (F.Patterns&(1<<(Zone-3)))!=0;
        if (!Studied && F.Trail!=Zone) Press(EKeys::T);
        else if (!Studied && Range<(Zone>=5?200:520)) Press(EKeys::Q);
        else if ((Studied && Range<210) || (F.Water<70 && F.Wet(Pos)) || F.Nearby()>=0) Press(EKeys::E);

        if (Range>=(Zone>=5 ? 170 : 210))
        {
            if (F.Breath<22) Sprint=false;
            else if (F.Breath>92) Sprint=true;
            if (Sprint && Range>680) Next.Add(EKeys::LeftShift);
            if (FMath::Abs(Delta.X)>80) Next.Add(Delta.X>0 ? EKeys::W : EKeys::S);
            if (FMath::Abs(Delta.Y)>80) Next.Add(Delta.Y>0 ? EKeys::D : EKeys::A);
        }
    }
    auto Key=[&](FKey Button,bool Down)
    {
        PC.InputKey(FInputKeyEventArgs(nullptr,FInputDeviceId::CreateFromInternalId(0),Button,
            Down ? IE_Pressed : IE_Released,Down ? 1.f : 0.f,false,FPlatformTime::Cycles64()));
    };
    for (FKey Button:Held) if (!Next.Contains(Button)) Key(Button,false);
    for (FKey Button:Next) if (!Held.Contains(Button)) Key(Button,true);
    Held=MoveTemp(Next);
    if (Finished)
    {
        UE_LOG(LogTemp,Display,TEXT("TidekinTrail result: %s at %.2fs, %s, samples %d, patterns %d, meals %d"),
            Success ? TEXT("PASSED") : TEXT("FAILED"),Clock,*Pos.ToString(),Visits,F.Patterns,F.Meals);
        FPlatformMisc::RequestExitWithStatus(false,Success ? 0 : 1);
    }
}
#endif
