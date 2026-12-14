# Tidekin · The Long Tide

Raise Pip on the coast of Orra, pass traits to the next generation and reach high ground together. The browser edition is a shorter, standalone campaign with its own island, expeditions and progression. It uses WebGL 2 and supports keyboard, mouse and touch.

[Play in your browser](https://darkstalkermap-prog.github.io/Tidekin/)

## Life on shore

Choose **Start on shore** to meet Pip, or **Begin as a cell** to grow through the tidal pools first. Find the orange fruit by the pond. Approach a shrub and press **E** or tap **Feed**. Wait for Pip to come over and eat. You can step away from danger and save the fruit for later. As you travel, press **R** or tap **Call Pip** to keep Pip close. Swim together in the pond to prepare for the flood.

Bankstalkers follow the sound of running and investigate the scent of shared food. Walk quietly while braced, move away from the last place they saw you, or slip into deep water. A crouch means a lunge is coming. Step aside or brace just before contact to turn the hunter back. You can bite in close quarters and defeat a hunter. A family can also finish the whole story without fighting.

## Seasonal food

As the family grows, the coast changes. Sharing one seasonal food supplies up to two of Pip’s three meals. The family can also keep eating sunfruit or visit another habitat. Choose **Find sunfruit** on the map to change trails. Families already partway through an earlier version can use the map to find the seasonal food.

- **Generation two brings rain.** Swim to a pink bud on the pond and choose **Float**. Wait for Pip and keep the water still. Choose **Share** as the petals open. Moving away closes the lily. A parent or sibling with tide fins helps the water settle faster.
- **Generation three brings wind.** Choose a wind tree on the map. The western grove is quieter. A Bankstalker may be hunting along the eastern bank. Use **Call** under the hanging pod, watch your sibling leap, then **Crack** the fallen husk. Long legs or sails help your sibling reach the branch. Stone plates help the family open the pod.
- **If a hunter interrupts**, head back to water, change groves or defend your family. A fallen pod stays where it landed. You can return to it after saving and loading.

The family journal records shared lilies and pods. Feeding in the pond or on an exposed slope also affects which traits tend to survive locally.

## Natural selection

Follow a family through four generations. Share three meals with Pip or complete a new habitat to reach the next generation. Compare two surviving siblings, drag to turn the model and use **Hold to see parent** to compare their anatomy with the previous generation. Choose with the mouse, touch or number keys and confirm with **Follow** or Enter. The other sibling travels with you.

On Orra the young already vary at birth. The ground you cross and the threats you face represent conditions for 48 young across the coast. Survival differs by trait. The survivors contribute to 44 births in the next generation and four newcomers arrive from neighboring habitats. Your choice determines which family you play. The surrounding population reproduces independently.

| Variation | Where it helps | Tradeoff |
| --- | --- | --- |
| Spring legs | Longer bounds and efficient travel across dry ground | Slower swimming |
| Stone plates | Stronger bites and more protection against Bankstalkers | Slower sprint |
| Tide fins | Faster swimming, recovery in water and confident crossings | Slower on land |
| Wind sails | Faster sprints and longer bounds on exposed ground | More breath spent running |

Press **J** or choose **Family journal** on the map. The journal records each season’s habitat, both siblings’ variations and the change in the wider population. Try swimming across the pond before the first generation change. Compare the next brood with a family that forages on the open trails.

The model simplifies inheritance to one additional variation per generation. It tracks population counts, with each form represented by an inherited physical trait. The family can also learn behaviors such as swimming together. Starfall’s lantern call is a separate discovery.

## How to finish the story

Open **Map** to see your family's progress. Press **Q** or tap **Follow** to face the next destination. Hold **↑** or **Follow** if you want help walking there. Use **E** or tap the action when you arrive.

1. **Raise four generations.** Follow a descendant three times. You can mix sunfruit, seasonal foods and first visits to new habitats. Visiting a habitat preserves any unfinished meals.
2. **Build by the village.** Gather reeds, return to the village and build. A second bundle finishes the tide mill.
3. **Read the tide.** Use **Watch** at the village. Choose the lower eastern flats toward Dawn Spires or the higher trails of Moonwood.
4. **Bring Pip to safety.** Water covers low paths as you travel. Swim across, or find higher ground. If Pip hesitates, call or wait nearby. At the ridge, use **Call** when Pip is close. One rescue finishes the story. You can revisit the ending or choose free exploration after the water recedes.

## Other habitats

Start optional trips from **Map**. Crossing an entrance never starts an adventure or changes your objective. Finished expeditions have a check mark and a separate replay confirmation. A replay gives no extra evolution.

| Adventure | How to finish | Conditions or discovery |
| --- | --- | --- |
| Undertow | Bloom three gardens. Swim to the beacon and use Return. | Deep water |
| Windways | Find the circling seabirds. Ride the updrafts and use Free ray. | Windy slopes |
| Cloudroot | Jump to the sixth crown and call Fern at the nest. | Long climbs |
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
| Family journal | J | Map, then Family journal |
| Map, help, pause | M, H, P or Escape | Map, ?, pause icon |

Guidance fades while you explore. Press **Q** to bring it back, or change **Trail hints** in Settings to **Always** or **On request**. Release Run and Brace to recover breath. Settings has switches for sound and coast ambience.

## Saves

Open **Saved games** from the title screen or from **Pause** (P or Esc). The autosave appears first. Named saves show the most recent first, with the date, progress and an illustration.

- **Save as new** creates a named copy while playing. From the title, use **Save a copy** to keep your autosave before starting a family.
- **Save** beside a named game replaces it with your current progress, or with the autosave from the title. The game asks before overwriting.
- **Load** resumes that save and makes it the new autosave. The named copy stays as you left it. **Continue** always follows the autosave.
- **Delete** asks for confirmation. Deleting the active autosave ends the session and returns you to the title. Your other saves stay in the list.

Autosaving works on the shore, in the cell pools, on expeditions and during the orbital survey. Existing families, traits and flood progress carry over. A finished family's story opens with **View completed story**. Saves stay in this browser on this device, separate from the Unreal desktop version. Clearing site data removes all local saves.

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
