# Bankstalker 0.6

[Studio render](Hunter06.png) · [Blender scene](Hunter06.blend) · [Motion samples](Hunter06Reviews)

This six-legged coastal hunter has a paired tail keel, a raised line of vertebral plates, cheek shields, and a row of flexible throat scales. Narrow, forked stripes follow the muscles as they flex. The hide texture in the Blender preview uses procedural pigment and bump mapping. The game supplies its own shader for the eight existing material slots. The shaped stripes, plates, scales and worn spines are part of the mesh.

The skeleton has 35 bones. The 222 cm animal faces +X in its source scene. One skinned mesh has 76,758 vertices and 147,260 triangles. Each vertex has at most three bone influences. Actor motion supplies horizontal displacement. All six animation files have matching poses at their start and end.

| FBX in Real | Frames | Rate | Duration | Playback |
| --- | ---: | ---: | ---: | --- |
| Hunter06.fbx | 31 | 30 fps | 1 s | Mesh, rig and 58 cm walk |
| Hunter06Run.fbx | 21 | 30 fps | 0.667 s | 90 cm run |
| Hunter06Idle.fbx | 91 | 30 fps | 3 s | Scenting |
| Hunter06Bite.fbx | 52 | 60 fps | 0.85 s | Contact at 0.40 s |
| Hunter06Hit.fbx | 13 | 30 fps | 0.40 s | Recoil |
| Hunter06Roar.fbx | 25 | 30 fps | 0.80 s | Warning at first detection |

Use the [warning](Hunter06Reviews/Hunter06Roar9.png) for the first sight of prey. During a chase, blend its Neck, Head and Jaw transforms over locomotion. Give a bite priority over the call. The [crouch](Hunter06Reviews/Hunter06Bite12.png) gives way to an [open jaw](Hunter06Reviews/Hunter06Bite19.png) before [contact](Hunter06Reviews/Hunter06Bite25.png) at frame 25, counting from one. Set the Blender playback rate to 60 fps for the bite and 30 fps for the other clips.

## Rebuild

From the project directory run the generator with Blender 5.3 in background mode, then run the QA script.

```powershell
$blender = 'G:\Program Files\Blender Foundation\Blender 5.3\blender.exe'
& $blender -b --factory-startup --python-exit-code 1 --python Art\Hunter06.py
& $blender -b --factory-startup --python-exit-code 1 --python Art\Hunter06QA.py
```

The first command replaces the 0.6 scene, render and FBXs. The second imports each FBX into a clean scene, checks timing, weights, rig scale, jaw movement and endpoint closure, then checks foot placement and joint clearance on the source poses. Ground tests assume flat terrain. They do not rule out all surface intersections or test Unreal blending.
