# Tidekin 0.9 · The Long Tide

**Windows desktop playtest · 14 December 2026**  
[Play](../Releases/V09/Windows/Tidekin.exe) · [Controls](../README.md) · [Design direction](PlayerPerspective.md)

**Win by leading a living heir to shelter before the crest.** Saving both banks and mastering both routes give your family lasting benefits. You can play on after the ending. Version 0.8 is still installed and this release starts fresh.

![The first family](Basin.png)

## What a player can change

- Take a risk on a [blue seed](Cell.png) near the red spines. Each one refills your burst and gives a fruit to your first family.
- Get to know Pip. Grow your young one by feeding, defending, weaving a cradle or discovering a refuge together. The [next leader](Leap.png) carries the trait you chose.
- Read the [family record](Record.png) with **J** to see how a decision helps the coast. Inheritance, school crews and workshop deliveries can save repeated journeys.
- A cradle warns its bank automatically. The [Delta alliance](Council.png) warns both. Piloting well enough to capture all four [echoes](Helm.png) adds twelve seconds to the climb.
- Choose a scouted [escape route](Crossing.png). Detour within five meters of a nest and use **Q** to warn it. Reach the flower with your heir and press **Q**. A failed run offers [another attempt](Retry.png) and restores the coast.
- Reach Dawn Spires to double fruit storage per pick. Finish in Moonwood to recover breath 25% faster. Banks you warned during a successful run keep their fruit in future high tides. Press **B** on shore to try again.

![An escape in the rain](LongTide.png)

## Campaign results

Each route used normal keyboard events from the opening cell, visited a highland flower during the second generation, returned to the pond, developed an orchard, finished the three public works, charted four worlds and warned the west bank on the way out. The bot used assisted flight and zero bonus seconds. Each run reached [homecoming](Homecoming.png) and continued on shore. The time column describes the controller's simulated time. The controller already knows the route and responds to menus immediately. These times do not predict how long a new player will spend.

| Refuge | Origin and tradition | Run | Living kin | Final crossing | Full run |
|---|---|---|---|---|---|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 30.92 s | 213.86 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 30.97 s | 215.32 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 30.88 s | 214.59 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 24.37 s | 219.32 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 3 | 24.58 s | 218.99 s |

The 1440p campaign rendered offscreen with vertical sync off. The other campaigns used fixed simulation steps without graphics. The development machine also ran other release checks during the rendered campaign. The engine reported an average of 173.0 FPS over 22,659 shore frames and a 95th percentile frame time of 13.77 ms. The desktop shortcut opens a 1600 × 900 window with a 90 FPS limit.

## Other checks

- **63 simulation tests** passed, covering inheritance, cell bonuses, timing and retry of echoes, warning both banks, missed rescue deadlines, crew costs, the future high tide and loading both 0.8 and 0.9 snapshots.
- **99 staged actions and screen checks** passed in the editor at 720p and the packaged game at 1080p. Staging includes a pause, retreat, timeout, retry, alliance and replay. Several of these checks skip prerequisites and reposition the family. The packaged run supplied 67 screenshots for the guide.
- The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second. The original two-bloom trip also passed.
- Tests suppressed normal player saves. Version 0.8 and its shortcut backup remain available locally.

## What still needs a person

Automated input can confirm a route works. It cannot tell us whether a new player spots the first fruit, cares about Pip or wants to take a detour to warn the other bank. The [playtest guide](PlayerPerspective.md) names the first decisions to watch. The crossing uses the existing expanding shoreline and a countdown. The evacuation of the two settlements is communicated through the calls, status display and outcome. It does not animate individual residents running to the refuge. Minor overlap with vegetation or tails and sliding in tight turns remain possible.

## Build record

Unreal Engine 5.8, Win64 Development. Keep the accompanying Engine and Tidekin directories beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the campaign and screen checks. Use -CheckPacing to repeat the four-stop expedition at additional rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | a1ee44351c3caf2e5e4a9d06fc74fc481d9d9be48eb13a670a92b0dc37049304 |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | e79b48e43c541d5d6fd3b0f1f857f34ea53d8c04108ba0f05cbea8e3720284a0 |
