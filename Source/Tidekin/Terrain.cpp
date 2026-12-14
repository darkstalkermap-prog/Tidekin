#include "Terrain.h"
#include "CoreMinimal.h"

namespace Terrain
{
double RiverX(double Y)
{
    return -16600.+235.*FMath::Sin(Y*.00112)+65.*FMath::Sin(Y*.00231);
}

double RiverDistance(const FVector& P)
{
    const double Y=FMath::Clamp(P.Y,-4410.,4410.);
    return FVector2D(P.X-RiverX(Y),P.Y-Y).Size();
}
namespace
{
    // The lowest passage is the lake bed. Each foot trail crosses a saddle,
    // descends through its own hollow and climbs to a nearly level overlook.
    double Hills(double X,double Y,double R)
    {
        if (R<=4100. || R>=18700.) return 0.;
        auto Rise=[R](double Low,double High) { return FMath::SmoothStep(Low,High,R); };
        const double Trail=X>0.
            ? 348.*Rise(4100.,6500.)-138.*Rise(6700.,8130.)+537.*Rise(8130.,10850.)-538.*Rise(11300.,15100.)
            : 417.*Rise(4100.,6660.)-350.*Rise(6700.,8830.)+344.*Rise(8830.,10850.)-201.*Rise(11400.,15200.);
        const double Side=FMath::SmoothStep(350.,5070.,FMath::Abs(Y));
        const double Furrow=FMath::Sin(X*.00094+Y*.00037)+.7*FMath::Cos(Y*.00116-X*.00021);
        const double Ripple=36.*FMath::Cos(.00182*X-.00104*Y)+19.*FMath::Sin(.0012*X+.00256*Y);
        const double Wood=226.+58.*Furrow+Ripple-86.*FMath::Cos(.0009*X+.22*FMath::Sin(.002*Y));
        const double Fen=173.+40.*Furrow+.7*Ripple;
        const double Ridge=270.+109.*FMath::Sin(.00083*X+.00036*Y)+90.*FMath::Cos(Y*.00074+.00053*X);
        const double Outer=(Y>0. ? Wood : Fen)*Rise(4100.,7550.)+Rise(7780.,12400.)*Ridge;
        double Z=FMath::Lerp(Trail,Outer,Side);
        Z+=FMath::SmoothStep(360.,2650.,FMath::Abs(Y))*(1.-Side)*
           (164.+51.*FMath::Sin(.00138*X+.0012*Y))*Rise(4300.,6900.);

        // Use the flooded bounds plus a flat margin for the mineral lagoons.
        // The margin includes a full diagonal of the interpolation grid.
        if (Y<-2300.)
        {
            auto Edge=[X,Y](double A,double B,double Padding)
            {
                return FMath::Sqrt(FMath::Square(X-A)+FMath::Square(Y-B))-Padding;
            };
            const double Margin=FMath::Min3(Edge(0.,-6600.,1740.),Edge(-2380.,-6110.,830.),Edge(2460.,-6850.,870.));
            Z*=FMath::SmoothStep(0.,2270.,Margin);
        }
        return Z*(1.-Rise(14500.,18700.));
    }

    // The horizon continues outside the camera's maximum reach. No separate
    // skirt or buried floor intersects the foothills as the camera pulls up.
    double Elevation(double X,double Y)
    {
        const double R=FMath::Sqrt(X*X+Y*Y);
        if (R<=12400.) return Hills(X,Y,R);
        // Blend the last highland ledge into a continuous mountain chain.
        const double Arc=12400./R;
        const double Base=Hills(X*Arc,Y*Arc,12400.);
        const double East=FMath::SmoothStep(-7600.,8600.,X);
        const double Ridge=801.+East*503.+89.*FMath::Cos(.00066*Y)+54.*FMath::Sin(.00062*X+.00041*Y);
        double Z=FMath::Lerp(Base,Ridge,FMath::SmoothStep(12400.,18900.,R));
        if (X<-12000.)
        {
            const double Valley=FMath::SmoothStep(12400.,15600.,-X)*(1.-FMath::SmoothStep(5010.,9700.,FMath::Abs(Y)));
            const double Bank=RiverDistance(FVector(X,Y,0.));
            const double Floor=277.+65.*FMath::SmoothStep(42.,627.,Bank)+
                121.*FMath::SmoothStep(630.,2990.,Bank)*(1.+.31*FMath::Sin(Y*.0012));
            Z=FMath::Lerp(Z,Floor,Valley);
        }
        if (R<=19800.) return Z;
        auto Wave=[X,Y](double W) { return double(FMath::PerlinNoise2D(FVector2D(X/W,Y/W))); };
        const double Meadow=FMath::SmoothStep(19800.,24600.,R)*(61.+63.*Wave(1360)+25.*Wave(580));
        const double Folds=FMath::SmoothStep(20600.,25200.,R+460.*Wave(1400))*(245.+231.*Wave(2050)+173.*Wave(3700));
        const double Cut=FMath::Abs(Wave(4430))+.34*FMath::Abs(Wave(1980));
        const double Rock=FMath::SmoothStep(21400.,26500.,R+1200.*Wave(2480))*(310.+960.*Cut+287.*Wave(890));
        const double Pass=FMath::SmoothStep(1200.,6300.,FMath::Abs(Y+1320.*Wave(3700)));
        const double Summit=FMath::SmoothStep(24200.,32700.,R)*(695.+1370.*Cut+1440.*Pass+1130.*Wave(6610)+409.*Wave(1030));
        return Z+FMath::Max(0.,Meadow+Folds+Rock+Summit);
    }

    struct FField
    {
        static constexpr int Width=2*HalfCells+1;
        float Points[Width][Width];

        FField()
        {
            for (int J=0;J<Width;++J)
                for (int I=0;I<Width;++I)
                    Points[J][I]=float(Elevation(I*Cell-Extent,J*Cell-Extent));
        }
    };
}

double Height(const FVector& P)
{
    if (FMath::Abs(P.X)>Extent || FMath::Abs(P.Y)>Extent)
        return Elevation(P.X,P.Y);
    if (FMath::Abs(P.X)<2750. && FMath::Abs(P.Y)<2750.) return 0.;

    static const FField Grid;
    const double X=(P.X+Extent)/Cell,Y=(P.Y+Extent)/Cell;
    const int I=FMath::Min(FMath::FloorToInt32(X),FField::Width-2);
    const int J=FMath::Min(FMath::FloorToInt32(Y),FField::Width-2);
    const double U=X-I,V=Y-J;
    // Same southwest-to-northeast strips and B--C diagonal as the drawn
    // triangles in Highlands.cpp. Bilinear interpolation would miss the face.
    const double B=Grid.Points[J+1][I], C=Grid.Points[J][I+1];
    if (U+V<=1.) return Grid.Points[J][I]*(1.-U-V)+B*V+C*U;
    return Grid.Points[J+1][I+1]*(U+V-1.)+B*(1.-U)+C*(1.-V);
}

FVector Normal(const FVector& P)
{
    // Centered derivatives keep torsos steady across the diagonal of a quad.
    const FVector DX(Cell,0,0),DY(0,Cell,0);
    return FVector(Height(P-DX)-Height(P+DX),Height(P-DY)-Height(P+DY),2.*Cell).GetSafeNormal();
}
}
