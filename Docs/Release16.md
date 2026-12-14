# Tidekin 0.16 · Cloudroot

[Play the Windows build](../Releases/V16/Windows/Tidekin.exe) · [Controls and goals](../README.md) · [Watch the climb](Cloudroot.mp4)

Choose **2** at the title and press **I** on shore. Press **Enter** to start. Fern is waiting for her flock in a nest 29.4 meters above the first tree. Make twelve jumps, then press **E** to call the flock. You can ignore the clock. Shore life pauses until you return.

![First jump toward a golden flower](FirstLeap.png)

## Pick a route

Hold **Space** and release in the [green band](SeedAim.png). The band narrows in a crosswind. You can adjust with **WASD** early in the jump. A [vine](VineCatch.png) returns you to the same tree after a miss. You keep every seed.

The green crowns offer room to land. At five forks, **Tab** switches to a smaller crown before you charge a jump. A golden seed grows there once per family. Come back later for the ones you skipped.

| Seeds | What you see | On the climb | On shore |
|---|---|---|---|
| 1 | [Spring legs](SpringLegs.png) | A stronger push extends reach. | A dodge uses four fewer breath points. |
| 3 | [Climbing pads](ClimbingPads.png) | A wider landing area gives you more room for error. | Climbing dry slopes costs half as much speed. |
| 5 | [Balance tail](BalanceTail.png) | Fins reduce wind drift. | Dodge again 0.18 seconds sooner. |

The new shapes survive succession. Compare [the studio](Cloudform.png), [a fully evolved family member](CloudApex.png) and [a swimmer](CloudSwimmer.png). The same 46-bone rig crouches for takeoff, folds its legs in flight and compresses on impact.

Eighteen birds share the forest. The nest has room for Fern and her returning parent. Your best time and best center count are independent. Finish with **E** to register the rescue. Use **Backspace** to climb again or **I** to return to land.

![The flock returns](FernHome.png)

## Windows checks

Each automated climb included a deliberate miss, vine recovery, all five seeds, a call at the nest and a return to shore. The controller also checked pausing, walking, restarting, the studio, gliding and swimming. These times come from a controller that knows the route. They include the miss. The three growth columns show seconds from the start of the climb.

| Run | Legs | Pads | Tail | Centers | Rescue |
|---|---:|---:|---:|---:|---:|
| 1080p at 30 Hz | 4.47 s | 17.73 s | 33.80 s | 12/12 | 40.37 s |
| 900p real time | 4.46 s | 17.61 s | 33.47 s | 12/12 | 39.93 s |
| 15 Hz | 4.73 s | 18.47 s | 35.13 s | 12/12 | 41.87 s |
| 60 Hz | 4.38 s | 17.65 s | 33.57 s | 12/12 | 40.05 s |
| 120 Hz | 4.31 s | 17.59 s | 33.42 s | 12/12 | 39.86 s |

Both rendered climbs ran offscreen. The 1600 by 900 test used the desktop frame cap of 90 FPS and a separate output folder. The 15, 60 and 120 Hz runs used fixed time steps without rendering. The [46-second preview](Cloudroot.mp4) uses a 720p Unreal capture at 30 frames per second, with a still at either end and a separate mix of in-game sounds.

## Movement and clipping

- The route test tried all 32 combinations of forks at four simulation rates, for 128 climbs and 1,536 successful landings.
- Walking to the very front edge of the last tree used to leave little clearance below the nest. Moving the nest 2.6 m farther out and pulling the vine back before it lowers the rider gave the creature more space. The smallest horizontal gap from the body origin to the destination rim while below it was 2.02 m in the test of all 22 approaches, including overshoots.
- In 2,016 crown edge checks the largest difference between a rim vertex and the landing circle was 0.215 cm. Across 3,240 camera sweeps, the shortest lens distance from the creature origin was 5.92 m. The camera turns to show the landing zone during jumps. Steady camera disables the side view.
- The rig tests sampled 14,784 canopy poses with a minimum sole clearance of 0.620 cm. Another 3,808 shore poses had minimum pad, web and tail clearances of 0.520, 1.346 and 8.269 cm. These checks use contact points. Rapid turns, overlapping appendages, combat and moving vegetation can still show intersections.

## Reef checks

| Run | Rain bells | Ember fans | Storm lilies | Surge | Total |
|---|---:|---:|---:|---:|---:|
| 1080p at 30 Hz | 5.00 s | 14.23 s | 25.10 s | 13.77 s | 38.87 s |
| 15 Hz | 5.00 s | 14.20 s | 25.00 s | 13.73 s | 38.73 s |
| 60 Hz | 5.00 s | 14.23 s | 25.08 s | 13.77 s | 38.85 s |
| 120 Hz | 5.00 s | 14.21 s | 25.05 s | 13.76 s | 38.81 s |

The reef simulation ran 24 routes. Its camera check sampled 4,800 positions. The swimming tests sampled 4,536 poses and the return to shore sampled 4,368.

## Earlier expeditions

The glider carried gills, webbing and fluke into flight while keeping its normal wingspan. The limb folding check sampled 15,288 poses with both original and fully restored anatomy.

The migration checked a retry, all five defenses, a rival encounter, a successful escort, the crest and the studio.

| Herdkeepers | First meadow | Second meadow | Third meadow | Hearts |
|---|---:|---:|---:|---:|
| 1080p at 30 Hz | 11.93 s | 30.00 s | 49.67 s | 3 / 3 |
| 15 Hz | 11.87 s | 29.93 s | 49.53 s | 3 / 3 |
| 60 Hz | 11.93 s | 30.07 s | 49.77 s | 3 / 3 |
| 120 Hz | 11.95 s | 30.11 s | 49.85 s | 3 / 3 |

| Windray | Gates | Time | Corridor samples | Minimum gap |
|---|---:|---:|---:|---:|
| Luma | 6/6 | 28.28 s | 46,240 | 6.10 m |
| Ripple | 7/7 | 24.35 s | 47,940 | 7.54 m |
| Kiri | 8/8 | 26.94 s | 48,025 | 5.94 m |

| Inheritance trials | Before sprint | After sprint | Guard | Forage |
|---|---:|---:|---:|---:|
| 1440p | 11.07 s | 9.78 s | 2.21 s | 2.98 s |
| 30 Hz | 11.10 s | 9.73 s | 2.23 s | 2.93 s |
| 60 Hz | 11.10 s | 9.72 s | 2.18 s | 3.02 s |

## Campaign results

| Route | Founding choices | Run | Kin | Escape | Total |
|---|---|---|---:|---:|---:|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 26.35 s | 240.09 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 26.37 s | 241.22 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 26.28 s | 240.89 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 21.97 s | 219.52 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 2 | 22.08 s | 218.69 s |

The 1440p campaign rendered offscreen with vertical sync off. The engine reported 221.1 FPS on average over 34,396 shore frames and a 95th percentile frame time of 5.46 ms. The other campaign runs used fixed simulation steps without graphics. These readings apply to this machine and test route.

## Verification and files

- All **130 Unreal simulation tests** passed. They include partial saves, invalid records, 0.15 compatibility, pause, air loss, timeout, recovery and all eight combinations of garden rewards.
- All **144 staged checks** passed at 720p in the editor and 1080p in the Windows package. These two checks ran at 60 simulation steps per second. The 86 campaign images, eight flight images, twelve migration images, fifteen dive images and eighteen climb images produced 139 packaged screenshots at 1080p.
- Both highland routes passed. The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second.
- The packaged checks suppressed normal player saves. The [previous release](../Releases/V15/Windows/Tidekin.exe) remains separate. Version 0.16 starts fresh. Older records load with no golden seeds.
- Built with Unreal Engine 5.8 for Win64 Development. Keep the Engine and Tidekin folders beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the main tests. Add -CheckDesktop for the real-time climb and -CheckPacing for additional simulation rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 5b201fe062f1468e06e289e00f5aca22450e785e8fab3331340c9399361ac6c5 |
| Tidekin/Content/Paks/Tidekin-Windows.pak | 4060067b3cb0c145f3f07306883dce82d174524584ae8358ca2e898dccf73e5d |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 4120505527f057308a7de3e3626884f5645c818e2b75aea588b516ddd7e5ef25 |
| Tidekin/Content/Paks/Tidekin-Windows.utoc | e6f8000fc142db966180dd09d16fc4edd2a4904dda4fd574dccad439281c43e2 |
