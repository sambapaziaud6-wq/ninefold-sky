# 07 · Lands for every people, villages that differ, signs on doors

Source: Samba, 2026-12-22: "cities and kingdoms are all on one side of the continent; there should be houses on the far end too ... demons have cities too ... see how the lands are divided for beast folk, demons and all that" (shortened); "what is this supposed to be, an elf village? Three houses, and outside the village"; "there is always the granny in every village, every village looks the same; remove the old villages"; "I don't know where the shrines are, there should be a post in front of the door saying shrine; the smith and others too"; "anything that has a surface, see whether it is solid or flexible and do it properly".

Builds on `game-lore` (land names), `game-geography` (scales, politics), `game-races-sects`, `game-world-assets` (village anatomy), `game-construction` and `game-beastkin-anatomy` (demon types).

References: The Witcher 3 and Kingdom Come: Deliverance for villages that each have their own trade and shape; Ghost of Tsushima for shrines marked by gates and banners; Skyrim for hanging shop signs with an icon per trade; Red Dead Redemption 2 for surfaces that react (mud, snow, cloth).

## 1. How peoples divide the land (general pattern, our own names)

From Samba's notes and what is common in cultivation stories:
- Each people holds its own homeland with its own rulers and cities. Humans hold the most land, split among many powers. Demons have a full society of their own, with a ruler, great lords under him and real cities. The monster (beast) race holds wild country ruled by its strongest bloodlines.
- Between homelands lie borderlands: forts, old battlefields, smugglers' towns, and places where the peoples trade.
- Large stretches are owned by no people at all: ancient wilds ruled by beast kings, where even strong cultivators travel carefully.
- The rarest peoples (dragons, phoenixes) keep to a sealed island and are almost never seen.
- The bigger world is split into great territories, each under a few supreme experts, so vast that crossing one is a life's journey.

## 2. Our home continent

The first continent is about 400 km across. Working name **the Hearthland** (keep whatever name the PC build already uses). The mountain spine runs north to south through the middle. The full list of lands, laws, towns, villages, wild places and sects is in `14-places-laws-and-sects.md`; where the two differ, `14` wins. Main lands:

| Land | People | Where | Country | Size and settlements |
|---|---|---|---|---|
| Varendell | humans | west and centre-west, both banks of the great river down to the western sea | temperate plains, farmland, river valleys | the largest: capital, 4+ cities, 20+ villages, many hamlets; several duchies under one crown; the most sects |
| Halvern | humans | cold northern hills, below the Wild Reaches | stone, pine and snow | small: a stone capital, a wall fort, villages |
| The Tidemark League | humans | south-west coast | harbours, cliffs, beaches | free ports with no king |
| The Reedlands | outcasts of every people | southern river marshes | reeds, channels, stilt houses | an outlaw town, hamlets, hideouts |
| Silverleaf | elves | north-west old forest | giant trees, mist, lakes | small: one tree-city kingdom and 2 villages (as agreed) |
| Ironhold | dwarves | inside the central spine | halls under the mountains, gates on high passes, mines | one kingdom: a mountain capital and 4 hold-towns joined by tunnels |
| Accord | all peoples | the main pass through the spine, where the roads meet | walled free city, a council with one seat per people | one great city and its waystations |
| Ashmane Steppe | beastkin | east of the spine | grassland, savanna, river woods, mesas | Dragon King's seat, 4+ clan-cities by bloodline (tiger, wolf, ox, serpent and others), 20+ villages and moving camps |
| The Scarred March | nobody; contested | a band 20 to 30 km wide between Ashmane, Varendell's south-east and the Wastes | old battlefields, forts of three peoples, ruins, graves | forts, smugglers' town, hermits, bandits; the war frontier |
| Ember Wastes | demons | the whole far east and south-east end of the continent to the eastern sea | black lava fields, ash plains, hot springs, red-rock canyons, fertile volcanic valleys | a full kingdom: capital, 5+ cities, 25+ villages; see section 3 |
| The Wild Reaches | no people | the far north beyond Silverleaf, the high spine, the deep southern jungle | ancient forest, tundra, peaks | beast kings and monster peoples (goblin, orc, ogre camps); a few hermit huts, hunters' lodges and lost ruins |
| Dragon Isle | dragons | a sealed island 30 km off the north-east coast | cliffs in permanent cloud | about 16 dragons (from `game-races-sects`); a barrier turns ships away; entry is a story event |

**No empty quarter.** Samba's complaint was that the far end of the continent had nothing. Rule, checked by an editor tool: every 5 km × 5 km square of land that can be lived on holds at least one sign of people or monsters: a hamlet, a camp, a waystation, a shrine, a mine, a tower, a ruin, a hermit. Total settlements follow population: humans most, then beastkin, then elves and dwarves, and demons about as many as all the others together (Samba's earlier rule), which is why the demon lands are large and why a second, larger demon homeland lies across the eastern sea.

**Other continents** (reached by ship from level 50, see `01-planet-and-water.md`): the demon homeland to the east; a frozen northern land; a southern jungle continent of beast kings and beastkin bloodlines; an island chain of sea peoples and pirates. They are outlined only; the Hearthland is built first.

## 3. Demon lands

Demons are a thinking people with their own order, not monsters in a wasteland.

- **Rule.** A Demon Sovereign in the capital; under him great lords, each holding a city and its valley; clans by demon type (the types in `game-beastkin-anatomy`). Rank follows strength openly: a lord can be challenged.
- **Capital** built into a volcanic caldera: terraces of black basalt and dark timber, red lacquer, bronze, banners, a fortress above a lava lake. Matte stone, no shine.
- **Cities** at hot-spring valleys, obsidian quarries, a harbour on the eastern sea, a canyon market, a fortress town facing the Scarred March. Each has districts, markets, an arena, forges, temples to their own ancestors, inns, a guild of their own kind.
- **Villages** in fertile ash valleys: terraced fields of dark grain and fire-pepper, herds of horned cattle, mushroom caves, sulphur and ore mines, fishing villages on the black-sand coast.
- **Daily life** as full as anywhere: farmers, smiths, children, taverns, storytellers, guards, laws on a rules board at every gate.
- **Relations.** Hostile to humans and elves by default, cold trade with dwarves, shifting with beastkin clans. A human entering openly is seized or killed unless carrying a pass token, escorted by a demon patron, disguised, or strong enough that nobody dares. The relations matrix can change with events. Playing as a demon is not offered yet (the four playable peoples stay), but the land is ready for it.

## 4. Villages that are not copies

**4.1 Clean out the old.** One `WorldManifest` asset lists every settlement once. Anything in the scene that is not created from the manifest is deleted: old test villages, the three-house elf cluster outside the wall, duplicate elders. A build check fails if any object from the old generators remains.

**4.2 What makes each settlement different.** The generator picks, from the place itself:

| Choice | Options |
|---|---|
| People and style | human, elf, dwarf, beastkin clan, demon clan, mixed (Accord) |
| Climate build | from `game-geography` (hot whitewash, cold steep roofs, wet stilts, desert mud-brick, temperate timber) |
| Shape | street village along a road; round village around a square and well; riverside with jetties and a mill; hillside on terraces; walled fort-village; harbour; forest clearing; canyon or cave village; tree village |
| Main trade | rice, wheat, herding, fishing, mining, logging, herbs, pottery, weaving, horse-breeding, salt, a shrine's pilgrims, a border garrison |
| Wealth | poor, plain, comfortable, rich: changes materials, wall, size of houses |
| Landmark | one thing only this village has: an ancient tree, a stone bridge, a bell tower, a waterfall shrine, a giant's bones, a duel ground, a hot spring |
| History hook | founded by refugees, won a famous fight, cursed well, feud between two families |
| Leader | chief, council of elders, a retired soldier, a widow merchant, a young heir, a priest, a clan matriarch. Age, sex and character rolled; never the same model twice in a region |

Minimum sizes stand: 20+ houses and 4 communal buildings for a village (`game-world-assets`); a hamlet is 5 to 12 houses and is called a hamlet. All houses inside the boundary, with fields, pens and a few outlying farms outside.

**4.3 By people**
- **Elves:** homes built around and up living trunks, rope and plank walkways, curved roofs of bark and leaf, lanterns, gardens rather than fields, a moon pool or elder tree at the centre, a living hedge wall. Never square timber huts on bare ground.
- **Dwarves:** stone fronts cut into the mountain, heavy doors, halls inside, forges, a gatehouse, terraces for goats.
- **Beastkin:** by clan and country: hide and timber longhouses, round yurts on the steppe, carved totems, fighting ring, drying racks, open hearths.
- **Demons:** as in section 3.
- **Humans:** the courtyard houses and lanes already specified.

**4.4 Unique people.** NPC looks come from a seeded roll per person: age, build, face, hair, clothes by trade and wealth. A check fails if two NPCs in the same settlement share face and outfit, or if the same elder model appears in two settlements within 50 km. The recurring "granny" becomes one specific person in one village.

## 5. Signs

Everything a player may look for can be recognised from the street.

| Place | Marker |
|---|---|
| Settlement gate | name board on the gate or a stone; the rules board beside it (already agreed) |
| Street corners | wooden signposts with street or direction names ("Market", "North Gate", "Shrine") |
| Shrine and meditation spot | a gate frame or pair of stone posts on the path, a stone tablet with the shrine's name, hanging paper or cloth strips, an incense burner with a thin line of smoke by day and a lantern by night. Seen from 60 m |
| Smith | hanging iron sign with hammer and anvil, the forge glow and hammering heard from the street |
| Inn and tavern | hanging painted sign with its name and a lantern (already in `game-news`) |
| Shops | hanging board with a picture of the trade and its word: Herbs, Tailor, Butcher, Baker, General goods, Weapons, Pills |
| Guild, sect office | banner and carved plaque |
| Healer, bathhouse, stable, bank or pawn, jail, guardhouse | each its own picture board |

Rules: a picture plus one or two words in the common script; readable from 25 m; hung at 2.5 m on a bracket or set beside the door; lit by a lantern at night; styled per people (elves carve leaves, dwarves cast metal, demons use red banners). Looking at a sign within 15 m shows its name on screen. After you have seen a place, its icon appears on the minimap and big map. Villagers point with compass words when asked ("the shrine is north-east, behind the granary").

## 6. Surfaces: solid, loose, flexible, liquid

Samba's rule: anything with a surface must behave as what it is.

| Class | Examples | Behaviour |
|---|---|---|
| Rigid | stone, brick, timber, packed earth, ice | solid collision, hard footstep sound, cracks or splinters under strong hits |
| Loose | sand, snow, mud, gravel, ash, deep leaves | feet sink 2 to 15 cm, footprints stay, slower movement (sand −10%, mud −25%, deep snow −35%), dust or splash |
| Flexible | cloth awnings, banners, curtains, rope bridges, branches, reeds, tall grass, tents, nets | bends and sways with wind and touch, springs back; a rope bridge swings under your weight; branches bend before they break |
| Thin and breakable | paper windows, pottery, crates, thin planks, fences | breaks when hit hard enough, leaves pieces |
| Liquid | water, lava, oil, blood | buoyancy and flow from `01-planet-and-water.md`; wets clothes; lava burns |
| Living | skin, fur, muscle | soft collision, flinches, bleeds (already in the body specs) |

Every material in the project gets one class, a PhysicMaterial (friction, bounce), a footstep set and a hit effect. Every object placed in the world must have a collider that matches its shape (the "no walking through objects" rule). An editor report lists objects with a renderer and no collider, and materials with no class; both lists must be empty.

## 7. Tests

1. Ride east across the continent: after the pass at Accord come beastkin clan-cities, then the Scarred March forts, then demon villages and a demon city. The far coast has a harbour.
2. No 5 km square of liveable land is empty (tool report).
3. Visit five villages: five shapes, five trades, five leaders, five landmarks.
4. The elf village is inside its hedge wall, built around trees, with 20+ homes.
5. Enter any village for the first time and find the shrine and the smith by signs alone.
6. Walk on sand, mud and a rope bridge: each feels different.
