#include "BasinMode.h"
#include "CameraClearance.h"
#include "Terrain.h"
#include "Camera/CameraActor.h"
#include "Components/PoseableMeshComponent.h"
#include "GameFramework/PlayerController.h"
#include "GameFramework/PlayerInput.h"
#include "Misc/ConfigCacheIni.h"

void ABasinMode::CameraSettings(APlayerController& PC)
{
    auto Tap=[&](FKey K) { return PC.WasInputKeyJustPressed(K); };
    const int Change=Tap(EKeys::Right)-Tap(EKeys::Left);
    const int Widen=Tap(EKeys::Up)-Tap(EKeys::Down);
    const bool Invert=Tap(EKeys::I), Steady=Tap(EKeys::C);
    if (!Change && !Widen && !Invert && !Steady) return;
    Sensitivity=FMath::Clamp(Sensitivity+Change*.1f,.2f,2.5f);
    FieldOfView=FMath::Clamp(FieldOfView+Widen*5.f,58.f,98.f);
    if (Invert) InvertLook=!InvertLook;
    if (Steady) SteadyCamera=!SteadyCamera;
    if (Demo) return;
    GConfig->SetFloat(TEXT("Tidekin.Camera"),TEXT("Sensitivity"),Sensitivity,GGameUserSettingsIni);
    GConfig->SetBool(TEXT("Tidekin.Camera"),TEXT("InvertY"),InvertLook,GGameUserSettingsIni);
    GConfig->SetBool(TEXT("Tidekin.Camera"),TEXT("SteadyCamera"),SteadyCamera,GGameUserSettingsIni);
    GConfig->SetFloat(TEXT("Tidekin.Camera"),TEXT("FieldOfView"),FieldOfView,GGameUserSettingsIni);
    GConfig->Flush(false,GGameUserSettingsIni);
}

void ABasinMode::ResetCamera()
{
    GrovePath.Reset(Story.Grove);
    const FRunner& Leader=Family.Kin[Family.Active];
    Yaw=ViewYaw=Leader.Heading;
    Pitch=ViewPitch=-13.f;
    Distance=Arm=Boom=415;
    Target=GroundMotion::Lift(Leader.Pos)+FVector(0,0,70);
    GradePitch=LookOver=Obstruction=0.f;
    CameraMember=Family.Active;
    AnswerDelay=AlarmDelay=0;
    PendingAlarms=0;
    CameraBlend=0.f;
    Travel=FVector::ZeroVector;
    for (auto& A:Animals)
    {
        A.Acting=A.Signal=A.Soak=A.Still=A.Searching=0;
        A.Stance.Fresh=true;
    }
    for (auto& A:Grazers) A.Stance.Fresh=true;
}

void ABasinMode::CameraInput(APlayerController& PC, float Dt)
{
    auto Tap=[&](FKey K) { return PC.WasInputKeyJustPressed(K); };
    // Raw mouse counts already integrate motion across the frame.
    if (PC.PlayerInput)
    {
        const float X=PC.PlayerInput->GetRawKeyValue(EKeys::MouseX);
        const float Y=PC.PlayerInput->GetRawKeyValue(EKeys::MouseY);
        Yaw=FRotator::NormalizeAxis(Yaw+X*.14f*Sensitivity);
        Pitch=FMath::Clamp(Pitch+Y*(InvertLook ? -.115f : .115f)*Sensitivity,-69.f,5.f);
    }
    if (Tap(EKeys::R) || Tap(EKeys::MiddleMouseButton))
    {
        Yaw=Family.Kin[Family.Active].Heading;
        Pitch=-13.f;
    }
    Boom=FMath::Clamp(Boom+(Tap(EKeys::MouseScrollDown)-Tap(EKeys::MouseScrollUp))*55.f,210.f,745.f);
    const float Response=1.f-FMath::Exp(-(SteadyCamera ? 24.f : 30.f)*Dt);
    ViewYaw=FRotator::NormalizeAxis(ViewYaw+FMath::FindDeltaAngleDegrees(ViewYaw,Yaw)*Response);
    ViewPitch=FMath::Lerp(ViewPitch,Pitch,Response);
}

void ABasinMode::Track(float Dt)
{
    auto& F=Family;
    const FRunner& Lead=F.Kin[F.Active];
    const FBodyPlan Form(F.Ranks);
    const FShoreLens Lens{Town,Story.Level,Story.Nests[0],Story.Nests[1]};
    FShorePose Outlines[3];
    for (int I=0;I<3;++I)
    {
        const auto* Skin=Animals[I].Skin;
        if (Skin) Outlines[I].Capture(F.Kin[I],Rig[0],Skin->BoneSpaceTransforms,Skin->GetComponentTransform(),Fans[I]);
    }
    const float Crest=Story.Herd.Hidden ? 0.f : float(Story.Herd.Crest);
    const float Stage=Escort.Active() ? FMath::Max(Crest,Escort.Grade()) : Crest;
    const float LeadSize=F.Scale(F.Active);
    const float FanLift=16.f*FMath::SmoothStep(0.f,3.f,Stage*(F.Active==2 ? LeadSize : 1.f));
    FVector Aim=GroundMotion::Lift(Lead.Pos)+FVector(0,0,LeadSize*(70+FanLift+Form.BackHeight()+5*F.Ranks[1]+(Form.Full()?10:0)));
    // Leave headroom at close zoom. Cap the correction so the target
    // doesn't follow every ripple of a sail or every step of the gait.
    double Peak=Aim.Z;
    for (const auto& Point:Outlines[F.Active].Points) Peak=FMath::Max(Peak,Point.Position.Z+Point.Radius);
    Aim.Z+=FMath::Clamp(.35*(Peak-Aim.Z-17.*LeadSize),0.,8.*LeadSize);
    if (SteadyCamera)
    {
        // Start a switch gently, then restore the normal tracking rate. Sample
        // the ramp halfway through the frame for a similar arc at low FPS.
        constexpr float SwitchTime=.24f;
        if (CameraMember!=INDEX_NONE && CameraMember!=F.Active) CameraBlend=SwitchTime;
        const float Ramp=FMath::SmoothStep(0.f,SwitchTime,SwitchTime-CameraBlend+.5f*Dt);
        const FVector Gap=Aim-Target;
        const double Length=Gap.Size();
        constexpr double Slack=2.4;
        if (Length>1100. && CameraBlend<=0.f) Target=Aim;
        else if (Length>Slack)
        {
            // Ignore tiny corrections and track the body itself, even while
            // sprinting or changing direction. Leave the orbit under mouse control.
            const double Alpha=1.-FMath::Exp(-(1.6+8.9*Ramp)*Dt);
            Target+=Gap*((1.-Slack/Length)*Alpha);
        }
        CameraBlend=FMath::Max(0.f,CameraBlend-Dt);
    }
    else
    {
        // Slight prediction cancels follow lag at a steady speed. Do not
        // pull the sight line sideways during a dodge.
        FVector Focus=Aim+Travel*FMath::Min(29.f,Lead.Pace*.055f);
        if (F.Dodge>0) Focus=Aim;
        Target=FVector::DistSquared(Aim,Target)>1100.*1100. ? Aim :
            FMath::Lerp(Target,Focus,1.-FMath::Exp(-13.*Dt));
        CameraBlend=0.f;
    }
    CameraMember=F.Active;
    Distance=FMath::Lerp(Distance,Boom,1.f-FMath::Exp(-(SteadyCamera ? 8.f : 11.f)*Dt));
    Target=Lens.Focus(Aim,Target);
    const FVector Ahead=FRotator(0,ViewYaw,0).Vector();
    const float Slope=float((Terrain::Height(Lead.Pos+Ahead*250)-Terrain::Height(Lead.Pos-Ahead*125))/375.);
    const float Tilt=FMath::Clamp(FMath::RadiansToDegrees(FMath::Atan(Slope)),-17.f,17.f);
    GradePitch=FMath::Lerp(GradePitch,Tilt*(SteadyCamera ? .28f : .59f),1.f-FMath::Exp(-5.f*Dt));

    // Raise a low orbit as another animal walks between the focus and lens.
    // Evaluate a corridor through the torso, keeping the leader in frame.
    float Raise=0;
    auto Avoid=[&](const FRunner& Other,double Size)
    {
        if (!Other.Alive()) return;
        const FVector Offset=Target-Other.Pos;
        const double Along=Offset.Dot(Ahead);
        if (Along<62 || Along>Distance+50) return;
        const double Across=FMath::Abs(Offset.X*Ahead.Y-Offset.Y*Ahead.X);
        if (Across>=75*Size) return;
        const double Fade=(1.-FMath::SmoothStep(34.*Size,75.*Size,Across))*
            FMath::SmoothStep(62.,105.,Along)*(1.-FMath::SmoothStep(double(Distance)-25.,double(Distance)+50.,Along));
        const double Height=Terrain::Height(Other.Pos)+88.*Size-Target.Z;
        const double Required=FMath::RadiansToDegrees(FMath::Atan2(Height,Along));
        Raise=FMath::Max(Raise,float(Fade*FMath::Clamp(Required+ViewPitch+GradePitch+3.,0.,27.)));
    };
    for (int I=0;I<3;++I) if (I!=F.Active) Avoid(F.Kin[I],F.Scale(I));
    for (int I=0;I<F.Enemies;++I) Avoid(F.Enemy(I),1.36);
    for (int I=0;I<F.HerdSize;++I) Avoid(F.Herd[I],F.ShellScale(I));
    const float Hard=FShoreLens::KinLift(F,Form,Target,Ahead,Distance,ViewPitch+GradePitch,Raise,Outlines);
    LookOver=FMath::Max(Hard,FMath::Lerp(LookOver,Raise,1.f-FMath::Exp(-(Raise>LookOver?14.f:4.f)*Dt)));
    const float Angle=FMath::Clamp(ViewPitch+GradePitch-LookOver,-74.f,8.f);
    const FVector Position=Lens.Orbit(Target,ViewYaw,Angle,Distance,Dt,Obstruction,Arm);
    Eye->SetActorLocationAndRotation(Position,(Target-Position).Rotation());
}
