# Tidekin

**Working title · Game design · Windows PC · Single player**

A continuous world. A lineage can span many sessions. After extinction, the player can stay on Orra and take control of a surviving species. Evolution combines environmental pressure with a choice of plausible inherited variations. The long-term goal is a civilization capable of getting its people to safety. Spaceflight lets the family predict the Long Tide. See [Tidekin from the player’s side](PlayerPerspective.md) for the current campaign and the decisions that guide future work.

This is a design target. The scope labels below say when to build each feature. They do not certify that it works today. Numerical values are starting points for playtesting.

| Label | Commitment |
| --- | --- |
| **P** | Four to six week creature prototype, including placeholder art |
| **M1** | One finished habitat, one expressive body plan and a playable family history |
| **M2** | Playable origins, regional ecology, evolving rivals and early culture |
| **M3** | Civilization through first orbit, final art, sound, accessibility and optimization |
| **Cut** | Excluded from the solo development plan |

## 1. Pitch and player fantasy

On Orra, a second high tide can swallow a trail you followed home an hour ago. Begin as a cell feeding in the shallows. Generations later, slip through those same reeds as a parent, keep a hungry youngster within calling distance and decide whether longer legs are worth the extra food they will cost. Thousands of years later, walk through a city whose raised doorways still fit those legs and whose bells imitate the urgent call you once used to bring your family home. **The player should be able to walk through their civilization and recognize the animal that built it.**

### What makes a decision worth keeping

| Design principle | A test in play | Scope |
| --- | --- | --- |
| Form is function | A taller animal can cross a channel its parent had to walk around. | P movement, M1 wading |
| Evolution under pressure | The same legs become expensive when the fruit crop fails. | P upkeep, M2 failed crops |
| Consequences outlive their cause | Wading depth affects where the first settlements can be maintained. | M2–M3 |
| Other species have a future | A hunted population becomes harder to approach after a leap. | M2 |
| Learn by doing | One encounter teaches the player to recognize the sound of a stalking animal. | P encounter, M1 sound |

### How the two inspirations change here

| Inspiration | Tidekin's interpretation | Scope |
| --- | --- | --- |
| *Spore* spans microscopic life through civilization and lets players shape a species. | A limited draft changes descendants. Cell traits feed a continuous family record, and the camera stays with a citizen even in a city. | P draft, M2 origins, M3 cities |
| *Ancestors* links group survival, activity and inheritance. | Teaching depends on the specific youngster who witnessed a skill. A death can erase one tradition while another survives. | P family, M1 teaching |
| *Ancestors* uses uncertainty, senses and time jumps. | A body can detect some real cues and miss others. A familiar river can become frightening again after a flood. The leap report compares rival adaptations with the player's own past. | P sensing, M1 memory, M2 ecological change |

## 2. Core loop

| Timescale | Decisions and feedback | Scope |
| --- | --- | --- |
| Seconds | Look behind the reeds, listen, approach food or water, feed, sprint away or switch to a better-positioned family member. | P |
| Minutes | Bring young within feeding range, spend energy to escape a predator, then decide whether a longer trip is safe. | P |
| One generation | Raise a juvenile. Advance at maturity, choose an inherited change and try the same route with the next generation. Target a few minutes in the test basin and 15–25 minutes in the larger habitat. | P, M1 |
| One evolution leap | After several successful generations, choose whether to stay or jump forward. Revisit a known place and discover what the new climate and neighboring species have done to it. | M2 |
| One campaign | Start in a tidal film, develop a shore family, teach a settlement, build an industrial society and send an instrument into orbit. Save between or during generations. | M1 saves, M2–M3 campaign |

**M1 session target** — 30–60 minutes for a family story with one or two generation decisions. There is no countdown to finish a campaign. A player can remain in a favorite era.

## 3. Stages of life

Each transition preserves a place, a body constraint and a learned behavior where one exists. Unlocking a transition never forces it.

| Stage | What the player does | What survives into this stage | What opens the next stage |
| --- | --- | --- | --- |
| **Cell · M2** | In a shallow microscope view, steer through moving water, absorb food and divide in shelter. Play a 10–15 minute origin sequence. | A world seed determines salinity, currents and the starting coast. | Survive three divisions and sustain a colony through a tide. Choose one of two viable colony forms. |
| **Creature · P / M1** | Follow one Reedrunner from behind in the Silt Basin. Forage, protect family and switch bodies. P begins here with a default ancestry. | A water-retaining membrane gives 10% lower water loss on brackish flats. A light-sensitive patch gives a starting sight advantage. The dominant food source biases the first gut and jaw options. | Two successive cohorts demonstrate cooperative carrying, a repeatable signal and use of the same shelter. |
| **Tribe · M2** | As a family member, demonstrate a task, call a work group and choose a nursery site. | Keep the skeleton, diet, sensory limits, remembered routes, witnessed skills and living kin. A long-jawed lineage can carry reeds in pairs without evolving hands. | Maintain two linked camps, a food reserve for one bad tide and one taught construction technique through a succession. |
| **Civilization · M3** | Walk between districts, meet delegates, choose communal projects and inspect the results from ground level. | Settlement sites, songs, building techniques, body dimensions, rival relations and old disasters affect the available projects. | Sustain a food surplus, power a workshop, establish a research tradition and complete an orbital observatory project. |
| **Beyond · M3** | Choose the first orbital survey, watch the launch from home and see the basin from orbit. Continue in the same world afterward. | Settlement locations appear in the survey. The lineage record supplies names, visual motifs and the closing account. | This is the campaign ending. **Cut** interstellar travel, planet generation and off-world colonies. |

**M2 transition rule** — A colony becomes a founding creature through an illustrated interval of deep time. Preserve the selected traits on a supported skeleton. **Cut** continuous simulation of every intermediate body form.

## 4. Creature system

**P** starts with two adults and one juvenile beside a pond. The Reedrunner is a low marsh animal, about 1.65 m from snout to tail, with four splayed feet, a teal hide, a cream belly, gold eyes and coral gill fronds. A rust-colored, six-legged hunter patrols the opposite bank. A player should recognize each animal in silhouette before seeing the details.

### One body, several ways to survive

**P** uses three changes. **M1** adds trade-offs that depend on terrain, contact and handling. Values below describe the first step relative to the founding adult. Store proportions on the individual so that juveniles and adults can share the same inherited shape.

| Part and change | Direct effect | Cost or limitation | Scope |
| --- | --- | --- | --- |
| Long legs | A 12% longer leg raises adult running speed from 3.10 to 3.38 m/s before sprint. M1 raises safe wading depth from 40 to about 45 cm. | Food use rises from 0.66 to 0.725 units per second at ordinary pace. | P / M1 |
| Deep gut | A 9% deeper torso stretches a food reserve 18% further at steady pace. | Normal adult speed falls from 3.10 to 2.98 m/s. | P |
| Wide-set eyes | Sensing range rises from 15 to 18.75 m. M1 widens the viewing angle from 120° to 150°. | Water use rises from 0.91 to 0.975 units per second at ordinary pace. | P sensing, M1 viewing angle |
| Larger ear fans | Footfalls audible at 28 m in still air instead of 20 m. | Rustling reeds mask the extra range during strong wind. | M1 |
| Longer nasal folds | Follow a food plume upwind from 24 m instead of 16 m. | Extra tissue costs 4% more water per day. | M1 |
| Short, deep jaw | Crack rigid pods and hold ground in a shove. | 15% shorter reach while feeding or defending young. | M1 |
| Broad toes and flexible spine | Spread weight on mud and turn in tighter channels. | Reduced acceleration on firm ground. | M2 |

### Mutation draft

1. **P** — Once a juvenile matures, open the draft. Offer long legs, deep gut and wide-set eyes. Preview the gain and the price of each choice. Apply the selected change to the incoming generation. Each trait has three ranks. A capped choice retains the current form.
2. **M1** — Give a lineage six points of developmental capacity. Each selected step occupies two points. Choose a half step for one point. A lineage with long legs, a deep gut and a half step of wider eyes uses five points. At capacity, keep the body or reduce an existing trait to free space.
3. **M1** — Filter candidates by skeleton, remaining capacity and anatomy. Offer one random viable variation, one weighted by repeated activity and one weighted by survival pressure. Frequent escapes favor endurance, while missed side attacks favor peripheral sight. These weights represent selection across offspring. No activity guarantees a particular mutation.
4. **M1** — Preview a walk, turn and feeding pose. Reject an option if feet cannot reach the ground, the mouth cannot reach food, or opposing joints intersect. Preserve a free option to keep the current form. Save the offer with the generation so reloading preserves the draw.

**M1 limits** — Keep paired limbs symmetric, leg lengths within 85–136% of the rig's reference, torso depth within 90–127% and the center of mass inside the support area in a resting pose. Three long-leg steps reach the cap. Calculate bonuses from the final dimensions to avoid compounding past it. **Cut** free placement of limbs, arbitrary joint counts and unrestricted sculpting at runtime.

## 5. Learning and offspring

**P** — Share three sunfruit meals while the youngster is within 5.2 m. Each meal adds 14% of adult size, from 58% at hatching to 100% at maturity. Keeping the family together trades a shorter, safer feeding trip against faster solo foraging. At maturity the youngster can carry the lineage forward. If a parent dies, switch to a survivor. After losing the youngster, gather two more fruits to hatch a surviving egg.

**M1** — Each individual tracks practice in four skills, initially finding food, climbing, evasion and handling objects. A successful action with a real consequence earns five points, up to 100. Repeating the same action on the same object during the next minute earns nothing. At 25 points a new action becomes reliable. At 60 it can be demonstrated. At 100 it costs 15% less stamina.

**M1** — A juvenile must see or hear three successful demonstrations within its sensory range. At succession, choose one witnessed skill per surviving student, up to two for the cohort. The student begins with 25 points in that practice. Other practice remains personal. Losing a student can lose the family's only memory of a route or skill. Move the replacement brood to a safe nest and require a full food reserve to raise it.

**M2** — A student who later teaches the same skill creates a tradition. Two generations of carrying reeds together can unlock a woven nursery. Knowledge and anatomy remain separate. A successor with a different jaw may need a partner to perform an inherited task.

## 6. Ecosystem

**P** — The pond provides water. Sunfruit patches draw the family into the path of one roaming predator. A picked plant takes 44 seconds to fruit again. The hunter pursues the nearest animal within 9.9 m, then loses interest beyond 16.2 m or in the central shallows. A player who learns its route can feed without winning a fight.

**M2 food web**

| Population | Depends on | Observable consequence |
| --- | --- | --- |
| Lantern reeds and floating mats | Light, shallow water and nutrients | Flooding moves available food uphill. |
| Shellbacks | Mats and fallen pods | Heavy grazing exposes the banks and removes cover. |
| Reedrunners | Soft fruit, later hard pods or small prey | New jaw shapes or feeding skills change which food is contested. |
| Bankstalkers | Exposed Shellbacks and Reedrunners | A shortage of prey sends predators toward the nursery. |
| Silt bloom | Decaying material | Nutrients return to the next reed crop. |

**M2 population rules** — Keep named family members and nearby animals as individuals. Farther away, track counts, traits, food and deaths by habitat. Start with eight habitat patches. For a patch producing 100 edible units per day, 30 grazers consuming three each leave ten spare. A dry spell cutting production to 60 forces at least ten grazers to draw on reserves or migrate. Deduct animals from the source patch when they move. Spawning visible animals draws from the local count.

**M2 rival evolution** — Track how often each of two rival variants survives to breed. If nine of 12 wary grazers survive but only three of 12 bold grazers do, wary parents supply 75% of the potential next cohort before variation. Cap the change in trait frequency at 15 percentage points per generation. The player sees a gradual shift, such as grazers fleeing farther from shore.

**M2 weather and disaster** — Cycle wet and dry conditions over four generations. A double tide announces itself with retreating water, distant calls and a second rising waterline. Low nests flood. Upper banks remain viable. A dry interval exposes crossings but concentrates prey. **Cut** planet-wide fluid simulation, a global weather model and individual simulation of every distant animal.

## 7. Exploration and fear

**P** — Tap Q to sample nearby cues for four seconds. Cues fade quickly. No permanent trail, destination marker or objective arrow appears.

**M1** — The player hears reeds part before seeing a Bankstalker. Focusing toward the noise identifies movement. A clear view or a second independent cue identifies the species. Record the association between that sound and that animal in the active member's memory.

**M1** — An unfamiliar patch begins at 60 unease on a 0–100 scale. Identifying water, cover and a local threat removes 15 each. An adult companion subtracts another ten while nearby. Below 20 the patch is familiar. Above 75 the creature breathes faster, calls more readily and recovers stamina 20% slower. A sudden unrecognized threat adds 20 for ten seconds. The player keeps steering control. Familiarity never removes a predator.

**M2** — A flood invalidates the crossing and cover records it actually changed. Surviving teachers can share the rest. Color, direction, sound and optional captions carry equivalent cues.

## 8. Culture

**M2** — Build a small set of authored designs with adjustable dimensions. Let history propose practices and let the player decide which to keep. The same species can form different societies in two basins.

| Recorded cause | Physical or social response | Scope |
| --- | --- | --- |
| High shoulder and wide stance | Doors use 1.25 times adult standing height and 1.5 times shoulder width. Ramp slope follows loaded climbing ability. | M2 |
| Two nursery floods in living memory | Choose elevated woven cradles or a seasonal move uphill. Raised cradles later support stilt houses. | M2 |
| A warning call repeatedly saves young | Elders propose the Second Call, a belief that the tide should be answered together. Accept a communal watch to improve warning time at the cost of foraging labor. | M2 |
| A jaw grips well but cannot rotate while holding | Paired workers develop anchored work surfaces and foot-operated fixtures. | M3 |
| The Second Call persists into industry | Tide gauges and a public signal network become a cheaper route to coordinated research. | M3 |

**M3** — Three districts share a regional ledger for food, labor and energy. Choose one public project at a time at a gathering place. Watch a district change as workers complete it. **Cut** unrestricted city building, an economy for every household and procedurally written religions. Use a few visible buildings, eight traditions and a handful of consequential public decisions.

## 9. Progression, loss and replay

**P** — A surviving family member takes over after a death. The last death ends that lineage. Restarting the test basin allows a new experiment.

**M1** — Save the world, family, pending draft and sensory discoveries together. The lineage tree records parentage, students, mutations and cause of death. A generation is one cohort growing up. The baseline interval is three local years, with an extra year per additional successful brood, up to five. Ordinary succession changes ages, resources and relationships.

**M2** — After three successions, offer a separate evolution leap. Advance 500 years plus 250 per established tradition and 250 per additional occupied habitat, capped at 2,000 years. Simulate eight representative ecological intervals. Preserve a record of skipped time. A preview shows exposure to risk, while the outcome shows what endured and changed. The player can defer the jump.

**M2** — Extinction seals the lineage record. Start a new world or continue on the same date as a viable rival. The rival keeps its own anatomy, discoveries and social history. The old family's abandoned shelters remain in the landscape. **Cut** permanent stat bonuses across lineages.

### One complete campaign

| Moment | Choice | Consequence seen later |
| --- | --- | --- |
| **M2 · Origin** | A cell survives the tide by feeding on floating mats and retaining water on exposed mud. | The founding Reedrunners lose 10% less water on brackish flats. |
| **P / M1 · Generation 1** | One parent leads a retreat to the shallows. Switch to the other, feed near the juvenile, then choose long legs. | The successor sprints at about 6.15 m/s and takes a 42 cm crossing that turned the parent back. Two capacity points are occupied. |
| **M1 · Generations 2–3** | Take a deep gut and a half step of wider eyes. Only one of two young survives. Keep cooperative carrying over climbing. | Five of six capacity points are occupied. The survivor knows the basics of carrying but has to relearn climbing. |
| **M2 · First leap** | Keep one tradition and two habitats. Advance 1,000 years. | The lower nest is gone. Wary Shellbacks now dominate the exposed bank. The family follows its surviving upper route. |
| **M2 · Tribe** | A second flood persuades the player to accept the Second Call. Partners carry stiff reeds to build raised nurseries at both camps. | The family secures a reserve and passes on construction. A settlement grows around the old crossing. |
| **M3 · Civilization** | Direct surplus labor into foot-operated workshops. Expand the watch into a tide-measuring network. | Instruments, power and a shared calendar make an orbital survey possible. |
| **M3 · First orbit** | Launch a survey of the original river mouth. | From orbit the player can trace the old crossing between districts. Back on the ground, the signal towers sound the nursery call. The save remains playable. |

## 10. Interface

| Screen | What is visible | Scope |
| --- | --- | --- |
| In the world | Close trailing camera, active member, small food and water indicators, health under threat and juvenile growth. No minimap. | P |
| Sensing | Brief directional evidence in the scene. M1 adds distinct sound and shape cues with optional captions. | P / M1 |
| Family switch | Move immediately to a living relative. Show age and urgent need briefly. | P |
| Mutation | Three body regions, a gain and a cost. M1 adds capacity, pose preview and a keep option. | P / M1 |
| Family history | Branching family record with teaching links. Select two ancestors to compare proportions and remembered skills. | M1 |
| Leap | Before and after columns for the player and two rivals, showing breeding population, occupied patches, dominant adaptation and cause of losses. | M2 |
| Settlement | A physical gathering point with a small project ledger. Remain at the active citizen's eye level. | M3 |
| Extinction | Last survivor and cause. M2 adds the surviving rivals and archived tree. | P / M2 |
| Settings | Remappable controls, camera sensitivity, reduced camera motion and scalable graphics. M3 adds controller support if the control tests warrant it. | M1 / M3 |

**P keyboard and mouse target** — WASD moves, mouse looks, Shift sprints, E eats or drinks, Tab changes family member and Q senses. G opens succession after maturity. Keys 1, 2 and 3 select an offered change. Put the control reference in the pause menu. Let behavior and the world teach the rest.

## 11. Technical plan

See [Technical plan](TechnicalPlan.md) for the Unreal architecture, creature rendering, Blender workflow, frame budget and major risks. The first performance pass should use the development PC's 1080p display. A separate 1440p test is needed to judge the target.

## 12. Scope and milestones

### P · Four to six weeks of focused solo work

| Week | Build | Test before moving on |
| --- | --- | --- |
| 1 | Grey-box a pond, two ways around a bank, food, a family and a chase camera. | Walk the whole route, change bodies and drink without losing camera control. |
| 2 | Add hunger, thirst, sprint, nearby feeding and growth. | A short successful trip feeds a juvenile. A solo trip leaves its growth unchanged. |
| 3 | Add one predator, sensing, pursuit, escape and death. | Lose the active parent and carry on with a survivor. Lose everyone and see a clear ending. |
| 4 | Add succession and three bounded changes. | Raise young twice and observe the previous choice on the next body. |
| 5 | Tune the basin, silhouettes, cue timing and controls. | A fresh player can recognize food, danger and the juvenile without a quest marker. |
| 6 | Repeat edge cases, profile and make a Windows test build. | Complete three generations, force extinction, restart and verify that no stale traits survive the restart. |

If four weeks is the limit, keep one pond and one predator. Reserve time inside week four for a playable build and the succession tests. Defer terrain variations and polish. The prototype succeeds when a player chooses a different route because of an inherited body change.

### Roadmap after the prototype

| Milestone | Deliverable | Gate for expanding scope |
| --- | --- | --- |
| **M1 · One living shoreline** | One finished Reedrunner rig, grounded foot placement, a predator, free or original habitat art, spatial sound, a family tree, practice, teaching and save/load. | A 30-minute session survives a reload and a death. Three body variants walk, feed and turn cleanly. Profile the densest shoreline. |
| **M2 · A changing coast** | Short cell origin, eight patches across two connected habitats, rival adaptation, double tides, leaps, extinction continuation and two tribal camps. | Two campaigns from the same starting conditions produce different traits, recognizable histories and viable settlements. |
| **M3 · A city on the tide** | Three districts, one industrial path to first orbit, final creature and environment art, scaled effects, sound and accessibility. | Complete the campaign on a clean Windows installation. Verify the frame budget in the busiest habitat and district. |

**Solo scope warning** — A finished habitat alone is a substantial production. Treat M1 as a viable standalone survival game. Expand only after its camera, animation, family behavior and frame rate hold up. Keep M2 and M3 as separate investments. A large seamless planet, independent animation rigs for every mutation and fully simulated cities are **cut**.

## 13. Open decisions

These defaults allow development to continue. Revisit them when the listed evidence exists.

| Decision | Working default | Revisit when |
| --- | --- | --- |
| Public name and world terminology | Tidekin, Orra, Silt Basin and Reedrunner are working names. | Before public materials or distribution |
| How harsh should loss be? | Preserve the world and archive an extinct family. Offer another living lineage. | After watching players lose their first raised cohort |
| How much control at succession? | Offer bounded steps, with half steps and declining a mutation in M1. | After repeated drafts reveal whether one choice dominates |
| Minimum hardware and controls | Prioritize 60 fps, keyboard and mouse. Leave minimum hardware and controller timing provisional. | After profiling a finished shoreline on more than one machine |
| First public release | Aim first for a complete survival experience in one habitat. | At the M1 gate, before committing to full origin and city production |
| Private Windows sharing with friends | Choose between a private download link and a shared drive for the finished desktop game. | Once the desktop game is complete |
