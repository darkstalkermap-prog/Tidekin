#include "Highlands.h"

#if WITH_DEV_AUTOMATION_TESTS
#include "BasinScenery.h"
#include "Lineage.h"
#include "Nursery.h"
#include "Settlements.h"
#include "Misc/AutomationTest.h"

namespace
{
constexpr EAutomationTestFlags HighlandFlags=EAutomationTestFlags::EditorContext
    | EAutomationTestFlags::ClientContext | EAutomationTestFlags::CommandletContext
    | EAutomationTestFlags::ProductFilter;

// Use the same order as the running game, including the grown settlement.
FVector ShoreContact(const FSettlement& Town,int Tier,FVector P,float Radius)
{
    return FNurserySites::Resolve(BasinScenery::Resolve(Town.Resolve(Tier,P,Radius),Radius),Radius);
}
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHighlandRoutes,"Tidekin.Sim.HighlandRoutes",HighlandFlags)
bool FTidekinHighlandRoutes::RunTest(const FString&)
{
    FSettlement Town;
    FLineage F;
    TestTrue(TEXT("Movement and scenery share the 192 meter limit"),
        F.Radius==19200. && BasinScenery::RadiusLimit==F.Radius);
    const FVector Home=F.Kin[0].Pos;
    auto ClearTrip=[&](int Tier,const TArray<FVector>& Route)
    {
        for (int Direction:{1,-1})
        {
            const int Start=Direction>0 ? 0 : Route.Num()-1;
            for (int I=Start; Route.IsValidIndex(I+Direction); I+=Direction)
            {
                const FVector A=Route[I],B=Route[I+Direction];
                const int Steps=FMath::Max(1,FMath::CeilToInt(FVector::Dist2D(A,B)/16.));
                for (int J=0; J<=Steps; ++J)
                {
                    const FVector P=FMath::Lerp(A,B,double(J)/Steps);
                    const FVector Resolved=ShoreContact(Town,Tier,P,52);
                    if (!Resolved.Equals(P,.01))
                    {
                        AddError(FString::Printf(TEXT("Tier %d route obstructed at %s, pushed to %s"),
                            Tier,*P.ToString(),*Resolved.ToString()));
                        return false;
                    }
                }
            }
        }
        return true;
    };
    for (int Tier=0;Tier<=4;++Tier)
    {
        if (!ClearTrip(Tier,{Home,F.Bloom(4)})) return false;
        if (Tier<4)
        {
            if (!ClearTrip(Tier,{Home,F.Bloom(3)})) return false;
        }
        else
        {
            // The port and library occupy the central axis at the final tier.
            TestFalse(TEXT("The completed spaceport still blocks its foundation"),
                Town.Resolve(4,{2450,0,0},52).Equals(FVector(2450,0,0)));
            if (!ClearTrip(4,{Home,{1650,0,0},{2220,-1060,0},{3440,-1060,0},{3860,0,0},F.Bloom(3)}))
                return false;
        }
    }
    for (const int Side:{-1,1})
    {
        const FVector Outside(Side*22000.,0,17);
        const FVector Edge=ShoreContact(Town,4,Outside,52);
        TestTrue(TEXT("A built settlement leaves both edges of the new world reachable"),
            Edge.Equals(FVector(Side*19200.,0,17),.01));
        const FVector P(Side==1 ? 9970. : -10030.,Side==1 ? 900. : 780.,17);
        const double Radius=Side==1 ? 360. : 195.;
        const FVector Contact=ShoreContact(Town,4,P,52);
        TestTrue(TEXT("Rock and trunk contacts retain height and resolve in one step"),
            Contact.Z==P.Z && FMath::IsNearlyEqual(FVector::Dist2D(P,Contact),Radius+52.,.02) &&
            ShoreContact(Town,4,Contact,52).Equals(Contact,.01));
        const FVector Start(P.X,0,85), End(P.X,P.Y,201);
        const FVector Eye=BasinScenery::Camera(Start,End);
        TestTrue(TEXT("The lens withdraws before the solid and stays on its original ray"),
            Eye.Y>0 && Eye.Y<P.Y-Radius &&
            (Eye-Start).GetSafeNormal().Equals((End-Start).GetSafeNormal(),.001));
        const FVector Sky(0,0,4200);
        TestTrue(TEXT("An aerial camera clears both skyline fixtures"),
            BasinScenery::Camera(Start+Sky,End+Sky).Equals(End+Sky,.001));
    }
    const FVector Front(9600,0,70),Back(10305,0,252);
    TestTrue(TEXT("The sandstone span permits a forward and reverse camera sweep below the arch"),
        BasinScenery::Camera(Front,Back).Equals(Back,.001) &&
        BasinScenery::Camera(Back,Front).Equals(Front,.001));
    return true;
}

IMPLEMENT_SIMPLE_AUTOMATION_TEST(FTidekinHighlandForage,"Tidekin.Sim.HighlandForage",HighlandFlags)
bool FTidekinHighlandForage::RunTest(const FString&)
{
    FLineage F;
    FSettlement Town;
    const FVector Landmarks[]={F.Kin[0].Pos,{0,6600,0},{0,-6600,0},F.Bloom(3),F.Bloom(4)};
    for (int Zone=0;Zone<5;++Zone)
    {
        const FVector P=Landmarks[Zone];
        TestEqual(TEXT("Each landmark retains its habitat"),F.Region(P),Zone);
        if (Zone<3) continue;
        for (int I=0;I<12;++I)
        {
            const FVector Offset=FRotator(0,I*30,0).Vector()*520;
            F.Kin[0].Pos=ShoreContact(Town,4,P+Offset,52);
            TestTrue(TEXT("There is room to circle the bloom and study from every side"),
                F.Kin[0].Pos.Equals(P+Offset,.01) && F.NearBloom(630)==Zone);
        }
    }
    if (!TestEqual(TEXT("The world has four frontier rings and two trail caches"),F.Plants.Num(),F.CoastPlants+78)) return false;
    int Harvest[7]={};
    for (int I=F.CoastPlants;I<F.Plants.Num();++I)
    {
        const FVector P=F.Plants[I].Pos;
        const int Zone=F.Region(P);
        if ((Zone<3 || Zone>6) || P.ContainsNaN() || P.Size2D()>F.Radius-52 ||
            !ShoreContact(Town,4,P,105).Equals(P,.01) || FLineage::WaterAt(P,0,1))
        {
            AddError(FString::Printf(TEXT("Unsafe plant %d at %s"),I,*P.ToString()));
            return false;
        }
        bool Reachable=false;
        for (int K=0;K<12 && !Reachable;++K)
        {
            const FVector Approach=FRotator(0,K*30,0).Vector()*157;
            const FVector Spot=P+Approach;
            if (!ShoreContact(Town,4,Spot,52).Equals(Spot,.01) ||
                !ShoreContact(Town,4,P+Approach*.5,52).Equals(P+Approach*.5,.01)) continue;
            F.Kin[0].Pos=Spot;
            if (F.Nearby()!=I) continue;
            F.Food=30;
            F.Interact();
            Reachable=F.Plants[I].Cooldown>0 && F.Food>30;
        }
        if (!Reachable)
        {
            AddError(FString::Printf(TEXT("No open harvest approach to plant %d at %s"),I,*P.ToString()));
            return false;
        }
        ++Harvest[Zone];
    }
    TestEqual(TEXT("Dawn Spires supports 18 harvests"),Harvest[3],18);
    TestEqual(TEXT("Moonwood supports 18 harvests"),Harvest[4],18);
    TestEqual(TEXT("Frostcap supports 21 harvests"),Harvest[5],21);
    TestEqual(TEXT("Riverglow supports 21 harvests"),Harvest[6],21);
    return true;
}
#endif
