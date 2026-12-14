# Tidekin · The Long Tide

Raise Pip on the coast of Orra, pass traits to the next generation and reach high ground together. The browser edition is a shorter, standalone campaign with its own island, expeditions and progression. It uses WebGL 2 and supports keyboard, mouse and touch.

[Play in your browser](https://darkstalkermap-prog.github.io/Tidekin/)

## Life on shore

Choose **Start on shore** to meet Pip, or **Begin as a cell** to grow through the tidal pools first. Find the orange fruit by the pond. Approach a shrub and press **E** or tap **Feed**. Wait for Pip to come over and eat. You can step away from danger and save the fruit for later. As you travel, press **R** or tap **Call Pip** to keep Pip close. Swim together in the pond to prepare for the flood.

Bankstalkers follow the sound of running and investigate the scent of shared food. Walk quietly while braced, move away from the last place they saw you, or slip into deep water. A crouch means a lunge is coming. Step aside or brace just before contact to turn the hunter back. You can bite in close quarters and defeat a hunter. A family can also finish the whole story without fighting.

## Evolution

Share three meals or complete your first visit to a habitat. Choose a trait and drag to turn the creature. Use **Hold to compare** to see your current body. Confirm with **Pass on** to keep the change. You can also choose with the number keys and confirm with Enter.

| Trait | What it changes |
| --- | --- |
| Spring legs | Faster, more efficient running and longer bounds |
| Stone plates | Stronger bites and better protection against lunges |
| Tide fins | Faster swimming, quicker healing in water and confident crossings for Pip |
| Wind sails | More time in the air on each bound and faster running |

## How to finish the story

Open **Map** to see your family's progress. Press **Q** or tap **Follow** to face the next destination. Hold **↑** or **Follow** if you want help walking there. Use **E** or tap the action when you arrive.

1. **Raise four generations.** Pass on a trait three times. You can mix shared meals with first visits to new habitats. Visiting a habitat preserves any unfinished meals.
2. **Build by the village.** Gather reeds, return to the village and build. A second bundle finishes the tide mill.
3. **Read the tide.** Use **Watch** at the village. Choose the lower eastern flats toward Dawn Spires or the higher trails of Moonwood.
4. **Bring Pip to safety.** Water covers low paths as you travel. Swim across, or find higher ground. If Pip hesitates, call or wait nearby. At the ridge, use **Call** when Pip is close. One rescue finishes the story. You can revisit the ending or choose free exploration after the water recedes.

## Other habitats

Start optional trips from **Map**. Crossing an entrance never starts an adventure or changes your objective. Finished expeditions have a check mark and a separate replay confirmation. A replay gives no extra evolution.

| Adventure | How to finish | Gift |
| --- | --- | --- |
| Undertow | Bloom three gardens. Swim to the beacon and use Return. | Tide fins |
| Windways | Find the circling seabirds. Ride the updrafts and use Free ray. | Wind sails |
| Cloudroot | Jump to the sixth crown and call Fern at the nest. | Spring legs |
| Starfall Grove | Sing once at each of the three flowers. | Lantern call |

Hold the primary action or Space in an expedition to continue through a changing prompt. Choose **Return to the family story** to stop tracking Starfall. Completed blooms remain saved. Once the towers stand, **Orbital survey** appears on the map. Visit four worlds and scan inside each ring to return to the coast.

## Controls

| Action | Keyboard and mouse | Touch |
| --- | --- | --- |
| Move or steer | WASD or arrows | Left stick |
| Look on shore | Drag to turn, wheel to zoom | Drag the view |
| Face or follow the goal | Q to face, hold ↑ to follow | Tap Follow to turn or hold to move |
| Use a story action | E or Enter | Gold button |
| Bound on land | Space on shore | Double-tap Run |
| Cell, orbit or expedition action | Space, E or Enter | Gold button |
| Sprint | Hold Shift | Hold Run |
| Bite | F or left click | Bite |
| Brace | Hold B or right click | Hold Brace |
| Call Pip or use Lantern call | R | Call in the upper left |
| Map, help, pause | M, H, P or Escape | Map, ?, pause icon |

Guidance fades while you explore. Press **Q** to bring it back, or change **Trail hints** in Settings to **Always** or **On request**. Release Run and Brace to recover breath. Settings has switches for sound and coast ambience.

## Saves

Shore progress autosaves in this browser for this site. Resume with **Continue family**. Existing shore saves remain compatible, including families partway through the flood. Saves from 0.17 receive one evolution choice per completed adventure until generation four. A finished family opens with **View completed story**. In-progress expeditions restart on re-entry. Browser saves stay separate from the Unreal desktop edition and do not sync between devices. Clearing site data removes the save.

## Build and run locally

From the repository root, use Node.js and npm to test and rebuild the browser bundle.

```sh
cd Web
npm ci
npm test
npm run build
cd ..
```

If the committed bundle is already current, skip straight to serving the repository root with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [Tidekin locally](http://127.0.0.1:8000/). The root `index.html` loads scripts and models from `Web/` over HTTP.

## Publishing to GitHub Pages

Commit the root `index.html` and `.nojekyll` alongside `Web/tidekin.js`, `Web/style.css`, `Web/shell.svg`, `Web/assets/` and `Web/THREE-LICENSE.txt`. Rebuild and commit the bundle whenever you change the JavaScript source.

After pushing to **main**, run [PublishWeb.ps1](../Tools/PublishWeb.ps1) from PowerShell. It reads the committed files from remote main and updates **gh-pages** with only the nine files needed to play. A repeat run skips an unchanged build. It leaves your working files and Git index alone.

Pages is set to deploy the root of **gh-pages**. Check [the live game](https://darkstalkermap-prog.github.io/Tidekin/) once the build finishes.
