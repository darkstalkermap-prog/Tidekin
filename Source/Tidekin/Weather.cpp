#include "Weather.h"
#include "Terrain.h"
#include "Lineage.h"
#include "TidalWater.h"
#include "Camera/PlayerCameraManager.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/ExponentialHeightFogComponent.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/SkyLightComponent.h"
#include "Engine/StaticMesh.h"
#include "Engine/World.h"
#include "GameFramework/Actor.h"
#include "GameFramework/PlayerController.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Math/RandomStream.h"

namespace
{
    constexpr int32 RainCount = 1750;
    constexpr float Tile = 3230.f;
    constexpr float Fall = .735f;

    float Ramp(float Low, float High, float Value)
    {
        return FMath::SmoothStep(Low,High,Value);
    }

    // Wrap cells only at the local horizon. Moving the camera never drags
    // the raindrops with it, and particles passing close to the lens shrink.
    double NearbyCell(double Value, double Origin)
    {
        return Value-Tile*FMath::FloorToDouble((Value-Origin)/Tile+.5);
    }

    float Framing(FVector P, FVector Focus, FVector Lens)
    {
        const float Horizon = float(FVector::DistSquared2D(P,Focus));
        const float Near = float(FVector::DistSquared(P,Lens));
        return (1-Ramp(1180.f*1180,1590.f*1590,Horizon))*Ramp(95.f*95,232.f*232,Near);
    }

}

void FCoastWeather::FStream::Init(USceneComponent* Root, UStaticMesh* Shape,
                                 UMaterialInterface* Base, int32 Capacity)
{
    if (!Shape || !Base) return;
    Geometry = NewObject<UInstancedStaticMeshComponent>(Root->GetOwner());
    Geometry->SetupAttachment(Root);
    Geometry->SetMobility(EComponentMobility::Movable);
    Geometry->SetStaticMesh(Shape);
    Geometry->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    Geometry->SetCanEverAffectNavigation(false);
    Geometry->SetGenerateOverlapEvents(false);
    Geometry->SetVisibleInRayTracing(false);
    Geometry->SetAffectDistanceFieldLighting(false);
    Geometry->SetCastShadow(false);
    Geometry->SetReceivesDecals(false);
    Geometry->SetVisibility(false);
    Tint=UMaterialInstanceDynamic::Create(Base,Geometry);
    Geometry->SetMaterial(0,Tint);
    Geometry->RegisterComponent();
    Poses.Reserve(Capacity);
}

void FCoastWeather::FStream::Submit()
{
    if (!Geometry) return;
    const bool Draw=!Poses.IsEmpty();
    if (Draw!=Geometry->IsVisible()) Geometry->SetVisibility(Draw);
    if (!Draw) return;
    // Allocate in groups, then update the contiguous buffer once per frame.
    // Hide unused instances underground instead of deleting and respawning.
    const FTransform Parked(FQuat::Identity,FVector(0,0,-70),FVector(.001));
    const int32 Old=Geometry->GetInstanceCount();
    if (Poses.Num()>Old)
    {
        TArray<FTransform> Extra;
        Extra.Init(Parked,Align(Poses.Num()-Old,64));
        Geometry->AddInstances(Extra,false,false,false);
    }
    const int32 Capacity=Geometry->GetInstanceCount();
    while (Poses.Num()<Capacity) Poses.Add(Parked);
    Geometry->BatchUpdateInstancesTransforms(0,Poses,false,true,true);
}

void FCoastWeather::FStream::Ring(FVector Center, float Radius, float Thickness, int32 Segments)
{
    if (Thickness<.10f || Radius<.7f) return;
    const double Half=UE_DOUBLE_PI/Segments;
    const double Outer=Radius*FMath::Cos(Half);
    const FVector Size(Thickness,2.06*Radius*FMath::Sin(Half),Thickness*.48);
    for (int32 J=0; J<Segments; ++J)
    {
        const FQuat Radial(FVector::UpVector,2*Half*J);
        const FVector P=Center+Radial.RotateVector(FVector(Outer,0,0));
        Poses.Emplace(Radial,P,Size*.01);
    }
}

void FCoastWeather::Init(USceneComponent* Root, UMaterialInterface* BaseMaterial)
{
    if (!ensure(Root && Root->GetOwner())) return;
    AActor* Land=Root->GetOwner();
    Skylight=Land->FindComponentByClass<USkyLightComponent>();

    // Slot one of the atmosphere belongs to the moon. It rises opposite
    // the sun and takes over shadow casting only after the sun sets.
    Moon=NewObject<UDirectionalLightComponent>(Land);
    Moon->SetMobility(EComponentMobility::Movable);
    Moon->SetIntensity(0.f);
    Moon->SetForwardShadingPriority(1);
    Moon->SetWorldRotation(FRotator(33,228,0));
    Moon->SetAtmosphereSunLight(true);
    Moon->SetAtmosphereSunLightIndex(1);
    Moon->SetLightColor(FLinearColor(.49f,.71f,1.f));
    Moon->SetLightSourceAngle(1.62f);
    Moon->SetLightSourceSoftAngle(.88f);
    Moon->SetDynamicShadowDistanceMovableLight(5550.f);
    Moon->SetDynamicShadowCascades(2);
    Moon->SetShadowAmount(.56f);
    Moon->SetCastShadows(false);
    Moon->RegisterComponent();

    auto* Cube=LoadObject<UStaticMesh>(nullptr,TEXT("/Engine/BasicShapes/Cube.Cube"));
    Rain.Init(Root,Cube,BaseMaterial,1792);
    Foam.Init(Root,Cube,BaseMaterial,960);
    Dust.Init(Root,Cube,BaseMaterial,256);

    FRandomStream Seed{194512};
    Seeds.Reserve(RainCount);
    for (int32 I=0; I<RainCount; ++I)
    {
        Seeds.Add(FSeed{Seed.FRand()*Tile,Seed.FRand()*Tile,Seed.FRand(),
                        float(Seed.FRandRange(.85f,1.17f)),float(Seed.FRandRange(.61f,1.17f))});
    }
}

void FCoastWeather::Illuminate(UDirectionalLightComponent* Sun,UExponentialHeightFogComponent* Haze,
                              float Time,int32 Climate)
{
    const bool Wet=Climate==1, Dry=Climate==2, Wind=Climate==3;
    const float Hour=FMath::Fmod(Time,360.f);
    const float Altitude=33.f*FMath::Cos(FMath::DegreesToRadians(Hour));
    const float Day=Ramp(-8.f,12.f,Altitude);
    const float Twilight=1.f-Ramp(1.f,16.f,FMath::Abs(Altitude));
    const float Overcast=Wet ? .51f+.08f*FMath::Cos(Time*.19f) : Wind ? .84f+.07f*FMath::Sin(Time*.38f) : 1.f;
    const auto Blend=[](FLinearColor A,FLinearColor B,float T){ return A+(B-A)*T; };
    const FLinearColor Amber=Hour<180 ? FLinearColor(1,.47f,.25f) : FLinearColor(1,.63f,.43f);
    const FLinearColor Daylight=Wet ? FLinearColor(.82f,.91f,1) : FLinearColor(1,.86f,.68f);
    const FLinearColor SunColor=Blend(Daylight,Amber,Twilight*(Wet ? .4f : 1.f));

    if (Sun)
    {
        Sun->SetWorldRotation(FRotator(-Altitude,48+Hour,0));
        Sun->SetLightColor(SunColor);
        Sun->SetIntensity((Dry ? 5.12f : 4.35f)*Overcast*Ramp(-5.f,23.f,Altitude));
        if (LastClimate!=Climate)
        {
            Sun->SetLightSourceAngle(Wet ? 1.66f : .62f);
            Sun->SetLightSourceSoftAngle(Wet ? 2.2f : .34f);
        }
        Sun->SetShadowAmount((Wet ? .48f : .88f)*Ramp(.4f,9.f,Altitude));
        Sun->SetCastShadows(Altitude>0);
    }
    if (Moon)
    {
        Moon->SetWorldRotation(FRotator(Altitude,228+Hour,0));
        Moon->SetIntensity((Wet ? .78f : 1.11f)*(1.f-Ramp(-12.f,5.f,Altitude)));
        Moon->SetCastShadows(Altitude<0);
    }
    if (Skylight)
    {
        // Reuse the daytime sky capture. Its tint and strength change without
        // forcing a six-face sky recapture on every step of the clock.
        auto Color=Blend(FLinearColor(.37f,.52f,.94f),FLinearColor::White,Day);
        Color=Blend(Color,FLinearColor(.94f,.73f,.79f),Twilight*.55f);
        Skylight->SetLightColor(Color);
        Skylight->SetIntensity(.59f+Day*.58f+(Wet ? .08f : .0f));
    }
    if (Haze)
    {
        const auto Blue=FLinearColor(.042f,.087f,.17f);
        const auto Air=Wet ? FLinearColor(.29f,.44f,.51f) :
                       Dry ? FLinearColor(.67f,.51f,.32f) : FLinearColor(.48f,.63f,.68f);
        const auto Horizon=Hour<180 ? FLinearColor(.71f,.29f,.21f) : FLinearColor(.65f,.42f,.37f);
        const float Density=Wet ? .069f : Dry ? .043f : Wind ? .034f : .027f;
        Haze->SetFogDensity(Density+.011f*Twilight+(Wet ? .005f*FMath::Sin(.21f*Time) : 0));
        Haze->SetFogInscatteringColor(Blend(Blend(Blue,Air,Day),Horizon,Twilight*(Wet ? .26f : .68f)));
        Haze->SetDirectionalInscatteringColor(SunColor*((.036f+.096f*Twilight)*Day*Overcast));
        if (LastClimate!=Climate)
        {
            Haze->SetFogHeightFalloff(Wet ? .42f : .24f);
            Haze->SetStartDistance(Wet ? 580.f : 1050.f);
            Haze->SetDirectionalInscatteringStartDistance(1950.f);
            Haze->SetDirectionalInscatteringExponent(8.f);
            Haze->SetFogMaxOpacity(.93f);
        }
    }
    if (LastClimate!=Climate)
    {
        if (Rain.Tint) Rain.Tint->SetVectorParameterValue(TEXT("Tint"),FLinearColor(1.10f,1.39f,1.64f));
        if (Foam.Tint) Foam.Tint->SetVectorParameterValue(TEXT("Tint"),FLinearColor(.62f,.88f,.96f));
        if (Dust.Tint) Dust.Tint->SetVectorParameterValue(TEXT("Tint"),Wind ?
            FLinearColor(.84f,.54f,.25f) : FLinearColor(1.36f,1.03f,.49f));
    }
}


void FCoastWeather::Shower(FVector Focus,FVector Lens,float Time)
{
    // An analytical flight from the top of the tile ends at a fixed point.
    // Its last quarter-cycle is reserved for the impact and spreading ring.
    const double Slant=.17+.045*FMath::Sin(Time*1.36f);
    const FVector Upstream(-Slant,-.082,1);
    const FQuat Rotation=FQuat::FindBetweenNormals(FVector::UpVector,Upstream.GetSafeNormal());
    for (int32 I=0; I<Seeds.Num(); ++I)
    {
        const FSeed& S=Seeds[I];
        const double Age=Time*double(S.Rate)+S.Phase;
        const double Count=FMath::FloorToDouble(Age);
        const float Phase=float(Age-Count);
        if (Phase>=Fall && I%4!=0) continue;
        FVector Impact(NearbyCell(S.X+Count*925.73,Focus.X),
                       NearbyCell(S.Y+Count*1821.87,Focus.Y),0);
        Impact.Z=Terrain::Height(Impact);
        if (Phase<Fall)
        {
            const float Z=(Fall-Phase)*1080.f;
            const FVector P=Impact+Upstream*(Z+2);
            const float Fade=Framing(P,Focus,Lens)*Ramp(0,.05f,Phase);
            if (Fade<.09f) continue;
            // Give the streak a consistent footprint at a distance so temporal
            // filtering keeps even the far side of the shower visible.
            const float Thickness=FMath::Clamp(float(FVector::Dist(P,Lens))*.00190f,.60f,2.25f)*.01f*S.Width*Fade;
            const float Length=FMath::Min(2*Z,18.f+20.f*S.Phase);
            Rain.Poses.Emplace(Rotation,P,FVector(Thickness,Thickness,Length*.01f));
        }
        else
        {
            const float U=(Phase-Fall)/(1.f-Fall);
            const float Fade=Framing(Impact,Focus,Lens)*(1-U);
            if (Fade<.09f) continue;
            const bool Water=FLineage::WaterAt(Impact,0.f,WaterLevel);
            Impact.Z=Water ? FTidalWater::SurfaceHeight(Impact,WaterLevel)+.46f : Impact.Z+2.f;
            if (Water)
                Foam.Ring(Impact,2+U*17,.81f*Fade,10);
            // Paired sprays arc away from the impact, losing height
            // rapidly. This produces small flecks on land without wet rings.
            if (U<.54f)
            {
                const float T=U/.54f;
                const float H=4*T*(1-T)*S.Width*5.6f;
                const FVector Arc(6*T,3*T,0);
                for (const int Side : {-1,1})
                {
                    const FVector P=Impact+Arc*Side+FVector(0,0,H);
                    Foam.Poses.Emplace(FQuat::Identity,P,FVector(.008,.008,.017)*Fade);
                }
            }
        }
    }
}

void FCoastWeather::Drift(FVector Focus,FVector Lens,float Time,int32 Climate)
{
    const bool Wind=Climate==3;
    const int Count=Wind ? 158 : (Climate==2 ? 231 : 41);
    const float Speed=Wind ? 275.f : (Climate==2 ? 79.f : 24.f);
    const double Gale=Speed*(Time+.21*FMath::Sin(.83f*Time));
    for (int I=0; I<Count; ++I)
    {
        const FSeed& S=Seeds[I];
        const float Angle=S.Phase*2*PI+Time*S.Rate;
        const double X=NearbyCell(S.X+Gale*S.Rate+23*FMath::Cos(Angle),Focus.X);
        const double Y=NearbyCell(S.Y+.33*Gale*S.Rate+41*FMath::Sin(Angle*.78f),Focus.Y);
        const double Z=14+S.Phase*S.Phase*(Wind ? 168 : 321)+26*FMath::Sin(Angle*1.63f);
        const FVector P(X,Y,Terrain::Height(FVector(X,Y,0))+FMath::Max(4.,Z));
        const float Fade=Framing(P,Focus,Lens)*(.66f+.34f*FMath::Sin(Angle*2.27f));
        if (Fade<.05f) continue;
        const double Size=S.Width*Fade*.01;
        if (Wind)
        {
            const FQuat Tumble=FRotator(Angle*84,Angle*31,Angle*151).Quaternion();
            Dust.Poses.Emplace(Tumble,P,FVector(6.1,2.4,.41)*Size);
        }
        else Dust.Poses.Emplace(FQuat::Identity,P,FVector(.94,.88,1.28)*Size);
    }
}

void FCoastWeather::Footfalls(FVector Focus,float Time,bool Reset)
{
    const double Travel=FVector::DistSquared2D(LastStep,Focus);
    if (Reset || Travel>220.*220.)
    {
        for (FStep& Step : Steps) Step.Birth=-10;
        LastStep=Focus;
    }
    else if (Travel>60.*60.)
    {
        if (FLineage::WaterAt(Focus,30.f,WaterLevel))
        {
            FVector Side=(Focus-LastStep).GetSafeNormal2D().RotateAngleAxis(90.,FVector::UpVector);
            FVector Contact=Focus+Side*(NextStep%2 ? 13 : -13);
            Steps[NextStep]={Contact,Time};
            NextStep=(NextStep+1)%6;
        }
        LastStep=Focus;
    }
    for (const FStep& Step : Steps)
    {
        const float Age=(Time-Step.Birth)/.67f;
        if (Age<0 || Age>1) continue;
        FVector Surface=Step.Center;
        if (!FLineage::WaterAt(Surface,0.f,WaterLevel)) continue;
        Surface.Z=FTidalWater::SurfaceHeight(Surface,WaterLevel)+.46f;
        Foam.Ring(Surface,8+32*Age,1.33f*(1-Age),17);
        if (Age<.24f)
        {
            const float U=Age/.24f;
            for (int J=0; J<5; ++J)
            {
                const double A=UE_DOUBLE_PI*.4*J;
                const FVector Spray(U*19*FMath::Cos(A),U*19*FMath::Sin(A),37*U*(1-U));
                Foam.Poses.Emplace(FQuat::Identity,Surface+Spray,FVector(.012,.012,.022)*(1.f-U));
            }
        }
    }
}

void FCoastWeather::Update(UDirectionalLightComponent* Sun,UExponentialHeightFogComponent* Haze,
                           FVector Focus,float Time,int32 Climate,bool Title,float Tide)
{
    if (Title) { Time=0; Climate=0; Tide=0; }
    const bool Reset=Climate!=LastClimate || Time<LastTime || Time-LastTime>1.f || FMath::Abs(Tide-WaterLevel)>.1f;
    if (!Reset && Time==LastTime && Tide==WaterLevel) return;
    WaterLevel=Tide;
    if (Reset || Time-LastLight>=1.f/30.f)
    {
        Illuminate(Sun,Haze,Time,Climate);
        LastLight=Time;
    }
    Rain.Poses.Reset();
    Dust.Poses.Reset();
    Foam.Poses.Reset();
    if (!Title && !Seeds.IsEmpty())
    {
        FVector Lens=Focus+FVector(0,0,150);
        if (Sun && Sun->GetWorld())
        {
            const auto* PC=Sun->GetWorld()->GetFirstPlayerController();
            if (PC && PC->PlayerCameraManager)
                Lens=PC->PlayerCameraManager->GetCameraLocation();
        }
        Focus.Z=Terrain::Height(Focus);
        if (Climate==1) Shower(Focus,Lens,Time);
        else Drift(Focus,Lens,Time,Climate);
        Footfalls(Focus,Time,Reset);
    }
    Rain.Submit();
    Dust.Submit();
    Foam.Submit();
    LastClimate=Climate;
    LastTime=Time;
}



void FCoastWeather::Underwater(UDirectionalLightComponent* Sun,UExponentialHeightFogComponent* Haze,int Season)
{
    if (LastClimate==-2-Season) return;
    LastClimate=-2-Season;
    LastLight=-1;
    const bool Storm=Season==3;
    if (Sun)
    {
        Sun->SetWorldRotation(FRotator(-61,38,0));
        Sun->SetLightColor(Season==2 ? FLinearColor(.97f,.94f,.72f) : FLinearColor(.62f,.91f,1.f));
        Sun->SetIntensity(Storm ? 2.8f : 3.85f);
        Sun->SetLightSourceAngle(3.f);
        Sun->SetShadowAmount(.52f);
        Sun->SetCastShadows(true);
    }
    if (Moon) { Moon->SetIntensity(0); Moon->SetCastShadows(false); }
    if (Skylight)
    {
        Skylight->SetLightColor(FLinearColor(.45f,.86f,1.f));
        Skylight->SetIntensity(1.02f);
    }
    if (Haze)
    {
        const FLinearColor Colors[]={{.012f,.20f,.26f},{.026f,.24f,.22f},{.042f,.17f,.26f},{.033f,.087f,.19f}};
        Haze->SetFogHeightFalloff(.001f);
        Haze->SetStartDistance(250);
        Haze->SetFogDensity(Storm ? .53f : .41f);
        Haze->SetFogInscatteringColor(Colors[Season]);
        Haze->SetDirectionalInscatteringColor(FLinearColor(.025f,.08f,.12f));
        Haze->SetFogMaxOpacity(1.f);
    }
}

void FCoastWeather::AboveForest(UDirectionalLightComponent* Sun,UExponentialHeightFogComponent* Haze)
{
    if (LastClimate==-11) return;
    LastClimate=-11;
    LastLight=-1;
    if (Sun)
    {
        Sun->SetWorldRotation(FRotator(-36,139,0));
        Sun->SetLightColor(FLinearColor(1.f,.80f,.55f));
        Sun->SetIntensity(5.4f);
        Sun->SetLightSourceAngle(2.3f);
        Sun->SetShadowAmount(.73f);
        Sun->SetCastShadows(true);
    }
    if (Moon) { Moon->SetIntensity(0); Moon->SetCastShadows(false); }
    if (Skylight)
    {
        Skylight->SetLightColor(FLinearColor(.74f,.92f,1.f));
        Skylight->SetIntensity(1.29f);
    }
    if (Haze)
    {
        Haze->SetFogHeightFalloff(.001f);
        Haze->SetStartDistance(270);
        Haze->SetFogDensity(.109f);
        Haze->SetFogInscatteringColor(FLinearColor(.20f,.33f,.36f));
        Haze->SetDirectionalInscatteringColor(FLinearColor(.57f,.38f,.17f));
        Haze->SetDirectionalInscatteringStartDistance(1750);
        Haze->SetDirectionalInscatteringExponent(4.f);
        Haze->SetFogMaxOpacity(1.f);
    }
}
