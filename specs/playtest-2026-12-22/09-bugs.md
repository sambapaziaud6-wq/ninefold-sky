# 09 · Bugs from the 2026-12-22 playtest

Every bug Samba reported, with the most likely cause in Unity, how to confirm it, the fix, and the test that closes it.

**Honest limit:** the current PC code lives on Samba's PC (`D:\NinefoldSky`) and is not in this repository, and the PC was offline when this was written. The causes below are the usual reasons for these exact symptoms. Confirm each one before changing code; if the cause is different, keep the fix's goal and the test.

Order of work: group A first (they block play), then B, then C.

## Group A · Blocks play

### B1 · After opening and closing the map, the player cannot move
- **Likely cause.** Opening the map switches the Input System to the UI action map, sets `Time.timeScale = 0`, or sets a `controlsLocked` flag; one of the ways to close it (Esc, M, gamepad B, clicking outside) does not undo it. A second cause: the map camera stays enabled and the player controller reads a disabled camera.
- **Confirm.** Debug overlay showing: active action map, `timeScale`, cursor lock state, every lock flag. Open and close with each key and compare.
- **Fix.** One `InputGate` with a stack: `Push("map")` on open, `Pop("map")` in `OnDisable` of the panel, so any way of closing restores control. No other script touches action maps, time scale or cursor lock. Same gate for bag, dialogue, skills, meditation.
- **Test.** Open and close 20 times with M, Esc, and the controller, also while moving, while crouched and in water. Movement always returns. Energy regen also resumes (see `04-energy-and-xp.md`).

### B20 · Falling out of the planet, losing health for it, and the invisible barrier that needed a crouch
- **Likely cause.** Gaps between terrain tiles or at the old world edge; the terrain collider missing where a hole was cut for a cave or water; the fall-damage code counting the endless fall. The barrier: an old boundary box collider or "world edge" trigger whose bottom sits about 1.2 m above ground, so the crouched capsule fits under it.
- **Confirm.** Go to the position in Samba's screenshot (in the PC thread). In Scene view turn on collider display; look for a box with no renderer along the old edge.
- **Fix.** `01-planet-and-water.md` section 3: core collider, rescue to the surface with no damage, hole audit, delete boundary colliders. Long term the sphere has no edge.
- **Test.** The audit tool reports zero holes. Walk the whole old boundary line: nothing blocks, nothing drops. Force the player under the terrain with a debug key: put back on the surface at full health.

### B21 · Choosing beastkin loads the old world
- **Likely cause.** The start screen maps each species to its own scene or spawn prefab, and the beastkin entry still points at an old scene; or an old terrain is enabled by the beastkin spawn script.
- **Fix.** One world scene. Species data holds no scene and no fixed birthplace. Each new life picks a settlement or sect on the first continent by chance from the `WorldManifest`. Delete old scenes from Build Settings and from the project.
- **Test.** Start twice as each of the four beings: same world, same map, and the birthplace changes from one life to the next.

### B16 · Cannot hit animals; the player runs through them
- **Likely cause.** Animals have no solid collider (only a NavMeshAgent, which does not block a CharacterController), no hurtbox, or sit on a layer the attack sweep ignores; the layer collision matrix has Player × Animal unticked.
- **Fix.** Body capsule on layer `Creature` (collides with Player), hurtboxes on `Hurtbox`, attack sweep as in `08-combat-and-movement.md` section 4. Soft lock within 2.5 m.
- **Test.** Walk into a deer: you stop against it and it moves away. Punch a rabbit, a deer and a tiger: hits register with sound, flinch and bar fill.

### B17 · Dead tiger keeps moving; skinning flips to meditation
- **Likely cause.** On death only health is set to 0: the NavMeshAgent, AI state machine and look-at IK keep running, or the idle animation keeps playing. The skinning problem: one interact button resolves to the wrong action because a meditation prompt is offered everywhere (or the nearest-interactable search picks the meditation spot), and the two states cancel each other.
- **Fix.** A single `Die()` on every creature: stop AI, disable agent, stop root motion, play death clip or ragdoll, switch to a `Carcass` object after 3 s that cannot move. A single `InteractionResolver`: picks one target by priority (carcass in front > NPC > item > door > meditation spot) within 2 m and 60° of facing, shows one prompt. Meditation is offered only at meditation spots (existing rule). Skinning is a held action that cannot be interrupted by another prompt.
- **Test.** Kill a tiger: it falls and stays still for 5 minutes. Hold interact: skinning completes, pelt and meat arrive.

### B18 · No XP from kills, and the 3× rate is not visible
- See `04-energy-and-xp.md` section 2.3 for causes and section 2.4 for tests.

### B19 · Energy drains while standing, does not come back, "too tired to climb"
- See `04-energy-and-xp.md` section 1.3 for causes and section 1.4 for tests.

## Group B · Controls, voice and poses

### B2 · A rope skill appears at the Awakened Vein stage
- **What Samba said.** A rope skill does not fit a cultivation world; remove it and give a fitting skill at that stage.
- **Fix.** Remove the rope art from the skill list, the unlock table, the HUD slot, teacher dialogue and the save (anyone who has it gets the replacement). Replace it with two steps that follow the realm ladder (see `10-how-people-grow.md`). At **First Breath**, where energy cannot leave the body yet: **Filled Fist**, a punch or kick loaded with energy, 1.5× damage, touch range, staggers the target, 12 energy, 3 s cooldown. At **Rising Wind**, where energy first leaves the body: **Qi Palm**, a palm strike that sends a short blast, 4 m range, 1.4× damage, pushes the target back 2 m, 12 energy, 4 s cooldown; it grows with mastery (longer range, then a held charge). If the build still uses the old stage name Awakened Vein, Filled Fist goes there. The reach the rope gave (getting up to ledges) is covered by jump-to-grab climbing in `08-combat-and-movement.md`. Use the realm name from the agreed ladder for the stage.
- **Test.** A new character reaches that stage: Filled Fist is offered, and Qi Palm one realm later. No rope anywhere in menus.

### B3 · Meditation pose faces backwards
- **What the screenshots show (193341, 193416).** The head and chest face one way while the crossed legs and both hands come out behind the back. The lower body and arms are turned 180° against the torso. So check the pose itself first: the sit clip or IK targets for legs and hands use the opposite forward axis to the spine. Turning the whole character is not enough.
- **Other possible cause.** The sit anchor's forward points into the shrine, or the code turns the player to look at the anchor instead of along it, or the model's forward axis is flipped against the anchor (a 180° offset).
- **Fix.** The character sits at the anchor facing the anchor's forward, which points away from the stone or altar toward the open view. Where there is no anchor, keep the facing the player had. The camera starts in front of the character, slightly to one side, so the face is seen. An editor gizmo draws each anchor's forward arrow.
- **Test.** Meditate at five spots: always facing outward, face visible.

### B4 · Speaking should interrupt the NPC
- **Fix.** While an NPC voice is playing, keep the mic listening. If speech is detected for 250 ms (voice activity above a threshold that is raised while the game is playing speech, to avoid hearing its own speakers), stop the NPC audio with a 100 ms fade, cancel any queued sentences and any reply still being generated, and start capturing the player. Add a note to the NPC's context: the player cut in after the words actually spoken. The NPC reacts by temperament: kind and shy ones give way ("Go on."), proud and gruff ones are annoyed ("Let me finish."), repeated cutting-in costs relationship −1 with proud people. On a controller, pressing the talk button does the same at once.
- **Also** answers Samba's earlier report (two questions spoken on top of each other): only one NPC line may play at a time; a new player question replaces the pending one.
- **Test.** Speak during a long answer: the NPC stops within 0.3 s and answers the new thing, sometimes with a remark.

### B5 · Saying "bye" does not end the conversation or the mic
- **Fix.** Check each transcript for a farewell before sending it to the NPC brain: bye, goodbye, see you, farewell, take care, I'm going, that's all, I have to go, later (and common French ones if the mic language allows). On a match: the NPC says a short goodbye in character, the conversation ends, the mic closes and the HUD mic icon goes grey. It reopens only when you start a talk again. The conversation also ends if you walk more than 5 m away or stay silent 20 s. A phrase like "say goodbye to your brother for me" must not match: only end when the farewell is the whole message or its last clause.
- **Test.** Say "okay, bye": one short reply, mic icon grey, further speech is ignored until you press talk on someone.

### B6 · The three skill choices cannot be picked with the controller
- **Likely cause.** The panel opens with nothing selected in the EventSystem, the buttons have navigation set to None, or the UI input module has no gamepad bindings for Navigate and Submit.
- **Fix.** On opening any panel: `EventSystem.SetSelectedGameObject(first option)`. Explicit left and right navigation between the three options. D-pad and left stick move, `A` confirms, `B` backs out. A clear highlight frame on the selected option. If selection is ever lost (a click elsewhere), the next stick move selects the first option again.
- **Rule for every panel** from now on, with an automated test that opens each panel and checks that something is selected and every button is reachable by navigation.
- **Test.** Learn a skill from a teacher using only the controller.

### B7 · The bag panel does not scroll; the last button cannot be seen
- **Likely cause.** The ScrollRect does not follow controller selection, the content's height is not fitted to its children, or the panel is taller than the screen at this resolution.
- **Fix.** When selection moves, scroll so the selected item is fully visible. Right stick scrolls freely. Mouse wheel works. Content Size Fitter on the list. Panel height capped to the safe area with the action buttons pinned at the bottom outside the scroll area.
- **Test.** With 60 items, reach the last item and every button by controller at 1080p and 720p.

### B8 · Voices carry too far; tavern talk is heard from outside all the time
- **Likely cause.** NPC voice sources are 2D (spatial blend 0) or have a large max distance and no wall check; too many play at once.
- **Fix.**
  - 3D sources. Normal speech: full volume to 1.5 m, fading to silence at `8 m × hearing` (race factors from `game-npc-life`). Whisper 2 m. Raised voice or crier 25 m. Shout or scream 60 m.
  - Walls: a ray from listener to speaker. Through a closed door or one wall: −18 dB and muffled (low-pass at 800 Hz). Through two walls: silent. An open door or window lets sound out along that opening only.
  - A busy room is heard from outside as a low murmur within 6 m of the door, not as words.
  - At most 3 voices at once, nearest and those speaking to you first; others wait or are skipped.
  - Words are only clear inside the listening range rules already agreed.
  - Exception Samba asked for: someone meaning to harm you is felt through killing intent or beast sense (`game-aura`), by the warning cue, at the range of that sense. That is a feeling, not their voice.
- **Test.** Stand 10 m outside the tavern: quiet murmur near the door only. Step in: voices. Walk 9 m from two villagers talking outdoors: silence.

### B9 · Odd stance when crouch-walking · B10 · Head up when lying on the stomach · B11 · Odd climbing
- Causes and fixes in `08-combat-and-movement.md` section 5.

### B12 · Trees cannot be climbed since the climbing fix; no climb prompt when jumping at a tree
- **Likely cause.** The fix for getting stuck in climb mode limited climbing to terrain by slope angle or to a layer that trees are not on; or it now requires being grounded to start, which blocks the jump-grab.
- **Fix.** Climbable is decided by tag and collider on the object (cliffs, walls, trunks, thick branches), not by terrain slope alone. Jump-to-grab as in `08` section 5. Climb mode still ends by itself on flat ground, which was the point of the earlier fix.
- **Test.** Jump at a trunk holding forward: grab. Climb to a branch. Walk off a cliff top: climb mode is off.

### B13 · Sliding while boxing · B14 · No kick · B15 · Cannot punch downward · B24 · Shots do not go where aimed
- Causes and fixes in `08-combat-and-movement.md` sections 1 to 3.

### B25 · No way to know the tiger's health or strength
- Fixed by the bar in `02-level-perception.md`.

## Group C · World

### B22 · The friendly strong beast spins on the spot
- **Likely cause.** Its wander picks a point closer than the agent's stopping distance, or it stands off the NavMesh, so it never travels and only turns toward a new target every frame; or it is told to face the player each frame while its body also turns to its path.
- **Fix.** The idle table in `06-wildlife.md` section 6. Wander targets at least 6 m away and validated with `NavMesh.SamplePosition`; if no path, lie down. Body turns only when moving or with a turn animation, with the rate limit given there. Head tracking is head and neck only.
- **Test.** Watch it for 3 minutes: sits, looks, lies, walks; no spinning.

### B23 · News about a village appears while standing in the wild
- Fixed by `05-news-through-people.md`: remove global news messages.

### B26 · Bird and animal sounds with no animal
- Fixed by `06-wildlife.md` section 1.

### B27 · Flat land, no river, the mountain never arrives, no sea, no beach
- **Likely cause.** The terrain has almost no height variation; the mountains seen are a backdrop; only one river exists; the sea plane is outside the old boundary.
- Fixed by `01-planet-and-water.md` sections 4 to 8.

### B28 · The elf village is three wrong houses outside the wall; the same granny in every village; old villages still present
- Fixed by `07-lands-and-villages.md` section 4 (manifest, cleanup check, variety, unique people).

### B29 · Shrines, smiths and shops cannot be found
- Fixed by `07-lands-and-villages.md` section 5 (signs) and the minimap icons in `03-minimap-compass-online.md`.

### B30 · Cities only on one side of the continent; no demon cities
- Fixed by `07-lands-and-villages.md` sections 2 and 3.

## Group D · Found in the screenshots of 2026-12-21

These were seen in Samba's screenshots and are not described in the message, except where noted. "Likely cause" is a guess until checked in the project.

### B31 · The map shows one square of land, a small globe and empty grey (193016, 193030, 213740, 215522)
- **Seen.** Only the loaded terrain tile is drawn, as a tilted green square, with place names floating in empty grey or blue around it. Samba circled a small blue globe floating below it. On the far view (193009, 221432) there are orange and red circles with no legend.
- **Likely cause.** The near map renders live terrain tiles instead of map data. The globe is a small planet model that the map camera can also see.
- **Fix.** Draw the map from stored world data (land, sea, rivers, roads, fog of war) at every zoom, never from loaded tiles. Put the globe model on a layer the map camera ignores. Give every marker a legend entry, or remove it.
- **Test.** Zoom from 1 km to the whole planet: continuous land and sea, no square edge, no floating globe.

### B32 · You can walk inside the shrine's altar, and the statue is a placeholder (222124, 222134, 222138)
- **Fix.** Solid collider on the altar and the statue. Replace the plain capsule and box with a real statue and offering bowl.
- **Test.** Walk into the altar from four sides: you stop.

### B33 · When you kneel at the shrine, you cannot see your character (223514, 223520, 223740)
- **Seen.** The panel says "3rd person", but the character is not in the picture.
- **Likely cause.** The follow camera is pushed forward by the shrine's roof or pillars until it is inside or past the character, or the character is hidden during the kneel.
- **Fix.** A fixed kneel camera in front and to one side, under the roof, with a clear line to the face. Fade pillars that block it.
- **Test.** Kneel at every shrine: the whole character is visible, by day and by night.

### B34 · The start screen is cut off on the right and shows removed choices (193616)
- **Seen.** Buttons and arrows are cut at the right edge and there is a horizontal scroll bar. Spiritborn and Mage are still offered.
- **Fix.** Fit the panel's content to its width, vertical scrolling only. Remove Spiritborn. Replace the classes by the power rules in `13-power-system.md`.
- **Test.** At 1080p and at Samba's wide window, every control is visible and reachable with the controller.

### B35 · Broken button names (194101, 213711, 234948 and others)
- **Seen.** "It goes on a key from ( to _" on the skill panel. "none clothes · none nature book" in the controller help line.
- **Fix.** Take key names from the Input System's display string for the current keyboard layout, one key at a time. Give clothes and the nature book a controller path (through the menu), and never print "none".

### B36 · Small display faults
- The labels XP, Health, Energy and Fed sit lower than their bars (221618 and all panels).
- The weather line contradicts itself: "Sultry, storms later, 5°C" (223514). Choose the words from the temperature.
- At night, unlit surfaces are pure black (223514, 234948). Add soft moon and sky light so shapes stay readable.

### B37 · A small child looks like a shrunken adult (221618)
- **Seen.** Age 3.5 and 0.93 m tall, with adult proportions.
- **Fix.** Use the child proportions in the ageing design (bigger head, shorter limbs), or start play at age five with a child model.

### B38 · Check the breakthrough odds (211809)
- **Seen.** "Your chance of coming through: 88%", with no word on what failing means.
- **Rule already agreed.** Death in a tribulation is at most 2% and shrinks with each realm; other failures are survivable. Check that the code follows it, and say on the panel what happens if you fail.

## Which screenshot shows which bug

Files are named `Screenshot 2026-12-21 <time>.png`. They stay in the project files and are not in this public repository.

| Time | Shows | Bug |
|---|---|---|
| 193009 | far map, all towns on the east side | B30, B31 |
| 193016, 193030 | square of land, small globe circled | B31 |
| 193216 | rope art, "Nothing for the rope to catch", empty energy | B2, B19 |
| 193341, 193416 | twisted meditation pose | B3 |
| 193616 | start screen cut off | B34, B21 |
| 193825 | talking to an elder, mic on | B4, B5, B8 |
| 194101 | skill offer, three buttons | B6, B35 |
| 194252, 194258 | bag panel | B7 |
| 194548 | crouch-walk pose, as if sitting on air | B9 |
| 194621 | lying down with the head up | B10 |
| 195524 | fists up at night | B13, B14 |
| 195802 | glowing strong beast behind the trees | B22 |
| 195918 | climbing pose on a trunk | B11 |
| 201152 | the mountain, a flat pale cone | B27 |
| 211809 | breakthrough odds | B38 |
| 213711 | "You fall... and come to yourself", energy and XP empty at level 10 | B18, B19, B20 |
| 213716 | falling under the land: water below, the ground seen from underneath | B20 |
| 213729, 213740, 215522 | where the fall happens: north of Dunmere, west of Ashmane. A second one is beside Bramcombe (221432) | B20, B31 |
| 214010 | a long blue rope left on the ground through a tree, circled | B2 |
| 221432 | far map after another fall | B20, B30, B31 |
| 221618 | elf birth in a village of human houses, one tree house outside the wall | B28, B37 |
| 222124, 222134, 222138 | the player inside the altar | B32 |
| 223514, 223520, 223740 | kneeling, no character in view | B33, B36 |
| 232201 | skill bar with old realm names | realm names in `10` and `13` |
| 233833 | leaning back with one leg out while sliding | B13 |
| 234948 | the shot goes left of the aim point on the tiger | B24, B25 |
| 235027 | "Skinning... 5%" and "meditating" at the same time | B17 |

After the fall, the player is put back at the same bad spot and falls again. The rescue in B20 must move them to safe ground some metres away.

## New features asked for in the same message (not bugs)

| Request | Spec |
|---|---|
| Colour bar and level reading | `02-level-perception.md` |
| Round rotating minimap with compass | `03-minimap-compass-online.md` |
| Online / offline light | `03-minimap-compass-online.md` |
| NPCs who come to tell you things | `05-news-through-people.md` |
| Common animals, visible food chain | `06-wildlife.md` |
| Friendly strong animals | `06-wildlife.md` |
| Horse taming | `06-wildlife.md` |
| Planet layers, sea zones, boats at level 50, around the world | `01-planet-and-water.md` |
| Damage to nature when hitting | `08-combat-and-movement.md` |
