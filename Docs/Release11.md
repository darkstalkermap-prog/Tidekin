# Tidekin 0.11 · Wild Trials

**Windows desktop playtest · 14 December 2026**  
[Play](../Releases/V11/Windows/Tidekin.exe) · [Player guide](../README.md) · [Design direction](PlayerPerspective.md)

**Try a new body before your heir takes over.** The first choice might be whether to reach safety sooner on longer legs or keep more food for the next climb. Each time you bring up inheritance you can try both approaches without losing any time on the coast.

![A Reedrunner heading toward the first pair of flowers](PondDash.png)

## How to play

- Choose **2** for the shore. Ask Pip to find fruit with **Q** and press **E** to share at the plant. When Pip has three growth marks, open [inheritance](WildTrials.png) with **G**. The first suggestion depends on the family and its surroundings.
- Use the arrow keys to browse, then press **X**. Follow the flower gates in Pond dash, counter a [Bankstalker](StandGuard.png) in Stand guard or [track fruit](FindFood.png) while hurt in Find food. There is no cutoff time. You can try locked traits, then earn them in the world as usual.
- Use **X** again to try the other body. **Backspace** retries the same one. Compare the [last successful attempts](TrialResults.png) and press **G** to go back. The session keeps the selected coat and trait highlighted. **Enter** and the number keys still commit an available trait.
- Complete all three activities in any order. Return to shore and open the creature studio with **U**. Press **4** to try [Tideglass](Tideglass.png), or choose the Abyss hide and Seafoam accents separately. **Enter** keeps the changes for future generations.

Only the three completion marks return from the trial. Marks are saved on leaving practice with **G** and carry over to a replacement family on the same coast. The trial times clear when you leave the comparison. A new coast starts from zero. This release starts in its own directory. The [0.10 game](../Releases/V10/Windows/Tidekin.exe) remains installed separately.

## Trial results

At the first inheritance, the Dawn Spires controller ran the same three checkpoints with two different bodies. It then countered a Bankstalker, found fruit using a locked trait and returned to the original shore position and game time before inheriting long legs. These are times for a controller following a known route. The line you take and when you sprint will affect the results.

| Run | Current body | Long legs | Stand guard | Find food |
|---|---|---|---|---|
| 1440p | 11.07 s | 9.78 s | 2.21 s | 2.97 s |
| 30 Hz | 11.10 s | 9.73 s | 2.23 s | 2.93 s |
| 60 Hz | 11.10 s | 9.72 s | 2.18 s | 3.02 s |

## Campaign results

Each route used normal keyboard events from the opening cell, visited a highland flower during the second generation, returned to the pond, developed an orchard, finished the three public works, charted four worlds and warned the west bank on the way out. The Moonwood controller skipped all practice. All five runs included the first guided meal, a rally and the west pair climbing to safety. Each returned with two calls. The controller used assisted flight and zero bonus seconds. Each run reached [homecoming](Homecoming.png) and continued on shore. The time column describes the controller's simulated time. The controller already knows the route and responds to menus immediately. These times do not predict how long a new player will spend.

| Refuge | Origin and tradition | Run | Living kin | Final crossing | Full run |
|---|---|---|---|---|---|
| Dawn Spires | Eyespot, second call | 1440p | 3 | 30.10 s | 242.17 s |
| Dawn Spires | Eyespot, second call | 30 Hz | 3 | 30.27 s | 243.92 s |
| Dawn Spires | Eyespot, second call | 60 Hz | 3 | 30.18 s | 243.28 s |
| Moonwood | Salt membrane, shared harvest | 30 Hz | 3 | 21.97 s | 218.42 s |
| Moonwood | Salt membrane, shared harvest | 60 Hz | 3 | 22.08 s | 217.69 s |

The 1440p campaign rendered offscreen with vertical sync off. The other campaigns used fixed simulation steps without graphics. The development machine also ran other release checks during the rendered campaign. The engine reported an average of 172.3 FPS over 27,234 shore frames and a 95th percentile frame time of 14.05 ms. The desktop shortcut opens a 1600 × 900 window with a 90 FPS limit.

## Other checks

- **79 simulation tests** passed. New tests cover the advice, actual movement at four simulation rates, counter timing, sensing and healing, failed attempts, reward requirements and save compatibility with 0.10. The new save format rejects unearned dyes and invalid completion marks.
- **129 staged actions and screen checks** passed at 720p in the editor and at 1080p in the Windows build. They include paused practice, retrying, comparing, trying a locked trait, returning without inheriting it and applying Tideglass. Some checks reposition the family or skip prerequisites. The Windows run supplied 77 screenshots for the guide.
- **Keyboard fix** keeps F1, F5 and F9 free of Unreal debugging shortcuts. The test checks those bindings and presses F5 in practice. The player save remains untouched.
- The four-stop expedition passed at 15, 30, 60 and 120 simulation steps per second. The original two-bloom trip also passed.
- Tests suppressed normal player saves. Version 0.10 and its shortcut backup remain available locally.

## What still needs a person

The next human playtest should check whether someone can tell the difference between trying and inheriting a trait and whether the comparison changes their choice. Each trial isolates a short stretch of play. A longer expedition with the family, weather, a full village or an adapted hunter can have a different outcome. Minor overlap with vegetation or tails and sliding in tight turns remain possible.

## Build record

Unreal Engine 5.8, Win64 Development. Keep the accompanying Engine and Tidekin directories beside the launcher. [VerifyRelease.ps1](../VerifyRelease.ps1) runs the campaign and screen checks. Use -CheckPacing to run both campaign routes and the four-stop expedition at the additional rates.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | 3728d2c4c3b1374e2407870e7ee3477348c0f413e9ef95eca03c8758b5c49fc7 |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 1b7e67e2f0fe8bccbeec1429dde6bef3a9ddc275a9564ac9231e198a4a486172 |
