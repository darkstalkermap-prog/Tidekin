# Tidekin 0.15 · Undertow

[Play the Windows build](../Releases/V15/Windows/Tidekin.exe) · [Controls and goals](../README.md) · [Gameplay preview](Undertow.mp4)

Restore three submerged gardens and bring their flowers back to your home pond. Choose **2** on the title screen, **K** on shore and **Enter** to dive. Pick a destination with **Tab**, face it with **Q**, swim with **W** and hold **E** to restore it. Rise with **Space** for air. After the last garden, race back to the spring and hold **E** before 32 seconds expire.

![Family swimmer showing the new tail during the surge](TailFluke.png)

## What changes

- You keep a new adaptation as soon as you restore a new site. Growth follows the number of distinct gardens in the family record. [Gill fronds](GillFronds.png) extend your air supply. [Webbed feet](Paddles.png) help you swim. A wider fluke and steering fins speed up the return. You can see these changes [in the studio](TideFins.png), take them into flight and pass them to your descendants.
- Each site protects the family in a particular season. Start with the rain bells for easier wading, the ember fans for water retention or the storm lilies to resist headwinds. The original mild season has no penalty. Two weather fronts arrive each tide during the other seasons. Weather protection persists across generations.
- Finding the third site triggers a surge. Its strongest pulses come every 6.5 seconds. Swim just above the coral to cut the push by 84 percent. Armor reduces it further. A successful return records a best time and opens [free swim](ReefRoam.png) with **F** at the briefing or on the results screen.
- The reef spans 100 m. Eight schools of fish and fourteen jellyfish move around you. The animal uses a rolling spine, delayed tail stroke, independent fin angles and rotating paws. Stop after a restoration to see the new shape from the side. Steady camera disables this movement.

![Rain bells, ember fans and storm lilies at home](RainSquall.png)

## Windows checks

These are automated playthroughs with a controller that knows the route. The first three times are cumulative. The surge column measures just the swim home, including the return interaction.

| Run | Rain bells | Ember fans | Storm lilies | Surge | Total |
|---|---:|---:|---:|---:|---:|
| 1080p at 30 Hz | 5.00 s | 14.23 s | 25.10 s | 13.77 s | 38.87 s |
| 15 Hz | 5.00 s | 14.20 s | 25.00 s | 13.73 s | 38.73 s |
| 60 Hz | 5.00 s | 14.23 s | 25.08 s | 13.77 s | 38.85 s |
| 120 Hz | 5.00 s | 14.21 s | 25.05 s | 13.76 s | 38.81 s |
| 900p real time | 4.99 s | 14.20 s | 25.03 s | 13.75 s | 38.78 s |

The controller also paused, surfaced for air, restarted, switched targets, checked that time on shore stopped, opened free swim, returned to land and visited the studio. The pond image above, the [largest studio pose](ReefApex.png) and [flight pose](ReefFlight.png) use staged maximum traits after the regular playthrough. The desktop test used real time at 1600 × 900 and a 90 FPS cap. The 1080p dive ran at 30 simulation steps per second. The 15, 60 and 120 Hz runs used the simulation without graphics.

The [41-second video](Undertow.mp4) uses 1,080 consecutive gameplay frames from the Unreal editor game at 30 Hz, with the briefing and result shown as stills. It was recorded before a subsequent change to the flight pose. The edit cuts from the approach to the spring to the result. The soundtrack mixes the game's water, growth and family calls separately.

## Animation and clearance

| Check | Result |
|---|---|
| Every garden order at four simulation rates | 24 successful returns. Longest scripted route 32.33 s |
| Reef bed and relief | 75,958 triangles. Bed rises from 18.34 to 448.34 cm |
| Swimming poses | 4,536 samples. Minimum simulated floor allowance 29.92 cm |
| Fluke seen from behind at full effort | Mean width 24.83 cm. Peak width 31.22 cm |
| Return to land | 4,368 samples. Minimum sole 0.519 cm, web 1.424 cm, fluke 9.095 cm |
| Underwater camera | 4,800 samples. Minimum camera distance 249.4 cm, clearance 47.9 cm |
| Moving crest | 1,200 camera rays. Extra lift applied in 1,115 cases |
| Full anatomy beside a nest | 10,656 samples. Closest measured edge 4.011 cm |

These checks sample body points and camera paths. The shore uses the preceding animated pose to estimate limb reach. Fast turns, small plants and close contact can still cause overlap. The reef is a separate excursion. Time on shore stops and the save returns you to land. Each new attempt refreshes the underwater objectives.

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
| 1440p | 11.07 s | 9.77 s | 2.21 s | 2.97 s |
| 30 Hz | 11.10 s | 9.73 s | 2.23 s | 2.93 s |
| 60 Hz | 11.10 s | 9.72 s | 2.18 s | 3.02 s |

## Campaign results

| Route | Founding choices | Run | Kin | Escape | Total |
|---|---|---|---:|---:|---:|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 26.35 s | 240.04 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 26.37 s | 241.22 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 26.28 s | 240.89 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 21.97 s | 219.52 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 2 | 22.08 s | 218.69 s |

The 1440p campaign rendered offscreen with vertical sync off. The engine reported 221.2 FPS on average over 34,471 shore frames and a 95th percentile frame time of 5.45 ms. The other campaign runs used fixed simulation steps without graphics. These readings apply to this machine and test route.

## Verification and files

- All **120 Unreal simulation tests** passed. They include partial saves, invalid records, 0.14 compatibility, pause, air loss, timeout, recovery and all eight combinations of garden rewards.
- All **144 staged checks** passed at 720p in the editor and 1080p in the Windows package. These two checks ran at 60 simulation steps per second. The 86 campaign images, eight flight images, twelve migration images and fifteen dive images produced 121 packaged screenshots at 1080p.
- Both highland routes passed. The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second.
- The packaged checks suppressed normal player saves. The [previous release](../Releases/V14/Windows/Tidekin.exe) remains separate. Version 0.15 starts fresh. Older records load with no restored gardens.
- Built with Unreal Engine 5.8 for Win64 Development. Keep the Engine and Tidekin folders beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the main tests. Add -CheckDesktop for the real-time dive and -CheckPacing for additional simulation rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 07421c685d50f25410494f708a65dffec2eba544eb85b349c964aff2dc195dc5 |
| Tidekin/Content/Paks/Tidekin-Windows.pak | 4060067b3cb0c145f3f07306883dce82d174524584ae8358ca2e898dccf73e5d |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 4120505527f057308a7de3e3626884f5645c818e2b75aea588b516ddd7e5ef25 |
| Tidekin/Content/Paks/Tidekin-Windows.utoc | e6f8000fc142db966180dd09d16fc4edd2a4904dda4fd574dccad439281c43e2 |
