# Game-side drafts (Unity)

These files were written in the cloud against PlanetCore and a small stand-in for `UnityEngine`. They
type-check there; none has been compiled or run in Unity yet. They belong in the game project on the PC
(`wt-planet`, branch `planet-next`), which is never pushed here. Places marked `WIRE` in the code need the
game's own names. Core itself (`../Core/*.cs`) goes to `Assets/Scripts/PlanetCore/` as before.

| File | Goes to | What it does |
| --- | --- | --- |
| `CaveStreamer.cs` | `Assets/Scripts/World/` | Loads caves round the viewer as rock blocks with colliders. |
| `PuddleField.cs` | `Assets/Scripts/World/` | RETIRED (do not `Begin` it): a sheet of water over the ground. The ground draws its own puddles now, see `NfGroundWet.cginc`. |
| `NfGroundWet.cginc` | `Assets/Shaders/` | Include for every ground shader: damp dark earth, puddles in the hollows of level ground and on lanes, rain rings, ice. |
| `NinefoldCaveRock.shader` | `Assets/Shaders/` | Cave rock: daylight only as far as the mesh says, no scene fog, rock texture from three sides. |
| `SnowAndRain.cs` | `Assets/Scripts/World/` | Steps the snow pack and standing water from the game's weather; falling snow flakes. |
| `WaterLook.cs` | `Assets/Scripts/World/` | Materials of the new water shader for sea, lake, river, brook. |
| `NinefoldWater.shader` | `Assets/Shaders/` | See-through water: refraction, colour by depth, sky mirror, foam line. |
| `NinefoldPuddle.shader` | `Assets/Shaders/` | Thin sheet for puddles: dark wet ground, sky mirror, rain rings, ice. |

Shaders found only by `Shader.Find` are stripped from a build: add both to *Always Included Shaders*
(Project Settings, Graphics) or reference them from a material in `Resources`.

## Caves

**Light.** Give `CaveStreamer.Begin` a material of `Ninefold/CaveRock` with one of the game's tiling rock
textures (shared with the land, 2048 px or less). `CaveStreamer` writes `CaveMesh.Daylight` into the
meshes' vertex colour (alpha): 1 at a mouth and in its cutting, 0 from 30 m beyond the last roofless
stretch. The shader gives the sun, the sky's light and the sky's reflection only that share, takes no
scene fog, and leaves lamps and fires (added lights) alone. With plain Standard the far end of a tunnel
was a pale disc: far rock in the haze's colour. The black caps on open ends stay.

1. **Start.** After the world is loaded (where `PlanetWorld` creates `LandTiles`):
   `CaveStreamer.Begin(world, landMeshAltitude, -60, viewer, rockMaterial, groundLayer, landX0, landZ0)`.
   `landX0, landZ0` say where the tiles' squares start: the tiles' origin less whole squares. With tiles
   from (-1200, -400) that is `0` and `3.125` (-400 = -43 x 9.375 + 3.125). Square `(q, r)` then runs from
   `(landX0 + q * 9.375, landZ0 + r * 9.375)`, which is exactly one tile cell, so a cell is left out when
   `OpensLand(q, r)` is true for ITS square and no other.
   - `landMeshAltitude(x, z)` must be the altitude of the land tile's own surface: straight between the
     tile's corners at `LandTiles.Spacing`, split along the same diagonal the tile's triangles use. In
     Core's tests that is the diagonal from corner (i, k) to (i + 1, k + 1) with `u >= v` choosing the
     triangle through (i + 1, k); check it against the tile's index order and mirror the function if the
     tile uses the other diagonal. It is called from worker threads.
   - `groundLayer`: the layer of the land tiles, so that the player's ground checks see the rock.
   - `CaveStreamer.Square` must equal `LandTiles.Spacing` (9.375). Index a cell as `q = round((cellX - landX0) / 9.375)`,
     likewise `r`; never `floor(x / 9.375)` of a world position.
2. **Leave the opened squares out of the land.** When a land tile builds its mesh and its collider, skip
   both triangles of every square (qx, qz) for which `CaveStreamer.OpensLand(qx, qz)` is true (the square
   from `(qx, qz) * Spacing` to the next corner). The streamer must exist before the first tile is built,
   or tiles built earlier must be rebuilt. The far land and the low-detail rings keep their squares.
3. **Nothing else on an opened square**: no trees, rocks, grass, paths or animals spawned there
   (`CaveStreamer.OpensLand`), and nothing snapped to `PlanetWorld.GroundY` while its body is inside a
   cave (`CaveStreamer.Inside(position)`, or `CaveStreamer.ViewerInside` for the player). The ground
   rescue (`SafeGround`, the bug thread's) must not lift a player for whom `Inside` is true.
4. **Light.** `CaveStreamer.Darkness` runs from 0 in daylight to 1 some 30 m in from the nearest mouth.
   Multiply the ambient light, the reflection intensity and the fog's brightness by `1 - 0.97 * Darkness`
   where the game sets them (not in a second script fighting the first). The cave blocks cast shadows
   from both sides, so the sun stays out. Give the player a light inside (a warm point light, range about
   14 m, on while `Darkness > 0.3`) until torches and lanterns exist as things to carry.
   **Open ends.** A passage runs on past the blocks that are drawn (80 m). `CaveMesh.Openings` says where it
   crosses a block's faces, and `CaveStreamer` hangs an unlit black sheet with a collider on such a face
   until the next block is settled, so the eye meets darkness and not the sky. "Unlit/Color" must be in
   the build's Always Included Shaders.
5. **Moves.** `CaveStretch.Crawl` passages are 1.15 m high (crouch and prone exist); `Pitch` and `Shaft`
   need the climbing moves on rock (the wall climb takes any collider). A fall down a shaft is a fall.
6. **Test** (a Unity turn): go to the mouth at (-1733, -2516), altitude 74 (game Y 14); wait for
   `CaveStreamer.Instance.ReadyAround(position, 40)`; walk in 60 m along the first nodes of
   `Caves.InCell(-2, -2)[0]`; report frame time at the mouth and inside, blocks built and seconds taken,
   whether the player stayed on the floor, and take pictures from outside, at the arch, and in the first hall.

The unity terrain round Willowmere holds no cave (`CaveNet.NoCaves` keeps the home valley solid); check
that the terrain's square lies inside that box with 40 m to spare, and widen the box before the first
query if not.

## Snow that falls and rain that stands

Core has the rules (`GroundWeather`, README section of that name). `SnowAndRain.cs` is the driver's draft:
it steps the ground's weather from four functions the game gives it (clock, temperature at the green, water
falling, sun), works out what falls at the viewer (`SnowShareHere`, `RainStrength`, `SnowStrength`), lets
snow flakes fall (a particle system made by code, above the viewer, in world space) and raises `Repaint`
when the ground should be painted again. Call `SnowAndRain.Begin(...)` after the world and save are loaded
and give `PuddleField.Begin` `() => SnowAndRain.Instance.Weather`. What it does, step by step, and what is
still to wire by hand:

1. **One `GroundWeather` for the world**, made at load: `GroundWeather.Load(bytes)` from the save, or
   new and `SettleTo(mean of the last days at home sea level)`. Saved with `Save()` (the save file is the
   bug thread's: ask it for a slot of bytes).
2. **Step it** whenever a quarter of a game hour has passed: `Step(hours, T, mm, sun)` with
   - `T`: the temperature the game's Weather gives for Willowmere's green, plus 0.39 (the green lies 60 m
     above the sea; Core counts from sea level);
   - `mm`: millimetres of water an hour now, rain or snow alike (drizzle 0.5, rain 2.5, heavy rain 8, storm 15);
   - `sun`: 0 at night, by day 1 less the cloud cover.
   After time away, step the missed hours in pieces of an hour (cap at 30 days).
3. **What falls**: at the viewer, `share = GroundWeather.SnowShare(temperature there)` (by Core's lapse
   rate from `T`, altitude and northing). Rain particles times `1 - share`, snow flakes times `share`:
   flakes fall at 1 to 2 m/s, drift with the wind, and there are many more of them than drops for the same
   water. The same storm then rains in the valley and snows on the hill. `PuddleField.Raining` = rain
   strength times `1 - share`.
4. **What lies**: everywhere the game asks `world.CoverOn(...)` for the ground's look (tiles, far land,
   the terrain's paint), ask `world.CoverUnder(x, z, sample, weather)` instead. **Repaint only what
   changed**: `Repaint` fires only when `weather.Look` has moved (snow came, went, or changed while thin
   enough to show; never for rain, never for deep snow growing deeper). With every tile keep the coldest
   and warmest `GroundWeather.Warmth(z, altitude, sunward)` of its corners and the `weather.LookOf(coldest,
   warmest)` it was painted at; on `Repaint`, queue only the tiles whose `LookOf` is now greater (tiles
   one a frame, nearest first; the terrain's paint in strips, the same way). The first version repainted
   every loaded tile every 15 seconds, snow or not: 5 to 15 ms spikes for nothing. Snow whitens the
   ground over an hour or two of snowfall, a dusting first, and goes in patches as it melts.
5. **Puddles are drawn by the ground** (`NfGroundWet.cginc`), not by a sheet over it. In the first test
   build the sheet's patches were built (8 on the lane, 14 on the meadow) and not one puddle showed:
   Unity draws a terrain only within some centimetres of its true heights, so a film 1.2 cm over the
   true ground is mostly under the drawn one. `SnowAndRain` sets `_NfGroundWet` (damp, share of open
   ground under water, share of trodden ground under water, frozen) and `_NfRain` for the viewer's
   place every look; each ground shader (the valley terrain's and the land tiles') includes the file
   and calls `NfGroundWet(...)` after its albedo, smoothness and normal are known and before snow, with
   `trodden` = the weight of its road, lane and bare-earth layers at the pixel, `holds` = 1 less the
   weight of sand, gravel and scree, `porous` by layer (earth, sand, road 1; rock 0.6; grass 0.45). The
   function's comment has the details. `SnowAndRain.WetLook = 0` switches it off for a speed test.
   Do not call `PuddleField.Begin` any more; what follows describes the retired sheet.
   `PuddleField.Begin(world, () => driver.Weather, groundAltitude, -60, viewer)`.
   `groundAltitude` is the ground the player walks on (the terrain's own height round Willowmere, the land
   tile's mesh elsewhere), safe to call from a worker thread. Set `PuddleField.Trodden` to the game's road
   and lane data (0 open ground .. 1 a lane or yard; called from workers): that is where puddles belong.
   Core keeps them small (a twentieth of a meadow at most, a quarter of a lane), the field moves them
   into the dips of the drawn ground (`DipWeight`), a patch whose water has not changed keeps its mesh,
   and the shader thins them out over the last 10 m before `Radius`. A test that wants dry ground between
   its parts must set the ground's water back (a new `SettleTo`), or the last part's rain still stands.

## Wet bodies

`Wetness.cs` and `NfWet.cginc`. The rules are Core's `BodyWetness` (README, "A wet body").

1. **Replace** the `Wetness` component inside World/WorldMagic.cs with `Wetness.cs` (same class name, same
   `Soak(who, seconds)` and `IsWet(go)`, so water magic and PhotoTour keep working). The old one restarted
   a 60 second timer every frame in water and dripped at full strength for 48 of them; its property block
   also wiped HumanBody's cloth and age blocks.
2. **Water**: in PlayerController's water step call `Wetness.InWater(gameObject, wy)` every frame `wy` is
   a number (the body is at water), with no depth test. Remove the old `Wetness.Soak(gameObject, 60f)`.
3. **The player** gets the component at start: `Wetness w = Wetness.On(player); w.Viewer = true;` and
   `w.Feet`, `w.Head` (the head bone), `w.BodyHeight` (the controller's height). Then rain wets them.
4. **Clock**: `Wetness.GameHoursPerSecond = 24f / GameData.RealSecondsPerDay`.
5. **Roofs and fires**: `Wetness.UnderARoof` and `Wetness.FireNear` from what the game knows.
6. **Shaders**: Cloth, Skin and Hair include `NfWet.cginc` and call `NfWet(worldPos, porosity, albedo,
   smoothness)`: cloth 1.0, hair 0.7, skin 0.12 (Pelt 0.8, the animal thread's file). The values arrive in
   each renderer's property block, added to HumanBody's (`GetPropertyBlock`, set, `SetPropertyBlock`).
7. **Drops**: keep the old Drips system's material and ground collision; the component lets every drop go
   itself (`Emit`), from the wet part of the body.
8. **Save** (bug thread): `Wetness.On(player).Body.Save()` and `.Load(bytes)`.
9. **Test** (a Unity turn): wade to the knees and step out (only the legs dark, a short drip from the
   legs); swim and climb out (heavy drip for some seconds, then fewer drops, none after two minutes; the
   clothes dark to the neck); stand in the sun for three real minutes (dry); the same in rain (stays wet).

## Water

**One water.** Samba, 2026-12-23: water colour comes from depth, a river must never look like a small river
inside a bigger water, and where rivers join their colours mix. So no kind of water has a colour of its own:
`NinefoldWater.shader` colours every water by PlanetCore's `WaterColour` rule (depth from the depth texture,
numbers set once by `WaterLook`), and what the water carries comes with the mesh as vertex colour:
`WaterLook.Tone(...)` of `world.RibbonTone(reach, i)` for each point of a river's ribbon (both edges the same),
of the lake's `LakeInfo.Silt/.Milk/.Peat` for a lake's sheet, none for the sea. `WaterLook.For(kind)` only
changes how the surface moves. Remove any flat river, brook, lake or sea colour the game has now.

`WaterLook.Prepare(camera)` once for the world camera; `WaterStreamer` gives its tiles
`WaterLook.For(kind)` when `WaterLook.Available`, else its present material. Check the frame time before
and after: the shader reads the camera's depth texture, which the game most likely renders already for
its sun shadows; if not, that is one more pass over the scene. Sea water drinks salt: `GroundSample.Salt`
is 1 in the sea and up to 0.6 in a tidal river mouth (drinking is the bug thread's code).
