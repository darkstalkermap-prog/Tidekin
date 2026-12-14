# Sunskimmer · 0.4

[Studio preview](Skimmer.png) · [Blender file](Skimmer.blend) · [Source](Skimmer.py)

The Sunskimmer is an original coastal animal. A cambered wing tapers toward narrow, upswept finger vanes. Bright patches on both wing surfaces help a flock track its neighbors as they bank. The forked tail opens like a rudder and the lower bill extends into the water on a low pass.

One mesh, 12,044 vertices, 23,504 triangles and 17 joints. Reference length is 92.8 cm, span 155.14 cm and depth 17.28 cm. The root stays at the center of flight. The beak points along +X and the back toward +Z. Each wing has an independently timed shoulder, elbow, wrist and fingertip. The body counters the downstroke while the neck steadies the eyes. Both tail streamers flex and spread.

| Export | Motion | Frames at 60 fps | Duration |
| --- | --- | --- | --- |
| Real/Skimmer.fbx | Complete rig and wingbeat | 1–31 | 0.5 seconds |
| Real/SkimmerGlide.fbx | Glide with breathing and banking | 1–181 | 3 seconds |

Both animations include the closing pose. During a level wingbeat, the lowest point reaches 40.4 cm below the root. During a level glide, it reaches 8.7 cm below the root. Leave more room over water if the body rolls.

| Material slot | sRGB |
| --- | --- |
| SkimmerInk | #182734 |
| SkimmerSea | #307C80 |
| SkimmerIvory | #E8DBB1 |
| SkimmerSun | #E49536 |
| SkimmerRust | #A64529 |

The Blender preview uses studio lighting and fine surface detail. The Unreal shader supplies its own texture treatment.

## Rebuild and verify

Run in PowerShell from the project root. The generator overwrites the Blender file, studio image and both FBXs. Save hand edits separately first. Use the second command independently to check the exported rig and pose samples.

```powershell
$blender = 'G:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
& $blender -b --factory-startup --python-exit-code 1 --python Art\Skimmer.py
& $blender -b --factory-startup --python-exit-code 1 --python Art\SkimmerQA.py
```

The QA script reimports both files, checks loop closure, joint count, frame count and unit scale. It evaluates all original frames to report the motion envelope and renders six views for visual inspection.
