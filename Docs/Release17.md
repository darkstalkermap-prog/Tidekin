# Tidekin 0.17 · Starfall

[Play in a browser](https://darkstalkermap-prog.github.io/Tidekin/) · [Windows controls](../README.md) · [Browser controls](../Web/README.md)

## The first five minutes

Choose **2** for the shore. **F2** opens the [guide and settings](FieldGuide.png). Find gold fruit with **Q** and share it with **E**. Press **G** after three growth marks to choose an inheritance.

For a detour, press **Enter** and follow the [moth](Starfall.png). Hold the **Up arrow** for help steering. At a flower, tap **Enter** in the [green band](EchoNote.png). Sing two notes at Dewbell, three at the amber bower and four in Starfall Grove. Lead the flock back to the [pond](MothsHome.png). You can stop tracking with **Backspace**.

| Inherited change | Benefit on the coast |
| --- | --- |
| [Star feelers](StarFeelers.png) | Sense fruit an extra eight meters away. |
| [Amber fins](AmberFins.png) | Sprint using 25% less breath. |
| [Lantern plume](LanternPlume.png) | Press Enter to protect the family for six seconds. Wait 24 seconds to call again. |

## Defending the family

Watch the red bar. Move close and bite with **left click**. Hold **right click** just before impact to counter. On the main coast a Bankstalker at zero health falls, stops hunting and stays dead across saves until the next generation. A kill restores up to 24 food and 14 breath. Shellback escorts still reward protecting the calf and repelling the raid.

## Display and controls

On Windows **F11** toggles borderless fullscreen. In the guide **F3** cycles three window sizes and **F4** adjusts volume. Use the arrows for look sensitivity and field of view. **I** reverses vertical look and **C** toggles a steadier camera. **Esc** closes the guide. The settings are stored separately from the family.

The browser edition adapts four generations, three expeditions, the grove songs, two watchtowers, an orbital survey and both escape routes for touch and keyboard. It uses the family, predator and Shellback rigs from Blender. Choose **How to play** or **Settings** at the title. Browser saves stay on the current browser and device. Windows 0.17 starts in its own save folder.

## Checks on this PC

| Check | Result |
| --- | --- |
| Unreal simulation suite | 141 passed, including lethal combat, persistence, growth and navigation |
| Windows release suite | 33 runs passed, including both endings and all five expeditions |
| Starfall at 15, 60 and 120 simulation steps per second | Reunited with three blooms, nine centered notes and all three family members alive in each run |
| 1600 × 900 with the shortcut frame cap | Starfall and Cloudroot both completed, Starfall reached the pond after 94.61 seconds |
| 2560 × 1440 campaign | Passed in 239.99 seconds of game time, with 33,510 shore frames averaging 215.6 fps and a 95th percentile frame time of 5.61 ms |
| Captures | Verified 153 PNGs at 1920 × 1080 and an empty release save slot |
| Browser | Four state tests passed. Four automated runs reached safety, covering both ridges with and without the three Starfall blooms. A separate fight verified a kill after reloading. |
| Edge | Tested keyboard, touch emulation, pause, help, settings, fullscreen, feeding and local saves. Checked the public site on desktop and phone-sized viewports. |

The Windows suite ran offscreen. After correcting a pause menu label, the rebuilt version passed the simulation suite again, the display mode test, Starfall, the 144-step editor and packaged checks and the accelerated campaign. The display test exercises Unreal's fullscreen and windowed modes, sound and camera settings. Performance figures are from one uncapped run on this machine. Touchscreen hardware and other graphics drivers can differ. Feet may slide on sharp turns and animated tails or foliage may still overlap.

To reproduce the desktop checks, use [Build.cmd](../Build.cmd), [Verify.cmd](../Verify.cmd) and [Package.cmd](../Package.cmd). Then run [VerifyRelease.ps1](../VerifyRelease.ps1) with `-CheckPacing -CheckDesktop`. Browser instructions are in the [web guide](../Web/README.md).
