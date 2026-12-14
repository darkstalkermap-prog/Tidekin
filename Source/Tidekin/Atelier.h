#pragma once
#include "CoreMinimal.h"
#include "Windway.h"

class APlayerController;
class ABasinHUD;
struct FAnimalRig;

// All dimensions are residuals on the inherited form. Avoid modifying the
// game ranks or scaling the load-bearing parts of an animal during a preview.
struct FReedStyle
{
    enum EPart { Crest, Fans, Muzzle, Tail, Hide, Accent, Markings, Contrast, Count };
    int32 Value[Count]={};
    bool Sunwing=false;
    bool Valid() const;
    bool Same(const FReedStyle& Other) const;
    static FReedStyle Preset(int Index);
    static int MinValue(int Part);
    static int MaxValue(int Part);
    static FLinearColor Swatch(int Part,int Index);
    int ColorKey() const;
    FLinearColor Pigment(FLinearColor Original,bool Copper,int Coat) const;
    float Pattern(int Coat) const;
    float Grain() const { return 1.f+.065f*Value[Contrast]; }
    void Sculpt(const FAnimalRig& Rig,TArray<FTransform>& Pose) const;
};

struct FAtelier : FReedStyle
{
    // One stamp per field exercise, shared by every family on this shore.
    FWindLog Flights;
    int32 Trials=0;
    bool HasTideglass() const { return Trials==7; }
    int DyeLimit(int Part) const;
    bool ValidAward() const;
    float Angle=0, GrowthTime=4.f;
    float Growth() const { return Comparing ? 1.f : FMath::SmoothStep(.2f,3.85f,GrowthTime); }
    int Cursor=0, Motion=0;
    bool Comparing=false;
    FReedStyle Draft;
    void Begin();
    int Input(APlayerController& PC,float Dt);
    void Draw(ABasinHUD& Hud,float W,float H,float K) const;
    void Pack(FArchive& Ar);
    float Pace() const { return Motion==1 ? 140.f : Motion==2 ? 600.f : 0.f; }
    const FReedStyle& Selection() const { return Editing && !Comparing ? Draft : *static_cast<const FReedStyle*>(this); }
    void Adjust(int Delta);
    int Finish(bool Apply);
private:
    bool Editing=false;
    float Repeat=0;
    int Direction=0;
};
