#include "BasinMode.h"

#include "Kismet/GameplayStatics.h"
#include "Sound/SoundAttenuation.h"
#include "Sound/SoundWave.h"
#include "Components/AudioComponent.h"

namespace
{
    // Look only at current hunters. A closer predator can be feeding or
    // retreating when a different one starts to pursue another family member.
    int32 CallingPredator(const FLineage& F,bool Bite)
    {
        int32 Best=INDEX_NONE;
        double Nearest=MAX_dbl;
        for (int32 I=0;I<F.Enemies;++I)
        {
            const auto& State=F.State[I];
            if (Bite ? State.Windup<=0 : !State.Hunting) continue;
            const double Gap=FVector::DistSquared(F.Enemy(I).Pos,F.Kin[F.Active].Pos);
            if (Bite && Best!=INDEX_NONE)
            {
                if (State.Windup<F.State[Best].Windup) continue;
                if (State.Windup>F.State[Best].Windup) Nearest=MAX_dbl;
            }
            if (Gap<Nearest) { Nearest=Gap; Best=I; }
        }
        return Best;
    }

    bool ShoreSource(const FLineage& F,FName Name,int32 Emitter,FVector& Source,float& PitchFactor)
    {
        if (F.Active<0 || F.Active>=3) return false;
        const FVector Lead=F.Kin[F.Active].Pos;
        if (Name==TEXT("Hatchling"))
        {
            Source=F.Kin[2].Pos+FVector(0,0,54*F.Scale(2));
            return true;
        }
        if (Name==TEXT("WestAnswer") || Name==TEXT("EastAnswer"))
        {
            Source=FNurserySites::Center(Name==TEXT("EastAnswer") ? 1 : 0)+FVector(0,0,85);
            return true;
        }
        if (Name==TEXT("WingRustle"))
        {
            const int Region=F.NearBloom(870);
            if (Region<0 || Emitter<0 || Emitter>=FVeilwings::Swarm) return false;
            Source=FVeilwings::Flight(Region,Emitter,F.Time);
            PitchFactor*=Region==3 ? 1.09f : .87f;
            return true;
        }
        if (Name==TEXT("Windray") && Emitter>=0 && Emitter<FWindrays::Flock)
        {
            Source=FWindrays::Flight(Emitter,F.Time);
            PitchFactor*=.92f+.075f*Emitter;
            return true;
        }
        if (Name==TEXT("Nectar"))
        {
            Source=Lead+FVector(0,0,49);
            return true;
        }
        if (Name==TEXT("SkimmerSong"))
        {
            const int32 Region=F.Region(Lead);
            const int32 Bird=FSkimmers::Nearest(F,F.Hearing());
            if (Bird<0) return false;
            PitchFactor*=Region==1 ? .72f : Region==2 ? 1.37f : 1.f;
            Source=FSkimmers::Position(Region,Bird,F.Time);
            return true;
        }
        if (Name==TEXT("Snarl") || Name==TEXT("Bite"))
        {
            if (Emitter<0 || Emitter>=F.Enemies)
                Emitter=CallingPredator(F,Name==TEXT("Bite"));
            if (Emitter==INDEX_NONE) return false;
            Source=F.Enemy(Emitter).Pos+FVector(0,0,65);
            return true;
        }
        if (Name==TEXT("Hurt") || Name==TEXT("Deflect"))
        {
            // Responding survives a switch of control if a family member dies.
            const int32 Hunter=F.Responding;
            if (Hunter<0 || Hunter>=F.Enemies) return false;
            Source=F.Enemy(Hunter).Pos+FVector(0,0,62);
            const int32 Victim=F.State[Hunter].Target;
            if (Victim>=0 && Victim<3)
            {
                const FVector Body=F.Kin[Victim].Pos+FVector(0,0,48*F.Scale(Victim));
                if (F.Response==EResponse::Hurt) Source=Body;
                else if (Name==TEXT("Deflect")) Source=(Source+Body)*.5;
            }
            return true;
        }
        if (Name==TEXT("Pad") || Name==TEXT("Wade") || Name==TEXT("Evade") || Name==TEXT("Weave"))
        {
            Source=Lead+FVector(0,0,9);
            return true;
        }
        if (Name==TEXT("Forage"))
        {
            const int32 Plant=F.Nearby();
            Source=(F.Plants.IsValidIndex(Plant) ? F.Plants[Plant].Pos : Lead)+FVector(0,0,36);
            return true;
        }
        return false;
    }
}

void ABasinMode::HabitatAudio(float Dt)
{
    const auto& F=Family;
    const FVector Lead=F.Kin[F.Active].Pos;
    const bool Title=Story.Page==EChapter::Title || Story.Page==EChapter::Cell || Story.Page==EChapter::Origin;
    const bool Sky=Story.Page==EChapter::Flight || Story.Page==EChapter::Orbit || Story.Page==EChapter::Homecoming;
    int Place=Sky ? 7 : Title ? 0 : F.Region(Lead);
    if (Place<3) Place=0;
    if (!Title && !Sky && AmbientRegion>=0 && AmbientRegion<7 && Place!=AmbientRegion)
    {
        const double Radius=Lead.Size2D();
        if (AmbientRegion==0 && Radius<9230) Place=0;
        else if ((AmbientRegion==3 || AmbientRegion==4) && Radius>8970 && Radius<13630 && (Place==0 || Place>=5 || FMath::Abs(Lead.X)<135))
            Place=AmbientRegion;
        else if (AmbientRegion>=5 && Radius>13370 && (Place<5 || FMath::Abs(Lead.X)<135)) Place=AmbientRegion;
    }
    if (Air.Active()) Place=5;
    if (Dive.Active()) Place=8;
    if (Climb.Active()) Place=9;
    if (Place!=AmbientRegion)
    {
        if (IsValid(Atmosphere)) Atmosphere->FadeOut(1.65f,0.f,EAudioFaderCurve::SCurve);
        AmbientRegion=Place;
        const FName Bed=Place==7 ? TEXT("StarSong") : (Place==6 || Place==8) ? TEXT("RiverRun") : Place==5 ? TEXT("FrostWind") :
            (Place==3 || Place==9) ? TEXT("DawnWind") : Place==4 ? TEXT("NightGrove") : TEXT("Marsh");
        USoundWave* Loop=Sounds.FindRef(Bed).Get();
        Atmosphere=Loop ? UGameplayStatics::CreateSound2D(this,Loop,.42f) : nullptr;
        if (Atmosphere)
        {
            if (Place==9) Atmosphere->SetPitchMultiplier(.83f);
            if (Place==8) Atmosphere->SetPitchMultiplier(.55f);
            Atmosphere->FadeIn(1.65f,1.f,0.f,EAudioFaderCurve::SCurve);
            UE_LOG(LogTemp,Display,TEXT("Habitat audio %s"),*Bed.ToString());
        }
    }

    if (Climb.Active() || Dive.Active() || Air.Active() || Story.Page!=EChapter::Shore || F.Draft || F.Ended || F.Paused) return;
    WingLock=FMath::Max(0.f,WingLock-Dt);
    if (Place==5 && WingLock<=0)
    {
        for (int I=0;I<FWindrays::Flock;++I)
        {
            if (FVector::Dist2D(Lead,FWindrays::Flight(I,F.Time))>730.) continue;
            Sound(TEXT("Windray"),.34f,I);
            WingLock=5.7f;
            break;
        }
    }
    const int Region=F.NearBloom(870);
    if (Region<0 || WingLock>0) return;
    double Gap=480.;
    int Nearest=INDEX_NONE;
    for (int i=0;i<FVeilwings::Swarm;++i)
    {
        const double D=FVector::Dist(FVeilwings::Flight(Region,i,F.Time),Lead+FVector(0,0,54));
        if (D<Gap) { Nearest=i; Gap=D; }
    }
    if (Nearest>=0)
    {
        const float Proximity=float(1.-Gap/480.);
        Sound(TEXT("WingRustle"),.09f+.28f*Proximity,Nearest);
        WingLock=1.8f+.65f*Nearest+.45f*FMath::Cos(F.Time*.83f);
    }
}

void ABasinMode::Sound(FName Name,float Volume,int32 Emitter)
{
    const auto* Cue=Sounds.Find(Name);
    if (!Cue || !Cue->Get()) return;
    float PitchFactor=(Name==TEXT("Bite") || Name==TEXT("Rainfall")) ?
        1.f : FMath::FRandRange(.94f,1.05f);
    FVector Source;
    // The cell scene reuses a snarl as feedback. Keep it, the menu sounds,
    // the family switch acknowledgement and the weather bed non-directional.
    if (Climb.Active() || Dive.Active() || Story.Page!=EChapter::Shore || !ShoreSource(Family,Name,Emitter,Source,PitchFactor))
    {
        UGameplayStatics::PlaySound2D(this,Cue->Get(),Volume,PitchFactor);
        return;
    }
    if (!ShoreAttenuation)
    {
        ShoreAttenuation=NewObject<USoundAttenuation>(this,NAME_None,RF_Transient);
        auto& Settings=ShoreAttenuation->Attenuation;
        Settings.bSpatialize=true;
        Settings.bAttenuate=true;
        Settings.bEnableOcclusion=false;
        Settings.bEnableReverbSend=false;
        Settings.DistanceAlgorithm=EAttenuationDistanceModel::Linear;
        Settings.AttenuationShape=EAttenuationShape::Sphere;
        // At the longest camera arm (7.45 m), footsteps stay close to full
        // level. Even a call at maximum evolved hearing (33.9 m) stays audible.
        Settings.AttenuationShapeExtents=FVector(775,0,0);
        Settings.FalloffDistance=4200.f;
    }
    UGameplayStatics::PlaySoundAtLocation(this,Cue->Get(),GroundMotion::Lift(Source),Volume,PitchFactor,0.f,ShoreAttenuation.Get());
}

void ABasinMode::RecordMemory(FChronicle::EMemory Kind)
{
    if (!Story.Remember(Family,Kind)) return;
    Sound(TEXT("KinBond"),.41f);
    SaveNow();
}

void ABasinMode::FamilyVoices(float Dt)
{
    if (AnswerDelay>0)
    {
        AnswerDelay-=Dt;
        if (AnswerDelay<=0 && Family.Kin[2].Alive() && !Family.Chasing)
        {
            Animals[2].Signal=Rig[0].Signal.Duration;
            Sound(TEXT("Hatchling"),.42f);
        }
    }
    if (PendingAlarms && Story.Run.Active())
    {
        AlarmDelay-=Dt;
        if (AlarmDelay<=0)
        {
            const int Side=PendingAlarms&1 ? 0 : 1;
            PendingAlarms&=~(1<<Side);
            Sound(Side ? TEXT("EastAnswer") : TEXT("WestAnswer"),.54f);
            AlarmDelay=1.14f;
        }
    }
}
