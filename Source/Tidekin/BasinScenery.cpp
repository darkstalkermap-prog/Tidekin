#include "BasinScenery.h"
#include "Highlands.h"
#include "Terrain.h"

#include "Components/InstancedStaticMeshComponent.h"
#include "Engine/CollisionProfile.h"
#include "Engine/StaticMesh.h"
#include "GameFramework/Actor.h"
#include "Math/RandomStream.h"

namespace BasinScenery
{
namespace
{
    FVector Radial(float Angle, float Distance)
    {
        return {Distance * FMath::Cos(Angle), Distance * FMath::Sin(Angle), 0};
    }

    // Match the Blender terrain contour in Art/Habitat.py. Imported Y is reversed.
    float Shore(float Angle)
    {
        float A = -Angle;
        return 788 + 37*FMath::Sin(3*A+1) + 26*FMath::Sin(7*A)
             - 12*FMath::Cos(13*A+.6f) + 7*FMath::Sin(23*A+.5f);
    }

    struct FPool { FVector Position; float Radius; };
    const FPool Pools[] = {{{0,-6600,0},1050},{{-2380,-6110,0},420},{{2460,-6850,0},460}};

    float WaterDistance(FVector Point)
    {
        double Clearance=1.e6;
        for (const auto& Pond : Pools)
            Clearance=FMath::Min(Clearance,FVector::Dist2D(Pond.Position,Point)-Pond.Radius);
        return float(Clearance);
    }

    using FPillar=Highlands::FFootprint;

    // Generate the same sites for movement and rendering, even before opening a level.
    // Keeping the expanded footprints disjoint gives the family space to follow.
    struct FAtlas
    {
        TMap<FName,TArray<FTransform>> Groups;
        TArray<FPillar> Blockers;
        // Ellipsoids above walkable openings only obstruct the camera.
        struct FCanopy { FVector Center, Axes; };
        TArray<FCanopy> Canopies;
        FRandomStream Stream{92873};

        float Roll(float Low,float High) { return Stream.FRandRange(Low,High); }
        void Bridge(FVector P,float Scale,float Yaw)
        {
            const FQuat Turn=FRotator(0,Yaw,0).Quaternion();
            const FVector Along=Turn.GetForwardVector();
            const FVector Half=Along*(440*Scale);
            const double A=Terrain::Height(P-Half),B=Terrain::Height(P+Half);
            const FVector Grade=(Along+FVector(0,0,(B-A)/(880*Scale))).GetSafeNormal();
            const FQuat Tilt=FQuat::FindBetweenNormals(Along,Grade);
            const FVector Pivot=P+FVector(0,0,.5*(A+B)-9.*Scale);
            const FTransform Frame(Tilt*Turn,Pivot,FVector(Scale));
            Groups.FindOrAdd(TEXT("Rib")).Add(Frame);
            for (int Side : {-1,1})
                Blockers.Add({P+Half*Side,136.*Scale,FMath::Max(A,B)+590.*Scale});
            // Follow the same curved spine used when modeling the rib.
            for (int K=2;K<=14;++K)
            {
                const double Angle=UE_DOUBLE_PI*K/16.;
                const double U=FMath::Cos(Angle),V=FMath::Sin(Angle);
                const FVector Center=Frame.TransformPosition(FVector(440*U,-134*U*V,633*V-34));
                Canopies.Add({Center,FVector((149.-65.*V)*Scale)});
            }
        }

        bool Plant(FName Name, FVector P, FVector Scale,double Radius,double Height)
        {
            // Keep the original planting sequence and all three old habitats.
            if (P.Size2D()+Radius+122 > 9200 || P.Size2D()-Radius < 4530) return false;
            if (P.Y<0 && WaterDistance(P)<Radius+80) return false;
            for (const FPillar& Old : Blockers)
                if (FVector::DistSquared2D(P,Old.Base)<FMath::Square(Radius+Old.Radius+242)) return false;
            const FVector N=Terrain::Normal(P);
            const bool Tree=Name==TEXT("Redspire") || Name==TEXT("Mangrove");
            const double Ground=Terrain::Height(P);
            FVector Root=P;
            Root.Z=Ground;
            const auto Yaw=FRotator(0,Roll(-180,180),0).Quaternion();
            FQuat Orientation=Yaw;
            if (Tree)
            {
                // The lowest roots on the downhill side may be well below
                // the pivot. Sink those buttresses without tipping the trunk.
                Root.Z-=FMath::Max(0.,Radius*1.55*N.Size2D()-9.*Scale.Z);
            }
            else if (Name==TEXT("CinderCap"))
                Orientation=FQuat::FindBetweenNormals(FVector::UpVector,N)*Yaw;
            // The large pieces of flint extend well below the ground plane.
            // Keep them upright so the visible rock still fits its footprint.
            Groups.FindOrAdd(Name).Emplace(Orientation,Root,Scale);
            Blockers.Add({P,Radius,Ground+Height});
            return true;
        }

        FAtlas()
        {
            // The original east gate is one mesh with both feet in world space.
            const double Base=FMath::Min(Terrain::Height({6690,981,0}),Terrain::Height({6690,-981,0}));
            Groups.FindOrAdd(TEXT("Gate")).Emplace(FQuat::Identity,FVector(0,0,Base));
            for (int Side : {-1,1}) Blockers.Add({{6690,Side*981.,0},630.,Base+1570.});
            Canopies.Add({FVector(6520,0,Base+1270.),FVector(427,866,319)});
            Bridge({0,-8130,0},1.90f,-7);
            Bridge({-1540,-5520,0},1.11f,-19);
            Bridge({2140,-7810,0},.79f,51);
            Bridge({3850,-6140,0},1.34f,62);
            Bridge({-4640,-5010,0},1.36f,-54);

            // The grove has tall sheltering scarlet trees and sheltered cup fungi.
            auto Tree=[&](FVector P,float S)
            {
                Plant(TEXT("Redspire"),P,FVector(S,S,S*Roll(.89f,1.15f)),139*S,1020*S);
            };
            Tree({-945,5870,0},1.63f);
            Tree({1270,6560,0},1.84f);
            Tree({-260,8120,0},2.05f);
            Plant(TEXT("CinderCap"),{895,5300,0},FVector(1.18),140,370);
            Plant(TEXT("CinderCap"),{-700,6910,0},FVector(1.72),221,558);
            // A gap between the western spires marks the old migration trail.
            for (int Side : {-1,1})
                Plant(TEXT("Flint"),{-6890,Side*824.,0},{7,7,Side>0 ? 38. : 31.},413,2010);
            for (int I=0; I<114; ++I)
            {
                FVector P(Roll(-6500,6500),Roll(4610,8680),0);
                if (FMath::Abs(P.X)<520 && P.Y<7620) continue;
                Tree(P,Roll(.66f,1.31f));
            }
            for (int I=0; I<83; ++I)
            {
                FVector P(Roll(-6200,6400),Roll(4540,8640),0);
                if (FMath::Abs(P.X)<530) continue;
                float S=Roll(.53f,1.09f);
                Plant(TEXT("CinderCap"),P,FVector(S),127*S,317*S);
            }
            for (int I=0; I<153; ++I)
            {
                FVector P=Radial(Roll(-PI,PI),Roll(4900,8710));
                if (FMath::Abs(P.Y)<590 || P.Y>4430 || (P.Y<-4100 && FMath::Abs(P.X)<3550)) continue;
                if (I%3==0)
                {
                    float S=Roll(.61f,1.18f);
                    Plant(TEXT("Mangrove"),P,FVector(S),176*S,932*S);
                }
                else
                {
                    float S=Roll(1.6f,4.2f), Z=S*Roll(.76f,1.57f);
                    Plant(I%2 ? TEXT("Flint") : TEXT("Boulder"),P,{S,S,Z},53*S,49*Z);
                }
            }
        }
    };

    const FAtlas& Atlas()
    {
        static const FAtlas Data;
        return Data;
    }

    struct FMeadow
    {
        FRandomStream Seed{815204};
        TMap<FName,TArray<FTransform>> Groups;

        float R(float Min, float Max) {return Seed.FRandRange(Min,Max);}
        float Spin() {return R(-PI, PI);}
        void Place(FName Name, FVector P, FVector S, float Tilt = 0)
        {
            FQuat Orientation=FRotator(Tilt,R(-180,180),0).Quaternion();
            if (P.SizeSquared2D()>FMath::Square(3900.) && Name!=TEXT("MineralPool") && Name!=TEXT("Raft"))
            {
                P.Z+=Terrain::Height(P);
                Orientation=FQuat::FindBetweenNormals(FVector::UpVector,Terrain::Normal(P))*Orientation;
            }
            Groups.FindOrAdd(Name).Emplace(Orientation,P,S);
        }

        void Wetlands()
        {
            // Clear water in the middle provides an escape from the hunter.
            // Keep low reeds and open patches near the western approach.
            for (int I=0; I<48; ++I)
            {
                const float A=Spin(), Coast=Shore(A);
                const FVector Edge=Radial(A,Coast);
                const bool bWest = FMath::Abs(A)>2.75f;
                const bool bEast = FMath::Abs(A)<.40f;
                if (!bWest && !bEast && I%2==0)
                {
                    const FVector Base=Edge+Radial(A,R(-11,54));
                    for (int J=0; J<6; ++J)
                    {
                        FVector P=Base+Radial(Spin(),R(1,52));
                        float S=R(.55f,1.25f);
                        Place(TEXT("Sedge"),P,FVector(S,S,S*R(.6f,1.1f)));
                    }
                    Place(TEXT("Raft"),Radial(A,Coast-R(63,186)),FVector(R(.75f,1.67f),R(.8f,1.7f),1));
                }
                for (int J=0; J<15; ++J)
                {
                    float S=R(.045f,.37f);
                    FVector P=Edge+Radial(Spin(),R(7,147));
                    Place(TEXT("Pebble"),P,FVector(S,S*.67,S*.45));
                }
            }
        }

        void Grasses()
        {
            // Clusters leave bare paths in between. The starting camera, pond
            // and three sunfruit patches have room for the first family.
            // Sparse pioneer ground cover on either side of the bare trail.
            for (int I=0; I<880; ++I)
            {
                FVector Patch=Radial(Spin(),R(939,4110));
                const float Width=R(.56f,1.24f);
                const float Height=R(.21f,.57f);
                for (int J=0; J<4; ++J)
                {
                    FVector P=Patch+Radial(Spin(),R(3,45));
                    P.Z=1;
                    Place(I%4 ? TEXT("Grass") : TEXT("Straw"),P,FVector(Width,Width,Height));
                }
            }
            for (int I=0; I<1360; ++I)
            {
                const float A=Spin(), Distance=R(930,5090);
                FVector P=Radial(A,Distance);
                const float Clear=FMath::Abs(P.Y+100*FMath::Sin(P.X*.005));
                const bool bTrail = P.X < -640 && Clear<308 && Distance<2600;
                const bool bEdge = Distance>3960;
                if (bTrail && R(0,1)<.66) continue;
                const float H=bTrail ? R(.16f,.33f) : bEdge ? R(1,2.1f) : R(.46f,1.26f);
                const FName Grass = Seed.FRand()<.32f ? TEXT("Straw") : TEXT("Grass");
                for (int J=0; J<10; ++J)
                {
                    const float W=R(.73f,1.75f);
                    FVector Root=P+Radial(Spin(),R(2,100));
                    if (Root.SizeSquared()<FMath::Square(876.0)) continue;
                    Root.Z=1;
                    Place(Grass,Root,FVector(W,W,H*R(.56f,1.18f)));
                }
                if (!bTrail && I%5==0)
                {
                    const float S=H*R(.58f,1.2f);
                    Place(TEXT("Fern"),P,FVector(S));
                }
                if (I%12==0)
                    Place(TEXT("Timber"),P+FVector(0,0,.5),FVector(R(.47f,.78f)));
                if (I%5==0)
                {
                    for (int J=0; J<6; ++J)
                    {
                        const float S=R(.03f,.23f);
                        Place(TEXT("Pebble"),P+Radial(Spin(),R(3,111)),FVector(S,S*.71,S*.48));
                    }
                }
            }
        }

        void OuterHabitats()
        {
            for (const auto& Group : Atlas().Groups)
            {
                Groups.FindOrAdd(Group.Key).Append(Group.Value);
                if (Group.Key!=TEXT("Redspire")) continue;
                for (const auto& Tree : Group.Value)
                {
                    FVector Base=Tree.GetTranslation();
                    for (int J=0; J<14; ++J)
                    {
                        FVector P=Base+Radial(Spin(),R(143,472));
                        Place(TEXT("Litter"),P,FVector(R(.72f,1.46f)));
                        if (J%4==0) Place(TEXT("CinderBed"),P,FVector(R(.58f,1.35f)));
                        else if (J%3==0) Place(TEXT("Fern"),P,FVector(R(.72f,1.30f)));
                    }
                }
            }

            for (const FPool& Pond : Pools)
            {
                const float S=Pond.Radius/788;
                Place(TEXT("MineralPool"),Pond.Position,FVector(S,S,1));
                int Patches=FMath::RoundToInt(Pond.Radius/23);
                for (int I=0; I<Patches; ++I)
                {
                    const float A=Spin();
                    FVector P=Pond.Position+Radial(A,Pond.Radius+R(-18,102));
                    for (int J=0; J<6; ++J)
                    {
                        FVector Q=P+Radial(Spin(),R(8,89));
                        const float H=R(.5f,1.24f);
                        Place(J%3 ? TEXT("Sedge") : TEXT("SilkRush"),Q,FVector(H));
                    }
                    if (I%3==0)
                    {
                        auto Raft=Pond.Position+Radial(A,Pond.Radius*R(.63f,.87f));
                        Place(TEXT("Raft"),Raft+FVector(0,0,1.1),FVector(R(.84f,1.41f)));
                    }
                    for (int J=0; J<11; ++J)
                    {
                        const float T=R(.06f,.33f);
                        Place(TEXT("Pebble"),P+Radial(Spin(),R(0,131)),FVector(T,T*.8,T*.5));
                    }
                }
            }

            // Patches of grass follow the wet margins. The centerlines through
            // both biomes stay open so a player can read the shoreline ahead.
            for (int I=0; I<3410; ++I)
            {
                const FVector P=Radial(Spin(),R(4790,9810));
                if (P.Y<0 && WaterDistance(P)<53) continue;
                const bool bReed=P.Y<-3910;
                const bool bWood=P.Y>3850;
                const bool bTrail=FMath::Abs(P.X)<422 || FMath::Abs(P.Y)<410;
                const float H=bTrail ? R(.18f,.54f) : R(.63f,1.52f);
                if (bReed && I%5==0) Place(TEXT("SilkRush"),P,FVector(H*.83));
                if (bWood && I%3==0) Place(TEXT("Litter"),P,FVector(R(.66f,1.36f)));
                if (!bTrail && I%8==0) Place(TEXT("Fern"),P,FVector(H*1.26));
                if (!bTrail && I%10==0) Place(TEXT("Timber"),P,FVector(H*.84));
                FName Grass=(bReed || (I%5 && !bWood)) ? TEXT("Grass") : TEXT("Straw");
                for (int J=0; J<8; ++J)
                {
                    FVector Q=P+Radial(Spin(),R(0,126));
                    Q.Z=1;
                    const float W=R(.72f,1.85f);
                    Place(Grass,Q,FVector(W,W,H*R(.57f,1.12f)));
                }
            }
        }

        void Register(AActor* Owner)
        {
            for (const auto& Batch : Groups)
            {
                const FName Name=Batch.Key;
                const bool bFloor=Name==TEXT("Floor");
                const FString Path=bFloor ? FString(TEXT("/Engine/BasicShapes/Cube.Cube"))
                    : FString::Printf(TEXT("/Game/Basin/Habitat/%s.%s"),*Name.ToString(),*Name.ToString());
                auto* Shape=LoadObject<UStaticMesh>(nullptr,*Path);
                if (!ensure(Shape)) continue;
                auto* Mesh=NewObject<UInstancedStaticMeshComponent>(Owner);
                Mesh->SetupAttachment(Owner->GetRootComponent());
                // Only floating leaf beds ride the tide. Their seed positions
                // and the anchored reeds stay consistent with the ebb coast.
                const bool bFloating=Name==TEXT("Raft");
                Mesh->SetMobility(bFloating ? EComponentMobility::Movable : Owner->GetRootComponent()->GetMobility());
                if (bFloating) Mesh->ComponentTags.Add(TEXT("TidalLilies"));
                Mesh->SetStaticMesh(Shape);
                Mesh->SetCanEverAffectNavigation(false);
                Mesh->SetCollisionProfileName(bFloor
                    ? UCollisionProfile::BlockAll_ProfileName : UCollisionProfile::NoCollision_ProfileName);
                Mesh->SetGenerateOverlapEvents(false);
                bool bGrass=Name==TEXT("Grass") || Name==TEXT("Straw");
                if (bGrass || Name==TEXT("Sedge") || Name==TEXT("Fern") || Name==TEXT("SilkRush"))
                    Mesh->ComponentTags.Add(TEXT("SoftPlants"));
                bool bSmall=bGrass || Name==TEXT("Timber") || Name==TEXT("Pebble") || Name==TEXT("Litter");
                bool bMedium=Name==TEXT("Sedge") || Name==TEXT("SilkRush") || Name==TEXT("CinderBed")
                     || Name==TEXT("Fern") || Name==TEXT("Raft");
                // The hidden support plane is the only source of collision.
                Mesh->SetVisibility(!bFloor);
                Mesh->SetCastShadow(!bFloor && Name!=TEXT("Lagoon") && Name!=TEXT("MineralPool") && Name!=TEXT("Litter"));
                Mesh->SetVisibleInRayTracing(!bSmall && !bFloor);
                Mesh->SetAffectDistanceFieldLighting(!bSmall && !bFloor);
                if (bSmall) Mesh->SetCullDistances(2900,3800);
                if (bMedium) Mesh->SetCullDistances(4250,5550);
                Mesh->AddInstances(Batch.Value,false,false,false);
                Mesh->RegisterComponent();
            }
        }
    };
}

FVector Resolve(FVector Pos,float Radius)
{
    Pos=Pos.GetClampedToMaxSize2D(RadiusLimit);
    // Snow quartz grows in two adjoining rows. Use a continuous surface
    // across each row so a paw cannot slip into a gap between crystals.
    if (Pos.X>17350 && Pos.X<19000)
    {
        const double Sign=Pos.Y>=0 ? 1. : -1.;
        const FVector Axis(FMath::Clamp(Pos.X,17830.,18574.),Sign*637.,Pos.Z);
        const FVector D=Pos-Axis;
        if (D.SizeSquared2D()<FMath::Square(218.+Radius))
            Pos=Axis+(D.IsNearlyZero() ? FVector(0,-Sign,0) : D.GetSafeNormal2D())*(218.01+Radius);
    }
    if (Pos.X<-13550 && Pos.X>-16200)
    {
        // The vault has two solid flanks, with a walkable passage in between.
        for (double Sign:{-1.,1.})
        {
            const FVector Axis(FMath::Clamp(Pos.X,-15660.,-14120.),Sign*785.,Pos.Z);
            const FVector D=Pos-Axis;
            if (D.SizeSquared2D()<FMath::Square(385.+Radius))
                Pos=Axis+(D.IsNearlyZero() ? FVector(0,-Sign,0) : D.GetSafeNormal2D())*(385.01+Radius);
        }
    }
    if (Pos.SizeSquared2D()<FMath::Square(4280.0)) return Pos;
    const double Clearance=FMath::Max(0.f,Radius);
    // Placement reserves a minimum 242 cm between footprints, so one
    // radial projection suffices for animal radii and for plant placement.
    const double Range=Pos.Size2D();
    for (const FPillar& B : Range>9250 ? Highlands::Obstacles() : Atlas().Blockers)
    {
        const double R=B.Radius+Clearance;
        FVector D=Pos-B.Base;
        D.Z=0;
        if (D.SizeSquared()>=R*R) continue;
        FVector Normal=D.IsNearlyZero() ? -B.Base.GetSafeNormal2D() : D.GetSafeNormal();
        Pos=B.Base+Normal*(R+.01)+FVector(0,0,Pos.Z);
    }
    return Pos.GetClampedToMaxSize2D(RadiusLimit);
}

FVector Camera(FVector Target,FVector Eye)
{
    const double Range=FMath::Max(Target.SizeSquared2D(),Eye.SizeSquared2D());
    if (Range<FMath::Square(4280.0)) return Eye;
    const FVector Delta=Eye-Target;
    const double A=Delta.SizeSquared2D();
    constexpr double Lens=15.;
    double Fraction=1.;
    auto Sweep=[&](const TArray<FPillar>& Group)
    {
    for (const FPillar& B : Group)
    {
        const double Top=B.Height+Lens;
        if (Target.Z>Top && Eye.Z>Top) continue;
        double Enter=0, Leave=Fraction;
        if (Target.Z>Top) Enter=(Top-Target.Z)/Delta.Z;
        else if (Eye.Z>Top) Leave=FMath::Min(Leave,(Top-Target.Z)/Delta.Z);
        const FVector D=Target-B.Base;
        const double C=D.SizeSquared2D()-FMath::Square(B.Radius+Lens);
        if (A>.0001)
        {
            const double Along=Delta.X*D.X+Delta.Y*D.Y;
            const double Disc=Along*Along-A*C;
            if (Disc<=0) continue;
            const double Root=FMath::Sqrt(Disc);
            Enter=FMath::Max(Enter,(-Along-Root)/A);
            Leave=FMath::Min(Leave,(-Along+Root)/A);
        }
        else if (C>0) continue;
        // Ignore a contact already enclosing a lagged focus after switching.
        if (Enter>0 && Enter<Leave) Fraction=Enter;
    }
    };
    Sweep(Atlas().Blockers);
    if (Range>FMath::Square(9250.)) Sweep(Highlands::Obstacles());
    if (FMath::Max(Target.X,Eye.X)>17400. && FMath::Min(Target.X,Eye.X)<19000.)
    {
        const int Samples=FMath::CeilToInt(Delta.Size()/12.);
        for (int I=1;I<=Samples && I<=Fraction*Samples;++I)
        {
            const FVector At=Target+Delta*(double(I)/Samples);
            const double DX=At.X-FMath::Clamp(At.X,17830.,18574.);
            if (FMath::Square(DX)+FMath::Square(FMath::Abs(At.Y)-637.)<233.*233. &&
                At.Z<Terrain::Height(At)+967.)
            {
                Fraction=double(I-1)/Samples;
                break;
            }
        }
    }
    if (FMath::Min(Target.X,Eye.X)<-13500. && FMath::Max(Target.X,Eye.X)>-16300.)
    {
        const int Samples=FMath::CeilToInt(Delta.Size()/14.);
        for (int I=1; I<=Samples && I<=Fraction*Samples; ++I)
        {
            const FVector At=Target+Delta*(double(I)/Samples);
            const double U=FMath::Abs(At.Y);
            if (U>1270 || At.X>-13935 || At.X<-15845) continue;
            const double Z=(At.Z-Terrain::Height(FVector(At.X,0,0))+141.)/1.19;
            if ((U>397 || U*U+Z*Z>FMath::Square(488.)) && U*U+Z*Z<FMath::Square(1280.))
            {
                Fraction=double(I-1)/Samples;
                break;
            }
        }
    }
    // Test the view segment in the local unit sphere of each overhang.
    // A low camera can pass beneath a rib even when a high boom must retract.
    for (const auto& Bridge:Atlas().Canopies)
    {
        const FVector Radii=Bridge.Axes+FVector(Lens);
        const FVector Origin=(Target-Bridge.Center)/Radii;
        const FVector Direction=Delta/Radii;
        const double Len=Direction.SizeSquared();
        if (Len<1.e-10) continue;
        const double Along=Origin.Dot(Direction);
        const double Disc=Along*Along-Len*(Origin.SizeSquared()-1.);
        if (Disc<=0.) continue;
        const double Hit=(-Along-FMath::Sqrt(Disc))/Len;
        if (Hit>0. && Hit<Fraction) Fraction=Hit;
    }
    return Target+Delta*Fraction;
}

void Build(AActor* Owner, UMaterialInterface*)
{
    if (!ensure(Owner && Owner->GetRootComponent())) return;
    FMeadow Basin;
    Basin.Groups.FindOrAdd(TEXT("Floor")).Emplace(FQuat::Identity,FVector(0,0,-100),FVector(380,380,2));
    // Highlands supplies a single continuous surface from pond to mountains.
    Basin.Groups.FindOrAdd(TEXT("Lagoon")).Add(FTransform::Identity);
    Basin.Wetlands();
    Basin.Grasses();
    Basin.OuterHabitats();
    Basin.Register(Owner);
    Highlands::Build(Owner);
}
}




