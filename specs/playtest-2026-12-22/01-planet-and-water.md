# 01 · The planet: solid layers, round world, sea, beaches, rivers, mountains

Source: Samba's playtest of 2026-12-22 ("the planet is empty, just a thin layer", "no sea, no beach, no rivers, everything flat", "the world has boundaries", "I fall out of the planet", "beastkin loads the old world") plus the planet physics notes Samba attached. Builds on `game-geography`, `game-mountains` and `game-dynamic-world` in project memory. Those stay valid except where this file says otherwise.

Reference games: Kerbal Space Program (a Unity game with whole round planets, floating origin and a quadtree sphere), Outer Wilds (radial "down", small solid planets), No Man's Sky (walk around a planet with no edge), Subnautica (ocean depth zones with light, pressure and creatures per zone), Valheim and Sea of Thieves (boats and crossing between lands), Zelda: Breath of the Wild (the mountain on the horizon is the mountain you climb).

## 1. Decisions

| Topic | Decision | Why |
|---|---|---|
| Shape | A real sphere. No edge, no invisible wall, no "end of map". Walk, sail or fly in one direction and you return to where you started. | Samba: "the world should not have boundaries", "do the turn of the world". |
| Radius | **1,737 km, the size of the Moon** (circumference 10,914 km). This replaces the 12,000 to 20,000 km diameter in `game-geography`. | Samba's choice (2026-12-22): big enough to feel like a world, small enough that a high-realm character can circle it. |
| Speed and the lap | Walking (5 m/s) 600 hours. Riding 150 hours. Early flight (100 m/s) 30 hours. High-realm flight (1 km/s) 3 hours. Top speed arts (10 to 20 km/s, flown above the air) 9 to 18 minutes. | Samba: "as we level up we become much faster ... a matter of minutes to do the turn of the earth with a speed skill". |
| Space | Air thins with height and ends near 100 km. Above that is space: no air, no sound, no drag, cold; only realms that no longer breathe go there. The planet is a whole globe seen from above, and other bodies in the sky are places for later. | Samba: "we can even travel through space and fly". |
| Gravity | 9.81 m/s² toward the centre everywhere on the surface. Above 12 km it weakens as `g = 9.81 × (R / (R + h))²`. | Samba's note 1.1 and 1.2. |
| One world | One planet, one save of the world, for every species. Your birthplace is picked by chance each life and can be anywhere on the first continent. Species only changes the starting relations, the skills and which people you are born among. | Samba: beastkin currently loads the old world. |
| Solid | The planet is solid to the centre. There is no hollow space under the ground. | Samba's note 2.3. |
| Old content | The old flat terrain, the backdrop mountains and the old boundary colliders are deleted, not hidden. | Samba: "remove the old version when you put the new one". |

## 2. Layers from the surface to the centre

Depths are below mean sea level. The player reaches the first four with picks, caves and dungeons. The rest need realms.

| Layer | Depth | State | What the player sees and feels | Access |
|---|---|---|---|---|
| Topsoil | 0 to 0.5 m | loose | brown earth, roots, worms; footprints; dug with hands or a hoe | anyone |
| Subsoil and clay | 0.5 to 4 m | soft | paler earth, stones, clay near rivers | spade |
| Weathered rock | 4 to 15 m | cracked solid | broken stone, groundwater seeps | pick |
| Bedrock (continental crust) | 15 m to about 20 km (up to 40 km under great mountains) | rigid solid | granite and limestone on land, dark basalt under the sea; ore veins, caves, underground rivers, the dungeon levels of `game-geography` | mines, caves, dungeons; deeper needs realms |
| Oceanic crust | 5 km thick under the seabed | rigid solid | black basalt, vents | high realm |
| Crust base | 20 km | boundary | rock glows dull red, heat shimmer, 400 °C and rising | First Star realm and above |
| Mantle | 20 to 780 km | hot solid that creeps | orange rock that slowly flows; magma pockets feed volcanoes; fire-attribute treasures | late-game realms with heat protection |
| Outer core | 780 to 1,407 km | liquid metal | a white-hot sea of iron; the planet's magnetic field (the compass needle) comes from here | near the top of the ladder |
| Inner core | 1,407 to 1,737 km (a ball 330 km in radius) | solid metal under pressure | a crystal iron heart; the world's source vein; a single end-game location | top of the ladder |

Rules:
- Temperature underground: surface temperature + 30 °C per km for the first 4 km, then rising faster. Heat damage starts where temperature passes what the body realm tolerates.
- Underground dungeon bands from `game-geography` keep their first four bands (0 to 50 m, 50 to 200 m, 200 m to 1 km, 1 to 5 km). "Magma edge" now starts at 5 km and runs to the crust base.
- Anywhere the ground is opened (a crater, a dug pit, a cliff, a cave wall, a river cut) the material must show these strata in order. Use one triplanar "strata" material that picks colour and texture from depth below the original surface, so every hole looks like real ground and never like an empty shell.
- The big map gets a "Planet" page: a turning globe with a cut-away slice that shows these layers, your position, and how deep you have ever been.

## 3. Sealing the world (do this first, on the current build)

1. **Solid core collider.** A sphere collider (or, on the current flat build, a thick box) placed 30 m under the lowest seabed. Nothing can pass it.
2. **Rescue, not death.** If any character is below the terrain surface by more than 3 m and not inside a registered cave or dungeon volume, move it to the nearest valid surface point above, with no damage and no fall counter. Falling out of the world must never cost health. Log the position to `fallthrough.log` so the hole can be fixed.
3. **Terrain holes audit.** An editor tool walks the whole surface on a 2 m grid, casts a ray down from 500 m and reports every point with no hit, or where the hit is the core collider. Zero reports is required before a build goes on the desktop.
4. **Remove invisible walls.** Delete all boundary colliders and "world edge" triggers. The place where Samba had to crouch to pass is one of them (see `09-bugs.md`, B20).
5. **Fall damage** only counts height lost between the last grounded point and a real ground hit.

## 4. Building the round world in Unity

The aim is to keep everything already built (CharacterController, NavMesh, physics, villages) working. The trick, used by Kerbal Space Program, is that the game world around the player is always nearly flat and near the origin, while the planet moves and turns under it.

**4.1 Coordinates**
- `PlanetPos`: a unit direction from the planet centre stored as three doubles, plus altitude in metres as a double. All saved positions (player, NPCs, villages, animals, items) use this.
- Local frame: normal Unity world space. The player stays within 1,000 m of (0,0,0) and local +Y is "up" at the frame anchor.
- **Rebase** when the player is more than 800 m from the origin: choose the player's ground point as the new anchor, compute the rigid transform (a small rotation plus a translation) from the old frame to the new, and apply it to every active root object in one frame. Remove and re-add NavMesh data with the same transform (`NavMesh.AddNavMeshData(data, position, rotation)`), shift particle systems and trails, and call `Physics.SyncTransforms`.
- Inside a 2 km bubble the error from treating the world as flat is tiny: at 1 km the ground has dropped 0.29 m and tilted 0.03°. So Unity gravity stays (0, −9.81, 0) and NavMeshAgents stay upright. Anything farther than 2 km is drawn, not simulated physically.
- "North" in the local frame is the direction toward the north pole projected on the ground plane. The minimap, the sun path and NPC directions all use this one function.

**4.2 Terrain**
- A cube mapped to a sphere: 6 faces, each a quadtree. A face edge covers about 2,729 km. Level 17 chunks are 20.8 m wide with a 32 × 32 grid (0.65 m per cell). Level 0 is the whole face.
- Chunk selection by distance: split while `distance < 2.5 × chunk size`. Build meshes on worker threads with the Job System and Burst. Skirts hide cracks between levels.
- Collision: MeshColliders only on level 16 and 17 chunks within 250 m of the player and of any fully simulated NPC. Everything else asks `Height(PlanetPos)` directly.
- **One height function for everything.** `Height(dir)` returns metres above sea level and is the single source for meshes, colliders, the minimap, the big map, animal placement and the distant horizon. Because the far silhouette and the near ground come from the same function, the mountain you see is the mountain you reach.
- `Height(dir)` = continent map (authored, 4,096 × 4,096 per face, about 670 m per texel, bicubic) + ridged noise for ranges + rolling noise by biome (amplitudes from `game-mountains`: plains 1 to 5 m, grassland 5 to 20 m, hills 50 to 300 m) + stamped features (river beds, lake basins, village terraces, roads, craters from the save).
- Fixed world seed, stored in the repo. The world is never re-rolled per life or per species.
- Player changes (craters, dug channels) are a sparse list of stamps saved with the world and applied on top.

**4.3 Sky and distance**
- Delete skybox mountains and backdrop meshes. Distant land is the low quadtree levels with fog and atmospheric scattering.
- The horizon is real, by `sqrt(2 × R × h)`: about 2.5 km away on flat ground at eye height (1.8 m), 59 km from a 1 km hilltop, 144 km from a 6 km peak. A 3 km mountain shows above the horizon from 100 km away. This replaces the Earth formula in `game-mountains` (new short form: 1.86 × sqrt(height in metres) km).
- Sun, seasons and day length follow latitude: the planet turns once per game day on an axis tilted 23°.

**4.4 Performance budget (RTX 2060)**
- **Fast travel in the air and in space.** Above 2 km altitude or 150 m/s, only low quadtree levels are built and ground life is not simulated. Above 30 km the planet is drawn as the globe with clouds. This is what makes a lap in minutes possible without loading the whole surface. Slowing down and descending brings detail back in over a few seconds.
- At most 220 terrain chunks drawn, 2 ms per frame for chunk building, one water mesh for the sea, river ribbons only within 3 km.

## 5. The sea

**5.1 Surface.** Sea level is altitude 0. One ocean surface mesh follows the camera, curved to the sphere, with waves from summed Gerstner waves or an FFT (reference: Sea of Thieves, and Unity's HDRP water system if the project is on HDRP). Wave height by weather: calm 0.2 m, breeze 0.6 m, storm 3 m. Tide ±0.6 m on a 12.4 game-hour cycle.

**5.2 Depth zones.** These are the five layers in Samba's picture, with the deep ones shortened to fit our planet.

| Zone | Depth | Light | Water temp (temperate) | Pressure | Life |
|---|---|---|---|---|---|
| Sunlit | 0 to 200 m | full, fading blue-green | 12 to 24 °C | 1 to 21 atm | fish shoals, turtles, dolphins, sharks, kelp, coral in warm seas |
| Twilight | 200 to 1,000 m | dim blue, no plants | 10 down to 5 °C (the thermocline) | to 101 atm | squid, swordfish, lantern fish, low sea beasts |
| Midnight | 1,000 to 2,500 m | none; only glowing creatures | 4 °C | to 251 atm | anglerfish, giant squid, deep sea beasts |
| Abyss | 2,500 to 4,000 m | none | 2 to 3 °C | to 401 atm | pale blind creatures, vents with fire-water herbs, sea kings |
| Trench | 4,000 to 6,000 m (only in trenches) | none | 1 to 2 °C | to 601 atm | ancient beasts, sunken ruins |

Rules:
- Light: underwater fog colour and density come from depth. Visibility 40 m at the surface, 15 m at 200 m, 5 m below 1,000 m without a light.
- Pressure: +1 atm per 10 m. Each character has a safe depth; below it they take crush damage of 2% max health per second for each 10% they exceed it.
- Safe depth and breath by level:

| Level | Safe depth | Breath |
|---|---|---|
| 1 to 9 | 10 m | 45 s |
| 10 to 19 | 40 m | 90 s |
| 20 to 29 | 100 m | 3 min |
| 30 to 49 | 200 m (all of the sunlit zone) | 6 min |
| 50 to 69 | 1,000 m | 20 min |
| 70 to 89 | 4,000 m | 1 h (Qi circulation) |
| 90+ | no limit | no need to breathe |

- Buoyancy: `upward force = fluid density × displaced volume × g`. Densities: air 1.29, fresh water 997, sea water 1,027, body 985 kg/m³. A relaxed body floats with the head at the surface; heavy armour and carried ore sink you; a hull floats while its average density is under water's. Sea water carries you slightly higher than fresh water.
- Salt water cannot be drunk (thirst gets worse). It freezes at −2 °C, so polar seas have ice.
- Cold: water below 10 °C drains warmth unless the body realm or clothing protects.
- Currents: a slow drift map on the ocean (0.2 to 1.5 m/s). Warm currents warm their coasts, cold ones bring fog (already in `game-geography`).

**5.3 Sea floor.** Continental shelf (0 to 150 m deep, 5 to 30 km wide) then a slope down to the plain, with ridges, seamounts (some reach the surface as islands) and trenches at some coasts.

## 6. Beaches and coasts

A beach is required wherever land meets sea and the land slope is under 8°. No more grass running straight into water, and no cliff of nothing.

Profile, walking from land to sea:
1. Dune or backshore: 20 to 60 m, dune grass, driftwood, fishing huts.
2. Dry sand: 15 to 40 m, soft (move speed −10%, footprints last 2 minutes).
3. Wet sand, between low and high tide: 10 to 20 m, firm and darker, shells, crabs.
4. Shallows: you wade for 20 to 60 m until the water is 1.2 m deep, then swim.
5. The shelf drops away gently.

Other coast types by slope: 8° to 25° pebble or rocky shore; over 25° cliffs with sea stacks and small coves. River mouths build deltas and sandbars. Warm seas add reefs and lagoons, cold seas add shingle and ice.

Build: the terrain shader paints sand where altitude is between −3 m and +4 m and slope is under 12°. The height function flattens the coastal band into this profile. Waves break as foam on the wet sand line.

Rivers and lakes are different, as Samba's note 3.9 says: banks are soil, reeds, roots or rock. Sand only appears on the inside of wide slow bends, on islands in the river, and at the mouth.

## 7. Rivers and lakes

**7.1 Generation (baked once in the editor, saved in the repo)**
1. Sample `Height` on an 8,192 × 8,192 grid per cube face (about 330 m per cell), processed in tiles, land faces only.
2. Rain map from the climate bands, with mountains catching more rain on the windward side and a dry rain shadow behind.
3. Fill pits with the priority-flood method. Each filled pit above 0.3 km² becomes a lake.
4. Flow direction to the lowest neighbour, then flow accumulation (how much rain area drains through each cell).
5. Every cell with more than 6 km² of upstream area is a river cell. Trace cells into polylines from source to mouth, smooth them into splines, and add meanders on slopes under 0.5%.
6. Force every river bed to go downhill the whole way to a lake or the sea.
7. Save as `rivers.bin`: for each river a name, and points with position, width, depth, bed height and flow speed.

**7.2 Sizes** (A = upstream area in km²)
- Width `w = 1.5 + 1.1 × sqrt(A)` metres, capped at 300 m. Depth `d = 0.25 + 0.13 × sqrt(A)`, capped at 12 m.
- Speed from slope: plains 0.3 to 0.8 m/s, hills 1 to 2 m/s, mountain torrents 2 to 4 m/s with white water.
- Sources are visible: a spring in rocks, a snowfield or glacier edge, a marsh, or a lake outlet.
- A waterfall wherever the bed drops more than 4 m in 10 m, with a plunge pool and mist.
- Fords where depth is under 0.8 m. Bridges where a road crosses and the river is under 40 m wide. Ferries above that.

**7.3 Guarantees** (tested by an editor tool)
- In every biome except desert and polar ice, from any land point there is a stream within 1.5 km and a named river within 8 km.
- Every village and town sits within 400 m of fresh water (river, lake or a well that reaches groundwater).
- Every river reaches the sea or a lake. None stops in the open, none flows uphill.

**7.4 At runtime**
- The height function carves the bed: a channel as wide as `w`, as deep as `d`, with banks rising 0.5 to 2 m and a floodplain.
- Water is a ribbon mesh along the spline with a flow map for the moving surface; foam at rocks and falls. Swimmers and boats are pushed by the current. Rain raises the level, drought lowers it, cold freezes slow stretches.
- At the mouth, fresh water spreads over the sea in a paler plume.
- Lakes are flat surfaces at their fill level. Dug channels connect as in `game-dynamic-world`.
- Rivers pull life: animals come to drink at dawn and dusk (see `06-wildlife.md`), reeds, willows, fish, herons, and mills in villages.

## 8. Mountains and hills

Everything in `game-mountains` stands. What this spec adds:
- Ranges are placed in the continent map as spines, with foothills starting 5 to 15 km out, so the climb begins long before the peak.
- Heights on this planet: hills 50 to 300 m, mountains 1 to 3 km, great peaks 3 to 6 km, spirit mountains 9 to 15 km, above the clouds.
- No backdrops (section 4.3). An editor test walks a straight line from each village toward the highest visible peak and checks that the ground rises and the peak is reached.
- Flatness test: no 200 m square of wild land may have less than 1 m of height range, except lake beds, paddies and salt flats.

## 9. Crossing the sea and going around the world

| Way | Who | Notes |
|---|---|---|
| River ferry, lake boat | anyone | pay a ferryman or row |
| Coastal fishing boat | level 10+ | stays within 3 km of shore; fishermen refuse to go farther |
| Ocean ship to another continent | **level 50+** (Samba's rule) | captains at ports refuse weaker passengers: "the deep sea kills the weak". Voyages take 2 to 6 game days. Stay on deck for events (storms, sea beasts, pirates) or sleep in the cabin to skip. |
| Own ship | level 50+ and a shipwright | free route; needs crew or a formation core |
| Sea beast mount, flying beast | by taming tier | |
| Flight | Open Sky realm and above | this is how you "do the turn of the world": hours at first, minutes with a top speed art |
| Leaving the planet | edge of space at High Heaven, open space at First Star | fly up past 100 km into space; the way to the moon and other bodies later |

Travelling the full circle and returning to your start earns the title "Worldwalker". There is no wall at any point; what stops a weak character at sea is distance, hunger, storms and sea beasts.

## 10. Build order and tests

1. Section 3 on the current build (seal, rescue, remove walls). Half a day.
2. Planet core: `PlanetPos`, rebase, quadtree terrain with the height function, core collider. Walk 10 km in a line with no seam, hole or jitter.
3. Move the human kingdom onto the planet: one world scene for all species. Start as each species and see the same world.
4. Sea surface, coast profile and beaches. Walk from a village to the sea and into the water.
5. River bake, carved beds, ribbons, lakes, waterfalls. Run the guarantee tool.
6. Mountains pass: straight-line walk test, flatness test.
7. Depth zones, pressure, buoyancy.
8. Ports and boats, the level 50 gate.
9. Strata material, Planet page on the map, deep layers.

Acceptance, in Samba's words:
- "I ran and found a river." A stream within 1.5 km of every birthplace.
- "I walked to the mountain and it was there."
- "There is a beach before the sea."
- "I can't fall out, and if something goes wrong I lose no health."
- "Nothing blocks me at the edge, because there is no edge."
- "Any species starts in the same world."
