#pragma once
#include "CoreMinimal.h"
#include "GroundMotion.h"
#include "Atelier.h"
#include "BodyPlan.h"
class UPoseableMeshComponent;
class USkeletalMesh;
class USceneComponent;
class UAnimSequence;
struct FRunner;

struct FAnimalClip
{
    double Duration = 1;
    int32 Frames = 0;
    TArray<FTransform> Samples;
    bool Cache(USkeletalMesh* Mesh, UAnimSequence* Sequence);
    FTransform Pose(int32 Bone, double Fraction) const;
};

struct FAnimalRig
{
    FAnimalClip Idle, Walk, Run, Action, Bite, Brace, Hit, Signal, Graze;
    FGroundRig Ground;
    TArray<int32> Plates, Feet, Tail, Fans;
    FVector NeckUp=FVector::UpVector, HeadUp=FVector::UpVector;
    int Head=-1, Jaw=-1, Neck=-1, Tip=-1;
    TArray<FVector> Lip, Chin;
    double MouthGap(const TArray<FTransform>& Pose,const FTransform& Body) const;
    void ClearMuzzle(TArray<FTransform>& Pose,const FTransform& Body) const;
    TArray<int32> Legs,Sails,Rams,Shields,Gills,Webs;
    struct FProbe { int Bone; FVector Local; };
    TArray<FProbe> Keel;
    TArray<FVector> TailUp;
    TArray<FTransform> BindPose;
    void BindWildlife();
    void BindClearance(bool Predator,bool Grazer);
    double TailGap(const TArray<FTransform>& Pose,const FTransform& Body) const;
    void ClearTail(TArray<FTransform>& Pose,const FTransform& Body) const;
    USkeletalMesh* Asset = nullptr;
    bool Init(bool Predator, bool Grazer=false);
};

struct FAnimalMotion
{
    UPoseableMeshComponent* Skin = nullptr;
    FReedStyle Form;
    void Style(const FAtelier* Design) { Form=Design ? Design->Selection() : FReedStyle{}; }
    void Coloration(int Coat,float Moisture=0);
    struct FHide
    {
        class UMaterialInstanceDynamic* Material;
        FLinearColor Original;
        bool Crest;
    };
    TArray<FHide> Pigments;
    int LastColor=0, WetStep=0, LastDye=0;
    FFooting Stance;
    int32 Ancestor[9]={};
    float Growth=1.f, Power=0, Tuck=0, Curl=0;
    float ReefGrowth=0;
    float CanopyGrowth=0, LaunchCoil=1;
    void CanopyShape(const FAnimalRig& Rig,TArray<FTransform>& Local,float Adapt,float Young) const;
    void Leap(const FAnimalRig& Rig,const FTransform& Body,const int32* Ranks,float Time,float Dt,
              float Pace,float Crouch,float Arc,float Landing,float Adapt);
    void LeapPose(const FAnimalRig& Rig,TArray<FTransform>& Local,const int32* Ranks,float Time,
                  float Pace,float Crouch,float Arc,float Landing,float Adapt) const;
    float StrokePhase=0, StrokeForce=0, StrokeTurn=0, StrokeRise=0;
    void ReefShape(const FAnimalRig& Rig,TArray<FTransform>& Local,float Adapt,float Young,bool Wet) const;
    void Swim(const FAnimalRig& Rig,const FTransform& Body,const int32* Ranks,float Time,float Dt,
              float Effort,float TurnRate,float Rise,float Adapt);
    void SwimPose(const FAnimalRig& Rig,TArray<FTransform>& Local,const int32* Ranks,float Time,float Adapt) const;
    void Stroke(float Dt,float Effort,float TurnRate,float Rise);
    void Shape(const FAnimalRig& Rig,TArray<FTransform>& Pose,const int32* Ranks,
        const FBodyPlan& Plan,const FBodyPlan& Old,float Young) const;
    float Still=0, Searching=0, Rudder=0;
    bool Relaxed=false;
    float Signal=0, Soak=0, LookAtYaw=0, Gaze=0;
    float Singing=0;
    void SongPose(const FAnimalRig& Rig,TArray<FTransform>& Local,float Time,float Voice) const;
    int32 PredatorForm=0;
    // The simulation supplies the target levels. Only the visual response is filtered.
    float Threat=0,Watch=0,Alert=0;
    float Response(bool Predator,float Dt,float Activity,float Listen);
    void Wildlife(const FAnimalRig& Rig,TArray<FTransform>& Local,bool Predator,float Size,
                  float At,float Free) const;
    TArray<FHide> Pelt;
    class UStaticMeshComponent* Crown[2]={};
    int32 CrownForm=INDEX_NONE;
    void ShowCrown(const FAnimalRig& Rig,const TArray<FTransform>& Local,float At,float Free);
    FTransform CrownFrame(const FAnimalRig& Rig,const FTransform& HeadPose,int Side,float At,float Free) const;
    float Biting=0, Bracing=0, Dodging=0, Recoil=0, Turn=0, PreviousYaw=0;
    float Phase=0, Motion=0, Gallop=0, Acting=0;
    bool SetUp(USceneComponent* Root, FAnimalRig& Rig, int32 Individual);
    void Glide(const FAnimalRig& Rig,const FTransform& Body,const int32* Ranks,
               float Clock,float Dt,float Spread,float Bank,float Lift);
    void GlidePose(const FAnimalRig& Rig,TArray<FTransform>& Local,const int32* Ranks,
                   float Clock,float Spread,float Bank,float Lift) const;
    void Play(const FAnimalRig& Rig, const FRunner& Animal, bool Predator, float Size,
              const int32* Ranks, float Time, float Delta, float Offset);
};

