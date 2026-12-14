#pragma once

class AHUD;

namespace Orra
{
    // Viewport dimensions are in virtual units. K converts units to pixels.
    void Draw(AHUD& Hud, float W, float H, float K, float Time);
}

