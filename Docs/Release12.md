# Tidekin 0.12 · Living Lineages

**Windows desktop playtest · 14 December 2026**  
[Play](../Releases/V12/Windows/Tidekin.exe) · [Player guide](../README.md) · [Six-second replay](LivingLineages.mp4)

**Choose what your descendants grow.** A first rank of Long legs raises the body and starts a pair of sails. Repeating it gives you the tall stride of a Skysail. Adding armor or webbed toes changes your options, even after the first ability unlocks.

![A family after three ranks of Long legs](Skysail.png)

## How to see the change

1. Choose **2** to start on shore. Ask Pip to find food with **Q** and share with **E**. After three meals open [inheritance](WildTrials.png) with **G**.
2. Browse with **Up / Down**, turn the animal with **Left / Right**, hold **Shift** for the parent and hold **Space** for a [look at the selected trait at rank three](FullPreview.png). Release Space and use **X** to try a trait or **Enter** to inherit an available rank.
3. Watch your heir take the lead. **R** repeats the latest change. **F** grows the whole form from the original Reedrunner. **Enter** follows the family back to shore. **U** opens the [studio](FullGrowth.png), where you can change gait with **Space** and repeat the growth with **F**.
4. Three inherited ranks unlock **X** on shore and during the Long Tide. The leading branch determines the ability. A tie gives Prismcrest. The family keeps the structures from the other branches. Each successful ability use starts 24 seconds of recovery.

| Form | What grows | What it can do |
|---|---|---|
| [Skysail](Skysail.png) | Swept sails and longer limbs | Tailwind increases speed by 35% and allows free sprinting for four seconds. |
| [Crownback](Crownback.png) | Horns, shoulder armor and dorsal spines | Bellow stuns nearby hunters for four seconds. The nine-meter call stays ready if no hunter is in reach. |
| [Tidefin](Tidefin.png) | Cheek fronds, foot webbing and a wider paddle | Spring song refills water and masks scent for six seconds. |
| [Prismcrest](Prismcrest.png) | A mix of the branches you chose | Veil grants four seconds of masked scent and free sprinting. |

**Progression example.** Long legs, Broad jaws and Webbed toes produce a three-way tie. Choose Long legs once more to gain Tailwind while keeping the horns and webs. The [generation 28 stress test](Apex.png) and [replay](LivingLineages.mp4) show the same family with all 27 ranks. This uses staged successions so the test can reach the extreme without playing 27 meal cycles.

## Motion and clearance

The [new source rig](../Art/Real/Reed12.blend) adds 12 growth bones to the original 34. Eight clips cover walking, running, resting, feeding, biting, bracing, listening and sniffing. The [side-by-side Blender study](../Art/Real/Reed12Skysail.png) fixes the pose to show Long legs from zero to three ranks. The video uses 180 frames from the Unreal game at 30 frames per second.

| Automated check | Measured result |
|---|---|
| 27,000 family poses, 2,000 hunter poses and 750 Shellback poses | The lowest Reedrunner muzzle point moved from -12.145 cm to 0.720 cm relative to the ground. The solver raised it in 1,094 poses. |
| Tail paddle on a shallow bank | Minimum gap went from -0.408 cm to 1.457 cm. |
| 10,800 poses with extended feet and 64,800 side samples | Lowest net clearance was 0.520 cm. The closest modeled shin gap was 8.223 cm. |
| 56 planted toe observations in a slope pivot | Maximum measured drift was 0.0000 cm. |
| 1,296 nest approaches | Nearest tested body point cleared the nest by 1.70 cm. |
| 13,260 evacuation samples | Closest pair was 240.7 cm apart and the lowest refuge was 3.09 m above the datum. |

These are samples of contact points. Grass, flexible fronds, a moving tail or two animals meeting in a tight turn can still overlap. Look for a planted foot moving across the ground during sudden direction reversals. The family stays four-legged throughout the campaign.

## Trial results

At the first inheritance, the Dawn Spires controller ran the same three checkpoints with two different bodies. It then countered a Bankstalker, found fruit using a locked trait and returned to the original shore position and game time before inheriting long legs. These are times for a controller following a known route. The line you take and when you sprint will affect the results.

| Run | Current body | Long legs | Stand guard | Find food |
|---|---|---|---|---|
| 1440p | 11.07 s | 9.78 s | 2.21 s | 2.97 s |
| 30 Hz | 11.10 s | 9.73 s | 2.23 s | 2.93 s |
| 60 Hz | 11.10 s | 9.72 s | 2.18 s | 3.02 s |

## Campaign results

Each route used normal keyboard events from the opening cell, visited a highland flower during the second generation, returned to the pond, developed an orchard, finished the three public works, charted four worlds and warned the west bank on the way out. Dawn Spires evolved a Skysail and used Tailwind on the way to safety. Moonwood skipped practice and evolved a Crownback. All five runs included the first guided meal, a rally and the west pair climbing to safety. Each returned with two calls. The controller used assisted flight and zero bonus seconds. Each run reached [homecoming](Homecoming.png) and continued on shore. The time column describes the controller's simulated time. The controller already knows the route and responds to menus immediately. These times do not predict how long a new player will spend.

| Refuge | Origin and tradition | Run | Living kin | Final crossing | Full run |
|---|---|---|---|---|---|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 26.46 s | 238.79 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 26.37 s | 240.12 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 26.28 s | 239.49 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 21.97 s | 218.12 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 3 | 22.08 s | 217.69 s |

The 1440p campaign rendered offscreen with vertical sync off. The other campaigns used fixed simulation steps without graphics. The development machine also ran other release checks during the rendered campaign. The engine reported an average of 162.9 FPS over 25,217 shore frames and a 95th percentile frame time of 14.36 ms. The desktop shortcut opens a 1600 × 900 window with a 90 FPS limit.

## Other checks

- **87 simulation tests** passed. The new checks cover body development, mixed branches, ability effects, recovery, foot placement, nest spacing and a signed 0.11 save. Active powers and their recovery timers survive a save and reload.
- **144 staged actions and screen checks** passed at 720p in the editor and at 1080p in the Windows build. They include a rank preview, comparison, replay, all four forms, a sprint with Veil, the full growth replay while walking in the studio and all previous trials. The packaged run supplied 86 screenshots. An additional 2100 by 900 editor pass exercised the full growth previews on an ultrawide viewport.
- The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second. The original two-bloom trip also passed.
- The Windows tests suppressed normal saves. Version 0.12 starts fresh and can read save formats 0.2 through 0.11. The [previous game](../Releases/V11/Windows/Tidekin.exe) stays installed separately.

## First playtest

See if you can pick out the changed limb or organ before reading the inheritance summary. When the third rank lands, try using the new ability to change how you approach a hunter or a climb. The automated checks can measure contact gaps and confirm the campaign is winnable. Only a player can judge whether that new stride feels right and whether the ability is worth pursuing on the next run.

## Build record

Unreal Engine 5.8, Win64 Development. Keep the accompanying Engine and Tidekin directories beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the campaign and screen checks. Use -CheckPacing to run both campaign routes and the four-stop expedition at the additional rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 6009b312bd93a1a6c08774982fc33e0a63de8bfbf1b5f8cb6ee026d7c3a3b394 |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 4120505527f057308a7de3e3626884f5645c818e2b75aea588b516ddd7e5ef25 |
