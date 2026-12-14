# Silt Basin habitat

The 92 m radius play area includes the original 44 m Silt Basin, Rustwood to the north and Glass Fen to the south. The expanded footprint covers about 2.66 hectares. One Unreal unit equals one centimeter.

| Habitat | Landmarks | Details |
| --- | --- | --- |
| Silt Basin | East gate, western spires and the central pond | The family starts by the shallow approach on the western bank. |
| Rustwood, +Y | Redspire canopy, large fluted cinder caps and an open migration trail | Fallen leaves, smaller fungus clusters and ferns gather beneath the trunks. |
| Glass Fen, −Y | Pale quartz ribs and mineral pools | The main lagoon sits at (0, −6600) with a 1050 cm radius. Two smaller pools sit at (−2380, −6110) and (2460, −6850). |

The 23 meshes are original Blender assets. [Habitat.blend](Habitat.blend) contains their source geometry at the appropriate pivot locations. Isolate individual objects to inspect them. Pigment is a vertex color attribute. Its alpha stores exposed blade and canopy weights for movement in M_Breeze. Unreal applies the final materials.

[BasinScenery.cpp](../Source/Tidekin/BasinScenery.cpp) arranges the scenery with a fixed seed. It groups copies by mesh, culls small detail at 38 m and culls medium foliage at 55.5 m. FPillar records describe trunks, large mushrooms, stones and the feet of arches. Resolve keeps animals outside their footprints. Camera sweeps a short segment against their heights to prevent most clipping. These are approximate cylinders, so branch tips and the undersides of archways may still clip a high camera. Grass, flowers and small fungi are passable. The terrain has a shallow visual relief over a flat movement plane. Pools are opaque surfaces with animated ripples.

## Rebuild

Run from the project root in PowerShell with the game and editor closed. These commands regenerate the assets and materials. Keep a separate copy of hand edits. The generator uses Blender's bundled NumPy. The project already includes the Unreal assets.

```powershell
& 'G:\Program Files\Blender Foundation\Blender 5.3\blender.exe' -b --factory-startup --python-exit-code 1 --python Art\Habitat.py
& 'G:\Unreal Engine\UE_5.8\Engine\Binaries\Win64\UnrealEditor-Cmd.exe' "$PWD\Tidekin.uproject" -run=pythonscript -script="$PWD\Art\HabitatImport.py" -ini:Engine:[ConsoleVariables]:Interchange.FeatureFlags.Import.FBX=0 -nullrhi -nosound -unattended -nop4 -stdout -NoSplash -abslog="$PWD\Saved\Logs\HabitatImport.log"
```

The generated Silt texture stores three periodic noise fields for mineral bands, soil and ripples. M_Habitat, M_Breeze and M_Lagoon read vertex colors, world position and this texture. Sunleaf and Sunfruit use coincident pivots, so a harvested plant can keep its leaves when the fruit disappears. Keep their transforms identical.
