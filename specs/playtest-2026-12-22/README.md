# Playtest of 2026-12-22 · design specs for the PC game

These files turn Samba's playtest message of 2026-12-22 into designs the PC build can follow directly. They were written while Samba's PC was offline, so nothing in the Unity project has been changed yet.

Each design names the well-known games it copies from, gives numbers, says how to build it in Unity, and ends with tests written the way Samba would check them. Every name is our own, including the 15 realm names Samba chose on 2026-12-22 (listed in `13-power-system.md`).

| File | Covers |
|---|---|
| [01-planet-and-water.md](01-planet-and-water.md) | A solid planet with real layers, a round world with no edge, never falling out, the sea and its depth zones, beaches, rivers from mountain to sea, real mountains, boats and crossing to other continents |
| [02-level-perception.md](02-level-perception.md) | The colour bar above heads, when you see an exact level, soul power, Divine Sense, hiding your strength |
| [03-minimap-compass-online.md](03-minimap-compass-online.md) | The round minimap that turns with you, the compass, the online/offline light |
| [04-energy-and-xp.md](04-energy-and-xp.md) | Energy that basic punches do not drain and that refills fast, XP from kills by level gap |
| [05-news-through-people.md](05-news-through-people.md) | News you only learn from someone or something in the world, NPCs who walk up to tell you |
| [06-wildlife.md](06-wildlife.md) | Birds and common animals you can see, hunts you can watch, which animals attack, friendly strong beasts, taming a horse, hunting that works |
| [07-lands-and-villages.md](07-lands-and-villages.md) | Lands for each people including demon cities, villages that differ, signs on shrines and shops, surfaces that behave |
| [08-combat-and-movement.md](08-combat-and-movement.md) | Footwork with no sliding, kicks, punching down, hits that damage trees and ground, aiming, crouch, prone and climbing |
| [09-bugs.md](09-bugs.md) | All 30 reported bugs plus 8 found in the screenshots (B31 to B38), with likely cause, fix and test, and which screenshot shows which bug |
| [10-how-people-grow.md](10-how-people-grow.md) | What each realm unlocks, how people get stronger, why the strong leave for bigger worlds, the shape of a story chapter |
| [11-fights-by-realm.md](11-fights-by-realm.md) | How fights look, the arts, their numbers and the damage to the world for the first six realms (draft for Samba to correct) |
| [12-skills-to-level-60.md](12-skills-to-level-60.md) | How many skills exist at each level, how rare the great ones are, skill levels, cultivation methods and their limits, the first 30 to build |
| [13-power-system.md](13-power-system.md) | **The reference for power**: Qi, realms, elements, grades, bodies and peoples, each rule marked with where it comes from |
| [14-places-laws-and-sects.md](14-places-laws-and-sects.md) | The first continent: 12 lands, the law that decides who may enter each one, 58 named cities, towns and villages, 20 wild places and 19 sects |

## Suggested order for the PC build

**Focus (Samba, 2026-12-22): levels 1 to 60 first.** Anything above level 60 stays planned and is not built yet.

This follows Samba's rule of 2026-12-20: basics and mechanics before looks.

1. **Unblock play** (group A in `09-bugs.md`): movement after the map, sealing the world with no health loss, one world for all species, hitting animals, death and skinning, XP, energy.
2. **Controls and voice** (group B): controller in skill and bag panels, interrupting NPCs, "bye", voice distance, the rope skill replaced.
3. **See and know**: the level bar (`02`), the minimap and compass, the online light (`03`).
4. **Fighting and poses** (`08`).
5. **The planet** (`01`): this is the largest job. Its own steps are listed in section 10 of that file.
6. **Life on it**: wildlife (`06`), news through people (`05`).
7. **Lands and villages** (`07`), once the planet's surface exists to put them on.

## Decisions made here that Samba may want to change

- The planet is the size of the Moon, radius 1,737 km (a full lap is about 10,900 km), as Samba chose on 2026-12-22. A lap takes hundreds of hours on foot and minutes with a top speed art; space above 100 km is reachable at high realms.
- Weaker or equal targets show their exact level unless their soul blocks you; stronger targets show only a colour from amber to dark red unless your soul beats theirs. Someone hiding their strength shows a false weak reading instead of "???".
- People and beasts are not drawn on the minimap unless you revealed, track or own them.
- The rope skill is replaced by Filled Fist (energy inside the body), then Qi Palm one realm later (energy leaves the body).
- Ocean ships take passengers from level 50, as Samba said.

## What was looked at

- Samba's four pictures (cut-away Earth models and an ocean depth model with five zones) shaped the layer and sea tables in `01`.
- Samba's video could not be watched or heard here. Twelve still frames were taken from it: they show a TikTok clip of another game (a small furry character in forests, on a rope bridge, by a lake and diving underwater, with a compass strip at the top). Only those stills were seen.
- The ideas about cultivation come from Samba's notes, general knowledge of the genre, and the sources marked in `10-how-people-grow.md` and `13-power-system.md`.
- The Unity code in this repository is the first prototype, not the current PC build, so bug causes in `09-bugs.md` are the most likely ones and each has a "confirm" step.
