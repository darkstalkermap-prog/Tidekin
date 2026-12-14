# Tidekin 0.7 · The living hills

Windows playtest released locally on 14 December 2026. Open [Tidekin](../Releases/V07/Windows/Tidekin.exe) or use the desktop shortcut. The new build starts with a fresh family. The 0.6 build and its saves remain separate. See the [controls and campaign guide](../README.md).

![Looking down the trail from Dawn Spires](Overlook.png)

## Two trails above the basin

Choose **2** on the title screen to start on land. Press **T** to mark Dawn Spires. The path climbs a low ridge, dips through the rock gate, then climbs again to a ledge 7.47 m above the pond. Stop at the orange bloom and look back through the arch. Press **Q** to study the Veilwings and **E** to share nectar. Change trails with **T** and head to [Moonwood](Moonrise.png) for a deeper hollow and a second bloom. Watch the last climb from the side to see the family adjust its footing.

The [map](Contours.png) has contour lines every 1.5 m. The trail display shows elevation and the difference in height to the bloom. The highest shelf measured in the playable area is 8.52 m above the shore. The steepest sampled grade is 36.81%. Climbing costs speed and each rank of spring tendons helps the family keep its pace. Downhill speed gains top out at 8%.

## Animals and camera

The [Reedrunner](../Art/Real/Reed07.png) has layered scales, a patterned crest, smaller details around the eyes and muzzle, and a revised transition from walking to galloping. On dry ground, wait a few seconds away from danger without carrying reeds to see it [lower its head to sniff](Scent.png). **Q** interrupts the sniff to listen. The [Shellback](../Art/Real/Shell07.png) has curled horns, a patterned shell and a staggered gait. Its forelegs flex when it [bends to feed](Shellback.png).

Reedrunners, Shellbacks and Bankstalkers adjust their bodies and individual feet to sloping ground. The game checks spacing along each animal from head to tail. Grass bends away from nearby animals and the lens. The camera follows crests and eases closer or higher as walls approach. [Blender sources and import instructions](../Art/README.md)

## Verification

Blender checked 353 frames across eight exported Reedrunner clips and 199 frames across four Shellback clips. The Reedrunner also passed 1,260 sampled walk-to-run transitions on level ground.

All 42 Unreal simulation tests passed. These included 16,938 sole measurements across the three ground species and 3,420 sampled transition poses. The lowest measured sole point was 0.52 cm above the slope. Minimum measured camera boom clearance in the terrain sweep was 25.85 cm. These measurements describe the test cases.

The Windows build passed 71 staged screen and input checks at 1920 × 1080, including the new sniff and its interruption, the gate camera, uphill gallop, feeding on a slope, map, combat and succession. Unreal started all three habitat audio loops without audio warnings.

A separate keyboard run from the shore reached Dawn Spires at 33.60 seconds and Moonwood at 88.90 seconds of simulated time. All three family members reached both blooms, learned both patterns and shared nectar. This route passed at 15, 30, 60 and 120 simulation steps per second.

Two automated keyboard runs completed the campaign from the cell opening through construction, first orbit and the return to shore. All release checks suppressed player saves.

| Founding trait | Tradition | Generations | Adult speed | Bite power | Result |
|---|---|---|---|---|---|
| Eyespot | Second call | 4 | 3.26 m/s | 26 | First orbit |
| Salt membrane | Shared harvest | 4 | 3.00 m/s | 36 | First orbit |

The eyespot run rendered offscreen at 2560x1440 on the development PC. Over 12,345 shore frames it averaged 232.2 frames per second with a 95th percentile frame time of 4.77 ms. The alternative campaign and highland expeditions ran with graphics disabled. The shortcut opens a 1600 × 900 window capped at 90 frames per second.

## Playtest limits

Animals follow the terrain height. Navigation and body spacing use horizontal footprints. Tight turns can still cause foot sliding. Tail tips, biting jaws and individual grass blades can overlap. Mutations use one family skeleton, settlements use fixed sites and first orbit is scripted. Camera comfort and difficulty still need a human playtest.

## Build identity

Windows Development build with Unreal Engine 5.8. The [release check](../VerifyRelease.ps1) exercises the packaged application. The executable files require the accompanying Engine and Tidekin directories.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 53bda7ba02f8d77cbdf3d951e15defa9dbf88bf85d08315631f430e86d24088f |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | f30123ea37ac838828f2636463d63c176d4a9e18d65a8e6095388942622aa13b |
