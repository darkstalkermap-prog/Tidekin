# Tidekin 0.10 · Family Calls

**Windows desktop playtest · 14 December 2026**  
[Play](../Releases/V10/Windows/Tidekin.exe) · [Controls](../README.md) · [Design direction](PlayerPerspective.md)

**Can the youngster who found your first meal lead the family to safety?** Start with **2** to meet Pip on shore or **1** to play from the cell stage. Version 0.10 starts in a fresh save folder. The previous [0.9 build](../Releases/V09/Windows/Tidekin.exe) is still installed.

![Pip finds food on shore](FollowPip.png)

## What changed

- As a parent, press **Q** near Pip in a quiet spot with no active trail or delivery. Follow the chirp to orange fruit. Wait for the sharing prompt and press **E**. The first find together earns a rally call. When Pip takes the lead, look for the same name in the [family tree](Ancestry.png).
- Open **J** to see [shared experiences](Kinship.png). Find fruit together, learn a trail and protect the family to earn up to three calls. Each experience pays once a generation. Calls you save pass to your heir.
- Spend one with **Z** to catch your breath and heal each living family member within seven meters by up to 25 health. Try it on the final climb. When the crossing ends, your shore supply is restored.
- Meet an adult and a youngster at each village. During the Long Tide, hear two falling notes from the west bank or three rising notes from the [east](EastEscape.png). Watch each pair head for high ground. A cradle warns its bank automatically. The [Delta alliance](Council.png) warns both.
- You can still save an unprepared bank. Get within five meters of its nest, press **Q** and keep running once the warning registers. Reach your scouted flower with your heir and press **Q** before time runs out. Each warned bank keeps its food at all future high tides.

![The west family leaving the village](WestEscape.png)

## Campaign results

Each route used normal keyboard events from the opening cell, visited a highland flower during the second generation, returned to the pond, developed an orchard, finished the three public works, charted four worlds and warned the west bank on the way out. All five runs included the first guided meal, a rally and the west pair climbing to safety. Each returned with two calls. The controller used assisted flight and zero bonus seconds. Each run reached [homecoming](Homecoming.png) and continued on shore. The time column describes the controller's simulated time. The controller already knows the route and responds to menus immediately. These times do not predict how long a new player will spend.

| Refuge | Origin and tradition | Run | Living kin | Final crossing | Full run |
|---|---|---|---|---|---|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 30.09 s | 215.26 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 30.27 s | 216.12 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 30.18 s | 215.39 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 21.97 s | 218.42 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 3 | 22.08 s | 217.69 s |

The 1440p campaign rendered offscreen with vertical sync off. The other campaigns used fixed simulation steps without graphics. The development machine also ran other release checks during the rendered campaign. The engine reported an average of 177.0 FPS over 23,326 shore frames and a 95th percentile frame time of 13.71 ms. The desktop shortcut opens a 1600 × 900 window with a 90 FPS limit.

## Other checks

- **70 simulation tests** passed, including food searches, inherited names, rally cost and recovery, crossing attempts, collision avoidance, 0.9 save compatibility and a 0.10 save round trip.
- The evacuation test checked 13,260 positions along both routes. The closest measured separation between runners was 240.7 cm. The lower refuge stood 3.09 m above the height reference. A separate test left the player standing in the path of each pair.
- **108 staged actions and screen checks** passed in the editor at 720p and the packaged game at 1080p. Staging includes following Pip, healing a hurt heir, watching each pair run, a pause, retreat, timeout, retry, alliance and replay. Several of these checks skip prerequisites and reposition the family. The packaged run supplied 71 screenshots for the guide.
- The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second. The original two-bloom trip also passed.
- Tests suppressed normal player saves. Version 0.9 and its shortcut backup remain available locally.

## What still needs a person

Automated input can confirm a route works. It cannot tell us whether a new player spots the first fruit, cares about Pip or wants to take a detour to warn the other bank. The [playtest guide](PlayerPerspective.md) names the first decisions to watch. The crossing uses the existing expanding shoreline and a countdown. Each pair represents its village and follows a fixed route. The warning counts on a successful crossing, even if you finish before the pair reaches its refuge. Minor overlap with vegetation or tails and sliding in tight turns remain possible.

## Build record

Unreal Engine 5.8, Win64 Development. Keep the accompanying Engine and Tidekin directories beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the campaign and screen checks. Use -CheckPacing to run both campaign routes and the four-stop expedition at the additional rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 60d64d795ba672d72ef219dfde90c94acf00e0509511f9206748a078a09b09ec |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 1b7e67e2f0fe8bccbeec1429dde6bef3a9ddc275a9564ac9231e198a4a486172 |
