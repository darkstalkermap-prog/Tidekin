# 11. Technical plan

[Back to the design](GameDesign.md) · [Run the build](../README.md)

**Version 0.2 update** — This plan records the original prototype and targets for a larger game. The [current build guide](../README.md) describes what is playable. The 0.2 campaign has a compact implementation of later stages and a standalone Windows Development build. The static body and leg assembly below has been superseded by three imported skeletal meshes with twelve animation clips. A procedural skin shader follows the bind pose. The terrain now uses custom Blender meshes with instancing. The runtime and menus remain in C++ pending a later Blueprint pass.

**Development machine, checked December 13, 2026.** Windows 11 Home, Ryzen 9 3900X with 12 cores and 24 threads, 32 GB RAM, Radeon RX 6800 with 16 GB VRAM, active display 1920 × 1080. The project lives on the G drive SSD, which had about 306 GiB free at inspection. Build with Visual Studio Community 2022 17.14, MSVC 14.44 and Windows SDK 10.0.22621.0. Art tools are Blender 5.3.0 and its built-in texture painting and procedural materials.

**Version choice.** The playable baseline uses the installed Unreal 5.8.4. Epic released [5.9 on December 10](https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available?lang=en). At the next engine update, open a copy first, rebuild the editor module, rerun the ten simulation tests and the input check, then compare cameras, assets and frame times. Keep the working project usable until the copy passes.

P denotes prototype scope. M1 is a finished habitat, M2 covers the regional ecosystem and M3 covers civilization. A feature marked P can still be pending. The [project guide](../README.md) records what runs today.

## Keep simulation separate from presentation

| Area | First implementation | Next step |
|---|---|---|
| P survival and movement | FLineage owns three family records, a hunter, shared reserves and 27 fruit locations. Positions are centimeters in a flat disk of radius 44 m. Movement and needs use elapsed time with a hitch clamp. | M1 use a character capsule, swept movement, ground probes and a spring arm for uneven terrain. A possessed body supplies motion. Nearby relatives steer around physical obstacles and search for paths back to the group. |
| P camera and controls | ABasinMode reads local player input and follows the selected body with a camera actor. ABasinHUD draws the prototype directly to the canvas. The empty engine entry map is populated at play time. | M1 expose C++ actions, events and read-only status to Blueprint. Use Enhanced Input actions, a Blueprint player controller, UMG widgets, an animation Blueprint and authored encounter scripts. Keep ecological updates out of widget tick. |
| P traits and growth | Body scale, hip height, basic leg pitch and stat calculations come from three bounded ranks. A young animal scales as it feeds. | M1 store a validated phenotype, skeletal preset, capacities and costs in data assets. Precompute valid trait pairs. Evaluate the selected variation once at succession, then cache parameters by genotype. |
| P senses and danger | A short range query projects food, water and a predator into camera space. The hunter switches between patrol, pursuit and recovery. | M1 limit cue checks to a spatial grid, cone, occlusion trace and timed sound events. Store evidence per animal and patch. Sample unease at 5 Hz. Use StateTree or a small C++ state machine for pursuit, feeding, rest and flight. |
| P family and succession | The simulation changes the active index after death. Three meals unlock the heir. A new cohort replaces the old one on selection. | M1 use stable IDs for kin, deaths, witnessed actions and teaching. Emit one event per successful act. Store skill level, time and source ID to prevent repeated credit. Maintain a versioned USaveGame snapshot, seed, pending choices and previous good slot. |
| P habitat | Basic meshes grouped into instanced batches form the pond, landscape and tree line. Reuse the same material with different tints. | M1 scatter validated environment meshes using PCG masks for slope, wetness and exclusion zones. Author key paths and feeding sites. Separate foliage density from edible resource counts. Use Niagara for foot splashes, dust and short-lived scent signals. |
| M2 cell origin and leaps | A small orthographic map uses a steering pawn, overlap checks and current vectors. Transfer an origin record to the founding family. | Step regional populations through eight intervals on a leap, compare pre/post snapshots and present a Blueprint summary. Rebuild the visible habitat after simulation completes. |
| M2 rivals, climate and culture | Use a C++ world subsystem with seeded patch tables for births, predation, migration and climate. Save populations and phenotype frequencies, including extinct families. | Static recipes match anatomy, witnessed history and resources. Blueprint previews fitted doorways and local materials, then spawns a building from approved modules. |
| M3 districts and orbit | Advance food, labor and power ledgers periodically. Resolve a single active civic project. | Swap meshes at project thresholds. Use a scripted launch and orbital map derived from saved district positions. Cut separate space physics and a planet simulator. |

## Asset pipeline and rendering decisions

1. **P** — The [Blender source](../Art/README.md) creates the body, leg and predator, their named color slots and the studio render. Export FBX in centimeters with transforms applied. The body origin sits at hip height, 43 cm off the ground. Forward in the imported game asset is +X and up is +Z. The four hip offsets are ±23 cm along X and ±12 cm across Y. Confirm that all soles are level and that two diagonal legs step together.
2. **P** — Run Import.cmd with Unreal closed. Tools/Import.py creates M_Wild with a Tint parameter and imports existing FBXs as static meshes without generated collision or imported materials. The game assigns named colors. Check the TIDEKIN_IMPORT lines in Saved/Logs/Tidekin.log. A 1.7 m animal should measure roughly 170 Unreal units along X. Keep studio lights, materials and cameras out of exports.
3. **M1** — Retopologize one body, UV unwrap, bake normals from a high-resolution sculpt, paint base color and roughness in Blender and pack masks. Build a shared armature with a root, pelvis, spine, head, tail and paired leg chains. Export deform bones and baked clips. Use a reference walk, sprint, drink, feed and turn set. Import a conventional skeletal mesh, skin weights, LODs and a small set of shape keys as morph targets. Check the most extreme allowed combinations in each animation before accepting them.
4. **M1** — Evaluate movement speed from leg length, adjust cycle rate, then place feet using downward traces and two-bone IK. Clamp pelvis offset and joint angle, lock stance feet to the ground and release them during swing. If a pose cannot reach the ground, reject that combination at the draft. M2 adds a second body plan only after the first passes the tests.
5. **All stages** — Use original art and free assets with recorded reuse rights. Keep creator, source URL, license version, attribution and allowed redistribution in an asset log before bringing in external assets. Do not ship third-party source files without distribution rights. No paid tools or asset packs are required for this prototype.

| Feature | Use and limits |
|---|---|
| Nanite · M1 | Enable on selected prebuilt opaque cliffs, trunks and large rocks. The prototype uses simple conventional meshes. Runtime placement of an imported mesh can reuse its cooked data. Generating new triangles at runtime does not produce that data. [Epic documents skeletal Nanite and its morph target limitation](https://dev.epicgames.com/documentation/en-us/unreal-engine/nanite-virtualized-geometry-in-unreal-engine). Keep the deforming family on conventional skinning and explicit LODs. |
| Lumen · M1 | Prototype dynamic sun, sky, fog and shadows work with GI off. Compare software Lumen on High with a cheaper skylight preset. Characters can receive indirect lighting. A deforming animal has limited representation in software traces. Avoid relying on accurate offscreen bounced light from a creature. Profile hardware tracing separately for a few close subjects. See [Lumen technical details](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-technical-details-in-unreal-engine). |
| Niagara · M1 | Attach effects to foot and muzzle sockets or publish world positions. Flat meshes and generated surfaces can emit from those transforms. Direct surface sampling requires a compatible data interface. Cap visible effect count and eliminate distant particles. |
| PCG · M1 | Produce point sets, terrain decoration and habitat placement from a seed. Drive density with ecological data at generation boundaries. Creature topology and rigging stay in the authored character pipeline. |
| Skin, fur, feathers · M1–M3 | Start with a scaled animal and material masks. Add short feather cards at approved sockets in M2. Cut per-animal strand grooms and live mesh remeshing. |

## Performance gates

**Planning values for 60 fps, not measured frame times.** One frame lasts 16.67 ms. CPU and GPU overlap. Compare their critical paths individually. Start with 1080p on the local monitor and test 2560 × 1440 output separately. For the 1440p quality profile, try 75% internal linear resolution and TSR. High-end 4K is an output option after profiling. The minimum candidate is a six-core CPU, 16 GB RAM and an 8 GB discrete GPU at 1080p low, subject to measurements on another PC.

| GPU work | Target ms |
|---|---:|
| Ground, geometry, materials and foliage | 4.0 |
| Shadows and direct light | 2.5 |
| Indirect light and reflections | 4.0 |
| Animals, skinning and shading | 2.0 |
| Atmosphere, weather and particles | 0.9 |
| Upscaling, post and HUD | 1.9 |
| Margin | 1.37 |
| **Total** | **16.67** |

The indirect-light allowance is an experiment based on [Epic's Lumen performance guide](https://dev.epicgames.com/documentation/en-us/unreal-engine/lumen-performance-guide-for-unreal-engine). It is not a performance claim for this GPU. Keep the game thread below 8 ms, allocating 2 ms for movement and near AI, 2 ms for animation, 1 ms for ecology, 1 ms for interactions and UI and 2 ms for other engine work. Aim below 8 ms on the render thread as well.

**P** — Four active animals. **M1** — Try 12 nearby full rigs at 60 Hz and 36 mid-range animals at 10 Hz with interpolated movement and reduced animation. **M2** — Test up to 160 distant visible animals as instanced proxies with shared motion and no independent physics. Represent 2,000 distant lives as patch counts and named records, updating patches at 1 Hz or on ecological events. Reduce the counts if the budget fails. Cut hundreds of fully rigged, individually simulated animals at once.

**Test procedure** — Use a packaged Development build and a fixed seed. Warm shaders first. Record three 60-second passes around the pond, during a chase and in the densest habitat with stat unit, stat gpu and Unreal Insights. Check frame-time percentiles, GPU memory and visible foot sliding. If 95th percentile frame time exceeds 16.67 ms, reduce distant animation, foliage shadow distance, GI and internal resolution in that order, guided by the observed bottleneck. Preserve input and family simulation. Check one-percent lows separately.

**Largest risks** — Test double-length strides and slopes for foot sliding before making more rigs. Assert that migration and distant-to-near conversion never duplicate prey. Verify that loading mid-draft restores the same choices. Run a deliberate extinction with and without surviving rival patches. If the city needs a second game engine's worth of simulation, reduce it to three districts and a single project queue.


