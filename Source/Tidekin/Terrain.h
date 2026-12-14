#pragma once

#include "Math/Vector.h"

// Shared ground in world centimeters. Simulated actors keep planar coordinates.
// Ground queries ignore P.Z so an already draped position is a valid input.
namespace Terrain
{
    constexpr int Cell=100;
    constexpr int HalfCells=207;
    constexpr int Extent=Cell*HalfCells;

    // Riverglow flows along the western forest. The mesh, map and wading
    // logic use the same centreline so low banks remain drinkable at night.
    double RiverX(double Y);
    double RiverDistance(const FVector& P);
    double Height(const FVector& P);
    FVector Normal(const FVector& P);
}
