# Tidekin 0.6 · The highland trails

Released locally on 14 December 2026. Open [Tidekin](../Releases/V06/Windows/Tidekin.exe) or use the desktop shortcut. This release starts with an empty save slot. [Controls and campaign guide](../README.md)

## A first expedition

Press **2** at the title and **T** on the shore. Follow the arrow to [Dawn Spires](DawnSpires.png). Press **Q** beside the Veilwings to learn Sunstripe and **E** to share nectar. Use **T** again until the arrow points at [Moonwood](Moonwood.png). Repeat at its blue bloom to learn Moonfleck. Fruit still feeds the heir.

![Veilwings over the Moonwood bloom](Veilwings.png)

After three shared meals, open **G** and tap **V** to switch coats. Hold **Shift** to compare the heir and current parent. Choose a body trait, or press **0** to pass on the coat with the same anatomy.

| Coat | Effect |
|---|---|
| [Sunstripe](Sunstripe.png) | Water lasts longer. Thirst slows by 20% and hunger increases by 8%. |
| [Moonfleck](Moonfleck.png) | Hunters pick up your scent 22% closer. Stride speed falls by 6%. |
| Reed green | Restore the founding coat and its ordinary movement and resource costs. |

## Creatures and terrain

Listen for a change from marsh calls to wind among the spires or insects and falling drops in Moonwood. Approaching a bloom brings the sound of the nearest Veilwing into earshot. The two new habitats increase the diameter from 184 m to 264 m, a little more than double the area. The coast now supports 117 fruit plants, 24 Shellbacks, five Bankstalkers, twelve Sunskimmers and eight Veilwings. The new [map](Highlands.png) tracks both discoveries. The landmark arrow gives a bearing. Walk around the port on the route to Dawn Spires after construction.

[Reedrunners](../Art/Real/Reed06.png) turn their heads toward kin, nearby blooms and approaching hunters. Their skin darkens in water or rain. Their [listen animation](Listen.png) blends with the current gait. Family members shift out of the line of sight behind the leader in low camera views. The [six-legged hunter](../Art/Hunter06.png) faces its prey and gives a [warning display](Warning.png) on detection. The [Veilwing](../Art/Veilwing.png) banks and glides between wingbeats. [Model sources and import notes](../Art/README.md)

## Verification

Blender reimported the seven Reedrunner actions, six Bankstalker actions and two Veilwing actions. The flight check applied both actions to one mesh across 118 frames. The wing tips moved about 61 cm vertically during the main wingbeat and 6.5 cm during the glide. The start and end vertices matched on both loops.

All 35 simulation tests passed. Coverage includes both expedition routes, coat effects, loading the prior save format and a 30-minute accelerated shore simulation. The packaged 1080p check passed 60 input and game state checks, including a timed brace, listening, both coat previews, succession and the new predator display. Unreal started each of the three ambient loops during this run without audio warnings. These checks use staged game states to exercise specific actions.

The separate expedition used ordinary keyboard controls from the shore opening. All three family members reached Dawn Spires at 31.00 seconds and Moonwood at 84.60 seconds of simulation time. They studied both patterns and drank from each bloom. This trip passed at fixed simulation steps of 15, 30, 60 and 120 frames per second. The game suppressed normal player saves during verification.

Two other runs used keyboard events to start as a single cell, complete the three construction projects, reach orbit and return to shore.

| Founding trait | Tradition | Generations | Adult speed | Bite power | Result |
|---|---|---|---|---|---|
| Eyespot | Second call | 4 | 3.26 m/s | 26 | First orbit |
| Salt membrane | Shared harvest | 4 | 3.00 m/s | 36 | First orbit |

The eyespot run rendered offscreen at 2560x1440 on the development PC. It averaged 228.5 frames per second over 12,173 shore frames with a 95th percentile frame time of 4.80 ms. The alternate campaign and highland route used fixed simulation steps with graphics disabled. The desktop shortcut opens a 1600 by 900 window capped at 90 frames per second.

## Playtest limits

Ground movement uses a flat surface. Feet can slide on sharp turns, and animals can overlap near obstacles. Body mutations share a family skeleton. Settlements use fixed sites and first orbit is a scripted ending. Camera comfort, positional sound and difficulty still need a human playtest.

## Build identity

Windows Development build with Unreal Engine 5.8. The [release check](../VerifyRelease.ps1) exercises the packaged application. The executable files require the accompanying Engine and Tidekin directories.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 17b3b33584633b233396c5fb8cbb5117810f190ff900f6bdd2ec17a57c3a05d8 |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 7e1b35327391562a52c5a3c8a81b7e548b679b162cf54483672310215412be4a |
