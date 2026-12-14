# Tidekin 0.8 · The Sky Survey

Windows playtest released locally on 14 December 2026. Use the **Tidekin** desktop shortcut or [launch the game](../Releases/V08/Windows/Tidekin.exe). The release starts with its own empty save slot. Version 0.7 is still installed. See the [player guide](../README.md) for a walkthrough and controls.

![Windray flight over Frostcap](Frostcap.png)

## Where to begin

Choose **1** for the full campaign. To start on shore choose **2**, press **U** and try the Dusk preset with **3**. Turn with **Q / E** and press **Space** to check the new shape in motion. Hold **Shift** to see the previous appearance, then **Enter** to keep your edits. The [studio](Studio.png) offers eight changes to form and pigmentation. Your family inherits them alongside its survival traits.

## Field expedition

The playable coast now spans 384 m, up from 264 m, with 14.47 m of elevation above the shore. Two pairs of Shellbacks migrate through the mountain passes. **T** changes your trail. Check the [map](Contours.png) for the winding stream west of Moonwood. Walk through the [stone vault](Vault.png) to reach [Riverglow](Riverglow.png). Study the spring with **Q** to reduce thirst by 12%. Head past the orange bloom at Dawn Spires to find the windrays on Frostcap. Study their flight to gain 7.5% movement speed.

## Tribe and civilization

Press **C** after the first tribal leap. Choose which of six houses to develop and staff. A [council meeting](Council.png) pauses the simulation. Each 20 seconds of active shore play brings in produce, timber and survey results. Try a west orchard, east workshop and school. Watch for [changes on the roofs](Village.png) as the crews start work. Give fruit to earn favor with the Delta clan. Work all three trades across both banks with full favor for a shift to gain an allied crew and regular food and water.

## Beyond the observatory

Press **O** at first orbit or later on shore. **T** changes the target. The [flight controls](Helm.png) support manual piloting and assisted surveys. Hold **E** for assistance. Each new scan sends provisions to the basin. Use **P** to come home. After all four surveys, the family gets a [homecoming](Homecoming.png) and you can carry on playing.

![Surveying the rings of Halcyon](Rings.png)

## Release checks

All 55 Unreal simulation tests passed. The save checks included a new snapshot with a styled family, allied villages, ongoing work and three surveyed worlds, and a separate load of the previous 0.7 layout. The new chapter resumed on shore. The Windows application passed 90 staged screen and input checks at 1920 × 1080. These tests exercise specific actions and skip some prerequisites. The game loaded six looping audio tracks, including the new score, alpine wind and river. No audio warnings were recorded in the staged run.

| Motion sample | Result |
|---|---|
| 16,938 sole measurements on three ground species | Lowest measured gap 0.52 cm |
| 3,420 blended poses | Tested paw spacing and terrain clearance |
| 2,004 studio poses | Lowest measured muzzle gap 0.720 cm |
| Three windrays over 100 seconds | Closest pair 582.7 cm apart, lowest pass 177.0 cm above ground |
| Terrain and camera sweep | Highest sampled grade 37.10%, smallest boom clearance 25.85 cm |

The expedition below used keyboard inputs from the standard shore opening. Times are cumulative simulated seconds. The two older clearings also passed a separate short route.

| Steps per second | Dawn Spires | Frostcap | Moonwood | Riverglow | Survivors |
|---|---|---|---|---|---|
| 15 | 33.47 s | 50.00 s | 114.93 s | 127.33 s | 3 |
| 30 | 33.60 s | 50.00 s | 115.20 s | 127.60 s | 3 |
| 60 | 33.60 s | 50.00 s | 115.31 s | 127.71 s | 3 |
| 120 | 33.64 s | 49.96 s | 115.22 s | 127.59 s | 3 |

Two other keyboard runs began as cells, changed appearance, raised heirs, planted an orchard, completed all three public projects, launched the ship, charted all four worlds using assisted flight and returned to the shore. Test runs suppressed the player save.

| Founding trait | Tradition | Generations | Adult speed | Bite power | Result |
|---|---|---|---|---|---|
| Eyespot | Second call | 4 | 3.26 m/s | 26 | Four worlds |
| Salt membrane | Shared harvest | 4 | 3.00 m/s | 36 | Four worlds |

The eyespot run rendered offscreen at 2560x1440 on the development PC. It averaged 214.7 frames per second across 10,925 shore frames. Its 95th percentile shore frame time was 5.05 ms. The other campaign and expeditions used fixed simulation steps with graphics disabled. The desktop shortcut opens a 1600 × 900 window capped at 90 FPS.

## Playtest limits

The appearance controls keep the Reedrunner skeleton and settlement construction uses six designated houses. The orbital survey is a flight simulator with compressed distances and projected graphics. It ends with a return to Orra. There are no surface landings or colonies. Navigation uses horizontal body footprints. Grass, tail tips and jaws can still overlap and feet can slide on abrupt turns. Camera comfort, difficulty, sound balance and the pace of progression still need a human playtest.

## Build identity

Windows Development build with Unreal Engine 5.8. The [release check](../VerifyRelease.ps1) exercises the packaged application. The executable files require the accompanying Engine and Tidekin directories.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 98da2931de0e8bb1eed648563e24c142cc3ac02fa5598a158d73dce866d23c2c |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | e79b48e43c541d5d6fd3b0f1f857f34ea53d8c04108ba0f05cbea8e3720284a0 |
