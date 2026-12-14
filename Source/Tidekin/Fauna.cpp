#include "Fauna.h"
#include "Lineage.h"
#include "Terrain.h"
#include "Animation/AnimSequence.h"
#include "Animation/Skeleton.h"
#include "Components/PoseableMeshComponent.h"
#include "Engine/SkeletalMesh.h"
#include "GameFramework/Actor.h"
#include "Materials/MaterialInstanceDynamic.h"

namespace
{
template<typename T>
T* BasinAsset(const FString& Name)
{
    return LoadObject<T>(nullptr,*(TEXT("/Game/Basin/")+Name+TEXT(".")+Name));
}
FTransform MixPose(const FTransform& A,const FTransform& B,float Weight)
{
    FTransform Result;
    Result.Blend(A,B,Weight);
    return Result;
}
}

bool FAnimalClip::Cache(USkeletalMesh* Mesh, UAnimSequence* Sequence)
{
    if (!Sequence || Sequence->GetPlayLength()<=0) return false;
    const auto& Bones = Mesh->GetRefSkeleton();
    const auto& Source = Sequence->GetSkeleton()->GetReferenceSkeleton();
    Duration = Sequence->GetPlayLength();
    Frames = FMath::Max(2,FMath::RoundToInt(Duration*60)+1);
    Samples.SetNum(Frames * Bones.GetNum());
    for (int32 Bone=0;Bone<Bones.GetNum();++Bone)
    {
        const int32 Track = Source.FindBoneIndex(Bones.GetBoneName(Bone));
        if (Track == INDEX_NONE) return false;
        for (int32 Frame=0;Frame<Frames;++Frame)
        {
            FTransform& T=Samples[Bone*Frames+Frame];
            T=Bones.GetRefBonePose()[Bone];
            Sequence->GetBoneTransform(T,FSkeletonPoseBoneIndex(Track),
                FAnimExtractContext(Frame*Duration/(Frames-1)),false);
            if (T.ContainsNaN()) return false;
        }
    }
    UE_LOG(LogTemp,Display,TEXT("Tidekin clip %s, %d bones, %.3fs"), *Sequence->GetName(),Bones.GetNum(),Duration);
    return true;
}

FTransform FAnimalClip::Pose(int32 Bone, double Fraction) const
{
    double At=FMath::Clamp(Fraction,0.,1.)*(Frames-1);
    int32 Index=FMath::Min(FMath::FloorToInt(At),Frames-2);
    int32 Start=Bone*Frames+Index;
    return MixPose(Samples[Start],Samples[Start+1],At-Index);
}

bool FAnimalRig::Init(bool Predator,bool Grazer)
{
    const FString Species=Grazer ? TEXT("Shell07") : Predator ? TEXT("Hunter06") : TEXT("Reed12");
    Asset=BasinAsset<USkeletalMesh>(Species);
    if (!Asset || !Ground.Init(Asset,Predator)) return false;
    const auto& Bones=Asset->GetRefSkeleton();
    for (int i=0;i<Bones.GetNum();++i)
    {
        const auto Name=Bones.GetBoneName(i).ToString();
        if (Name.EndsWith(TEXT("Upper"))) Legs.Add(i);
        if (Name.EndsWith(TEXT("Foot"))) Feet.Add(i);
        if (Name==TEXT("FanL") || Name==TEXT("FanR")) Fans.Add(i);
        if (Name.StartsWith(TEXT("Plate"))) Plates.Add(i);
        if (Name.StartsWith(TEXT("Tail"))) Tail.Add(i);
        if (Name.StartsWith(TEXT("Sail"))) Sails.Add(i);
        if (Name.StartsWith(TEXT("Ram"))) Rams.Add(i);
        if (Name.StartsWith(TEXT("Shield"))) Shields.Add(i);
        if (Name.StartsWith(TEXT("Gill"))) Gills.Add(i);
        if (Name.StartsWith(TEXT("Web"))) Webs.Add(i);
        if (Name==TEXT("Head")) Head=i;
        if (Name==TEXT("Neck")) Neck=i;
        if (Name==TEXT("Jaw")) Jaw=i;
        if (Name==TEXT("Tip")) Tip=i;
    }
    // Imported bones can have different roll. Turn around mesh up in each local frame.
    auto Vertical=[&](int Index)
    {
        FQuat Orientation=FQuat::Identity;
        for (;Index>=0;Index=Bones.GetParentIndex(Index))
            Orientation=Bones.GetRefBonePose()[Index].GetRotation()*Orientation;
        return Orientation.UnrotateVector(FVector::UpVector).GetSafeNormal();
    };
    if (!Predator && !Grazer && (Sails.Num()!=2 || Rams.Num()!=2 || Shields.Num()!=2 || Gills.Num()!=2 || Webs.Num()!=4)) return false;
    BindClearance(Predator,Grazer);
    if (Predator || Grazer) BindWildlife();
    for (int Index:Tail) TailUp.Add(Vertical(Index));
    NeckUp=Vertical(Neck);
    HeadUp=Vertical(Head);
    if (!Grazer && !Signal.Cache(Asset,BasinAsset<UAnimSequence>(Species+(Predator ? TEXT("Roar") : TEXT("Listen"))))) return false;
    if (Predator && !Hit.Cache(Asset,BasinAsset<UAnimSequence>(Species+TEXT("Hit")))) return false;
    if (!Predator && !Grazer)
    {
        // Bind several points on each lip to the actual exported head and
        // jaw. A wider muzzle can meet the slope first on either side.
        if (Head<0 || Jaw<0 || Neck<0 || Tip<0) return false;
        auto Bind=[&](int Bone)
        {
            FTransform P=Bones.GetRefBonePose()[Bone];
            for (int I=Bones.GetParentIndex(Bone);I>=0;I=Bones.GetParentIndex(I))
                P=P*Bones.GetRefBonePose()[I];
            return P;
        };
        const FTransform Skull=Bind(Head), Mandible=Bind(Jaw);
        Lip.Add(Skull.InverseTransformPosition(FVector(78.8,0,59.35)));
        Chin.Add(Mandible.InverseTransformPosition(FVector(77.5,0,57.6)));
        Chin.Add(Mandible.InverseTransformPosition(FVector(76,0,55.8)));
        for (int Side:{-1,1})
        {
            Lip.Add(Skull.InverseTransformPosition(FVector(77.5,Side*4,59)));
            Lip.Add(Skull.InverseTransformPosition(FVector(73,Side*7.6,58)));
            Chin.Add(Mandible.InverseTransformPosition(FVector(75,Side*6,56.8)));
            Chin.Add(Mandible.InverseTransformPosition(FVector(70,Side*6.5,55.5)));
        }
        if (!Graze.Cache(Asset,BasinAsset<UAnimSequence>(Species+TEXT("Graze"))) ||
            !Bite.Cache(Asset,BasinAsset<UAnimSequence>(Species+TEXT("Bite"))) ||
            !Brace.Cache(Asset,BasinAsset<UAnimSequence>(Species+TEXT("Brace")))) return false;
    }
    return Walk.Cache(Asset,BasinAsset<UAnimSequence>(Species+TEXT("Walk")))
        && Idle.Cache(Asset,BasinAsset<UAnimSequence>(Species+TEXT("Idle")))
        && Run.Cache(Asset,BasinAsset<UAnimSequence>(Species+TEXT("Run")))
        && Action.Cache(Asset,BasinAsset<UAnimSequence>(Species+(Predator ? TEXT("Bite") : TEXT("Feed"))));
}

namespace
{
    FTransform ReedBoneFrame(const FGroundRig& Ground,const TArray<FTransform>& Pose,int Bone)
    {
        // Use the same nesting order as component-space skinning. A jaw may
        // be rotated under a non-uniformly scaled parent.
        const int Parent=Ground.Parents[Bone];
        return Parent<0 ? Pose[Bone] : Pose[Bone]*ReedBoneFrame(Ground,Pose,Parent);
    }
}

double FAnimalRig::MouthGap(const TArray<FTransform>& Pose,const FTransform& Body) const
{
    const FTransform Skull=ReedBoneFrame(Ground,Pose,Head);
    const FTransform Mandible=Pose[Jaw]*Skull;
    double Gap=1.e6;
    auto Check=[&](const FTransform& Bone,const TArray<FVector>& Points)
    {
        for (const FVector& P:Points)
        {
            const FVector World=Body.TransformPosition(Bone.TransformPosition(P));
            Gap=FMath::Min(Gap,World.Z-Terrain::Height(World));
        }
    };
    Check(Skull,Lip);
    Check(Mandible,Chin);
    return Gap;
}

void FAnimalRig::ClearMuzzle(TArray<FTransform>& Pose,const FTransform& Body) const
{
    if (!Lip.Num()) return;
    const double Lift=.72-MouthGap(Pose,Body);
    if (Lift<=0) return;
    // Split the vertical correction across the two skin blends in the neck.
    // Neither an inherited jaw nor a custom head moves the planted paws.
    const FVector Correction=Body.InverseTransformVector(FVector(0.,0.,Lift));
    const FTransform Chest=ReedBoneFrame(Ground,Pose,Ground.Parents[Neck]);
    const FTransform Throat=Pose[Neck]*Chest;
    Pose[Neck].AddToTranslation(Chest.InverseTransformVector(.58*Correction));
    Pose[Head].AddToTranslation(Throat.InverseTransformVector(.42*Correction));
}

bool FAnimalMotion::SetUp(USceneComponent* Root, FAnimalRig& Rig, int32 Individual)
{
    auto* Material=BasinAsset<UMaterialInterface>(TEXT("M_LivingSkin"));
    if (!Rig.Asset || !Material) return false;
    const TMap<FString,FString> Colors{
        {TEXT("VeilwingInk"),TEXT("152130")},{TEXT("VeilwingSea"),TEXT("14959F")},{TEXT("VeilwingIvory"),TEXT("F9F0C9")},
        {TEXT("VeilwingSun"),TEXT("F5AF48")},{TEXT("VeilwingRust"),TEXT("C84826")},
        {TEXT("SkimmerInk"),TEXT("182734")},{TEXT("SkimmerSea"),TEXT("307C80")},{TEXT("SkimmerIvory"),TEXT("E8DBB1")},
        {TEXT("SkimmerSun"),TEXT("E49536")},{TEXT("SkimmerRust"),TEXT("A64529")},
        {TEXT("ReedHide"),TEXT("4B6454")},{TEXT("ReedBelly"),TEXT("B29F77")},{TEXT("ReedSaddle"),TEXT("293D35")},
        {TEXT("ReedCopper"),TEXT("B96940")},{TEXT("ReedScale"),TEXT("75806A")},{TEXT("ReedHorn"),TEXT("53483B")},
        {TEXT("ReedEye"),TEXT("C98B33")},{TEXT("ReedBlack"),TEXT("111917")},{TEXT("ReedIvory"),TEXT("DAC69A")},
        {TEXT("HunterHide"),TEXT("884738")},{TEXT("HunterBelly"),TEXT("BA8462")},{TEXT("HunterScute"),TEXT("392F2D")},
        {TEXT("HunterHorn"),TEXT("635244")},{TEXT("HunterEye"),TEXT("EAB655")},{TEXT("HunterBlack"),TEXT("150F11")},
        {TEXT("HunterTooth"),TEXT("E1CE9F")},{TEXT("HunterGum"),TEXT("753438")}
    };
    Skin=NewObject<UPoseableMeshComponent>(Root->GetOwner());
    Skin->SetupAttachment(Root);
    Skin->SetMobility(EComponentMobility::Movable);
    Skin->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    Skin->SetSkinnedAssetAndUpdate(Rig.Asset);
    Skin->SetBoundsScale(1.7f);
    Skin->SetCastShadow(true);
    for (int i=0;i<Rig.Asset->GetMaterials().Num();++i)
    {
        auto* MID=UMaterialInstanceDynamic::Create(Material,Skin);
        FString Slot=Rig.Asset->GetMaterials()[i].MaterialSlotName.ToString();
        FLinearColor C=FLinearColor::FromSRGBColor(FColor::FromHex(Colors.FindRef(Slot)));
        if (Slot.Contains(TEXT("Hide")) || Slot.Contains(TEXT("Saddle")))
        {
            if (Individual>=4) C*=FLinearColor(2.6f,1.37f,.74f);
            if (Individual==1) C*=FLinearColor(1.28f,.91f,.73f);
            if (Individual==2) C*=FLinearColor(1.82f,1.46f,.96f);
        }
        if (Slot.StartsWith(TEXT("Veilwing")))
        {
            if (Individual==2)
            {
                if (Slot==TEXT("VeilwingSun")) C=FLinearColor(.20f,.85f,.94f);
                if (Slot==TEXT("VeilwingRust")) C=FLinearColor(.32f,.085f,.76f);
                if (Slot==TEXT("VeilwingSea")) C=FLinearColor(.055f,.22f,.50f);
            }
            MID->SetScalarParameterValue(TEXT("Glow"),Slot.EndsWith(TEXT("Ink")) ? 0.f : Individual==2 ? .68f : .24f);
        }
        if (Slot==TEXT("ReedHide") || Slot==TEXT("ReedSaddle") ||
            Slot==TEXT("ReedCopper") || Slot==TEXT("ReedScale"))
            Pigments.Add({MID,C,Slot==TEXT("ReedCopper")});
        if (Slot==TEXT("HunterHide")) MID->SetScalarParameterValue(TEXT("Pattern"),1.65f);
        if (Slot==TEXT("HunterHide") || Slot==TEXT("HunterHorn") || Slot==TEXT("HunterScute"))
            Pelt.Add({MID,C,Slot!=TEXT("HunterHide")});
        const bool Wet=Slot.Contains(TEXT("Eye")) || Slot.Contains(TEXT("Black")) || Slot.Contains(TEXT("Gum")) || Slot.Contains(TEXT("Tooth"));
        MID->SetVectorParameterValue(TEXT("Tint"),C);
        MID->SetScalarParameterValue(TEXT("Roughness"),Wet ? .23f : .59f);
        MID->SetScalarParameterValue(TEXT("Grain"),Wet ? .03f : 1.f);
        Skin->SetMaterial(i,MID);
    }
    Skin->RegisterComponent();
    UE_LOG(LogTemp,Display,TEXT("Tidekin skin %d: %d bones, %s"),Individual,Skin->BoneSpaceTransforms.Num(),*Rig.Asset->GetBounds().BoxExtent.ToString());
    return true;
}

void FAnimalMotion::Coloration(int Coat,float Moisture)
{
    const int Step=FMath::Clamp(FMath::RoundToInt(Moisture*12),0,12);
    const int Dye=Form.ColorKey();
    if (LastColor==Coat && WetStep==Step && LastDye==Dye) return;
    LastDye=Dye;
    LastColor=Coat;
    WetStep=Step;
    for (const FHide& Part:Pigments)
    {
        const FLinearColor Color=Form.Pigment(Part.Original,Part.Crest,Coat);
        Part.Material->SetVectorParameterValue(TEXT("Tint"),Color*(1-.021f*Step));
        Part.Material->SetScalarParameterValue(TEXT("Roughness"),.59f-.029f*Step);
        Part.Material->SetScalarParameterValue(TEXT("Pattern"),Form.Pattern(Coat));
        Part.Material->SetScalarParameterValue(TEXT("Grain"),Form.Grain());
        Part.Material->SetScalarParameterValue(TEXT("Glow"),Form.Sunwing && Part.Crest ? .77f : Coat==2 && Part.Crest ? .41f : 0.f);
    }
}

void FAnimalMotion::Play(const FAnimalRig& Rig,const FRunner& Animal,bool Predator,float Size,
                         const int32* Ranks,float Time,float Delta,float Offset)
{
    if (!Skin) return;
    const bool Falling=Predator && !Animal.Alive() && Animal.Fall>0;
    const bool Visible=Animal.Alive() || Falling;
    if (Skin->IsVisible()!=Visible) Skin->SetVisibility(Visible,Predator);
    if (!Visible) return;
    const float ElapsedFall=Falling ? 1.f-Animal.Fall : 0.f;
    const float Fold=FMath::SmoothStep(.10f,.61f,ElapsedFall);
    if (Falling)
    {
        // Absorb the last impact, then let the neck and legs buckle. The
        // animal has already left combat and the body separation solver.
        Acting=Signal=0;
        Recoil=FMath::Max(0.f,.4f-ElapsedFall);
    }
    const bool Reed=Rig.Graze.Frames>0;
    const FBodyPlan Plan(Ranks), Old(Growth<1 ? Ancestor : Ranks);
    const float LegScale=Reed ? FMath::Lerp(Old.Legs,Plan.Legs,Growth) : 1.f;
    const float Depth=Reed ? FMath::Lerp(Old.Depth,Plan.Depth,Growth) : 1.f;
    const float Width=Predator ? (PredatorForm==3 ? 1.16f : PredatorForm==2 ? .89f : 1.f) :
        Reed ? FMath::Lerp(Old.Width,Plan.Width,Growth) : 1.f;
    const FQuat Face=GroundMotion::Frame(Animal.Pos,Animal.Heading);
    const float Grade=float(Face.GetForwardVector().Z);
    const float Relative=Animal.Pace/(Size*LegScale*FMath::Sqrt(FMath::Max(.60f,1-Grade*Grade)));
    Motion=FMath::FInterpTo(Motion,FMath::Clamp(Relative/65.f,0.f,1.f),Delta,15);
    Gallop=FMath::FInterpTo(Gallop,FMath::Clamp((Relative-(Predator?160.f:315.f))/100.f,0.f,1.f),Delta,10);
    const float Stride=Predator ? FMath::Lerp(58.f,90.f,Gallop) : FMath::Lerp(116.f,226.f,Gallop);
    Phase=FMath::Frac(Phase+Delta*Relative/Stride);
    double IdlePhase=FMath::Frac((Time+Offset-ElapsedFall)/Rig.Idle.Duration);
    float Activity=0, Progress=0;
    if (Acting>0)
    {
        Acting=FMath::Max(0.f,Acting-Delta);
        Progress=1-Acting/Rig.Action.Duration;
        Activity=FMath::Min(1.f,FMath::Min(Progress*8,(1-Progress)*7));
        if (!Predator) Activity *= 1-Motion;
    }
    Signal=FMath::Max(0.f,Signal-Delta);
    const float Call=1.f-Signal/Rig.Signal.Duration;
    const float Listen=Signal>0 && Acting<=0 && Biting<=0 && Recoil<=0 && Dodging<=0 ?
        FMath::Clamp(FMath::Min(Call*8.f,(1.f-Call)*6.f),0.f,1.f) : 0.f;
    const float Free=Reed || Falling ? 0.f : Response(Predator,Delta,Activity,Listen);
    // An alert Shellback leaves its meal immediately. Suppress the residual
    // chew instead of letting the muzzle dip back down when it starts to flee.
    if (!Predator && !Reed && Alert>.96f) Acting=0.f;
    if (!Predator && !Reed) Activity*=1.f-Alert;
    // Give feeding, defense and recoil priority over a sustained call.
    const float Voice=Reed && Acting<=0 && Biting<=0 && Recoil<=0 && Dodging<=0 ?
        FMath::SmoothStep(0.f,1.f,Singing)*(1.f-Bracing) : 0.f;
    const bool Rest=Relaxed && Rig.Graze.Frames && Animal.Pace<5 && Signal<=0 && Acting<=0 && Voice<=0 &&
        Bracing<.04f && Biting<=0 && Dodging<=0 && Recoil<=0;
    Still=Rest ? Still+Delta : 0.f;
    const float StartDelay=3.2f+Offset*3.7f;
    const float Elapsed=FMath::Fmod(FMath::Max(0.f,Still-StartDelay),11.1f+Offset*2);
    const float SearchPhase=FMath::Clamp(float(Elapsed/Rig.Graze.Duration),0.f,1.f);
    Searching=FMath::FInterpTo(Searching,Rest && Still>StartDelay && SearchPhase<1.f ? 1.f : 0.f,Delta,12.f);
    const double GuardPhase=FMath::Frac(Time/Rig.Brace.Duration);
    const float StrikeProgress=1.f-Biting/.6f;
    const float HitProgress=1.f-Recoil/.4f;
    auto Blend=[](float T){ return FMath::Clamp(FMath::Min(T*9.f,(1.f-T)*6.f),0.f,1.f); };
    const float Leap=FMath::Sin(PI*(Dodging/.32f));
    if (Delta>0)
    {
        const float Spin=FMath::FindDeltaAngleDegrees(PreviousYaw,Animal.Heading)/Delta;
        Turn=FMath::Lerp(Turn,FMath::Clamp(Spin/480.f,-1.f,1.f),1.f-FMath::Exp(-10.f*Delta));
        PreviousYaw=Animal.Heading;
    }
    auto& Local=Skin->BoneSpaceTransforms;
    for (int i=0;i<Local.Num();++i)
    {
        FTransform Pose=Rig.Idle.Pose(i,IdlePhase);
        if (Searching>.001f) Pose=MixPose(Pose,Rig.Graze.Pose(i,SearchPhase),Searching*(1-Voice));
        if (Motion>.002f)
        {
            FTransform Gait=MixPose(Rig.Walk.Pose(i,Phase),Rig.Run.Pose(i,Phase),Gallop);
            Pose=MixPose(Pose,Gait,Motion);
        }
        if (Listen>0)
        {
            // Legs stay in their current stride while the head or ears signal.
            const bool Upper=i==Rig.Neck || i==Rig.Head || i==Rig.Jaw || Rig.Fans.Contains(i) ||
                Rig.Gills.Contains(i) || Rig.Sails.Contains(i) || Rig.Shields.Contains(i);
            const float Amount=Listen*(Upper ? 1.f : 1-Motion)*(1-Voice);
            if (Amount>0) Pose=MixPose(Pose,Rig.Signal.Pose(i,Call),Amount);
        }
        if (Activity>0) Pose=MixPose(Pose,Rig.Action.Pose(i,Progress),Activity);
        if (Bracing>.001f) Pose=MixPose(Pose,Rig.Brace.Pose(i,GuardPhase),Bracing);
        if (Biting>0) Pose=MixPose(Pose,Rig.Bite.Pose(i,StrikeProgress),Blend(StrikeProgress));
        if (Recoil>0) Pose=MixPose(Pose,Rig.Hit.Pose(i,HitProgress),Blend(HitProgress));
        Local[i]=Pose;
    }
    if (Reed) Shape(Rig,Local,Ranks,Plan,Old,FMath::Clamp((Size-.58f)/.42f,0.f,1.f));
    else Wildlife(Rig,Local,Predator,Size,Time+Offset*3.23f,Free);
    const bool Busy=Searching>.01f || Signal>0 || Voice>0 || Activity>0 || Bracing>.01f || Biting>0 || Recoil>0 || Dodging>0;
    Gaze=FMath::FInterpTo(Gaze,Busy ? 0.f : LookAtYaw*(1-.55f*Motion),Delta,6.f);
    if (Rig.Neck>=0) Local[Rig.Neck].ConcatenateRotation(FQuat(Rig.NeckUp,FMath::DegreesToRadians(Gaze*.56f)));
    if (Rig.Head>=0) Local[Rig.Head].ConcatenateRotation(FQuat(Rig.HeadUp,FMath::DegreesToRadians(Gaze*.44f)));
    if (Rig.Graze.Frames)
    {
        Form.Sculpt(Rig,Local);
        if (Voice>0) SongPose(Rig,Local,Time+Offset*.22f,Voice);
        // The tip follows the base through a turn. Suppress the secondary
        // motion while a contact action is driving the entire silhouette.
        Rudder=FMath::FInterpTo(Rudder,Turn,Delta,6.5f);
        const float At=Time+Offset*2.46f;
        const double Wave=.026*FMath::Sin(3.7f*At+1.35f*Offset);
        Local[Rig.Tip].ConcatenateRotation(FQuat(FVector::UpVector,
            -.15*Rudder+(Busy ? 0. : Wave*(1.-.72*Motion))));
        // A quick independent shake of each cheek fan between breaths.
        // Offset one side so resting relatives do not all twitch in unison.
        if (!Busy)
            for (int I=0;I<Rig.Fans.Num();++I)
            {
                const float Beat=FMath::Fmod(At+I*2.52f,6.19f);
                if (Beat>=.42f) continue;
                const float PhaseAngle=Beat*(PI/.42f);
                const float Envelope=FMath::Square(FMath::Sin(PhaseAngle));
                const float Flick=.115f*Envelope*FMath::Sin(PhaseAngle*4.f)*(1-Motion);
                Local[Rig.Fans[I]].ConcatenateRotation(FQuat(FVector::ForwardVector,I==0 ? Flick : -Flick));
            }
    }
    // Let the distal tail follow a change of heading with a small delay.
    Curl=FMath::FInterpTo(Curl,Tuck,Delta,12.f);
    for (int N=0;N<Rig.Tail.Num();++N)
        Local[Rig.Tail[N]].ConcatenateRotation(FQuat(Rig.TailUp[N],-.088*Turn+.25*Curl));
    FQuat Orientation=Face;
    if (Fold>0)
    {
        const double Side=FMath::Sin(Offset*4.)<0 ? -1. : 1.;
        Orientation=Face*FRotator(-2.5*Fold,0.,Side*8.*Fold).Quaternion();
        if (Rig.Neck>=0 && Rig.BindPose.IsValidIndex(Rig.Neck))
        {
            const FQuat Neck=Rig.BindPose[Rig.Neck].GetRotation();
            const FQuat Resting=FRotator(-12.*Fold,-Side*17.*Fold,Side*14.*Fold).Quaternion();
            Local[Rig.Neck].ConcatenateRotation((Neck.Inverse()*Resting*Neck).GetNormalized());
        }
    }
    const float Jump=Leap*Leap*12;
    const FVector Back=GroundMotion::Lift(Animal.Pos)+Face.GetUpVector()*(.52+((LegScale-Depth)*43-12.*Fold)*Size)+FVector(0,0,Jump);
    const FTransform Body(Orientation,Back,FVector(1,Width,Depth)*Size);
    const float Track=Rig.Graze.Frames ? 4.f*Gallop*(1.f-Gallop)*Motion : 0.f;
    Stance.Fit(Rig.Ground,Local,Body,LegScale,Depth,Animal.Heading,Jump,Delta,Track);
    Rig.ClearMuzzle(Local,Body);
    Rig.ClearTail(Local,Body);
    Skin->SetWorldTransform(Body);
    if (Predator) ShowCrown(Rig,Local,Time+Offset*3.23f,FMath::Max(Free,Listen));
    Skin->MarkRefreshTransformDirty();
}


