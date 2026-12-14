# Tidekin 0.13 · Windways

**Windows desktop playtest · 14 December 2026**  
[Play](../Releases/V13/Windows/Tidekin.exe) · [Player guide](../README.md) · [Watch the first flight](Windways.mp4)

**A young windray needs your help.** Inherit a trait, then use **V** on shore to open the [flight routes](Windways.png). The current carries you forward. **A / D** steer, **W / S** climb and dive, **Space** slows you down, and **Shift** lets you race. The arrow keys work too. Try releasing the controls just before you reach the center of a ring.

![Opening the sails on First light](FirstLight.png)

## The three rescues

- **First light.** Fly over the pond with Luma. Four of six rings bring the young ray home. On the first try, let the current carry you through the opening ring. Bank right for the next one.
- **[Saltwind](Saltwind.png).** Help Ripple across Glass Fen. Light five of seven rings as the wind changes direction. The compass at the top of the screen tells you which way to turn and whether you need to climb.
- **[The high pass](HighPass.png).** Help Kiri return from Frostcap. Light six of eight rings. The rings are closer together, so hold Space if you are overshooting a turn.

Each rescue adds two seconds to the Long Tide. All three give you 64 seconds before any orbital echoes, or 76 seconds with all four echoes. The first rescue of each young ray counts once. The [scoreboard](WindRecords.png) favors more rings and breaks ties by time. Press **R** to retry, **M** to choose another route, **P** to pause or **V** to return to the shore.

![The young windray reunited with the two adults](Reunion.png)

All families can open their sails in these currents after a first inherited rank. Skysail ranks help you bank, Tidefin improves lift and Crownback makes you less susceptible to gusts. A mixed family keeps all three effects. Flight is limited to the three routes. Your family stays on the same shore with the same food, water and time. Shore movement resumes when you return.

Return all three windrays to unlock [Sunwing](Sunwing.png). Open the creature studio with **U**, choose **5** and confirm with **Enter**. The new plum hide and glowing gold accents stay with your descendants. A change of dye removes the special effect. The rescue records and reward stay unlocked for replacement families on the same coast.

## Flight and camera tests

The packaged keyboard test supplied three meals, then used the normal inheritance and flight controls. It first tried a locked route, paused in flight, missed every ring and retried. It then brought all three windrays home, verified the original family position and shore time, and applied Sunwing. The packaged keyboard checks also passed without rendering at 15, 60 and 120 simulation steps per second. A separate simulation flew each route at 15, 30, 60 and 120 steps per second. The controller knows the gate positions. The results describe reachability and give no estimate of first-time difficulty.

| Companion | Rings | Keyboard flight | Scenery samples | Smallest gap |
|---|---|---|---|---|
| Luma | 6/6 | 28.28 s | 46,240 | 6.10 m |
| Ripple | 7/7 | 24.35 s | 47,940 | 7.54 m |
| Kiri | 8/8 | 26.94 s | 48,025 | 5.94 m |

These gaps measure the lowest permitted path against the mapped obstacle tops. The test extends laterally beyond steering limits to account for wing span. Animated feathers and leaves can still overlap. The rings are checkpoints, so a wingtip passing through a ring will not stop the flight.

- **Sail motion.** 4,032 tested poses had a span of 242.0 to 430.2 cm and a minimum chord of 107.3 cm. The inner wing dropped 16.8 cm in the bank test. 7,644 more poses checked the leg fold with a maximum segment error of 0.000006 cm.
- **Ground camera.** 432 family sightlines included 425 cases where the old height estimate obscured a horn. The new minimum tested clearance was 27.000 cm. The shortest arm in 468 stilt-house camera sweeps was 210.000 cm.
- **Archive.** The current save format retains scores and Sunwing. Compatibility checks covered a signed 0.12 save, invalid route records, an unearned reward and a late rescue with the extra seconds.

## Trial results

At the first inheritance, the Dawn Spires controller ran the same three checkpoints with two different bodies. It then countered a Bankstalker, found fruit using a locked trait and returned to the original shore position and game time before inheriting long legs. These are times for a controller following a known route. The line you take and when you sprint will affect the results.

| Run | Current body | Long legs | Stand guard | Find food |
|---|---|---|---|---|
| 1440p | 11.06 s | 9.77 s | 2.21 s | 2.98 s |
| 30 Hz | 11.10 s | 9.73 s | 2.23 s | 2.93 s |
| 60 Hz | 11.10 s | 9.72 s | 2.18 s | 3.02 s |

## Campaign results

Each route used normal keyboard events from the opening cell, visited a highland flower during the second generation, returned to the pond, developed an orchard, finished the three public works, charted four worlds and warned the west bank on the way out. Dawn Spires evolved a Skysail and used Tailwind on the way to safety. Moonwood skipped practice and evolved a Crownback. All five runs included the first guided meal, a rally and the west pair climbing to safety. Each returned with two calls. The controller used assisted flight and zero bonus seconds. Each run reached [homecoming](Homecoming.png) and continued on shore. The time column describes the controller's simulated time. The controller already knows the route and responds to menus immediately. These times do not predict how long a new player will spend.

| Refuge | Origin and tradition | Run | Living kin | Final crossing | Full run |
|---|---|---|---|---|---|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 26.40 s | 238.34 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 26.37 s | 240.12 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 26.28 s | 239.49 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 21.97 s | 218.12 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 3 | 22.08 s | 217.69 s |

The 1440p campaign rendered offscreen with vertical sync off. The other campaigns used fixed simulation steps without graphics. The development machine also ran other release checks during the rendered campaign. The engine reported an average of 221.0 FPS over 34,182 shore frames and a 95th percentile frame time of 5.48 ms. The desktop shortcut opens a 1600 × 900 window with a 90 FPS limit.

## Running the Windows tests

During an early parallel test, two copies of the game were rendering at once. The flight process hit an assertion in Unreal's Direct3D 12 GPU profiler. The Windows package then completed the same 1080p flight alone and a separate real-time 1600 × 900 pass capped at 90 FPS. Both ran offscreen. The cause of that first crash remains unconfirmed. The verification script runs the rendered checks one at a time. Add -CheckDesktop for the second flight pass.

## Other checks

- **97 simulation tests** passed in Unreal. The original ground contact, ability, inheritance and rescue tests remain in the suite.
- **144 staged actions and screen checks** passed at 720p in the editor and 1080p in the package. The additional flight run supplied eight more captures for a total of 94 packaged screenshots.
- Both highland routes passed. The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second.
- The Windows tests suppressed normal saves. Version 0.13 starts fresh and reads the previous save formats from 0.2 through 0.12. The [previous game](../Releases/V12/Windows/Tidekin.exe) stays installed separately.

## First playtest

The first thing to watch is whether someone instinctively steers toward the second ring. The next is whether they can slow down before a turn, feel their sails catch the wind and decide to fly another route. The [flight preview](Windways.mp4) is a silent capture of 390 frames from the Unreal editor game at 30 simulation steps per second.

## Build record

Unreal Engine 5.8, Win64 Development. Keep the accompanying Engine and Tidekin directories beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the campaign and screen checks. Use -CheckPacing to run the flight controls, both campaign routes and the four-stop expedition at the additional rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 606bcd76023bd7539142443915120cb41ab2174a48b7aeac0becd1de23778969 |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 4120505527f057308a7de3e3626884f5645c818e2b75aea588b516ddd7e5ef25 |
