#include "BasinMode.h"
#if WITH_DEV_AUTOMATION_TESTS
#include "GameFramework/PlayerController.h"
#include "InputKeyEventArgs.h"
#include "Misc/CommandLine.h"

// A no-save, real-time campaign playthrough. Only inputs are simulated.
// All travel, growth, research, population changes and project costs run normally.
void ABasinMode::Journey(APlayerController& PC,float Dt)
{
    static TArray<FKey> Held;
    static TArray<float> Frames;
    static float Timer=0;
    static int Previous=-1,LastLevel=-1;
    static bool Victory=false,Studio=false,Convened=false;
    static bool Asked=false, Shared=false, Rallied=false, Reached=false;
    static float AskedAt=0;
    static const bool TestTrials=FParse::Param(FCommandLine::Get(),TEXT("TidekinTrials"));
    static bool Compared=false,Empowered=false;
    static float ShoreAt=0;
    static FVector Departure=FVector::ZeroVector;
    static bool Restored=true;
    static const bool Alternate=FParse::Param(FCommandLine::Get(),TEXT("TidekinAlternate"));
    const int Zone=Alternate ? 4 : 3;
    const int RouteBit=1<<(Zone-3);
    static bool Studied=false,BackAtPond=false,SprintTrail=true;
    if (Story.Page==EChapter::Shore && !Family.Draft)
        Frames.Add(GetWorld()->GetDeltaSeconds()*1000);
    Timer+=Dt;
    if (Timer<.085f) return;
    Timer=0;
    TArray<FKey> Next;
    auto Press=[&](FKey Key) { if (!Held.Contains(Key)) Next.Add(Key); };
    auto Steer=[&](FVector2D D, bool Sprint)
    {
        if (D.X>.38) Next.Add(EKeys::D);
        if (D.X<-.38) Next.Add(EKeys::A);
        if (D.Y>.38) Next.Add(EKeys::S);
        if (D.Y<-.38) Next.Add(EKeys::W);
        if (Sprint) Next.Add(EKeys::LeftShift);
    };
    auto& S=Story;
    auto& F=Family;
    const FVector Pos=F.Kin[F.Active].Pos;
    // On land the camera can start facing either mountain. Use the same
    // camera-relative WASD directions as a player, including on the return leg.
    auto SteerLand=[&](FVector Delta,bool Running)
    {
        const FVector Local=FRotator(0,ViewYaw,0).UnrotateVector(Delta.GetSafeNormal2D());
        Steer(FVector2D(Local.Y,-Local.X),Running);
    };
    auto FollowTrail=[&](FVector Delta)
    {
        if (F.Breath<22) SprintTrail=false;
        else if (F.Breath>92) SprintTrail=true;
        // Hold the center of each arch even when the destination is far away.
        const FVector Direction(FMath::Abs(Delta.X)>75 ? FMath::Sign(Delta.X) : 0.,
            FMath::Abs(Delta.Y)>75 ? FMath::Sign(Delta.Y) : 0.,0.);
        SteerLand(Direction,SprintTrail && Delta.Size2D()>680);
    };
    static float NextTrace=0;
    if (Clock>NextTrace && S.Page==EChapter::Shore)
    {
        NextTrace=Clock+1;
        if (S.Run.Active() || !S.Level)
            UE_LOG(LogTemp,Display,TEXT("Trail %.1fs gen %d, meals %d, kin %d, stamina %.0f, patterns %d, trek %d %.1f/%.1fs, warned %d"),
                Clock,F.Generation,F.Meals,F.Living(),F.Breath,F.Patterns,S.Run.Zone,S.Run.Elapsed,S.Run.Limit,S.Run.Warned);
        UE_LOG(LogTemp,Display,TEXT("Bot check %.1fs [%s] V%.1f Bank %d Findings %d, mask %d, held %s, food %d, yaw %.1f"),Clock,*Pos.ToString(),F.Kin[F.Active].Pace,S.Sector(Pos),S.Findings,S.Known,Held.Num() ? *Held[0].ToString() : TEXT("-"),S.Stock,Yaw);
    }
    if (Previous!=int(S.Page) || LastLevel!=S.Level)
    {
        UE_LOG(LogTemp,Display,TEXT("Journey %.2fs | page %d, generation %d, tier %d, fruit %d, findings %d"),Clock,int(S.Page),F.Generation,S.Level,S.Stock,S.Findings);
        Previous=int(S.Page); LastLevel=S.Level;
    }
    if (Clock>360 || (F.Ended && !Trial.Active()) || (Victory && S.Page==EChapter::Shore))
    {
        UE_LOG(LogTemp,Display,TEXT("Journey new legacy %d crest, %d orchard, %d charts"),S.Style.Value[0],S.Council.Sites[0],S.Stars.Count());
        UE_LOG(LogTemp,Display,TEXT("Journey crossing %s, patterns %d, shelters %d, protected %d, best %.2fs"),
            F.RegionName(Zone),F.Patterns,S.Shelters,S.Protected,S.BestTime[Zone-3]);
        UE_LOG(LogTemp,Display,TEXT("Journey family asked %d, found %d, rallied %d, west climbed %d, calls back on shore %d"),
            int(Asked),int(Shared),int(Rallied),int(Reached),S.Rallies);
        UE_LOG(LogTemp,Display,TEXT("Journey trials %d, compared %d, shore restored %d"),S.Style.Trials,int(Compared),int(Restored));
        const FBodyPlan Body(F.Ranks);
        UE_LOG(LogTemp,Display,TEXT("Journey evolved %s, ranks %d, ability used %d"),Body.Name(),Body.Total,int(Empowered));
        const bool Success=Body.Full() && Body.Kind==(Alternate ? FBodyPlan::Stone : FBodyPlan::Wind) &&
            (Alternate || Empowered) && (!TestTrials || (S.Style.HasTideglass() && Compared && Restored)) && Victory && Asked && Shared && Rallied && Reached && S.Rallies>=1 && Studied && BackAtPond && (F.Patterns&RouteBit) && (S.Shelters&RouteBit) &&
            (S.Protected&1) && S.BestTime[Zone-3]>0 && S.BestTime[Zone-3]<S.SecondsToCrest() &&
            Studio && Convened && S.Style.Value[0]!=0 && S.Council.Sites[0]==1 && S.Stars.Complete() &&
            F.Generation>=4 && S.Won && S.Level==4 && S.Origin==(Alternate ? 1 : 2) &&
            Microbe.Meals==9 && S.Choice==(Alternate ? 1 : 2) && S.Tree.Count()==F.Generation &&
            (Alternate ? F.Ranks[3]==1 && F.Ranks[4]==1 && F.Ranks[5]==1 : F.Ranks[0]==1 && F.Ranks[1]==1 && F.Ranks[2]==1);
        UE_LOG(LogTemp,Display,TEXT("Journey origin %d, tradition %d, tree %d, speed %.0f, bite %.0f"),
            S.Origin,S.Choice,S.Tree.Count(),F.Speed(),F.BitePower());
        Frames.Sort();
        if (Frames.Num())
        {
            double Sum=0; for (float Ms:Frames) Sum+=Ms;
            int Width,Height; PC.GetViewportSize(Width,Height);
            UE_LOG(LogTemp,Display,TEXT("Journey output %dx%d, %d shore frames, mean %.1f fps, p95 %.2fms"),
                Width,Height,Frames.Num(),Frames.Num()*1000./Sum,Frames[int(.95*Frames.Num())]);
        }
        UE_LOG(LogTemp,Display,TEXT("Journey result %s at %.2fs"),Success ? TEXT("PASS") : TEXT("FAIL"),Clock);
        FPlatformMisc::RequestExitWithStatus(false,Success ? 0 : 1);
        return;
    }
    switch (S.Page)
    {
    case EChapter::Title: if (Clock>1.2f) Press(EKeys::One); break;
    case EChapter::Cell:
    {
        FVector2D Input; bool Sprint;
        Microbe.SwimTest(Input,Sprint);
        Steer(Input,Sprint);
        break;
    }
    case EChapter::Origin: Press(Alternate ? EKeys::One : EKeys::Two); break;
    case EChapter::Legacy:
        Press(S.Practice[0]>=2 ? EKeys::One : S.Practice[2]>=2 ? EKeys::Three : EKeys::Enter);
        break;
    case EChapter::Crossing: Press(Alternate ? EKeys::Two : EKeys::One); break;
    case EChapter::Homecoming: Victory=true; Press(EKeys::Enter); break;
    case EChapter::Forecast:
    case EChapter::Leap: Press(EKeys::Enter); break;
    case EChapter::Journal: Press(S.Level==1 ? (Alternate ? EKeys::One : EKeys::Two) : EKeys::Enter); break;
    case EChapter::Launch: break;
    case EChapter::Orbit: Press(EKeys::O); break;
    case EChapter::Flight:
        if (S.Stars.Complete()) Press(EKeys::P);
        else Next.Add(EKeys::E);
        break;
    case EChapter::Studio:
        if (!Studio) { Press(EKeys::Three); Studio=true; } else Press(EKeys::Enter);
        break;
    case EChapter::Council:
        if (!S.Council.Sites[0]) Press(EKeys::One);
        else { Convened=true; Press(EKeys::C); }
        break;
    case EChapter::Shore:
    {
        if (Trial.Active())
        {
            const int Course=Trial.Course(Trial.Trait);
            if (Trial.Finished)
            {
                if (!Course && Trial.Proposed) Press(EKeys::X);
                else
                {
                    if (!Course) Compared=Scores[0].Time>0 && Scores[1].Time>0 && Scores[1].Time<Scores[0].Time;
                    Press(EKeys::G);
                }
            }
            else if (!Course) SteerLand(Trial.Target(F)-Pos,true);
            else if (Course==1)
            {
                if (!Trial.Started) Next.Add(EKeys::W);
                else if (F.State[0].Windup>0 && F.State[0].Windup<.24f) Next.Add(EKeys::RightMouseButton);
            }
            else if (F.Nearby()==0 && Trial.Found) Press(EKeys::E);
            else
            {
                if (!Trial.Found) Press(EKeys::Q);
                SteerLand(Trial.Target(F)-Pos,true);
            }
            break;
        }
        if (S.Run.Active())
        {
            // Warn the west bank, then skirt the completed launchpad and
            // observatory on the way east. The western arch is directly open.
            if (S.RallyRest>0) Rallied=true;
            if (F.Power>0) Empowered=true;
            if (!Alternate && !Empowered && Rallied && (S.Run.Warned&1) && Pos.X>3800) Press(EKeys::X);
            if (!Rallied && S.Rallies && F.Breath<32) Press(EKeys::Z);
            if (Neighbors.ArrivedMask()&1) Reached=true;
            FVector Waypoint=F.Bloom(Zone);
            if (!(S.Run.Warned&1))
            {
                Waypoint=FNurserySites::Center(0);
                if (FVector::Dist2D(Pos,Waypoint)<440) Press(EKeys::Q);
            }
            else if (Zone==3 && Pos.X<3380)
                Waypoint=FVector(3700,-1150,0);
            else if (F.NearBloom(550)==Zone) { Press(EKeys::Q); break; }
            FollowTrail(Waypoint-Pos);
            break;
        }
        if (!Studio) { Press(EKeys::U); break; }
        if (!Asked)
        {
            AskedAt=Clock;
            Asked=true;
            Press(EKeys::Q);
            break;
        }
        if (!Shared && Clock-AskedAt<1.42f) break;
        if (S.Memories&FChronicle::Find) Shared=true;
        if (!Convened && S.Level>0) { Press(EKeys::C); break; }
        if (F.Draft)
        {
            if (TestTrials && F.Generation==1)
            {
                if (ShoreAt==0) { ShoreAt=F.Time; Departure=Pos; }
                Restored &= F.Time==ShoreAt && Pos.Equals(Departure,.01) && F.Mature() && F.Ranks[0]==0;
                if (!S.Style.HasTideglass())
                {
                    const int Trait=(S.Style.Trials&1)==0 ? 0 : (S.Style.Trials&2)==0 ? 3 : 6;
                    Press(PreviewTrait==Trait ? EKeys::X : EKeys::Down);
                    break;
                }
            }
            if (Alternate) Press(F.Generation==1 ? EKeys::Four : F.Generation==2 ? EKeys::Five : EKeys::Six);
            else Press(F.Generation==1 ? EKeys::One : F.Generation==2 ? EKeys::Two : EKeys::Three);
            break;
        }
        if (!S.Level && F.Generation==2 && !Studied)
        {
            const FVector Delta=F.Bloom(Zone)-Pos;
            const double Range=Delta.Size2D();
            if (!(F.Patterns&RouteBit) && Range<550) Press(EKeys::Q);
            else if (!(F.Patterns&RouteBit) && F.Trail!=Zone) Press(EKeys::T);
            else if (Range<210)
            {
                if (F.BloomRest[Zone-3]<=0) Press(EKeys::E);
                else
                {
                    Studied=true;
                    UE_LOG(LogTemp,Display,TEXT("Journey studied %s and shared nectar at %.2fs, meals %d, %d kin"),
                        F.RegionName(Zone),Clock,F.Meals,F.Living());
                }
            }
            else if ((F.Water<70 && F.Wet(Pos)) || (F.Meals<2 && F.Nearby()>=0)) Press(EKeys::E);
            if (Range>=210) FollowTrail(Delta);
            break;
        }
        if (Studied && !BackAtPond && (F.Generation>=3 || !F.Mature()))
        {
            if (Pos.Size2D()>1450)
            {
                if ((F.Water<70 && F.Wet(Pos)) || F.Nearby()>=0) Press(EKeys::E);
                FollowTrail(-Pos);
                break;
            }
            BackAtPond=true;
            UE_LOG(LogTemp,Display,TEXT("Journey returned to pond at %.2fs with %d kin"),Clock,F.Living());
        }
        if (!S.Level && F.Mature()) { Press(EKeys::G); break; }
        if ((S.Level==4 && F.Kin[2].Alive()) || (S.Level && S.Delivered && S.Stock>=S.NeedFood() && S.Findings>=S.NeedFindings()))
        { Press(EKeys::J); break; }
        FVector Goal=FVector::ZeroVector;
        double Best=1.e10;
        if (S.NeedsCargo())
        {
            Goal=S.WorkTarget(F);
            Best=FVector::Dist(Pos,Goal);
            if (Best<=(F.Carrying ? 230 : 185)) { Press(EKeys::B); break; }
        }
        else if (!S.Level || !F.Kin[2].Alive() || S.Stock<S.NeedFood())
        {
            if (F.Nearby()>=0) { Press(EKeys::E); break; }
            for (auto& Fruit:F.Plants)
            {
                double D=FVector::Dist(Pos,Fruit.Pos);
                if (Fruit.Cooldown<=0 && Fruit.Pos.Size()<1450 && D<Best) { Best=D; Goal=Fruit.Pos; }
            }
        }
        else
        {
            if (!F.Wet(Pos,-55) && !(S.Known&(1<<S.Sector(Pos)))) { Press(EKeys::Q); break; }
            for (int i=0;i<8;++i)
            {
                if (S.Known&(1<<i)) continue;
                FVector Site=FRotator(0,i*45,0).Vector()*(1100.+850.*F.Tide);
                double D=FVector::Dist(Pos,Site);
                if (D<Best) { Best=D; Goal=Site; }
            }
        }
        SteerLand(Goal-Pos,Best>500);
        break;
    }
    }
    auto Key=[&](FKey K,bool Down)
    {
        PC.InputKey(FInputKeyEventArgs(nullptr,FInputDeviceId::CreateFromInternalId(0),K,Down?IE_Pressed:IE_Released,Down?1.f:0.f,false,FPlatformTime::Cycles64()));
    };
    for (FKey Button:Held) if (!Next.Contains(Button)) Key(Button,false);
    for (FKey Button:Next) if (!Held.Contains(Button)) Key(Button,true);
    Held=MoveTemp(Next);
}
#endif

