# Tidekin · The Long Tide

Lead Pip and your family to high ground before the flood. The browser edition is a shorter, standalone campaign with its own island, expeditions and progression. It uses WebGL 2 and supports keyboard, mouse and touch.

## Play

1. **Begin as a cell** or **Start on shore**. As a cell, collect three gold clusters in each of three pools. Blue gifts block a sting.
2. On shore, follow the compass to sunfruit. Feed Pip three times, then choose an inherited trait. Repeat until generation four.
3. Gather reeds and build two watchtowers at the village. Launch into orbit and scan four worlds.
4. Choose **Dawn Spires** or **Moonwood** to start the flood timer. Reach the ridge and use **Call** before time runs out.

Open the map for optional adventures. Undertow grants fins, Windways grants wings and Cloudroot grants spring legs. Each first clear adds three seconds to the escape. Each wing rank adds two seconds and each amber seed in your best Cloudroot run adds one. Sing in the green band at all three Starfall flowers to unlock the protective Lantern call.

## Controls

| Action | Keyboard and mouse | Touch |
| --- | --- | --- |
| Move or steer | WASD or arrows | Left stick |
| Look on shore | Drag to turn, wheel to zoom | Drag the view |
| Face or follow the goal | Q to face, hold ↑ to follow | Tap Face to turn or hold it to follow |
| Interact or use the current ability | E, Space or Enter | Gold button |
| Sprint | Hold Shift | Hold Run |
| Bite | F or left click | Bite |
| Brace | Hold B or right click | Hold Brace |
| Lantern call | R | Call when available |
| Map, help, pause | M, H, P or Escape | Map, ?, pause icon |

Brace just before a lunge to counter. Release Run and Brace to recover breath.

## Saves

Shore progress autosaves in this browser for this site. Resume with **Continue family**. In-progress expeditions restart on re-entry. Browser saves stay separate from the Unreal desktop edition and do not sync between devices. Clearing site data removes the save.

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
