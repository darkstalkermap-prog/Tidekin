# Tidekin 0.14 · Herdkeepers

**Windows desktop playtest · 14 December 2026**  
[Play](../Releases/V14/Windows/Tidekin.exe) · [Player guide](../README.md) · [Watch the migration](Herdkeepers.mp4)

**Can you get Moss to Dawn meadow?** Choose **2** at the title to start directly on shore, press **Y** and then **Q**. Follow the calf under the gold marker. Look for the [gold warning](HerdCall.png) when a hunter approaches. Press Q during the rush or hold the right mouse button beside Moss to brace. A third unblocked rush scatters the herd. The right arrow panel points to the next meadow. When the pollen turns blue, press Q to move on.

![A fifth rush brings both hunters into the same clearing](DoubleRush.png)

## A reason to return

The first meadow earns a short [feather fan](FirstCrest.png), the second adds an [outer row](SecondCrest.png) and the third completes the [Sunburst crest](Sunburst.png). The primaries and their coverts grow from nine to seventeen to twenty-five feathers. They follow the neck and spread when you call. They stay in the family when a new heir takes over. In the wild, **Q** draws nearby Shellbacks toward you. A hunter can still scatter them. Press **N** to fold or open the crest. Both the appearance setting and your best run survive a reload.

![Moss turns back to greet the player at Dawn meadow](HerdHome.png)

The two attackers have different approaches. The Tracker comes from the right and the Sprinter closes from the left as you head east. On the fifth rush you can call to turn the [rivals against one another](Rivalry.png). A calf can lose two of its three calm points and still arrive safely. Priority goes to a calm arrival. Time breaks a tie. The two-minute clock pauses during meadow stops. Leaving or retrying preserves completed stages. The journey runs on a separate copy of the shore so hunger, location, and time on the original coast stay where you left them.

### What your traits change

- **Wide-set eyes** lengthen the warning window and **ear fans** let you call from farther away. **Dorsal plates** reduce the breath cost of holding a brace. A well-timed [brace](HerdBrace.png) avoids the extra breath cost at impact.
- After three ranks, **X** uses your family's ability. Bellow can stun the ambusher. Spring song and Veil can mask the calf during a rush. Tailwind can speed up the herd when you keep pace.
- In ordinary play, eight highland Shellbacks travel in pairs, pause for a feeding companion and react to danger near their partners. Hunters anticipate a moving grazer's route. Trackers circle and Sprinters take a shorter line. Brow crests, jaw motion and alert poses help signal a rush.

## Windows playthroughs

The input test started at the title and opened the encounter on a fresh shore. It checked pause, lost a herd after one meadow and [retried](HerdRetry.png) with the partial crest still earned. It used a brace and calls, stopped five rushes, saw one rivalry and made the full crossing. It returned to the original shore position and time, folded and reopened the crest, called a herd and visited the studio. A final separate [studio check](SunburstApex.png) staged all traits at their highest ranks.

| Test | Amber bank | Rustwood saddle | Dawn meadow | Calm |
|---|---|---|---|---|
| 1080p at 30 Hz | 11.93 s | 30.00 s | 49.67 s | 3 / 3 |
| 15 Hz | 11.87 s | 29.93 s | 49.53 s | 3 / 3 |
| 60 Hz | 11.93 s | 30.07 s | 49.77 s | 3 / 3 |
| 120 Hz | 11.95 s | 30.11 s | 49.85 s | 3 / 3 |
| 900p real time | 11.94 s | 30.10 s | 49.83 s | 3 / 3 |

These are cumulative travel times for a controller that already knows the timing. The 900p run rendered offscreen at the desktop shortcut's 90 FPS limit in real time. The 1080p run used a fixed simulation step. The other three runs did not render. The [14-second preview](Herdkeepers.mp4) is a silent capture of 420 frames from the editor game at 30 simulation steps per second.

### Animation and scenery

- A separate set of 16 migrations brought Moss home with three calm points across four bodies and four timing rates. The closest tested calf and adult centers were 232.0 cm apart.
- Across 7,680 samples on the highland paths, partners stayed at least 226.24 cm apart and the largest scenery correction at the sampled centers was 0.00 cm.
- 3,552 wildlife poses checked the jaw, tail, feet and crest attachment. The closest sampled points were 0.720 cm at the muzzle, 14.238 cm at the tail and 0.519 cm at the feet. The checks use selected points on moving bodies. Grass, feathers and other moving surfaces can still intersect.
- The save checks covered partial records, replacement families, a signed 0.13 save with Sunwing unlocked, malformed records and a changed checksum. The mission cannot replace an ordinary save with an escort scene.

## Windways

The Windows flight controller retried after missing every gate and then guided Luma, Ripple and Kiri through all 21 rings. The shore gained six seconds for the Long Tide. The flight controller also passed at 15, 60 and 120 simulation steps per second without rendering.

| Companion | Rings | Keyboard flight | Scenery samples | Smallest gap |
|---|---|---|---|---|
| Luma | 6/6 | 28.28 s | 46,240 | 6.10 m |
| Ripple | 7/7 | 24.35 s | 47,940 | 7.54 m |
| Kiri | 8/8 | 26.94 s | 48,025 | 5.94 m |

## Inheritance trials

At the first inheritance, the Dawn Spires controller ran the same three checkpoints with two different bodies. It then countered a Bankstalker, found fruit using a locked trait and returned to the original shore position and game time before inheriting long legs. These are times for a controller following a known route. The line you take and when you sprint will affect the results.

| Run | Current body | Long legs | Stand guard | Find food |
|---|---|---|---|---|
| 1440p | 11.07 s | 9.77 s | 2.20 s | 2.99 s |
| 30 Hz | 11.10 s | 9.73 s | 2.23 s | 2.93 s |
| 60 Hz | 11.10 s | 9.72 s | 2.18 s | 3.02 s |

## Campaign results

Each route used normal keyboard events from the opening cell, visited a highland flower during the second generation, returned to the pond, developed an orchard, finished the three public works, charted four worlds and warned the west bank on the way out. Dawn Spires evolved a Skysail and used Tailwind on the way to safety. Moonwood skipped practice and evolved a Crownback. All five runs included the first guided meal, a rally and the west pair climbing to safety. Each returned with two calls. The controller used assisted flight and zero bonus seconds. Each run reached [homecoming](Homecoming.png) and continued on shore. The time column describes the controller's simulated time. The controller already knows the route and responds to menus immediately. These times do not predict how long a new player will spend.

| Refuge | Origin and tradition | Run | Living kin | Final crossing | Full run |
|---|---|---|---|---|---|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 26.33 s | 239.40 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 26.37 s | 240.12 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 26.28 s | 239.49 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 21.97 s | 218.12 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 3 | 22.08 s | 217.69 s |

The 1440p campaign rendered offscreen with vertical sync off. The other campaigns used fixed simulation steps without graphics. The engine reported an average of 220.7 FPS over 34,155 shore frames and a 95th percentile frame time of 5.46 ms. The desktop shortcut opens a 1600 × 900 window with a 90 FPS limit.

## Other checks

- **106 simulation tests** passed in Unreal. The original ground contact, ability, inheritance and rescue tests remain in the suite.
- **144 staged actions and screen checks** passed at 720p in the editor and 1080p in the package. The 86 screen captures, eight flight captures and twelve migration captures yielded 106 packaged screenshots at 1080p.
- Both highland routes passed. The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second.
- The Windows tests suppressed normal saves. Version 0.14 starts fresh and reads the previous save formats from 0.2 through 0.13. The [previous game](../Releases/V13/Windows/Tidekin.exe) stays installed separately.

## Build record

Unreal Engine 5.8, Win64 Development. Keep the accompanying Engine and Tidekin directories beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the migration, flight, campaign and screen checks. Add -CheckDesktop for the real-time 900p migration. Use -CheckPacing to run the migration, the flight controls, both campaign routes and the four-stop expedition at the additional rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | d1a3eb9fae81ae9953d53bc1bd0822e72a4f6e98d693ffdeadc4e81e8b57cd14 |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 4120505527f057308a7de3e3626884f5645c818e2b75aea588b516ddd7e5ef25 |
