# 06 · Animals you can see: common wildlife, food chain, friendly beasts, taming a horse

Source: Samba, 2026-12-22: "I hear birds but I see no bird", "I only see very strong animals, no food chain, no lion eating other animals", "too few and odd species; some attack humans, some don't, explain", "there should be animals friendly to humans even if very strong ... it is just turning around on itself, it should sit, sleep or walk around", "how do I tame a horse when it runs as soon as I get close?", "I ran at an animal and went through it; I should be able to kill wild animals and eat them", "the tiger moves while it's dead".

Builds on `game-ecosystem` (72 species, daily model), `game-territory` (senses, decision ladder), `game-dynamic-world` (see an animal within 30 to 60 s) and `game-hunt-camp-cook`.

References: Red Dead Redemption 2 (200 species, each sound has a body, predators hunt prey, carcasses draw scavengers, horse taming and bonding), Far Cry 5 and Primal (predator and prey encounters near the player), Zelda: Breath of the Wild (birds flush from grass, horses soothed while breaking), The Hunter: Call of the Wild (animals come to drink at set hours, need zones), WolfQuest (herd and pack behaviour).

## 1. Every sound has a body

- Remove animal calls from looping ambience tracks. Wind, leaves, water and insects may stay as ambience.
- Every bird song, wolf howl, deer bark or frog call is played by a real animal placed in the world, from its position. If you walk to the sound, the animal is there (it may fly or flee as you arrive).
- The spawner places callers first: when the soundscape wants a songbird, it spawns the bird on a perch and the bird sings.

## 2. Three tiers of animals

| Tier | What | How many near the player | How they run |
|---|---|---|---|
| Small life | songbirds, crows, pigeons, ducks, butterflies, dragonflies, frogs, lizards, squirrels, mice, rabbits, fish | 40 to 80 within 150 m | light agents: no NavMesh, simple steering, GPU-instanced animation, no physics until touched |
| Common animals | deer, boar, fox, goat, wild cattle, monkey, pheasant, heron, hawk, snake, wolf | 10 to 25 within 400 m | full AI with senses, NavMesh, needs |
| Great beasts | tiger, lion, bear, spirit beasts, beast kings | 0 to 3 within 1 km | full AI, territory, aura |

Counts scale with the species' abundance in the ecosystem model for that habitat, with season and with hour (dawn and dusk are busiest; midday heat and deep night are quiet except for night species).

The current build shows mostly the top tier. The common and small tiers must be 95% of what you meet.

**Meeting rate.** Walking in any wild land: something alive in view within 30 s, a common animal within 60 s, sign of a great beast (tracks, kill, scratch marks) about every 10 minutes, the beast itself rarely.

## 3. Birds

- Species per biome: 6 to 10 (for a temperate forest: sparrow, tit, thrush, crow, magpie, woodpecker, pigeon, owl at night, hawk overhead).
- Behaviour: perch on branches, roofs, fences and the ground; hop and peck; sing from a perch; fly between perches every 10 to 40 s; small flocks of 3 to 12 move together with simple flocking; soaring birds circle on a wide path.
- They flush when you come within 8 to 15 m (5 m if you crouch-walk), fly 30 to 80 m and settle again. A whole flock lifting from a field tells you something is there.
- Crows and vultures gather at carcasses. Ducks and herons live on water. Chickens, geese and pigeons in villages.
- Perch points are generated on trees, roofs and rocks when a chunk loads.
- Birds can be hunted (bow, thrown stone) and give meat and feathers.

## 4. A food chain you can watch

**Daily needs.** Common animals have hunger, thirst, rest and safety. They graze or browse, walk to water at dawn and dusk (rivers and lakes from `01-planet-and-water.md` are meeting points), rest in shade at midday, and sleep in dens, thickets or nests.

**Herds and packs.** Deer 4 to 12 with a watcher that raises its head; boar sounders 3 to 8; wolves 3 to 7; lion prides 4 to 9; birds in flocks. Young animals in spring.

**Hunts as events.** The world schedules a real hunt near the player every 4 to 8 minutes of wild travel, 80 to 250 m away, using animals already there: stalk, chase (10 to 25 s), then a kill or an escape (about 1 in 3 chases succeeds; the ecosystem numbers decide who is hungry). You can watch, steal the kill, defend the prey, or become the next target.

**After the kill.** The predator feeds for 2 to 5 minutes and may drag the carcass to cover. Then scavengers come in order: crows within 1 minute, foxes or jackals within 3, vultures by day. A carcass loses meat as it is eaten, is bones after 2 game days and is gone after 10. Flies and smell (tracking skill) mark it.

**Small chain too.** Hawks stoop on rabbits, foxes pounce on mice, herons spear fish, frogs take insects. These are short and frequent, and make the land feel alive.

**Linked to the model.** Each kill, by the player or by a predator, lowers that species' abundance as in `game-ecosystem`. Overhunted deer mean hungry wolves near villages.

## 5. Which animals attack people

Each species has a temperament toward people. The bar colour from `02-level-perception.md` tells strength; temperament tells intent. Together they answer "is this one dangerous to me?".

| Temperament | Behaviour | Species (examples) |
|---|---|---|
| Skittish | flees when it notices you | rabbit, deer, pheasant, songbirds, fish, wild horse |
| Wary | keeps its distance, flees if approached, bites if cornered | fox, monkey, heron, goat, snake (strikes within 1 m) |
| Indifferent | ignores you unless hit | cattle, yak, tortoise, elephant-like giants |
| Territorial | warns first (the ladder in `game-territory`), attacks if you stay | boar, bear with cubs, bull, moose, goose, hippo-like river beasts |
| Predator | hunts you if hungry and it reads you as weaker; avoids you if you read stronger | wolf pack, tiger, lion, leopard, crocodile, great eagle (children only) |
| Hostile | attacks on sight | corrupted and demon beasts, goblin-trained animals |
| Companionable | likes people who treat it well | dog, cat, tame horse, ox, village animals, guardian beasts |

Shown without UI lines: body language first (ears, tail, hackles, stare, growl), then the decision ladder. Villagers tell you which is which if you ask ("Boars charge. Leave the sow alone in spring.").

Any animal changes when wounded, starving, cornered, protecting young, or fed and befriended over time.

## 6. Friendly strong beasts

Samba's case: a very strong animal with an aura that is friendly to people.

**Who they are.** Guardian beasts bound to a village, shrine or sect; old spirit animals that grew up near people; a companion of a master; your own tamed beast. Their bar may be red, but their body language is calm, villagers walk past without fear, children may sit against them, and they often wear something made by people (a collar charm, a braided cord, a bell).

**Why they are friendly.** A relation value between the beast and each people. It rises when people feed it, heal it, leave offerings and keep its home safe; it falls when they hunt it or its young. The same species in another valley may be hostile. Attack one and it defends itself, the village turns on you, and that beast remembers you.

**What you can do.** Greet (it sniffs you), feed, pat when it trusts you, sit next to it to meditate (small bonus near a spirit beast), ask its keeper about it. At high trust some let you ride or follow you for a while.

**Idle life, replacing the spin on the spot.** A friendly or resting beast picks from these, each lasting 8 to 40 s, weighted by time of day, hunger and weather:

| Action | Notes |
|---|---|
| Stand and look around | head and ears move, slow turn of the head, not the body |
| Sit | default near people |
| Lie down | after eating, at midday |
| Sleep | at night or in sun; curled or on the side; breathing; wakes on loud noise |
| Groom, scratch, stretch, yawn, shake | short one-shots between others |
| Walk to a point in its home range | 6 to 25 m away, at a walk; then stop |
| Drink, eat | at water or its food |
| Patrol | a slow loop of the village edge at dawn and dusk |
| Greet | walks to a friend who arrives, sniffs, returns |
| Play | young ones only |

Turning: the body only rotates while walking (speed above 0.2 m/s) or with a proper turn-in-place animation, at most 120° per second, and never more than one turn in place per 5 s. See bug B22 for the cause of the spin.

## 7. Taming a wild horse

Answer to Samba's question: you do not outrun it. You approach slowly, calm it, then ride out the bucking. Chasing only works for a much stronger character and gives a frightened horse.

Based on Red Dead Redemption 2 ([guide](https://www.rdr2.org/guides/red-dead-redemption-2-horse-taming-guide/)): approach slowly, keep calming it while a calm gauge is shown, mount, then counter its bucking with the stick until it gives in. Breath of the Wild works the same way with a soothe button.

**Step by step**
1. **Notice distance.** A grazing herd notices you at 60 m in the open (less in cover, more upwind of them: they smell you).
2. **Flight distance.** Running or riding at them: they bolt at 30 m. Walking upright: at 15 m. Walking slowly (stick half tilted, under 1.5 m/s) or crouch-walking from the front or side: you can get to touch. Never from directly behind: it kicks (10% health).
3. **Calm gauge.** Inside 15 m a small gauge appears beside the horse's bar. It drains as you get closer and when you move fast. Press **Calm** (keyboard `E` hold, gamepad `X` hold) to speak softly; the gauge refills. When the horse pins its ears and stamps, stop and wait. Offering food (apple, carrot, sweetgrass, sugar root) adds a third of the gauge and lowers how fast it drains. If the gauge empties, it bolts 80 to 150 m and will not let you near for 2 minutes.
4. **Touch.** At 1.5 m with the gauge above half: pat its neck (hold). After 3 s the "Mount" prompt appears.
5. **Breaking.** It bucks and runs for 12 to 25 s (longer for stronger horses). Push the stick against the way it throws you (left when it throws right, back when it lunges forward); on keyboard A, D and S. A balance ring shows how close you are to falling. If you are thrown you take 5 to 15% damage and it runs 60 m; you may try again and each try is 20% shorter.
6. **Tamed.** It calms, you can name it, and bonding starts at level 1.

**What decides whether you can.**
- Riding skill and level versus the horse's grade: common wild horse from level 5; fine breeds from level 15; spirit horses need a realm and often an offering or a deed. Higher skill makes the calm gauge drain slower and the breaking shorter.
- Beastkin and elves get a calm bonus; a character who smells of blood or predators (just hunted, wolf blood) gets a penalty.

**Other honest ways.** Buy a trained horse at a stable (easiest). Earn one from a mission. Raise a foal. At high level you can run a horse down or pin it by strength, but it starts afraid (bond 0, bucks you off at random for a day).

**Bond levels 1 to 4** by riding, feeding, brushing and patting: 1 it tolerates you; 2 comes when you whistle within 60 m, bucks less when afraid; 3 whistle 150 m, stays calm near predators and in fights; 4 comes from far, will not flee, lies down on command, follows without a lead. Neglect, hunger and beatings lower the bond.

The same approach-and-calm system, with other numbers, is the base for taming other animals later (dogs, hawks, wolf pups, riding beasts).

## 8. Hunting must work

- **You can hit them.** Every animal has hurtbox colliders on body, head and legs on the `Hurtbox` layer, and a solid body collider so you cannot run through it (bug B16).
- **Death.** On death: AI, NavMeshAgent and animator-driven movement stop at once; a death animation or ragdoll plays; the body then lies still (bug B17).
- **Harvest.** Interact with a carcass to skin and butcher (4 s with a knife, 10 s without, bare hands give torn pelt). Yields by body size: meat, pelt, bones, sinew, and a core for spirit beasts. Then the food loop of `game-hunt-camp-cook`.
- **XP.** Every kill pays by the rules in `04-energy-and-xp.md`.

## 9. Build notes

- `WildlifeDirector` owns spawning for all three tiers from the ecosystem abundances, per loaded chunk, with fixed seeds per chunk and day so a herd you left is still there when you turn back.
- Small life uses pooled instanced meshes with baked vertex animation; budget 1 ms.
- Common and great animals use the existing AI with the idle table above and the decision ladder; AI ticks at 5 Hz beyond 60 m.
- Hunt events are chosen from existing nearby animals, never spawned in view.

## 10. Tests

1. Stand in a forest at dawn: count at least 6 visible birds in a minute; walk toward a song and find the singer.
2. Walk 5 minutes across grassland: see rabbits, a deer herd, a hawk; a fox within 10 minutes.
3. Wait near a river at dusk: animals come to drink.
4. Within 10 minutes of wild travel, witness one hunt; return to the carcass 2 minutes later and find crows.
5. Stand near the village guardian beast for 3 minutes: it sits, looks around, lies down or walks a little; it never spins.
6. Walk slowly to a wild horse, calm it, mount, stay on: it is yours. Run at one: it bolts at about 30 m.
7. Punch a rabbit and a deer: the hits land, they die, you can butcher them and XP appears.
