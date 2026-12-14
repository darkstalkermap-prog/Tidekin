# Bankstalker · 0.3

[Studio preview](Hunter.png) · [Editable scene](Hunter.blend) · [Blender generator](Hunter.py) · [Motion samples](HunterReviews)

This six-legged predator is one skinned mesh with 35 bones and eight named material slots. It faces +X, stands on a ground pivot and is about 222 cm long before gameplay scaling. The 65,378 vertices form 128,084 triangles. Its shoulder and hindquarter musculature are modeled into each limb surface. The shell, scales and teeth overlap the hide. Blender uses fine scale bump and mottled pigment on the skin. Unreal supplies its own material for the same color slots.

| FBX | Movement | Frame count | Duration | Stride |
| --- | --- | ---: | ---: | ---: |
| Real/Hunter.fbx | Mesh, skeleton, walking | 31 at 30 fps | 1.0 s | 58 cm |
| Real/HunterRun.fbx | Running | 21 at 30 fps | 0.667 s | 90 cm |
| Real/HunterIdle.fbx | Breathing and scenting | 91 at 30 fps | 3.0 s | Stationary |
| Real/HunterBite.fbx | Crouch, lunge, jaw closure and recovery | 52 at 60 fps | 0.85 s | Stationary |
| Real/HunterHit.fbx | Recoil and recovery | 13 at 30 fps | 0.40 s | Stationary |

Each clip includes both endpoints. Walking and running share a normalized phase. The stride solver plants the toes, solves joint angles and rolls the lifted foot. The middle pair follows a wider track to clear the other four legs. The game controls world motion. Foot placement assumes level ground.

For the bite, the animal [compresses its shoulders](HunterReviews/HunterBite12.png), [opens its jaw](HunterReviews/HunterBite19.png) and [closes it at 0.40 seconds](HunterReviews/HunterBite25.png). Start the clip when the warning begins. The contact pose occurs on frame 25 of 52 when counting from 1. The snout moves about 23 cm from the crouch through contact and reaches 106 cm ahead of the root before gameplay scaling. The [flinch](HunterReviews/HunterHit4.png) has its own clip.

The Blender scene opens on the walk cycle at 30 fps. For direct preview of HunterBite in the Action Editor, set the timeline to 60 fps and use frames 1–52. The FBX exporter switches to the correct frame rate automatically.

## Rebuild and check

From the Tidekin project directory in PowerShell, the first command overwrites the Blender scene, preview and five FBXs. Preserve separate copies of manual edits before running it. Close the editor before refreshing Unreal assets.

```powershell
$blender = 'G:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
& $blender -b --factory-startup --python-exit-code 1 --python Art\Hunter.py
& $blender -b --factory-startup --python-exit-code 1 --python Art\HunterQA.py
& $blender -b --factory-startup --python-exit-code 1 --python Art\HunterContacts.py
```

HunterQA imports each FBX into a clean scene, checks frame counts and loop closure, checks the jaw at contact and renders fourteen sample poses to Art/HunterReviews. HunterContacts checks joint clearance, snout reach and minimum ground height across every pose in the source scene. These tests do not check every possible surface intersection.
