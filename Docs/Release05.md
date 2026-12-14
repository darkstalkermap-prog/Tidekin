# Tidekin 0.5 playtest

Released locally on 14 December 2026. Open [Tidekin](../Releases/V05/Windows/Tidekin.exe) or the desktop shortcut. The [player guide](../README.md) explains the controls.

## What changed

| Phase | Try this |
|---|---|
| Family | Press G after three shared meals. Rotate the [preview](Succession.png), hold Shift to compare, or use 0 to teach the heir without a mutation. Pin an ancestor with Enter in the [family tree](Ancestry.png). |
| Coast | Watch the first rise pull back before the [second tide](HighTide.png). Raise a nest with F. Check the next crest on M. Look for Bankstalker changes in the [generation report](Leap.png). |
| Tribe | Use the [forecast](Forecast.png) to wait another generation or found both camps. Follow the green square on the [coast map](TideMap.png), use B to collect reeds, then deliver at the [tower](Tower.png). |
| Civilization | Complete the workshop and observatory, then launch from the journal. Return to shore after [first orbit](Orbit.png). |

## Verification

All 30 simulation tests passed, including a 30-minute accelerated shore simulation with 15 high tides, a save and reload at minute 15, extinction and a new family. The packaged 1080p check passed 48 input and game state checks. It jumps to particular scenes to test actions including camera settings, a timed brace, inheritance, flooding, delivery and continuing after a loss.

Two separate campaign runs drove normal keyboard input from a single cell to first orbit and returned to shore. Each built all three projects. Both began with an empty player slot and blocked automatic saves during testing.

| Founding trait | Tradition | Generations | Adult speed | Bite power | Result |
|---|---|---|---|---|---|
| Eyespot | Second call | 4 | 3.26 m/s | 26 | First orbit |
| Salt membrane | Shared harvest | 4 | 3.00 m/s | 36 | First orbit |

The eyespot run rendered offscreen at 2560x1440 on the development PC. It averaged 222.2 frames per second over 11,843 shore frames with a 95th percentile frame time of 4.91 ms. The alternate run used fixed simulation steps with graphics disabled. An initial run exposed a startup crash in this mode. The rebuilt game skips water mesh creation when rendering is disabled and retains the tide simulation. The desktop shortcut opens a 1600 by 900 window capped at 90 frames per second.

These automated runs verify progression and input handling. Camera comfort, sound direction, balance and reliability on another computer still need human testing. Animal bodies sometimes overlap near obstacles. Each mutation uses the same base rig. Three active hunters represent the regional Bankstalker population. Settlement sites are fixed, and flight is a scripted ending.

## Build identity

Windows Development build with Unreal Engine 5.8. The [release check](../VerifyRelease.ps1) exercises the packaged application. The executable files require the accompanying Engine and Tidekin directories.

| File | SHA-256 |
|---|---|
| Tidekin.exe | c2f03c83694b5dd2374affb0d92315fa6a7d4375370e744bd9d33e38ab2629bb |
| Tidekin/Binaries/Win64/Tidekin.exe | d1e0afe6f5161c55feb06afef665e44b06bffa47596b38faf406da1e483795d4 |
| Tidekin/Content/Paks/global.ucas | ad049697a8b5dc3868ea196a8f1a8a204d56b7c840cfe53b4fc134ec733fed70 |
| Tidekin/Content/Paks/Tidekin-Windows.ucas | 7dd65289cff4e047e2ae65cea3c6d34e8c400c4794e89e4dec766f517baf65e5 |
