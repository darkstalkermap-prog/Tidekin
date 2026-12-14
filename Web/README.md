# Tidekin · The Long Tide

Lead Pip and your family to high ground before the flood. The browser edition is a shorter, standalone campaign with its own island, expeditions and progression. It uses WebGL 2 and supports keyboard, mouse and touch.

[Play in your browser](https://darkstalkermap-prog.github.io/Tidekin/)

## Wild Rush

Take Pip on a 75-second run. Steering, biting or dashing starts the clock. Run through **three gold pearls** on the beach, **four blue pearls** in the pool and **five pink pearls** on the far bank. Follow the moving chevrons, then race back to the green beacon. The timer freezes during evolution. Your story family is separate.

- Keep a streak going by collecting another pearl, charging through a hunter, countering or riding a wave within five seconds. Each step increases the multiplier up to ×8. An unblocked hit breaks it.
- The red stripe shows where a hunter will pounce. Step out of it, dash through the hunter or brace just before impact to counter and reset your dash. Dash or brace through turquoise waves.
- Escape to bank your score with a bonus for remaining time and health. Your best score is saved in this browser. The first win unlocks **King Tide**, a moonlit 45-second run with faster hunters and 3.75 seconds between streak actions.

## Evolution

Select a trait and drag to turn the creature. Use **Hold to compare** to see your current body. Confirm with **Evolve** to keep the change. You can also choose with the number keys and confirm with Enter.

| Trait | What it changes |
| --- | --- |
| Spring legs | Longer, higher dashes and faster running |
| Stone plates | Stronger bites and dash impacts, less damage taken |
| Tide fins | Faster swimming, healing in water and shorter dash cooldown |
| Wind sails | Dashing stuns nearby hunters and gives you more time in the story escape |

## How to finish the story

Choose **Begin as a cell** or **Start on shore**. A cell collects three gold clusters in each of three pools. Blue gifts block a sting. On shore the Map shows four story milestones. Hold **↑** or **Follow** to approach the gold diamond, then use **E** or tap the gold action.

1. **Raise four generations.** Feed Pip three gold fruits, defeat a hunter on the main trail or finish a new adventure to earn a trait. Make three choices to reach generation four. You can mix these methods, and finishing an adventure preserves any partial meal count.
2. **Build two watchtowers.** Gather a bundle of reeds, return to the village and build. Repeat with the second bundle.
3. **Survey four worlds.** Launch from the village. Steer to each planet and hold or tap **Scan** inside its ring.
4. **Rescue Pip.** Choose Dawn Spires or Moonwood to start the flood timer. Dash or brace through the waves to avoid losing two seconds. Follow the diamond and use **Call** once Pip catches up. One successful rescue completes the story. Finish at the title or choose free exploration without another flood.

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
| Use a story action | E or Enter | Gold button |
| Dash | Space on shore or in Wild Rush | Tap Run on shore or Dash in Wild Rush |
| Cell, orbit or expedition action | Space, E or Enter | Gold button |
| Sprint | Hold Shift | Hold Run |
| Bite | F or left click | Bite |
| Brace | Hold B or right click | Hold Brace |
| Lantern call | R | Lantern call above the health bar |
| Map, help, pause | M, H, P or Escape | Map, ?, pause icon |

In Wild Rush use WASD, the arrows or the stick to steer manually. In the story, ↑ follows your objective. Release Run and Brace to recover breath. Settings has separate music and sound switches.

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
