# Tidekin

Tidekin is a single-player evolution adventure. Grow from a tiny cell into a family of creatures, passing down traits that change how you look, move and survive. Dive into reefs, soar through mountain passes and race to lead your family to high ground before the Long Tide.

[Play the browser edition](https://darkstalkermap-prog.github.io/Tidekin/) · [Browser controls and build instructions](Web/README.md)

The browser edition is a shorter 3D adventure on a new island. It brings the family, three expeditions, Starfall and the two escapes to keyboard and touch. Choose **How to play** for help, **Settings** for display and controls, or the fullscreen icon. Progress stays in this browser on this device. The Windows version has its own saves, a larger coast and the full inheritance, settlement and family history systems.

## Tidekin · Starfall

**Windows playtest 0.17 · Single player · Keyboard and mouse**

**Bring your heir to high ground before the Long Tide.** The first young Reedrunner you meet is Pip. Feed Pip, choose what the next generation inherits and learn a way out of the basin. Your descendants can build towers, predict the flood from orbit and warn both banks. The rescue clock starts when you choose the final escape route.

Press **J** on shore for your [family's goals](Docs/Record.png) and current decision. **P** pauses. **H** hides the display for exploring on your own.

Double-click **Tidekin** on the desktop or open the local build at `Releases/V17/Windows/Tidekin.exe`. Leave its Engine and Tidekin subfolders beside the executable. Click in the game window if it lacks focus. Use the top number row to choose an opening.

Press **F2** at the title or on shore for the [field guide and settings](Docs/FieldGuide.png). Use **F11** for fullscreen. In settings, **F3** cycles window sizes, **F4** changes volume, the arrows change look speed and view angle, **I** inverts the camera, and **C** steadies it. Press **Esc** to close. If you are building from GitHub, [Package.cmd](Package.cmd) produces the Windows folder.

![Title screen](Docs/Title.png)

| Start | What happens |
|---|---|
| 1 | Begin in the tidal film as a cell. Swim with WASD and burst with Shift. Collect three golden clusters per division. Dodge red spines. The optional blue seed in each division refills your burst and gives you one stored fruit when you reach shore. Choose a founding adaptation after three divisions. |
| 2 | Start directly as a Reedrunner. You can still finish the campaign. |
| Enter | Continue a saved family. If a save exists, starting a new game requires a second confirmation. |

## Follow the moths in Starfall

Choose **2** at the title, press **Enter** on shore, then hold **Up** or steer with **WASD**. Follow the gold moth to [Dewbell](Docs/Dewbell.png). Tap **Enter** as the pulse crosses the green band. A miss costs nothing. Sing two notes here, three at the amber bower and four in [Starfall Grove](Docs/StarGrove.png). The flowers stay open. Lead the flock home. **Backspace** hides the trail.

| First bloom at | What your family grows | How to use it |
| --- | --- | --- |
| Dewbell | [Star feelers](Docs/StarFeelers.png) | Press **Q** to sense fruit eight meters farther away. |
| Amber bower | [Amber fins](Docs/AmberFins.png) | Hold **Shift** to sprint using 25% less breath. |
| Starfall Grove | [Lantern plume](Docs/LanternPlume.png) | Press **Enter** to interrupt nearby hunters and protect the family for six seconds. The call recharges in 24 seconds. |

## Find Fern in Cloudroot

**Choose 2 at the title, press I on shore and press Enter to climb.** Fern is stranded above the forest. Cross twelve treetops and press **E** at the nest to call her flock. The shore clock pauses while you climb. There is no time limit. [Watch the climb](Docs/Cloudroot.mp4) or [see the briefing](Docs/Cloudroot.png).

![Jumping toward the first golden seed](Docs/FirstLeap.png)

For a first rescue, follow the wide green targets. Hold **Space** until the marker enters the [green band](Docs/SeedAim.png), then let go. The gold tick is the middle of the jump range that will get you there. The band can narrow in a gust. If you hold too long, wait for the marker to come back. Use **WASD** for small corrections during the first part of a jump. A [vine](Docs/VineCatch.png) brings you back after a miss. You keep the seeds you found.

At five forks, **Tab** switches to a smaller crown with a golden flower. Pick the route before holding Space. Each flower gives its seed once per family. Watch the legs, feet and tail change after the first, third and fifth seeds.

| Golden seeds | What changes | In the forest | Back on shore |
|---|---|---|---|
| 1 | [Spring legs](Docs/SpringLegs.png) | Stronger hind legs increase reach. | A dodge costs four fewer breath points. |
| 3 | [Climbing pads](Docs/ClimbingPads.png) | Wider pads allow a larger landing error. | You lose half as much speed uphill on dry ground. |
| 5 | [Balance tail](Docs/BalanceTail.png) | The tail fans out to steady you in gusts. | You can dodge again 0.18 seconds sooner. |

The timer starts when you walk or charge a jump. Your time stops when you reach the nest. Call the flock with **E** to record the rescue. Your [best time and most center landings](Docs/FernHome.png) are separate records. You can return for missed seeds, then inspect the [family in the studio](Docs/Cloudform.png) with **U** on shore.

| Control | In the canopy |
|---|---|
| WASD | Walk on a crown or steer early in a jump. |
| Mouse, arrow keys, Q | Look around or press Q to face your target. |
| P, Backspace | Pause or start the climb again. |
| I, Escape | Return to shore with the seeds you collected. |

## Dive into Undertow

**Choose 2 at the title, then K on shore and Enter to dive.** You can go straight to the reef with the first family. The shore clock stops while you explore. This is an optional expedition. [Watch a dive](Docs/Undertow.mp4) or [see the controls](Docs/Undertow.png).

![A swimmer approaching the first rain bells](Docs/FirstDive.png)

Press **Q**, swim with **W**, then **hold E** when the garden is close. Follow the arrow to the next site or press **Tab** to change targets. Each garden refills your air. Completing the third starts a **32-second** race back to the blue spring. Get close and **hold E** again to finish. Spend less time swimming against the surge by staying low, then rise as you approach the spring.

| Control | In the reef |
|---|---|
| WASD, mouse or arrow keys | Swim relative to your view. Look around and steer. |
| Q, Tab | Face and follow the selected site, or choose a different garden. Turn the camera to steer away. |
| Shift | Sprint at a higher air cost. |
| Space, Ctrl | Rise or descend. Hold Space near the surface to refill air. |
| R | Toggle automatic depth adjustment when swimming forward toward a target. Manual depth still works. |
| E | Hold for one second to restore a garden or return through the spring. |
| P, H | Pause or hide the dive display. Air and surge warnings can bring it back. |
| Backspace, K | Restart the dive or return to shore. |
| F | After a successful return, choose free swim from the briefing or results screen. Explore without an air limit or timer. |

### What comes home

Each first restoration grows a new part in sequence. **Gill fronds** extend your air, **webbed paddles** improve propulsion, and a **tail fluke** with steering fins helps you sprint back. Pause your movement briefly to watch the change, or inspect the family in the studio with **U** on land. A family can pass these changes down even if the dive ends early.

Your choice of first garden determines which weather protection you bring home. Each site also seeds a stand of flowers in the home pond. The two strongest weather changes each tide cycle peak around 32 and 65 seconds. The second coincides with high water.

| Garden | Challenge | What the family gains |
|---|---|---|
| Golden rain bells | Squalls slow wading. | Wade 8 to 20 percent faster during the rainy season. |
| Pink ember fans | Heat raises ordinary water use by up to 20 percent. | Use 12 to 25 percent less water than usual, plus the small ongoing cost of dry weather. |
| Violet storm lilies | A strong headwind can slow your stride by 18 percent. | Keep your speed into the wind. Following the wind still helps. |

A new attempt starts with all three sites available. Current and temperature change with each restoration. Reach all three in one outing and get back to the spring for a personal best and free swim. Your family keeps learned adaptations between attempts.

## Walk with Moss

**Choose 2 at the title, then Y on shore.** You can join the [Shellback migration](Docs/Herdkeepers.png) on your first day. Your family stays where you left it. Bring the smallest Shellback through three meadows before time runs out. You have 120 seconds of travel time. The clock stops while you rest at a meadow.

![Moss and the Shellbacks on the way to the first meadow](Docs/ShellbackTrail.png)

1. **Q** calls the herd. Follow the gold chevron above Moss with **WASD**. The small arrow beside the calf's distance points to Moss. The other arrow points to the flowers. Move up if the herd starts to slow down. If you get too far ahead, come back.
2. Watch for a Tracker on the right and a Sprinter on the left when facing uphill. Stay within six meters of Moss. Wait for the [gold warning](Docs/HerdCall.png), then press **Q**. During the final rush, the call can make the [two rivals clash](Docs/Rivalry.png).
3. You can also [brace beside Moss](Docs/HerdBrace.png). Hold the right mouse button within 3.8 meters of the calf. A well-timed brace costs no extra breath on impact. If a hunter gets close enough, bite with the left mouse button. Each unblocked rush costs one calm point. Lose all three and the herd scatters.
4. Walk into the golden flowers with Moss. Watch the pollen turn blue and a new fan of feathers open. Rest as long as you like. Press **Q** to begin the next stretch. Press **P** to pause, **Backspace** to retry or **Y** to leave. After the [reunion](Docs/HerdHome.png), **Enter** brings you back to shore.

The route has five rushes. Try to finish with all three calm points. The best run favors calm, then time. Reaching even [one meadow](Docs/FirstCrest.png) earns the first stage of the Sunburst crest. Replaying or losing later keeps the stages you earned. A full [Sunburst](Docs/Sunburst.png) has 25 feathers. The crest passes to your descendants and survives a change of family on the same coast.

On shore, **Q** now attracts nearby Shellbacks while you survey. Each crest stage extends their response. They still run from hunters. **N** folds or opens the crest without changing the call. **U** lets you inspect the new plumage.

Your inherited traits give you different options. Wide-set eyes give you more time to call. Ear fans extend your reach. Dorsal plates reduce the cost of a sustained brace. After three ranks you can use **X**. Tailwind speeds the herd when you keep up. Bellow can stun a nearby attacker. Spring song and Veil conceal Moss if you're close during the rush.

[Watch the last stretch of the migration](Docs/Herdkeepers.mp4)

## Bring a windray home

**Choose 2 to start on shore.** Follow Pip to a plant with **Q**, then **E** shares the sunfruit. After three shared meals, press **G** and choose **1** for Long legs. Any trait will open the [Windways](Docs/Windways.png). Watch your heir grow, then press **Enter** to return to shore. Press **V** and then **Enter** to fly with Luma.

![Flying alongside a young windray over the pond](Docs/FirstLight.png)

[Watch the first 13 seconds of a glide](Docs/Windways.mp4)

The current carries you forward. On the first flight, leave the controls alone until you clear the first ring. Follow the turn to the right, then dive toward the pond. The words at the top help you steer when the next ring is out of view. Rings read the center of your body. Your wingtips can brush the feathers.

| Key | In the air |
|---|---|
| **A / D** | Bank left or right. Release to level the wings. |
| **W / S** | Climb or dive. The arrow keys also work. |
| **Space** | Slow down to line up a difficult turn. |
| **Shift** | Race when the next ring is straight ahead. |
| **P** | Pause or resume. |
| **R / M / V** | Retry the flight, view the routes or return to shore. |

| Route | Goal | What to try |
|---|---|---|
| [First light](Docs/FirstLight.png) | Light 4 of 6 rings for Luma | Coast with the rising air. Your first turn takes you right. |
| [Saltwind](Docs/Saltwind.png) | Light 5 of 7 for Ripple | Watch the wind indicator as you cross the lagoons. Counter a gust with a short turn. |
| [The high pass](Docs/HighPass.png) | Light 6 of 8 for Kiri | Ease off the speed before each change in direction. |

You can miss two rings per route. A rescue opens the next route and gives you **two more seconds** in the final Long Tide, up to six in total. Replay for a higher ring count. If the counts tie, the faster flight wins. Choose **1**, **2** or **3** on the route screen. Flights leave the shore clock, health, food, water, family location and active ability timers alone. Leaving a flight early has no penalty.

Windways let any family with at least one inherited rank glide on rising air. Each Skysail rank improves steering, each Tidefin rank improves lift, and each Crownback rank reduces crosswind drift. Mixed families keep all three benefits. Gliding is confined to the three routes.

**Bring all three home** to earn [Sunwing](Docs/Sunwing.png). On shore, open **U**, press **5**, then **Enter** to keep the new plum and gold markings. Changing a dye removes the glow. A replacement family on the same coast inherits the route records and can equip Sunwing again. A new coast begins with an empty record.

## Watch your family change

For a first run, pick **Long legs** at each of the first three inheritances. Watch the knees rise, sails spread and stride lengthen. By generation four you can use **Tailwind** to lead your heir out of danger. If the hunters keep catching you, you could take **Dorsal plates** instead and build toward a stun.

![The same adult with zero, one, two and three ranks of Long legs in the Blender rig study](Art/Real/Reed12Skysail.png)

Each time an heir takes over, **Shift** shows the parent, **R** repeats the last change, and **F** shows all your inherited changes growing together from the original body. Turn with **Left / Right** and press **Enter** to continue. Back on shore, open the studio with **U**, choose a gait with **Space** and press **F** to replay the [whole transformation](Docs/FullGrowth.png) again. The replay uses your current markings. It never spends a rank.

### Choose a form

Your first **three inherited ranks** unlock an ability. These are different from the three meals needed to mature each heir. Each new rank counts toward a branch, including multiple ranks of a single trait. The branch with the most ranks gives your family its name and ability. A tie gives Prismcrest. Existing limbs and ornaments carry over when the leading branch changes.

| Form | Traits that count | What **X** does on shore and in the Long Tide |
|---|---|---|
| [Skysail](Docs/Skysail.png) | Long legs, Wide-set eyes, Spring tendons | **Tailwind** increases speed by 35% and stops sprint drain for four seconds. |
| [Crownback](Docs/Crownback.png) | Deep gut, Broad jaws, Dorsal plates | **Bellow** stuns nearby hunters within nine meters for four seconds. If no hunter can be stunned, the ability stays ready. |
| [Tidefin](Docs/Tidefin.png) | Sap glands, Webbed toes, Ear fans | **Spring song** restores all water and masks your scent for six seconds. |
| [Prismcrest](Docs/Prismcrest.png) | Two or three branches tied for the lead | **Veil** masks your scent and stops sprint drain for four seconds. |

Abilities recharge in 24 seconds. Scent masking helps prevent detection. A hunter already mid-strike can still hurt you. **Z** spends a separate family rally. On the inheritance screen, **X** still starts a practice trial.

The first ability is a milestone. You can keep evolving after the rescue, up to three ranks in each of nine traits. Taking a capped trait again or choosing **0** passes leadership without adding a rank.

## A first trip with Pip

1. Choose **2** at the title. Press **Q** to ask Pip to sniff out fruit. Follow the little Reedrunner to the orange plant. When the prompt says to share, press **E**. Pip earns you a rally call.
2. At three growth marks, **G** opens inheritance. Before you choose, press **X** to try long legs in a [pond dash](Docs/PondDash.png). Compare the two bodies with **X**, then return with **G**. Choosing a trait passes leadership to your heir. Open **L** after the leap to find Pip by name in the family tree.
3. Take your next heir on a trip. Tap **T** to choose Dawn Spires or Moonwood, then follow the arrow. **Q** at the highland flower marks a refuge and unlocks a coat. Scout at least one before launching the ship.
4. Build a cradle at a nest with **F**, then **1**, if you want its families to escape without a detour. Three successions let you found a tribe. Press **J** for your next decision or **C** to put the village to work.

Shared fruit, a successful counter or killing a hunter give one growth mark. Studying a new highland flower or building a new woven cradle can fill the growth meter immediately. Stay within 6.5 m of your heir for these shared accomplishments, or 5.2 m for fruit. If you lose a child, gather two fruit or hatch an egg at a cradle and teach the new hatchling. You can take as long as you like to prepare while keeping the family alive.

## Family calls

![Pip leading an adult to ripe fruit](Docs/FollowPip.png)

While your heir is nearby, three shared experiences can each earn a rally call once per generation. Check **J** for your [family record](Docs/Kinship.png).

| Experience | How to earn the call |
|---|---|
| Find food | As an adult, press **Q** near your heir in calm surroundings with no trail or delivery active. Follow the scent for up to 13 seconds and use **E** at the marked fruit once you both arrive. Hunters can interrupt the search. |
| Learn a trail | Bring your heir to a Veilwing flower and press **Q**. Studying a new mountain skill together also counts. |
| Protect the family | Build a woven cradle, counter a Bankstalker or kill one with your heir nearby. |

**Z** spends one call to refill breath and restore up to 25 health to each living relative within 7 m, including the caller. It takes six seconds to call again. Try it after a long sprint or when a hunter injures Pip. A call cannot bring back a lost relative. The game keeps the call if everyone nearby is healthy and your breath is nearly full.

Keep up to three calls. Unused calls pass to the next generation. Each evacuation attempt starts with a copy of your supply, so you can spend it on a dash for safety. A new family after extinction starts with no calls.

## Try a trait before choosing

At three growth marks, open [inheritance](Docs/WildTrials.png) with **G**. Look under the name of your heir for a suggestion based on the family's needs. If a hunter has been attacking you, you might see dorsal plates. When a child has helped you find food, you might see wide-set eyes.

Use **Up** and **Down** to browse. **X** lets you play as an adult with the highlighted trait and the proposed coat, including a preview of a locked trait. Number keys **1 through 9** immediately choose an available trait for inheritance.

| Trial | Highlight one of these traits | What to try |
|---|---|---|
| [Pond dash](Docs/PondDash.png) | Long legs, deep gut, spring tendons, webbed toes | Run through three pairs of gold flowers. Follow the arrow around the turn in the shallows. Hold **Shift** to sprint or try **Space** while moving for a longer dodge with spring tendons. Compare time, food, water and breath. |
| [Stand guard](Docs/StandGuard.png) | Broad jaws, dorsal plates | Move to start the encounter. Press and hold the right mouse button when the bite indicator crosses the white mark. A timed counter wins. You can also drive the hunter away with left-click bites. |
| [Find food](Docs/FindFood.png) | Wide-set eyes, sap glands, ear fans | Start with 55 health. Press **Q** to locate fruit, move closer if needed, then use **E** to eat. See how far away you caught the scent, listen for the hunter to your right or watch how much health returns. |

Press **X** to restart with the other body and **Backspace** to retry with the same one. **P** pauses. There is no deadline. The [comparison](Docs/TrialResults.png) keeps the last successful run with each body until you leave that trial. For a fair comparison use the same route, actions and coat.

Press **G** to return to the inheritance screen. Your family, food, time, location and discoveries on shore stay as you left them. You still need the normal discoveries to inherit locked traits. The completed trials are saved when you leave practice with **G**.

### Earn Tideglass

Complete each of the three trials once with either body, across as many generations as you like. The order is up to you. The marks stay with this coast even if another family takes over. You can finish the campaign without doing any of them.

From inheritance press **G** to return to shore, then **U** and **4** to try [Tideglass](Docs/Tideglass.png). Press **Enter** to apply it. You can also choose the Abyss hide and Seafoam accents separately. They change only your appearance.

## Shape your family

Press **U** on the shore to open the [creature studio](Docs/Studio.png). Your family pauses while you work. Choose a starting look with **1** Estuary, **2** Ember or **3** Dusk. The eight controls change crest height, cheek fans, muzzle, tail paddle, hide, accents, markings and contrast.

| Control | Effect |
|---|---|
| Up / Down | Select a feature. |
| Left / Right | Adjust the feature. Hold to keep changing it. |
| Q / E | Rotate the preview. |
| Space | Switch between standing, walking and galloping. |
| Shift | Hold to compare with your current family. |
| R | Reset the draft to the original appearance. |
| Enter | Apply the new look to your family and its heirs. |
| U or P | Cancel and return to the shore. |

![A Dusk Reedrunner in the studio](Docs/Studio.png)

Changes here affect appearance. Use **G** when an heir has grown to choose an adaptation that affects survival.

## Walk to the overlook

For a quick look at the new terrain, choose **2**, press **T** to mark Dawn Spires and follow the arrow through the arch. Climb to the orange bloom, then turn the camera back toward the pond. Press **H** to hide the interface for the view.

![From Dawn Spires the arch frames the low shore](Docs/Overlook.png)

The trail shows your elevation and the height difference to the destination. A positive number means the destination is above you. Press **M** for the [contour map](Docs/Contours.png). Each line marks a change of 1.5 m. Closely spaced lines indicate a steep slope. Try the [Moonwood trail](Docs/Moonrise.png) for a descent between two climbs.

On steep ground, spring tendons help you hold your pace. Three ranks recover nearly half the uphill speed loss. Downhill, you can gain up to 8% in speed. If you stop on dry ground away from hunters without a reed load, the family will [sniff the ground](Docs/Scent.png) after a few seconds. Press **Q** to see them lift their heads to listen. Look for [Shellbacks grazing](Docs/Shellback.png) along the slopes.

## Keep a family alive

Use **WASD** to move, **mouse** to look, **wheel** to zoom and **Tab** to change family member. Press **R** or click the wheel to face the direction your creature is looking. Pause with **P** to change mouse sensitivity using the left and right arrows. Use **I** there to invert vertical look. Press **C** while paused for steady tracking, which skips movement prediction and eases the camera between family members. **Up** and **Down** adjust the field of view from 58 to 98 degrees. These settings persist. **J** opens the family record and **V** switches to field notes. **H** hides the interface.

Approach an orange fruit and press **E**. Keep the juvenile within 5.2 m to share. Find more fruit along the water. E also drinks at the pond. Family members share food and water but have their own health. Shellbacks compete for fruit. Five six-legged Bankstalkers hunt both your family and the Shellbacks. A stalker stops to feed for four seconds after catching a grazer. The others keep hunting. Hold **Left Shift** to sprint, release it to recover. Lead the whole family into the shallows to escape.

![Reedrunners beside the water](Docs/Basin.png)

Use **Q** on land to sense nearby things and survey banks. Explore different sides of the pond. Familiar banks reduce fear. Foraging, listening and sprinting near the heir teach skills. Two demonstrations qualify a skill for inheritance. Each two seconds of sprinting counts as one demonstration.

## Read the coast

Press **M** on land or in the journal to pause and open the [coast map](Docs/Coast.png). The white triangle points where the controlled family member is facing. Gold marks both nest sites. The green rim marks banks already surveyed this generation or project. Each bank is a sector radiating out from the pond. Stand on land in an unmarked sector and press **Q**. A new project clears these surveys. A staffed school keeps them across generations.

The tide cycles every two minutes of active play. A smaller rise pulls back before the main [high tide](Docs/HighTide.png). The [map at high tide](Docs/TideMap.png) shows how much ground is underwater and how long until the next crest. The moving edge changes where you can drink and hide. Wet feet slow a runner without webbing. You can still reach fruit above the surface. Stand at least half a meter inland to count a bank survey.

Each ground nest costs up to one stored fruit at the main crest. Build a woven cradle at each site to protect both stores. You get 20 seconds of warning, or 35 after completing the tide towers. Resting changes the hour of daylight while the tide clock stays put.

A full day takes six minutes of active play. The coast passes through [dusk](Docs/Dusk.png), [night](Docs/Night.png) and dawn. At night Bankstalkers can detect the family 15% farther away. [Rain](Docs/Rain.png) cuts detection distance by 16% and slows thirst when the family is out of danger. Drought increases thirst and delays ripening. The climate changes after succession and major construction.

![Sunskimmers in flight](Docs/Flock.png)

Listen near the pond, the central Rustwood clearing and the main lagoon in Glass Fen. Four Sunskimmers circle each site. Press **Q** when a flock is near to learn its call. If they are out of range, wait for the next pass. Learning the calls from all three habitats unlocks **ear fans** for the next succession. Each rank gives 5.5 m of extra hearing range. A text cue shows a nearby stalker’s direction and distance relative to the camera. The map tracks learned calls.

## Follow the highland trails

Listen for wind among the spires and low calls under Moonwood’s canopy. Close to a bloom, you can hear individual wingbeats. **T** cycles through [Dawn Spires](Docs/DawnSpires.png), [Moonwood](Docs/Moonwood.png), [Frostcap](Docs/Frostcap.png), [Riverglow](Docs/Riverglow.png) and no trail. You can change the destination while walking or on the [map](Docs/Highlands.png). The arrow shows the direction from your camera. The dotted line points straight at your destination. Walk around obstacles, including the completed port, and pick up the line again on the far side.

![Veilwings in Moonwood](Docs/Veilwings.png)

Two pairs of Shellbacks migrate along the passes. When you see them moving toward the mountains, try following them past a bloom. Study the new destinations within 6.4 m with **Q**. Each first discovery also refills water and breath and adds up to 35 food.

| Trail | What to look for | Inherited effect |
|---|---|---|
| Frostcap | Continue uphill from Dawn Spires toward the snow and blue crystals. Windrays circle the summit. | 7.5% faster movement |
| Riverglow | Follow Moonwood through the [stone vault](Docs/Vault.png) to a shallow river between tall trees. | 12% less thirst |

At the two Veilwing clearings you can learn coats.

1. Follow the trail to the flowers. Within 6.3 m, press **Q** to [listen](Docs/Listen.png) and learn the local Veilwing pattern. You can learn both before your first succession.
2. Within 2.45 m, press **E** for nectar. It restores water and breath, adds 21 food and heals living family members within 6 m by 16 health. Each bloom needs 38 seconds to refill. Keep the young one close to share the discovery.
3. When your heir matures, press **G** and tap **V** to cycle through learned coats. Hold **Shift** to compare. Choose a body trait or press **0** to keep your anatomy and inherit the selected coat. Open **L** to see which coat a previous generation wore.

| Coat | Where to study | Effect |
|---|---|---|
| Reed green | Available at the start | Standard movement, thirst and hunger |
| [Sunstripe](Docs/Sunstripe.png) | Dawn Spires | Water drains 20% more slowly. Food drains 8% faster. |
| [Moonfleck](Docs/Moonfleck.png) | Moonwood | Hunters first detect you at 22% less distance. Your stride slows by 6%. |

## Tend a nest

Stand within 3.2 m of either nest and press **F** to open the [nest menu](Docs/NestMenu.png). Each site can be built up independently. Press **1** for the next upgrade. Stored fruit is shared with public works, and the shared harvest tradition discounts each upgrade by one fruit.

| Upgrade | Base cost | Benefit |
|---|---|---|
| Woven cradle | 2 fruit | Protect fruit from tides, rest or hatch a replacement heir. |
| Fruit store | 3 fruit | Rest without spending stored fruit. |
| Rain catcher | 4 fruit | Rest also refills water. |

Press **2** to rest at an upgraded nest. A quarter day passes. Nearby living kin recover up to 40 health. Food rises by 35, breath refills, and you spend six water unless you have a rain catcher. Rest costs one fruit until you build a fruit store. Each nest takes 35 seconds of active play to recover. After losing an heir, press **3** to hatch another for one fruit at the cradle. Leave with F without spending anything. Move a threat away from the site before returning.

![An upgraded west nest](Docs/Nest.png)

## Defend your family

![A Bankstalker opens its jaws](Docs/Encounter.png)

Watch the animals before you approach. The eight highland Shellbacks move in pairs. If one lifts its head and turns its ears, look past it for a hunter. An alarmed companion can interrupt a meal. A Tracker lifts its muzzle to sample the air and circles a fleeing Shellback. A Sprinter lowers its head and cuts across the grazer's path. A thick hide presents its forehead.

Watch for the [warning display](Docs/Warning.png) when a Bankstalker picks up your trail. Calls, footsteps, bites and impacts have positions in the world. Listen for the side a growl comes from. Check **J**, then **V** for the local Bankstalker population and adaptation. After a succession or construction, two counters or retreats favor thick hides that absorb 20% of direct bite damage. A timed counter still deals full damage. Drought or scarce prey favors trackers with a longer scent range. Wary grazers or three successful hunts can favor faster sprinters with shorter range.

- **Left click** bites the nearest Bankstalker within reach. You turn to face it automatically. Stay close through the quarter-second windup. A young heir has a smaller bite. The green bar under your controls shows your remaining breath.
- **Hold the right mouse button** to brace. Hold through impact to reduce injury. Start after the gold bar crosses the white notch for a counter that stuns the attacker. You can also intercept a bite aimed at a nearby relative by bracing within 2.24 m of the predator.
- **Space + WASD** dodges in the direction you choose. Space alone springs backward. Release Shift and your guard to catch your breath between attacks. When the red bar empties, the Bankstalker dies. Your family gains up to 24 food and 14 breath. The hunter stays dead after a reload until the next generation. In the Shellback escort your job is to repel raids and protect the calf.

## Explore and evolve

**Q** gives directions relative to the camera. Facing the central pond from your starting point, head right to the red canopy of [Rustwood](Docs/Rustwood.png) or left to the pale mineral pools of [Glass Fen](Docs/GlassFen.png). Survey each with Q to unlock a new choice. These discoveries last across generations, even as knowledge of the eight survey banks resets. **J**, then **V**, shows [field notes](Docs/FieldNotes.png), current traits, combat totals and bite strength.

![Sensing the coast](Docs/Sense.png)

After filling the three growth marks, press **G**. Browse the nine options with **Up** and **Down**. Use **Left** and **Right** to turn the live model. Hold **Shift** to compare it with the current body. The preview also lets you examine locked traits. Hold **Space** for a [rank three preview](Docs/FullPreview.png). Release Space before you inherit. Rank three shows the long-term result of that one trait, with your other ranks held fixed.

**Enter** accepts the highlighted trait. **1–9** choose directly on the number row. Each trait has three ranks. **0** advances with the same body and still lets your heir learn a skill. Press **G** again to wait.

| Key | Trait | Benefit and cost |
|---|---|---|
| 1 | Long legs | Faster stride, more hunger |
| 2 | Deep gut | Food lasts longer, slower stride |
| 3 | Wide-set eyes | Greater sensing distance, more thirst |
| 4 | Broad jaws | Stronger bite and more reach, higher breath cost |
| 5 | Dorsal plates | Less incoming injury and stronger counters, slower stride |
| 6 | Spring tendons | Faster uphill travel and longer, less tiring dodges with quicker recovery. Increases thirst. |
| 7 | Sap glands | Survey Rustwood. Fruit heals the family, more hunger |
| 8 | Webbed toes | Survey Glass Fen. Faster wading, slower movement over dry land |
| 9 | Ear fans | Learn all three Sunskimmer calls. Hear predators earlier, more hunger |

![Inheritance](Docs/Succession.png)

Press **L** on shore, in the journal or after extinction to open the [family tree](Docs/Ancestry.png). The latest 64 cohorts share one record. Browse with **Left** and **Right**. Press **Enter** to pin one and move to another for a comparison. A hollow red marker indicates a death. The loss table gives the cause for each parent and all offspring. The amber marker identifies your active family member. **L** closes the tree.

Pick one witnessed skill when offered or press Enter to skip. If an adult successfully braces twice within 6.5 m of the heir, choose **4** during teaching to pass on [Guarding](Docs/Guarding.png). Each rank widens the counter window by 25 ms and saves one breath on a block. The leap report compares the share of wary grazers across generations. Wary animals flee earlier and run faster. Which animals survive and the next climate affect that share. Check how weather and grazer numbers change. If the young one dies, two extra fruits hatch a replacement. After [extinction](Docs/Extinction.png), **C** continues as another family with the existing settlements, nests and ancestry record. **R** returns to the title.

## Run a village

Once you found a tribe, press **C** on the shore or in your journal to convene the [Council of the Banks](Docs/Council.png). Each bank has three houses. Use **Left / Right** or **A / D** to select a house and **1**, **2** or **3** to build there. Construction or replacement costs two timber. Press **Space** to assign or release a crew. The council pauses the world. Press **C** or **P** to return to work.

| Key | Building | What a working crew produces every 20 seconds on shore |
|---|---|---|
| 1 | Orchard | Two fruit on the west bank, one on the east |
| 2 | Workshop | Two timber on the east bank, one on the west |
| 3 | School | One survey while unknown banks remain |

Meet the two families near the nests. Look for a Dusk adult and youngster on the west bank and an Ember pair on the east. Build a west orchard, east workshop and school with your six starting timber. You gather one extra piece of driftwood per shift after your first building. Look for trees, turning sails and teaching models on [the roofs](Docs/Village.png).

Give the Delta clan two fruit with **G** for one favor. **T** trades two timber and one favor for four fruit. To earn an alliance, finish a shift with three favor and all three trades staffed across both banks. You gain one crew, eight food and water each shift, and trades stop costing favor. Allied scouts automatically warn both banks in the final storm.

## Reach orbit

On the third succession, the [forecast](Docs/Forecast.png) shows the next season, projected rival populations and time jump. Press **Enter** to found the tribe or **2** to spend three more years in the creature stage. The offer returns when the next heir matures. The two camps appear when you accept. Check **J** for their needs.

Each of the three projects needs one reed bundle. **M** shows a green square and a dotted line to your next destination. **Q** shows a camera-relative bearing. Approach the [reed bed](Docs/Reeds.png) within 2 m and press **B**. A second adult within 4.3 m and broad jaws both help you [carry the load](Docs/Haul.png). Each bed regrows in 24 seconds. Press **B** again within 2.45 m of the marked [worksite](Docs/Tower.png). The flag rises when your delivery arrives. The work moves from the west tower to the east workshop and finally to the observatory.

Check the [project ledger](Docs/Project.png) with **J**. Gather fruit with E and survey different banks with Q. The eight survey sectors circle the pond. A staffed school preserves bank surveys through succession. Completing a new project resets them. After the first delivery, a staffed workshop can send reeds to the next worksite for two timber. Before picking up a bundle, press **J** then **B** to send a crew.

Choose **1** for a shared harvest or **2** for the Second Call in the journal when the tower project is ready. This tradition changes later costs. Open the journal and press **Enter** to complete each following project when ready. Once you have built the observatory and scouted either highland flower, choose **Enter** in the journal to launch. **Enter** skips the launch sequence. At first orbit, press **O** to take the helm or **Enter** to return home. You can launch again with **O** from shore after reaching orbit.

## Fly the survey

![Four worlds above the basin](Docs/Helm.png)

Survey Orra, Cinder, [Halcyon](Docs/Rings.png) and Rime. **T** selects a target. Hold **E** for assisted flight. The ship approaches, slows, scans and moves on after showing the report. For manual flight use **W / S** for thrust, **A / D** to turn, **Up / Down** for pitch, **Shift** to boost and **Space** to brake. Approach the target until the range prompt changes. Keep it centered and your speed below 140 km/s for two seconds. **H** toggles instruments.

Each first scan refills food and water and sends up to three fruit to the village. During each two-second scan, tap **Q** when the white pointer reaches the gold band. Each world's echo gives three more seconds to escape. You can retry a missed echo during its report. After all four charts, use **T** to select a world and hold **E** to approach again.

## The Long Tide

Press **P** after surveying all four worlds for the [escape plan](Docs/Crossing.png). You need a living heir and a scouted route. **P** lets you prepare on shore and **B** reopens the plan. You start each attempt rested at the pond, with the same surviving family members, traits and coat.

![The timed climb](Docs/LongTide.png)

| Route | Challenge | Permanent reward on success |
|---|---|---|
| **1** Dawn Spires | The longer eastern climb past the launch tower | Each sunfruit picked puts two fruit into storage, up to 24 |
| **2** Moonwood | The shorter route through the western arch | Recover breath 25% faster |

You have **58 seconds** plus three seconds per orbital echo and two per windray rescued on a different route, up to 76 seconds. Follow the amber arrow. Hold **Shift** for bursts of speed and release it to recover breath. Reach the flower within 6.3 m with your heir within 9 m, then press **Q**. When your heir is the one you control, you can call as them.

Blue arrows point to unprepared banks. A detour within 5 m of either nest lets you press **Q** to warn its families. Raised cradles warn their own bank. The Delta alliance covers both. Listen for two falling notes from the [west family](Docs/WestEscape.png) and three rising notes from the [east family](Docs/EastEscape.png). Each pair climbs to its own high ground. Watch the bank display change from **Climbing** to **Safe**. Once a warning registers, you can head straight for your own refuge. You do not have to wait for the pair. Finish the crossing and each bank you warned keeps its food at all future high tides.

**P** pauses the crossing. **M** while paused turns back. A lost heir or a missed deadline brings you back to [the decision](Docs/Retry.png) without losing your campaign. Quitting during a run leaves the shore save intact. A successful run unlocks [homecoming](Docs/Homecoming.png). Press **Enter** to return to your pre-run shore with the rewards. Try **B** for another attempt. Both route records and rescued banks persist across retries.

## Save and exit

Saving begins on land. Studying a new pattern or mountain skill, applying changes in the studio, closing the council and completing a planetary survey all save your progress. The game saves after successions, nest actions, reed pickup, deliveries and public projects, on pause and every 45 seconds of active shore play. During ordinary play **F5** saves, **F9** reloads, **P then M** returns to the title and **F10** quits. The microscopic opening has no checkpoint. Saves resume on the shore. Predator health, kills and recovery persist. An attack or dodge in progress ends on reload. Version 0.17 reads saves from 0.2 through 0.16. Existing families begin with all three Starfall flowers asleep. Saves from before 0.16 begin with no golden seeds or canopy records. New seeds and improved rescue records save automatically. Saves from before 0.15 start with an unrestored reef. Each new garden and faster return saves the rewards with your shore position. You resume on land. Saves from before 0.14 begin with no herd records. Each new meadow saves the crest and the original shore location. Saves from before 0.13 begin with no windray rescues. Your best flights and applied Sunwing colors are saved. It derives your form from the traits already earned. Saves from before 0.11 start with no completed trials. Family abilities keep their remaining duration and recovery time. A new game starts a new coast and clears the trial marks. Family memories, rally calls and their recovery time persist. A search for fruit ends on reload. It saves the echo tally, both best crossing times, named hatchling sequence and permanent bank protection. It preserves recorded ancestry and any coats that version supported. The studio appearance, council, mountain skills and four orbital discoveries persist in the new save. If you save during a survey, you resume on the shore and can press O to launch again. Each release has its own save folder. The desktop release starts fresh. If you have a 0.16 lineage, it stays in that version's own folder. To back up the release save, keep Tidekin01.sav and the previous .bak in Releases/V17/Windows/Tidekin/Saved/SaveGames. Unreal Editor uses a separate Saved/SaveGames folder.

## Scope

This single-player campaign takes a family from a single cell through four orbital surveys and the evacuation of the coast. Seven connected habitats span 384 m across. Cloudroot is a separate forest route with 18 crowns, 18 birds and a 29.4 m climb. Undertow is a separate reef 100 m across, reached from shore. Eight schools of eleven fish and fourteen jellyfish swim there. The shore has 159 fruit plants, 24 Shellbacks, 12 Sunskimmers, eight Veilwings and three windrays. It implements part of the [long-term design](Docs/GameDesign.md). Five original species use skinned meshes. Windrays use articulated wings and ribbon tails. Eight population counts represent distant grazers. Inherited traits reshape the body and grow animated sails, horn pairs, cheek fronds, shoulder plates and foot webbing on a shared 46-bone family skeleton. The Bankstalker count represents a regional population with five active hunters. Tribe and civilization use creature controls, material deliveries and a project ledger. Buildings appear in authored districts. Animals follow the height of the land. Navigation and body spacing use horizontal footprints. The game checks the ground beneath the soles, muzzle and tail and gives broad animals more space. Contact points approximate the skin. Grass, moving appendages or attacking animals may still overlap, and feet can slip during a pivot. The studio keeps the four-legged family skeleton. Windways uses the same skeleton and rotates the back sails into flight position. The glider follows a forward current with a bounded range of bank and climb. The windrays join at the end of a successful flight. The orbital survey uses compressed distances and a projected view of the ship and worlds. The planets can be surveyed from space. An adult and a youngster represent each village on two fixed escape routes. They give the player space as they run. Surface landings and colonies are outside this campaign.

[Cell stage](Docs/Cell.png) · [Controls](Docs/Controls.png) · [Journal](Docs/Record.png) · [Reedrunner render](Art/Real/Reed12.png) · [Shellback render](Art/Real/Shell07.png) · [Bankstalker render](Art/Hunter06.png) · [Sunskimmer render](Art/Skimmer.png) · [Veilwing render](Art/Veilwing.png)

[Player perspective](Docs/PlayerPerspective.md) · [Release notes and test results](Docs/Release17.md)

## Development

The working project is on the G drive SSD at G:\GameDev\projects\Tidekin. Unreal 5.8.4 and Visual Studio 2022 Community are installed. The [Unreal project](Tidekin.uproject) assembles its map on Play.

| Script | Action |
|---|---|
| [Build.cmd](Build.cmd) | Compile the local Development Editor module with the editor closed. |
| [Play.cmd](Play.cmd) | Launch the project in editor game mode. |
| [Verify.cmd](Verify.cmd) | Run 141 simulation tests and the accelerated screen and input check. |
| [VerifyRelease.ps1](VerifyRelease.ps1) | Rescue Fern, restore the gardens, escort Moss, fly all three Windways and test the packaged menus at 1080p. Run the full campaign at 1440p plus an alternate path and a highland expedition without rendering. Add -CheckContinue to verify loading an existing save. Add -CheckPacing for both complete escape routes at 30 and 60 simulation steps per second and for the climb, the dive, the migration, the four-stop expedition and all three flights at 15, 60 and 120. Add -CheckDesktop to repeat the climb with the 1600 × 900 desktop settings and a 90 FPS cap. |
| [Wild.cmd](Wild.cmd) | Reimport skinned meshes, animation clips, skin shader and sounds. Already imported. |
| [KinVoices.cmd](KinVoices.cmd) | Reimport four family voices generated by Art/KinVoices.py. Already imported. |
| [Brush.cmd](Brush.cmd) | Regenerate the grass material in Unreal. Already imported. |
| [SkySounds.cmd](SkySounds.cmd) | Reimport the four sounds generated by Art/SkyAudio.py. Already imported. |
| [Package.cmd](Package.cmd) | Cook and archive a Windows Development build. Back up release saves before rebuilding. |
| [Art guide](Art/README.md) | Creature sources, habitat and sounds. |
| [Technical plan](Docs/TechnicalPlan.md) | Initial staging, performance budget and hardware. |

The -TidekinJourney -HerdJourney check starts from the title, loses an escort, retries, completes the migration and returns to the same shore. After the regular keyboard checks it stages all ranks in the studio for an additional visual check. The -TidekinJourney -WindJourney check stages three meals, then uses keyboard events to unlock flight, test a miss, and win all three rescues. The -BasinSmoke option simulates input and skips some prerequisites to check the screens. The separate -TidekinJourney test starts at the title and uses keyboard events for the entire progression. All test modes suppress player saves. Add -TidekinTrail to -TidekinJourney for a keyboard trip from the shore through both clearings. Include -TidekinRange to extend it to Frostcap and Riverglow. The Dawn Spires test adds -TidekinTrials to run both bodies through the pond dash, counter a hunter and feed with sap glands before committing the first inheritance. The Dawn route uses Tailwind during the rescue. Moonwood skips practice and evolves a Crownback. Both campaign tests ask an heir to find food, share it, rally, scout a highland route, warn a bank and lead an heir to safety. The second journey adds -TidekinAlternate to choose the salt membrane, three combat traits and the shared harvest tradition. The LongShore simulation covers 30 minutes at 16 steps per second, including a temporary save, reload and replacement family. Automated tests use isolated slots.
