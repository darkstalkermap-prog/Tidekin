# Tidekin · The Long Tide

Lead Pip and your family to high ground before the flood. The browser edition is a shorter, standalone campaign with its own island, expeditions and progression. It uses WebGL 2 and supports keyboard, mouse and touch.

## How to finish

Choose **Begin as a cell** or **Start on shore**. A cell collects three gold clusters in each of three pools. Blue gifts block a sting. On shore the Map shows four story milestones. Hold **↑** or **Follow** to approach the gold diamond, then use **E** or tap the gold action.

1. **Raise four generations.** Each time you feed Pip three gold fruits or finish a new adventure, choose a trait. Make three choices to reach generation four. You can mix these methods, and finishing an adventure preserves any partial meal count.
2. **Build two watchtowers.** Gather a bundle of reeds, return to the village and build. Repeat with the second bundle.
3. **Survey four worlds.** Launch from the village. Steer to each planet and hold or tap **Scan** inside its ring.
4. **Rescue Pip.** Choose Dawn Spires or Moonwood to start the flood timer. Follow the diamond and use **Call** once Pip catches up. One successful rescue completes the story. Finish at the title or choose free exploration without another flood.

## Adventures

Start adventures from **Map**. Crossing an entrance never starts an adventure or changes your objective. Finished expeditions have a check mark and a separate replay confirmation. Replays give no extra evolution. Each of the three expeditions adds three seconds to the escape on its first completion. Each wing rank adds two seconds and each amber seed in your best Cloudroot run adds one.

| Adventure | How to finish | Gift |
| --- | --- | --- |
| Undertow | Bloom three gardens. Swim to the beacon and use Return. | Tide fins |
| Windways | Guide the windray through six hoops, then use Free ray. | Wind sails |
| Cloudroot | Jump to the sixth crown and call Fern at the nest. | Spring legs |
| Starfall Grove | Sing in the green band at three flowers. Match two, then three, then four notes. | Lantern call |

Hold the gold action button or Space through a changing expedition prompt. Starfall still needs individual timed notes. Select **Return to the family story** on the map to stop tracking the flowers. Completed blooms and notes remain saved.

## Controls

| Action | Keyboard and mouse | Touch |
| --- | --- | --- |
| Move or steer | WASD or arrows | Left stick |
| Look on shore | Drag to turn, wheel to zoom | Drag the view |
| Face or follow the goal | Q to face, hold ↑ to follow | Tap Follow to turn or hold to move |
| Interact or use the current ability | E, Space or Enter | Gold button |
| Sprint | Hold Shift | Hold Run |
| Bite | F or left click | Bite |
| Brace | Hold B or right click | Hold Brace |
| Lantern call | R | Lantern call above the health bar |
| Map, help, pause | M, H, P or Escape | Map, ?, pause icon |

Brace just before a lunge to counter. Release Run and Brace to recover breath.

## Saves

Shore progress autosaves in this browser for this site. Resume with **Continue family**. Saves from 0.17 receive one evolution choice per completed adventure until generation four. A finished family opens with **View completed story**. In-progress expeditions restart on re-entry. Browser saves stay separate from the Unreal desktop edition and do not sync between devices. Clearing site data removes the save.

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
