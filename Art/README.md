# Tidekin art sources · 0.17

## Starfall

[StarGrove](../Source/Tidekin/StarGrove.cpp) builds the three groves along the shore. [StarMoths](../Source/Tidekin/StarMoths.cpp) animates the guide and the returning flocks. [StarPlume](../Source/Tidekin/StarPlume.cpp) grows a new crest, fins and plume on the family. Inspect the [studio view](../Docs/StarStudio.png) and [Lantern call](../Docs/LanternCall.png).

[ExportWeb.py](../Tools/ExportWeb.py) exports the Reed12, Hunter06 and Shell07 rigs and animation clips for the [browser edition](../Web/README.md). Run Blender from the repository root with the script in background mode. The generated GLB files are in Web/assets.

## Cloudroot

[LeapPose](../Source/Tidekin/LeapPose.cpp) poses the 46-bone family rig for walking on a crown, crouching, tucking in flight and compressing on landing. It solves each leg through a separate hock and toes. The new hind legs, pads and tail can grow on top of existing traits. Compare [takeoff](../Docs/SeedAim.png), [the final growth stage](../Docs/BalanceTail.png) and [the fully evolved animal](../Docs/CloudApex.png).

[CanopyForest](../Source/Tidekin/CanopyForest.cpp) builds tree trunks and leafy crowns around the [playable route](../Source/Tidekin/CanopyTrail.cpp). [CanopyLife](../Source/Tidekin/CanopyLife.cpp) animates the birds and seed flowers. [CanopyVine](../Source/Tidekin/CanopyVine.cpp) grows two curved stems and a woven cradle around a missed jump. These are original runtime meshes built in Unreal. [Watch the climb](../Docs/Cloudroot.mp4).

## Undertow

[SwimPose](../Source/Tidekin/SwimPose.cpp) animates the family skeleton. A wave travels from the pelvis to the caudal fin. Paws rotate as they push, the neck compensates for turning, and the two steering fins respond to banking. [Anatomy](../Source/Tidekin/Anatomy.cpp) applies separate swimming and walking proportions to the same evolving parts. [Watch the swimming motion](../Docs/Undertow.mp4).

[ReefFloor](../Source/Tidekin/ReefFloor.cpp) builds the seabed, water enclosure, grass and corals. [ReefLife](../Source/Tidekin/ReefLife.cpp) animates schools and jellyfish using instanced body parts. [ReefBloom](../Source/Tidekin/ReefBloom.cpp) models underwater colonies and [ShoreBloom](../Source/Tidekin/ShoreBloom.cpp) carries their colors and shapes to the home pond. These meshes are generated inside Unreal with existing project materials. No external asset download or Blender export is needed to reproduce this phase.

## Herdkeepers

[Sunburst](../Source/Tidekin/Sunburst.cpp) builds the Reedrunner's new neck fan from curved vanes and quills. It shares one mesh across the family. The short coverts fill the gaps between primary feathers. The three stages add pairs from the inside out. The plumage follows the Neck socket and spreads during calls. The [largest studio pose](../Docs/SunburstApex.png) checks the view with every rank at maximum. The feather vanes are opaque. Bright edges and tapered tips give them a lighter outline.

[WildlifePose](../Source/Tidekin/WildlifePose.cpp) adds a layer over the existing Hunter06 and Shell07 rigs. The tracker lifts its muzzle to sample the air. The sprinter lowers its neck, and the thick hide presents its forehead. [StalkerCrest](../Source/Tidekin/StalkerCrest.cpp) places the two moving brow ridges using the current pose after ground clearance. The calf has a larger head relative to its neck and stronger ear flicks. [Pose tests](../Source/Tidekin/WildlifePoseTests.cpp) cover four predator forms, different grazer sizes and alert poses.

[Meadow markers](../Source/Tidekin/HerdMarker.cpp) place flowers on both sides of the path and open their petals as Moss approaches. The trail of pollen changes from gold to turquoise at a checkpoint. [HerdPass](../Source/Tidekin/HerdPass.cpp) controls movement, hunter displays and the last encounter. [HerdJourney](../Source/Tidekin/HerdJourney.cpp) reproduces the [migration clip](../Docs/Herdkeepers.mp4) in editor game mode with `-TidekinJourney -HerdJourney -HerdFilm -benchmark -fps=30 -RenderOffscreen -windowed -ForceRes -ResX=1280 -ResY=720`. The 420 frames appear in `Saved/HerdFilm`. The controller stages every rank only for the final studio screenshot.

## Windways

[GliderPose.cpp](../Source/Tidekin/GliderPose.cpp) opens both Reed12 fans in local joint space, adjusts the two sides separately as the animal banks and folds each leg at its own joints. [GliderPoseTests.cpp](../Source/Tidekin/GliderPoseTests.cpp) measures deployment and banked spans on the imported skeleton. [Windrays.cpp](../Source/Tidekin/Windrays.cpp) uses the same three articulated windrays for the young companion and the returning adults.

[WindGate.cpp](../Source/Tidekin/WindGate.cpp) builds the woven rings, feathers and glints. The active ring is brighter, the last is gold and a clean passage sends a spray outward. [Windway.cpp](../Source/Tidekin/Windway.cpp) provides the route profiles. The [flight clearance test](../Source/Tidekin/WindwayTests.cpp) samples the surrounding obstacle heights, including space outside the player's steering range for the wings and camera. [CameraClearance.cpp](../Source/Tidekin/CameraClearance.cpp) handles the separate ground camera.

[Flight footage](../Docs/Windways.mp4) uses the game's chase camera at 30 simulation steps per second. Launch the editor in game mode with -TidekinJourney -WindJourney -WindFilm -benchmark -fps=30 -RenderOffscreen -windowed -ResX=1280 -ResY=720 to reproduce the sequence in Saved/WindFilm. The [Sunwing appearance](../Docs/Sunwing.png) uses the existing skin shader and crest glow.

## Living Lineages

The current Reedrunner uses the [Reed12 source](Reed12.py). It preserves 34 existing bone transforms and adds 12 articulated bones for growing structures. The [combined studio render](Real/Reed12.png) shows the new structures fully extended. The [Long legs study](Real/Reed12Skysail.png) uses the same idle frame at four ranks in Blender. [Reed12Study.py](Reed12Study.py) creates the study. Both images use the original mesh.

[BodyPlan.cpp](../Source/Tidekin/BodyPlan.cpp) computes organ size, leg length, chest depth and width from the nine ranks. [Anatomy.cpp](../Source/Tidekin/Anatomy.cpp) interpolates local poses, scales juvenile structures, and fits tail probes to terrain. [AnatomyClearanceTests.cpp](../Source/Tidekin/AnatomyClearanceTests.cpp) measures the underside of each species in Unreal. [FootClearanceTests.cpp](../Source/Tidekin/FootClearanceTests.cpp) covers toes and pivots. [ClearanceTests.cpp](../Source/Tidekin/ClearanceTests.cpp) checks body spacing.

## The Sky Survey

[Windrays.cpp](../Source/Tidekin/Windrays.cpp) builds a mantle and articulated fins and tail for each of the three new animals circling [Frostcap](../Docs/Frostcap.png). [SkyRange.inl](../Source/Tidekin/SkyRange.inl) supplies the pines, vault and stream in [Highlands.cpp](../Source/Tidekin/Highlands.cpp). The [studio](../Source/Tidekin/Atelier.cpp) uses the existing Reedrunner rig. Joint adjustments and pigments carry over to live family members.

[CouncilSites.cpp](../Source/Tidekin/CouncilSites.cpp) assembles the upgrades on village roofs. [StarAtlas.cpp](../Source/Tidekin/StarAtlas.cpp) draws the ship, planets and sky using a perspective projection of the flight model.

Run [SkyAudio.py](SkyAudio.py) with Python 3 to regenerate the score, summit wind, river and windray call. With the editor closed, run [SkySounds.cmd](../SkySounds.cmd) to import those four mono clips. The first three sounds loop at 40, 24 and 22 seconds respectively.

## Ground and flying animals

The current Blender scenes use centimeters and face positive X. The generators export models and baked clips to [Real](Real). Run them from the game root in Blender 5.3 background mode with factory startup. Pass -- --no-render to skip the studio images. Regeneration overwrites the generated scenes and exports.

| Creature | Blender scene | Generator | Motion checks | Preview |
|---|---|---|---|---|
| Reedrunner | [Reed12](Real/Reed12.blend) | [Reed12.py](Reed12.py) | [Eight clips](Reed12QA.py) | [Studio](Real/Reed12.png) |
| Shellback | [Shell07](Real/Shell07.blend) | [Shell07.py](Shell07.py) | [Four clips](Shell07QA.py) | [Studio](Real/Shell07.png) |
| Bankstalker | [Hunter06](Hunter06.blend) | [Hunter06.py](Hunter06.py) | [Six clips](Hunter06QA.py) and [breakdown](Hunter06.md) | [Studio](Hunter06.png) |
| Veilwing | [Veilwing](Veilwing.blend) | [Veilwing.py](Veilwing.py) | [Two clips](VeilwingQA.py) and [flight in Moonwood](../Docs/Veilwings.png) | [Studio](Veilwing.png) |

Run the QA scripts in a separate background Blender process after generating each species. The Veilwing test maps both exported flight actions onto the same skinned mesh and compares the first and last vertex positions. Unreal reads Walk and Beat from each main FBX and the remaining clips from suffixed files. The [import recipe](../Tools/Wild.py) samples at 60 Hz. With the editor closed, run the following in PowerShell at the project root to refresh just the two revised animals. Leave other import switches unset. Each command replaces the corresponding generated Unreal assets.

~~~powershell
$env:TIDEKIN_REED_IMPORT='1'
try { .\Wild.cmd } finally { Remove-Item Env:\TIDEKIN_REED_IMPORT }
$env:TIDEKIN_SHELL_IMPORT='1'
try { .\Wild.cmd } finally { Remove-Item Env:\TIDEKIN_SHELL_IMPORT }
~~~

Reed12Graze is the two-second sniff at rest. [Fauna.cpp](../Source/Tidekin/Fauna.cpp) blends the action and cancels it on movement, listening or danger. [GroundMotion.cpp](../Source/Tidekin/GroundMotion.cpp) adjusts leg joints and foot placement on each slope. [FootingTests.cpp](../Source/Tidekin/FootingTests.cpp) exercises the imported poses. [Spacing.cpp](../Source/Tidekin/Spacing.cpp) handles body clearance. [Brush.cmd](../Brush.cmd) runs [BrushImport.py](BrushImport.py) to build the grass material. The material bends around nearby animals and the camera.

To refresh both animals, the previous Reedrunner, Bankstalker, Veilwing and M_LivingSkin together, run the following command.

~~~powershell
$env:TIDEKIN_FRONTIER_IMPORT='1'
try { .\Wild.cmd } finally { Remove-Item Env:\TIDEKIN_FRONTIER_IMPORT }
~~~

[HighlandAudio.py](HighlandAudio.py) synthesizes the two 22-second habitat loops and the short positional wing and nectar sounds. Run it with Python 3. To refresh only those four sounds, set TIDEKIN_AUDIO_IMPORT to 1 for the duration of Wild.cmd. The two ambient tracks use a two-second overlap at the loop point. At a region change the game fades between tracks over 1.65 seconds.

The full import includes the original coast animals and the Sunskimmer. [Fauna.cpp](../Source/Tidekin/Fauna.cpp) blends idle, gait, head turns and the listen or warning animation. Calls give way to contact actions. [Veilwings.cpp](../Source/Tidekin/Veilwings.cpp) drives the wingbeats, glides and paths over the nectar blooms. The studio lights and materials differ from the real-time shader. The game darkens wet skin, restores the dry pigment over time and applies the inherited coat.

## Earlier 0.4 assets and procedures

The following instructions document the older Reed03 and Hunter03 assets. The current build loads Reed12, Shell07 and Hunter06 for ground animals.

The current animals use centimeter-scale Blender scenes and skinned meshes. The terrestrial species have a breathing idle, walk, run and feeding or bite action. The Sunskimmer blends flight strokes with a longer glide at each turn. Unreal samples clips at 60 Hz, blends by actual speed and applies inherited dimensions to the family. Creature skin uses a pattern computed in pre-skinned local space in Tools/Wild.py. The studio previews use separate lights.

The 34-bone Reedrunner has moving eyelids, animated dorsal plates, inherited jaw and foot proportions, a 0.60-second bite with contact at 0.25 seconds and a looping 1.2-second brace. The [35-bone Bankstalker](Hunter.md) closes its jaws at 0.40 seconds. Bite, Deflect, Evade and Hurt accompany the actions. The 0.4 runtime loaded Reed03 and Hunter03 from the Basin content folder. Blender uses the original Reed and Hunter names. These assets replace their predecessors in play.

| Species | Scene or recipe | Preview |
|---|---|---|
| Reedrunner | [Scene](Real/Reed.blend) and [script](Reed.py) | [Studio](Real/Reed.png) |
| Bankstalker | [Scene](Hunter.blend) and [script](Hunter.py) | [Studio](Hunter.png) |
| Sunskimmer | [Scene](Skimmer.blend) and [generator](Skimmer.py) | [Studio](Skimmer.png) |
| Shellback | [Script](Shell.py) and [mesh](Real/Shell.fbx) | Visible as grazers on the outer bank |

Run each script with Blender 5.3 in background mode with factory startup. Save any manual edits elsewhere before regenerating FBX files. The four species use distinct prefixes in Art/Real. Run [Soundscape.py](Soundscape.py) with Python 3 to render original procedural audio. Run Wild.cmd at the project root to import FBXs and missing audio assets. See [habitat](Habitat.md) for the terrain, water, vegetation and rocks.

The [flight notes](Skimmer.md) describe the 17-bone coastal flier. Use the --coast-only argument with Soundscape.py to generate the bird song, woven construction sounds and rain. The three habitats shift the song pitch in game.

The following earlier guide describes the archived 0.1 assets. These remain available as references.
# Creature source

[Studio render](Tidekin.png) · [Editable Blender scene](Creatures.blend) · [Generator](creatures.py)

These original concept models use closed overlapping volumes, per-face color slots, and smooth normals. The Reedrunner has a detachable leg for testing stride and length changes. The predator currently moves as one rigid body. Both are early stand-ins for future skinned characters.

## Rebuild

Run in PowerShell from the Tidekin project folder with Blender 5.3. The command overwrites the generated FBX files, Blender scene and studio render. Save manual edits under a separate name first.

```powershell
& 'G:\Program Files\Blender Foundation\Blender 5.3\blender.exe' -b --factory-startup --python-exit-code 1 --python Art\creatures.py
```

Append `-- --quick` for a smaller test render or `-- --no-render` to update only the scene and FBXs. Use the project import tool to refresh the Unreal assets after changing the meshes.

## Unreal assembly

All dimensions are centimeters. +X points toward the snout and +Z points up. Position the body pivot 43 cm above the ground. Each of four legs shares the same orientation. Place the leg pivots at local X ±23, Y ±12 and Z 0, then rotate around local Y for a stride. When scaling leg height, adjust body elevation by the same ratio. The predator pivot also sits 43 cm above the ground.

| FBX | Triangles | Material slots in order |
| --- | ---: | --- |
| Body | 20,780 | Moss, Deep, Cream, Signal, Iris, Pupil, Glint |
| Leg | 2,332 | Moss, Deep, Cream |
| Predator | 26,840 | Cinder, Deep, Cream, Signal, Iris, Pupil, Glint |

The render uses Blender studio lights and procedural skin detail. Unreal uses the same mesh shapes and a simplified tint material. Strip UVs overlap between volumes. The eventual painted skin will need a dedicated UV layout or procedural mapping.


## Family voices in 0.10

Run [KinVoices.py](KinVoices.py) with Python to synthesize and check four mono 32 kHz, 16-bit WAV files. With the editor closed, run [KinVoices.cmd](../KinVoices.cmd) to import them as one-shot sounds. The generator checks the peak, average level, DC offset and quiet endpoints of each file.

[Hatchling](Sounds/Hatchling.wav) signals the start of a search. [KinBond](Sounds/KinBond.wav) marks a shared experience or a rally. Two descending notes identify the [west bank](Sounds/WestAnswer.wav). Three rising notes identify the [east bank](Sounds/EastAnswer.wav). The bank replies come from the respective nest locations. The HUD also reports their progress.

## Wild Trials in 0.11

[TrialBloom.cpp](../Source/Tidekin/TrialBloom.cpp) draws the paired flowers, moving pollen and loose petals using four groups of instanced meshes. They follow the terrain and water height at the current gate or the fruit you located. Their centers are clear for the runner. The ring shows how close you need to get. The markers have no collision.

[Atelier.cpp](../Source/Tidekin/Atelier.cpp) adds an Abyss hide with turquoise flanks and Seafoam accents. Completing the three trials also unlocks the [Tideglass preset](../Docs/Tideglass.png) with a tall crest, broad fans and dappled scales. All existing dye indices stay the same.
