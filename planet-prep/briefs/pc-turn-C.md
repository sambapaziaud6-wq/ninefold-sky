# PC brief C: fixes after the first nature build (file changes only)

Written in the cloud after the read-only cause report (parts a to h). Cloud branch
`claude/project-thread-bwkb2y`, head named in the instructions that point here.

**Rules for this step**: file edits and git on branch `planet-next` in `wt-planet` only. No Unity, no test
game, no compile, no browser, no heavy script: the PC is with another thread's tests. Commit each part
on its own. Report what was changed, what could not be done, and anything in this brief that does not
fit the game's code. The build, the tour and the speed test come in a later turn.

## 1. Take the newer commits of merge-planet (git only)

`7d884e9` (ancient trees), `5921c12` (dead-tree test), `b3190ab` (TerrainBaker loads the real ways before
baking), `50f543a` (EdgeNet under the ground), `67320a5` (fair speed test), `e6cb4ba` (clear weather in
the speed step, `-perfswitches`, people dropped beyond 250 m). Merge the branch as it stands now rather
than picking. Resolve conflicts in the files of this thread; where a conflict is in another thread's file,
keep theirs and say so.

## 2. Core

Copy `planet-prep/Core/*` over the game's copy and set `CoreStamp` to the cloud head. What changed since
`1e194c4`-plus-patches (the copy the PC has): `GroundWeather.Look` / `LookOf`, `Continent.WarmthAt`,
smaller puddles (`PuddleFill` is now the share of ground under water), `CaveMesh.Openings`,
`Continent.Freeboard(depth, surface)`, and the bank shape at river mouths. River curves are untouched
(`RiverNet.Sample` is bit-identical), so no re-bake of the world data.

**Heights changed**, so anything cached from the tiles' height function must be made again at the next
build (the far land, `Ways.bytes`, and whatever else is stored): (a) beside rivers whose water lies under
about 6 m of altitude the banks are lower, by up to 3 m; (b) within one bank's width of a stream that lies
at the level of the sea or of its lake, by centimetres. Nothing changes round Willowmere's green.

## 3. Repaint only what changed (the 5 to 15 ms spikes)

`SnowAndRain.cs` from the cloud now fires `Repaint` only when `Weather.Look` moved. Take that change into
the wired file. In `LandTiles`:

- when a tile is built, keep `coldest` and `warmest`: the least and greatest `world.WarmthAt(z, sample)` over
  its corners, its middle and the middles of its sides (9 points);
- when a tile is painted, keep `painted = weather.LookOf(coldest, warmest)`;
- on `Repaint`, queue only tiles whose `weather.LookOf(coldest, warmest) > painted`, nearest first, one a
  frame as now. `RepaintSoon` must no longer queue every loaded tile.

The valley terrain's paint follows the same rule (one range for each strip it is painted in, or one for
the whole valley: it spans little height). The far land the same if it is repainted at all.

## 4. Puddles

- `NinefoldPuddle.shader` and `PuddleField.cs` from the cloud (clear water, `_Centre` / `_Far` fade, patches
  keep their mesh while their water has not changed, dips of the drawn ground, `DipWeight`).
- Wire `PuddleField.Trodden` (called from worker threads; must not touch Unity objects): 1 on roads, lanes
  and yards of earth or stone, 0 on open ground, from the same data the terrain's road paint and the land
  tiles' ways use. If that data cannot be read off the main thread, copy what is needed into plain arrays
  when it is loaded.
- The tour must set the ground's water back before each part that needs dry or freshly wet ground
  (`SnowAndRain.Instance.Weather.SettleTo(...)`), or the last part's rain still stands.

## 5. Caves

- `CaveStreamer.cs` and `CaveMesher.cs` / `Caves.cs` from the cloud: a black cap closes a tunnel where the
  next block is not loaded (`Openings`). Add `Unlit/Color` to Always Included Shaders.
- A cave fog as the report suggested: while `CaveStreamer.Darkness > 0`, fog colour to black and density
  up so that nothing is seen beyond 50 to 60 m, blended by `Darkness`; the outside fog comes back as the
  player walks out. Keep it in the planet thread's own code, not in the PostFX of another thread.

## 6. Measuring

- `PlanetPerf`: add timings for `SnowAndRain.Update`, `LandTiles` repaint, `PuddleField` (main thread part),
  `CaveStreamer.Update`, `Wetness.LateUpdate` (all bodies together), and switches for the speed test:
  "planet weather off" (no SnowAndRain look, no flakes, no repaint, no puddles), "caves off", "one water
  off" (the old water shader). Put them behind the bug thread's `-perfswitches` if that fits its code.
- `Wetness`: write the property blocks only when a value moved by more than 0.01 or the renderer list
  changed; a dry body in dry weather writes nothing.

## 7. Tour parts to add (code only now)

Pin `life.dayTime = 11` before every picture. Each part writes its lines to the report as it goes.

1. **Swimming**: in Mistveil Lake and in Lake Aldermere where the water is over 2 m deep, swim 10 s, walk
   out, log `DripsPerSecond`, `Line`, `Mean`, `Word` at 1, 10, 40 and 120 s, pictures at 1 and 40 s.
2. **Wet cloth**: light trousers (0.8, 0.75, 0.65); mean brightness of the shin in the picture before the
   water and 5 s after; log `_NfWetSoakA` of the trouser renderer. Wanted: at least 25% darker.
3. **Snow from bare ground**: `Weather.SettleTo(15)`, then frost and snowfall; pictures at 0, 10, 30 and 120
   game minutes from one fixed camera, with the count of tiles repainted between them.
4. **Rain on a lane and on a meadow**: dry ground, then 2 game hours of rain; pictures of a Willowmere lane
   and of open meadow at 0, 30 and 120 game minutes, then after 6 dry game hours; log the count of puddle
   patches with a mesh and how many were rebuilt.
5. **River mouth**: the Greywater's mouth near (-49072, -57854): pictures along the north bank and at the
   corner where the bank meets the beach; and one of a tidal bank about (-26868, -41503).
6. **Junction** without tree crowns in the way (camera over the water), **cave tunnel** looking into the
   dark from 20 m inside and back out towards the mouth.

## 8. Speed test (later turn)

Three runs each in Clear weather, same place and settings as the installed game's numbers: all on; planet
weather off; caves off; one water off. Report medians and the PlanetPerf timings.
