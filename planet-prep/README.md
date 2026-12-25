# The Hearthland: baked continent and the code that reads it

Everything here is plain C# 9 with no Unity types, so it runs in tests and in the game unchanged.

| Folder | What it is |
| --- | --- |
| `Core/` | The code the game uses (namespace `Ninefold.PlanetCore`). Copy into the Unity project as is. |
| `data/` | The baked world: `hearthland.dem` (heights), `hearthland.rivers`, `hearthland.lakes`, `hearthland.climate` (rain and volcanic ash), `hearthland.drawing` (how the drawn continent was laid on the map). About 10 MB. |
| `Bake/` | The program that makes `data/` (`dotnet run -c Release -- 2048 ../data`, about two minutes). Not needed in the game. |
| `Tests/` | `dotnet test`: the rules the world must keep (summit heights, no river uphill, Willowmere's river and falls, the bend, no flat land, ground cover, ways). |
| `Preview/` | Pictures of the baked world, for the eye. |

## Coordinates

* `x` east, `z` north, in metres, with (0, 0) on Willowmere's village green: the game's own world x and z.
* Heights are altitudes in metres above the sea. Game height `Y = altitude - 60` (the old `Planet.SeaY` is -60).
* The baked square runs from x -236,000 to +276,000 and z -256,000 to +256,000 (512 km, 250 m cells). Its
  outer rim is open ocean. Outside it, keep the old `Planet.Elevation`.
* To place a point of the globe on this map use the old home chart backwards:
  `z = (lat - HomeLat) * R`, `x = (lon - HomeLon) * R * max(0.05, cos(lat))`, with R = 1,737,000.

## One function for the ground

```csharp
Continent world = Continent.Load(folder);          // or Continent.Load(demStream, riverStream, lakeStream)
world.AddPad(new Pad { X = 0, Z = 0, Altitude = 60.0, Inner = 97, Outer = 167 });   // Willowmere's green

double altitude = world.Height(x, z, grid);       // grid = spacing of the mesh that will use it (0 = exact)
GroundSample g  = world.Sample(x, z, grid);       // ground, water, current, beach, river and lake
double broad    = world.HeightBroad(x, z);        // no fine relief, no channels: far views and maps
```

`Sample` is safe to call from several threads at once. Here it takes one to two millionths of a second once an
area has been visited (the first reading in a new square kilometre also builds that square's river curves); Unity's
Mono is several times slower, so read whole tiles on worker threads.

* `g.Ground` is the solid ground. `g.Water` is the water surface (NaN when dry), `g.Depth` its depth.
* `g.Kind` is `Sea`, `Lake`, `River`, `Lava` or `None`. Rivers give `FlowX`, `FlowZ` (unit direction) and `Speed` (m/s).
* `g.Beach` (0..1) marks wave-built sand. `g.Reach >= 0` with `g.RiverDistance <= g.RiverHalfWidth` is a river bed;
  `g.DryWash` marks a desert wash that holds no water.
* `g.BroadSlope` is the slope of the land without fine relief; `g.SlopeEast` and `g.SlopeNorth` are the same
  slope as rise per metre east and north (a face that looks north has a negative `SlopeNorth`).
* Pass the mesh spacing as `grid`, so that brooks narrower than two mesh cells are widened enough to exist in the mesh.

Pads are levelled building sites (flat to `Inner`, eased back to natural ground by `Outer`). Register them all
while loading, before any thread reads the ground. A river still cuts its channel through a pad.
`world.SiteAltitude(x, z, radius)` gives the natural height a new site would stand at.

## What covers the ground

```csharp
Cover c = world.CoverAt(x, z, g);                  // g = world.Sample(x, z, grid) of the same place
float snow = c.Snow;  CoverKind main = c.Main;     // twelve shares that add up to 1
```

One rule for the whole world, near and far, so the mountain on the horizon has the colours it has underfoot.
It costs less than the `Sample` it is given (0.4 millionths of a second here) and is safe from any thread. `Continent.Load(folder)` reads
`hearthland.climate` when it is there; without it the rain is taken as average everywhere and there is no ash.

| Share | What it is | Where |
| --- | --- | --- |
| `Grass` | meadow and pasture | damp lowlands and hills |
| `Forest` | forest floor: leaf litter, moss, roots | damper land, in a mosaic with meadow; none on slopes over about 35 degrees. Plant trees where this is high |
| `Steppe` | thin dry grass | half-dry lands |
| `Desert` | bare dry earth and sand | lands whose streams run dry |
| `Tundra` | low turf, moss, lichen | above the tree line |
| `Rock` | bare rock | slopes from about 36 degrees (27 up high), and what shows on snowless walls |
| `Scree` | loose stones | below the rock, mostly up high |
| `Snow` | snow and ice that never melt | above the snow line, except on walls over 50 to 64 degrees |
| `Sand` | beach and dune sand | where `g.Beach` says so, shallow sea bed, lake shores, desert washes |
| `Gravel` | river gravel and cobbles | river beds and bars |
| `Mud` | silt | slow river beds, lake beds, the deeper sea bed |
| `Ash` | volcanic ash and cinder | around the volcanoes |

Under water the shares describe the bed. The rules behind them:

* **Temperature.** The yearly mean at sea level is 11 degrees at Willowmere (`PlanetRules.HomeSeaLevelMean`; the
  village itself has 10.5, the game weather's own figure), a twentieth of a degree colder
  for every kilometre north and warmer for every kilometre south (`Continent.SeaLevelTemperature(z)`), and 6.5
  degrees colder for every 1,000 m climbed (`Continent.Temperature(z, altitude)`).
* **Snow line and tree line.** `Continent.SnowLine(z)` is 3,500 m at Willowmere and `Continent.TreeLine(z)` 2,600 m;
  both drop 7.7 m for every kilometre north (about 1,960 m and 1,060 m on the north coast) and rise as much
  southward. A steep north face holds snow about 220 m lower than level ground and a south face loses it
  220 m higher, and both lines wobble by a hundred metres or so, so they never follow a contour.
* **Rain.** `world.RainAt(x, z)` is the yearly rain relative to the continent's average: about 0.7 at Willowmere,
  2 and more in the south and on windward mountain flanks, 0.2 to 0.3 in the dry lands east of the Ironspine.
  What counts is the rain the sun leaves behind: each degree colder than Willowmere makes the same rain go 3% further.
* **Rivers.** A running river keeps a green strip along its banks even across dry country (25 m for a brook,
  up to 160 m for a great river). A dry wash does not.

Seasons belong to the game, not to this rule: `CoverAt` gives the snow that never melts. For the snow of a
given day use `PlanetRules.SnowLineToday(meanTemperatureAtSeaLevelToday)` (in metres above the sea, so subtract
60 for game height) and draw it on top.

`PlanetBake.dll cover <folder> <x> <z> <metres> <picture.png>` draws the cover of any square; `Preview/cover*.png`
show the continent, the home region, Willowmere and Cloudspear.

## Mountain bands

Going up a mountain the cover passes through real bands: meadow and woods in the valleys; a closed forest
belt on the mountain sides (denser on the wet, windward side; on ground up to about 40 degrees); the forest
breaking into clumps over its last 350 m; alpine ground with no trees between the tree line (2,600 m at home)
and the snow; then snow that never melts (3,500 m at home), with rock where it is too steep to hold. Both
lines fall 7.7 m for each km north, stand lower on north faces, and the snow line stands lower in wet lands
and higher in dry ones (up to 400 m). For the trees themselves: `Continent.TreeStature(z, altitude)` (full size
below, a third at the tree line) and `Continent.ConiferShare(z, altitude)` (broadleaf low, needle trees for the
last 600 m and in the north). Slopes facing the sun lose the day's snow sooner (`Continent.Sunward`).

## Snow by the day

`world.CoverOn(x, z, sample, homeSeaLevelMeanToday, inWoods)` is `CoverAt` with the day's snow laid over it.
Pass the mean temperature of the day at sea level at Willowmere, averaged over a week or so (the game's
Weather knows it; midwinter is about 1.5, midsummer about 20.5).

- Snow that stays needs real cold: none where the day's mean at that height and latitude is above -0.5 degrees,
  all white below -4 (`Continent.LyingSnow`), as in the Alps, where valleys at 500 m are bare or patchy most of
  the winter and the cover holds from about 1,000 m. In midwinter (1.5 degrees at sea level at home): at home
  none below about 300 m and all white from about 850 m; at the north edge of the continent white to the shore;
  at the south edge nothing below about 2,300 m. In midsummer at home nothing below about 3,200 m.
- It does not hold on steep ground: all of it below 38 degrees, none above 55. Rock faces stay dark in winter.
- Forest turns white only in part: `inWoods` 0.35 for land seen from far (trees hide the ground), 0.75 for the
  forest floor where the trees are drawn standing on it.
- Paint the valley, the near land and the far land from this one call and they agree. Ask `CoverAt`, not
  `CoverOn`, where trees and grass grow: a forest stays a forest in winter.
- `PlanetBake.dll cover <folder> <x> <z> <metres> <png> [degrees]` draws any square as it looks on such a day.

## Snow that falls and rain that stands (`GroundWeather`)

`CoverOn` paints the snow a day's mean temperature would hold. `GroundWeather` replaces it with snow that has
really fallen: keep ONE instance for the world, step it from the game's weather, save it with the world.

```csharp
var weather = GroundWeather.Load(savedBytes) ?? new GroundWeather();   // a new world: weather.SettleTo(meanToday)
weather.Step(hoursPassed, homeSeaLevelTemperatureNow, millimetresPerHourAtWillowmere, sun01);
GroundState s = world.WeatherAt(x, z, sample, weather);     // SnowWater, SnowDepth, Standing, StandingTight, Damp, Temperature, Frozen
Cover c = world.CoverUnder(x, z, sample, weather, inWoods); // CoverAt + the snow that lies now (dusting, then white, patches as it thins)
double snow = world.SnowDepthAt(x, z, sample, s);           // metres at this very spot: drifted, shed by steep ground
double puddle = world.PuddleAt(x, z, sample, cover, s, trodden); // metres of water at this very spot, 0 = none
byte[] keep = weather.Save();
```

- Pass the temperature of the hour, not the day's mean: snow melts by day and holds by night. Precipitation is
  water per hour at Willowmere (0.5 drizzle or light snow, 2 steady rain, 8 a downpour); every place scales it by
  its own climate (`RainAgainstHome`) and decides rain or snow by its own temperature (`GroundWeather.Warmth`:
  height, latitude, sunny or shady slope). One storm is rain in the valley and snow on the hill.
- Draw flakes where `GroundWeather.SnowShare(s.Temperature)` is high and rain where it is low (sleet between).
- Snow: all snow at freezing and below, none above 2 degrees; 1 mm of water is 1 cm of fresh snow, settling to
  a third of that over a week or two; melt is 3.5 to 6 mm of water a day per degree above freezing (more under a
  clear sky), plus what warm rain brings. 30 cm goes in a few days of thaw. The state is kept per degree of
  warmth and for three amounts of rain (291 numbers), so stepping costs nothing and a month away from the game
  is caught up in a loop of hourly steps.
- Standing water: open soil and grass drink about 2 mm an hour (less when soaked), tight ground (mud, trodden
  paths, rock) a tenth of that, and the sun dries both. `PuddleAt` fills the small hollows of level ground,
  deepest first (`PuddleHollow`, spread evenly 0..1, so "0.1" means the lowest tenth of the ground), and
  keeps them small: a meadow shows nothing after a shower and a hundredth of its ground under a film of
  water after five hours of rain (a twentieth at the very most); a path (`trodden` 1) has puddles on a
  fortieth of it after a shower, on a quarter after hours of rain, 5 cm deep in its ruts, and keeps them for
  days. `PuddleFill` is that share of ground. None on sand, gravel, scree, ground over 7 degrees, or
  under snow. `Damp` (0..1) is for dark wet earth and mud. `Frozen` means the puddle is ice.
- `Look` counts the times the ground's look changed (snow came, went, or changed while under 7 cm) and
  `LookOf(coldest, warmest)` says when it last did for land between two warmths: paint the ground again only
  then. Rain never moves it.
- Not safe to step from two threads at once; reading between steps is safe from any thread.

## Caves (`CaveNet`, `CaveMesher`)

Caves are not baked. `new CaveNet(world)` grows them on demand from the world's seed, one try per 1,600 m
square (`CaveNet.Cell`), the same on every machine and every run. About six squares in ten of hill country
hold a cave. Heights are altitudes like everywhere in Core (game Y = altitude - 60).

**What a cave is.** A `CaveSystem` is a tree of `CaveNode`s about 5 m apart. Node 0 is the mouth. Each node
has its floor point, the passage's half width and height there, its parent, and the kind of stretch that
leads to it from the parent (`CaveStretch`):

| Stretch | What it is | For the player |
| --- | --- | --- |
| `Walk` | a passage 2.6 to 7 m wide, falling up to 16% | walk |
| `Crawl` | 1.15 m high | crawl or lie (spec 08 moves) |
| `Pitch` | a steep drop, about 4 m down in 5 m | climb |
| `Shaft` | a vertical drop of 5 m a node, chained up to tens of metres | climb or fall |

`Chamber` marks a hall (10 to 26 m wide, 5 to 12 m high; one every 80 to 170 m, and often where a passage
ends). `Mouth` marks the mouth and, in about one cave in twenty, a second mouth where a passage came out
again. `Length`, `Depth`, `Mouths` and the box `MinX..MaxZ` describe the whole cave; `InX`, `InZ` point
from the mouth into the hill. Within 20 km of Willowmere there are 158 caves with 52 km of passages: a
sixth are shorter than 100 m, half are 100 to 300 m, seven run more than a kilometre (longest 2.4 km),
the deepest goes 262 m below its mouth.

**Where they are.** A mouth needs a hillside or valley side (slope 0.27 to 1.1 over 16 m) with the ground
rising behind it, at least 10 m beyond a stream's bank, off building sites (`world.NearASite`) and outside
the boxes in `NoCaves` (the home valley is in it from the start; add a box for any ground that must stay
solid before the first query). The way in goes down at 20 to 28% for its first steps, so the roof closes
within about ten metres. Passages keep 8 m of rock over their roof once 38 m in, 25 m under any
water, stay above 3 m altitude and within 1,500 m (`Reach`) of the mouth. They keep 5 m of rock from
every other passage, and a passage never runs under or over the one it leaves, so a hall cannot open a
pit under its neighbour. Squares within 4 km of Willowmere are searched harder, so four caves lie 3 to
5 km from the green (the nearest at (-1733, -2516), 1.3 km of passages).

**Asking.** `InCell(cx, cz)` gives the caves of one square (cached); `Near(x, z, radius, list)` those
whose box comes within `radius`. `Distance(p)` is the signed distance from a point to the nearest cave
wall, negative in the air of a cave, with the walls' roughness (up to 0.6 m) included;
`Inside(p)` is `Distance(p) < 0`. `Distance(system, p)` is the same for one cave. The floor of a `Walk`
or `Crawl` stretch is flat over three quarters of its width, at the height of the line between its two
nodes; where a hall or a lower passage joins there can be a step of up to 2 m (40 of 1,915 checked
places).

**The mouth and the land.** The land tiles are a height field and cannot have a hole, so the squares of
the land mesh that a cave breaks through are left out and the cave draws them itself:

- `LandSquare` (9.375 m, the game's `LandTiles.Spacing`) is the land mesh's square size. `LandX0`, `LandZ0` say
  where its squares start (the tiles' origin less whole squares; the game's tiles start 3.125 m off in z).
  Set them before the first question: blocks, open squares and the mouth's skin are all counted from there.
- `OpensLand(qx, qz)` is true for the square from `(LandX0 + qx * LandSquare, LandZ0 + qz * LandSquare)` to the next corner when a cave
  comes within 2.5 m of its ground. The land tile leaves those squares out of its mesh and its collider.
- `CaveMesher.Build(caves, x0, y0, z0, nx, ny, nz, cube, landHeight)` makes one block of cave as a
  `CaveMesh` (positions, normals, triangles wound for Unity, front towards the air). The block has
  `nx * ny * nz` cubes of `cube` metres from the corner `(x0, y0, z0)`; `cube` must divide `LandSquare`
  (0.9375 m gives ten cubes a square) and `x0`, `z0` must lie on the land mesh's lines.
  `landHeight(x, z)` must return the land MESH's height (the two-triangle surface of the tile, not the
  exact ground), so that the ground the block draws inside an opened square ends exactly on the cut edge
  of the land mesh. Tested: the mouth block is one closed skin with the land around it, no gap and no
  loose edge.
- A roof thinner than `CaveMesher.Lintel` (1.6 m) does not stand: there the passage lies open to the sky
  as a cutting with upright rock walls, which ends at a rock face with the arch in it. Ground and rock meet
  in a rim rounded over 1.5 m. (The first version, a plain cut of ground against cave, drew a hole in a
  lawn with a turf skin thinning to nothing and saw teeth round it. Look at a picture after any change
  here; numbers do not show this.)

- Blocks meet without a seam: a block is measured one cube wider than it is drawn, so corners on a shared
  face get the same place and the same normal from both sides (tested). `Touches(x0, y0, z0, x1, y1, z1)`
  says cheaply whether a box can hold any cave surface or opened ground at all; round a mouth four blocks
  in five are known empty and never built.

**What the game has to do.** Stream cave blocks around the player like land tiles (blocks of three land
squares, 28.125 m, 30 cubes a side; ask `Touches` first and build the rest off the main thread, about
20 ms each in .NET, several times that under Mono); use each block's mesh
as its collider; leave `OpensLand` squares out of the land tiles; never place trees, rocks, paths or
buildings in an opened square; do not snap anything to `PlanetWorld.GroundY` while `Inside` is true at
its body (a rescue that lifts the player to the ground would pull them out of every cave); make it dark
inside (sky light off by depth below the roof) and give the player a light.

## Ways: paths, stairways and roads

```csharp
Trail way = TrailFinder.Find(world, ax, az, bx, bz, TrailRules.Path);   // or .Road, .Stairway, or your own rules
foreach (TrailPoint p in way.Points) { /* p.X, p.Z, p.Altitude (walking surface), p.Ground, p.Kind */ }
```

Finds the way a road-builder would take: the cheapest in effort, where effort grows with the grade, with the
steepness of the hillside a ledge must be cut into, with water to bridge and with snow. On a mountainside that is
a zigzag, across a range it is the pass, over a river it is the narrow crossing near the line. A shortest-path
search over a grid with 32 headings, costed along each step (the method of Galin and others for roads on terrain).

| Rules | Would rather keep | Never steeper than | For |
| --- | --- | --- | --- |
| `TrailRules.Road` | 6% | 13% | cart roads between towns |
| `TrailRules.Path` | 14% | 38% | foot and mule paths, mountain trails |
| `TrailRules.Stairway` | 30% | 62% | stone stairways to mountain sects (mostly steps) |

* `way.Found` is false when there is no way (an island, the sea, a wall of cliffs all round).
* Points come every five metres. `Kind` is `Path`, `Steps` (steeper than `StepsGrade`, 22%), `Bridge` (over water
  that cannot be waded, with a level deck 0.8 m above it, or a span over a gully) or `Ford`.
* `Altitude` is the walking surface: never below the ground and never steeper than the rules allow, so hollows are
  filled (a causeway, a wall under a flight of steps) and nothing is dug. A mesh is not the exact ground, so
  whoever lays a way on a mesh should take the mesh's own heights along the points and pass them through
  `TrailFinder.Deck(heights, runs, rules.MaxGrade)`: the same rule.
* A way may also span a dry ravine: where one step of the search cannot be walked but both its ends can, and
  the ground between drops away below the straight line, the step is costed as a bridge (ten times the walk
  for each metre in the air, forty for a great bridge; no deeper than 25 m, or 45 m for a great one). Ways
  keep clear of a brook they follow by a little more than one search cell, so they do not weave over it.
* `way.Length`, `Climb`, `Descent`, `Steepest`, `StepsLength`, `Bridges`, `Fords`, `HighestFill` describe it.
* To make ways join instead of running side by side, keep one `HashSet<long>` for the network, call
  `way.Mark(used)` after each find, and pass `used` to the next. Find the important ways first. All ways of one
  network must use the same `TrailRules.Cell`.
* Cost here: a 3 km walk 0.04 s, a 25 km mountain path 1 s, a 60 km way 3.5 s (the search coarsens by itself
  when the two ends are far apart). Run it on a worker thread and keep the result.
* `PlanetBake.dll trail <folder> <ax> <az> <bx> <bz> <road|path|stairway> <picture.png>` finds and draws one.

### Streams lie in valleys

The height map's cells are 250 m, and a stream winds away from the line the map was cut along. Left to the map
alone, a brook three metres wide could lie in a cleft a hundred metres deep and twenty-five across (nothing a
mesh can hold or a path can cross), or run above the land beside it with water thirty metres deep. `Sample`
gives every stream its due instead (`RiverNet.Beside`, `RiverNet.Calm`):

* the land comes down to a stream's bank top over a strip beside it (14 m by a brook, up to 120 m by a great river);
* a stream that lies deep in the broad land has a valley: a strip of floor beside the banks, then sides that
  rise 23 to 42 degrees steeper than the land itself at most, up to 250 m out. The floor is a shallow bowl, not
  a table: it rises 5% from the bank and curves upward (the square of the distance over 500 m), and meets the
  side in a curve. A dead-flat floor showed as pale lobes with hard edges wherever the stream lies beside the
  land's own low line;
* a stream above the land beside it has a levee, and its bed is its own bed, never the lower land;
* no valley cuts the ground from under another stream's banks: below a higher stream the ground falls away no
  faster than a steep shoulder.

Every stream near a place is weighed, not only the nearest, so the ground has no seam where one stream's land
meets the next. The steps that remain are real ones: the lip of a waterfall, two brooks that meet at different
heights. A levelled site (a pad) is never cut, and neither is a shore. `g.Cut` says how many metres the streams
near have lowered the land at a place.

A hall built on the ground as it lies (terraces on a mountain shoulder) is registered with
`world.KeepNatural(x, z, radius)` while loading: nothing is levelled, but no valley is cut inside the radius,
and the valley side of the stream beside it forms between the hall's edge and that stream.
`FindSiteBetween` only takes shoulders with no stream within the radius plus 30 m (`StreamClear`);
`world.StreamWithin(x, z, max)` measures the distance to the nearest channel. A village on a levelled pad may
still have a brook through it.

Mesh spacing. With `grid` above zero a channel and its banks are widened to hold them in the mesh, and the land
is eased to the widened banks; so within about 30 m of a brook the mesh's ground lies below the exact ground (by
the height of the valley side there, 20 m in a deep valley). Beyond that the two agree: the valley's floor and
sides and the stilling of the fine relief are measured from the stream's true banks, whatever the grid. Anything
laid on a mesh beside a brook (a way, a wall, a hut) must read the ground with the mesh's spacing;
`TrailRules.Grid` does that for ways.

A reading looks only at the stretches that can matter where it stands: each square kilometre keeps a short list
for every 125 m cell (built the first time the square is read, for grids up to 12 m; coarser readings look at
the whole square).

Changing any of this moves the ground near streams, so whatever was computed from the ground (ways, far-land
meshes, baked terrain) must be made again. The river curves themselves (`RiverNet.Sample`) are untouched: the
baked data stays as it is.

`world.FindSiteBetween(x, z, radius, minAltitude, maxAltitude)` finds a place for a hall on a mountain: the nearest
sound shoulder of the peak in that band of altitude. Mountain ground is rarely level, so it takes ground up to 20
degrees: build on terraces there, not on one wide levelled pad.

Wide rivers. An ordinary bridge crosses up to 40 m (`BridgeMax`). Wider water, up to `GreatBridgeMax`, takes a
great bridge at four times the cost for each metre: a chain bridge on a path (120 m), a many-arched stone
bridge on a road (260 m), none on a stairway. So a way goes a few kilometres round to a narrow place first, and
`trail.LongestBridge` says what it ended up building. Lakes and the sea are never crossed.

One shared set for every kind of way. `trail.Mark(used)` remembers a way; pass the same `used` to later
searches of any kind and spacing. A later way follows an older one at about a third of the cost, and crosses
water on its bridge for nothing more than the walk, however wide the river. Find the roads first, then the
paths, then the stairways, marking each, and the network grows like a real one: paths leave the road where
their own way parts from it. `TrailFinder.Near(used, x, z, metres)` says whether a way passes close to a place.

When nothing is found near the straight line (a river too wide, a wall of rock) the search runs once more
with room to go far round, so `Found` is false only when there is truly no way.

### The colour of water: one rule, and rivers that mix

* `WaterColour.Of(depth, tone, bed colour)` is the colour of any water seen from above, the same for a brook, a
  river, a lake and the sea: light goes down to the bed and back and the water takes it away, red first. Shallow
  water shows its bed, a few metres are green-blue, deep water dark blue. Never give rivers, lakes and the sea
  colours of their own: a river entering a bay then looks like a river inside a river.
* `WaterTone` is what a water carries (0..1 each): `Silt` (mud, brown; dry lands, ash, soft lowland banks), `Milk`
  (glacier flour, pale grey-green; from under lasting snow), `Peat` (tea brown; wet level forest and bog), and
  `Sea` (the share of sea water; it thins the rest). It hides the bed sooner (`WaterColour.Sight`) and tints.
  The colour that comes back out of the water is each part's colour counted by how much light that part stops
  (clear water stops little), so a third of the full silt load already reads green-brown and a trace turns a
  deep river green. Mud comes from desert and dry-grass country only (rain under about 0.56), from ash and a
  little from soft lowland banks: where meadow and woods hold the soil, brooks start clear.
* A river's tone is the mix of all that has run into it, counted by the land each part drains
  (`Continent.EnsureTones`, done once on first use): below a junction the water is between the two and nearer
  the bigger; mud and milk settle slowly on the way and quickly in a lake (`LakeInfo.Silt`, `.Milk`, `.Peat`).
* `world.ToneOf(reach, i, u)` along a stretch; `world.ToneAt(sample)` at any wet place (`GroundSample.Stretch`
  and `.Along` say where on the river a place is). A river keeps its own water down to a junction and takes the
  mix over three of its widths below it (at least 60 m; `Continent.MixWidths`, `MixLeast`), never above, where
  nothing has joined yet. A stream is exactly what the river reads at the joint by the time it reaches the
  river's EDGE (the river's half width plus `EndEdge` 8 m above the joint, which lies on the river's middle
  line), and is its own water until three of its own widths above that (at least 30 m; `EndWidths`,
  `EndLeast`), in whichever stretch that falls; a river turns to sea water along its estuary. So there is no
  edge of colour at a junction or a mouth. In the game: one water material; give each sheet vertex its tone
  as vertex colour, and fade a stream's sheet out at the river's edge with `JoinFades` (see `Sheet`).
* Body colours are what comes back out of such water in daylight, as measured on real rivers (linear):
  silt 0.15, 0.115, 0.05 (a muddy river is tan-brown and about as bright as dry earth, never pale yellow),
  glacier milk 0.11, 0.18, 0.17 (grey-turquoise, not pool blue).

### Sea shores, dunes and salt

* A sandy sea shore is laid out by the true distance to the water's edge (`SeaEdgeDistance`, the edge line traced
  once per 250 m square and kept), not by height over slope: that called a whole coastal plain "ninety metres
  inland" and raised one wide mound on it. The beach is an even band about 110 m deep with a first dune ridge
  behind it; about one coast in ten has a field of dunes behind that, up to 460 m deep, with sharp winding crests
  every 60 to 100 m and damp flats between (`GroundSample.Dune`, 0..1).
* Only the sea builds dunes. A lake has a narrow beach without them, and a river's banks and bars are gravel and
  mud (sand only in a desert wash, or where the river runs out across a sea beach). `CoverAt` grows no trees on
  dunes; plant marram tufts where `Dune` is high and `Sand` is not 1.
* `GroundSample.Salt`: 1 in the sea, up to 0.6 in a river's tidal mouth (surface within 0.6 m of the sea), 0 in
  all other water. Drinking should only quench thirst where it is 0.
* **River mouths.** A river that ends in the sea widens over its last stretch into an estuary (`Reach.Flare`,
  made when the rivers are loaded: up to 2.65 times the plain width for the biggest rivers, over 250 m to 2.5 km;
  the widest mouth is about 400 m). Everything that asks for a channel's width gets it through
  `RiverNet.HalfAt(reach, i, u)`: the ground, `Ribbon`, `RiverSample.HalfWidth`, the ways' bridges. The line the
  channel follows is unchanged.
* A stream ends where the land under it goes below the sea (or a lake): from there on it has no banks and no
  levee, only a slightly deeper bed, and the water is the sea's (`Kind` Sea, `Salt` 1). Before, a brook whose
  drawn surface was a hand above the sea kept its banks across the sea bed: a strip of land with a ditch along
  it, at 879 of 10,000 lines looked at near river mouths. `Ribbon` gives `Continent.SunkRibbon` (-0.5) as the
  water's altitude there, so the river's strip dips under the sea's sheet instead of lying on it.
* Banks are low where a river has come down to the sea: `Continent.Freeboard(depth, surface)` is the least of
  the inland rule (0.25 m + 0.3 x depth) and 0.4 m + 0.6 x the water's altitude. By the inland rule alone the
  Greywater's estuary (12 m deep, at sea level for its last 40 km) stood between banks of 3.6 m built up out
  of the beach, and the sea met them in a scarp. Beside a stream that lies at the level of the sea or its lake
  no levee stands on the shore either: it grows with the land's height above that water over the first 0.8 m.
* Where a stream lies at the level of the sea or of its lake and `grid` is above zero, the ground goes through
  the water's edge in one straight slope, the same on both sides for one square of the mesh corner to corner
  (the bank's own slope; the bed comes after). A mesh draws the edge of flat water where its triangles cross
  it, and that is the true edge only then: a bank that left the water level beside a bed that fell away at
  once put the drawn edge at the bank's corners, saw teeth 9 m long and up to 3 m high along a tidal river.
  Higher up nothing changes: a running stream's own strip of water (`Ribbon`) has its own clean edge.
* A stream's heights are kept at the map's 250 m points and run straight between them, but a coast can fall to
  the sea in less: a brook 18 m up one point from the sea arrived at the beach metres above it, on a bank of its
  own. `RiverNet.MeetTheSea()` (called when the continent is put together) gives such last stretches the water's
  height at each point of their curve, following the land down (`Reach.Fall`); read a stream's height along a
  stretch with `RiverNet.SurfaceAt(reach, i, u)`, never by joining `Surface[i]` and `Surface[i + 1]` yourself.
* `FreshWaterNear` no longer names a salty river mouth as fresh water.
* How far inland the shore rules reach fades out smoothly (`Dem.SeaNearness`). Before, they switched along the
  height map's cell edges and left a step of up to 4.6 m across low coast land.

### A wet body: drops that stop and cloth that dries

`BodyWetness` (Core/BodyWetness.cs) is one body's wetness. A body leaving a river does not drip for ever:

- **streaming** water pours out of cloth and hair, gone in about ten seconds;
- a **trickle** of drops follows, fewer and fewer; the last falls after about a minute and a half
  (about 400 drops in all from a soaked body: 22 a second after 5 s, 3 after 20 s, one every two seconds
  after a minute);
- the **soak** held in the cloth does not drip. It dries in game hours: about two in sun and wind or by a
  fire, six in the shade at 20 degrees, most of a day near freezing, not at all in rain. Cloth that still
  drips does not dry yet (a game hour is a real minute).

The body is kept in eight bands from the feet to the head, so only what went under is wet: wading to the
knees wets the legs, a swimmer with the head out keeps dry hair, rain wets everything, shoulders first, and
soaked cloth drips for as long as it rains.

- `Step(realSeconds, gameHours, air)` with a `WetAir`: `FeetUnder` and `HeadUnder` (metres under the water's
  surface, negative above it; the body may stand, lie or swim), `Rain` (mm an hour reaching the body),
  `Temperature`, `Sun`, `Wind`, `Fire`, `Effort` (running shakes water out).
- `DripsPerSecond`, `DripHeight(random)`: how many drops to let go and from where up the body.
- `SoakAt(h)`, `Darkness(h)`, `Sheen(h)`, `Band(i)`, `BandSheen(i)`: the look. `Line`, `Mean`, `Word`
  ("Dry", "Damp", "Wet", "Soaked"): for cold, weight and the HUD.
- `Douse(amount, from, to)`: water thrown over the body. `Save()` / `Load(bytes)`: 25 bytes.

## Places written against the drawing

The continent is drawn with a ruler (ranges as lines, regions as ovals) and then laid on the map through a slow
bend, so the ranges swing in arcs: the Ironspine in an S, the Cinder Range in a crescent. Ranges, peaks, passes,
rivers, lakes, volcanoes and coasts all move together, by up to 30 km; nothing moves within 8 km of Willowmere.

```csharp
world.FromDrawing(x, z, out double wx, out double wz);     // metres in, world metres out
```

Any list of places that was written against the drawing (towns, sects, quest places, in the layout's own
kilometres) must go through `FromDrawing` before it is used, and only then to `FindSite`. That keeps a town at
the foot of its pass however the pass was moved. `hearthland.places.tsv` is already in world positions.
`world.ToDrawing(wx, wz, out x, out z)` goes the other way: use it to ask a question written against the
drawing about a place of the world (which side of a drawn border line is this village on?), so that borders
bend with the ranges they were drawn along.
The bend itself is in `Bake/Hearthland.cs` (`Pushes` and `Place`); the bake writes it to `hearthland.drawing`.

## Where to build, and where the water is

```csharp
Continent.Site s = world.FindSite(wantedX, wantedZ, radius);     // search 1.5 km, slope up to 8 degrees, water within 400 m
if (s.Found) world.AddPad(new Pad { X = s.X, Z = s.Z, Altitude = s.Altitude, Inner = radius, Outer = radius * 1.7 });

bool any = world.FreshWaterNear(x, z, 1500, out double wx, out double wz, out double metres);   // river, stream or lake
bool dry = world.WashNear(x, z, 400, out wx, out wz, out metres);                                 // dry wash: dig a well
```

`FindSite` returns the nearest sound place to the wanted one: dry all over, clear of channels and of the tide, gentle,
and with fresh water a short walk away. In dry country a dry wash counts and `s.NeedsWell` is set: put a well there.
`FreshWaterNear` is the one to use for animals going to drink and for "where is the nearest water".

### Quick checks, every frame

```csharp
double clear = world.DryWithin(x, z);      // metres around the place that certainly hold no water; 0 = ask Sample
if (clear > 0) return 0;                   // e.g. River.Depth for a walking animal: dry, nothing more to do
return world.Sample(x, z).Depth;
```

`DryWithin` is the fast way to say "no water here". It answers for 16 m squares and remembers them, so a creature
asking every frame pays one ground reading each time it enters a new square and next to nothing otherwise. It never
calls wet ground dry (river, lake and sea; dry washes are not water), for the ground read with any `grid` up to
12 m, and about 95% of dry land gets a quick answer. Its answer is also a safe lower bound on the distance to the
nearest water, up to 78 m: `DryWithin(x, z) > 2` means no water within two metres.

## Water meshes

Rivers and lakes are stored on the baked map, and the world is that map seen through a gentle bend (see below).
So always take river and lake shapes through `world`, which answers in world positions:

* **Sea**: one sheet at altitude 0 (game Y -60), as before.
* **Rivers**: `world.Stretches(minX, minZ, maxX, maxZ, list)` gives every (reach, i) stretch touching a tile.
  `world.Ribbon(reach, i, grid, extra)` is that stretch's water, ready to draw: for each point of its smooth
  middle line five numbers, the left edge x, z, the right edge x, z (world positions, left and right looking
  downstream) and the water's altitude. Join the points into a strip. Pass the `grid` of the ground mesh the
  water lies on (the same number that mesh passes to `Sample`), because a coarse mesh widens small brooks, and
  leave `extra` at 1.5: each edge is pushed that far into the bank, which hides it. Neighbouring stretches of one
  reach share their end points exactly, so the strip has no gaps. Skip stretches whose two ends have `Lake != 0`
  (the lake sheet covers them) and reaches with `Dry`.
  **Better, since 24 Dec: `world.Sheet(reach, i, drawn, step)`** with one `Continent.DrawnGround(world, grid, x0,
  z0)` per tile job (the ground mesh's spacing and one of its corners: 9.375 and (-1200, -400) for the land
  tiles). `Ribbon`'s rows are about 58 m apart and its edge stops 1.5 m past the true bank, where ground drawn
  every 9.4 m is often lower than the water: the edge then hangs in the air as a hard straight line (28 to 55%
  of the length near Redfern and Willowmere; Samba saw it below Redfern). `Sheet` gives rows about 4.7 m apart
  with five corners each (`Continent.SheetRow` = 16 numbers: outer left x, z, altitude; left x, z; middle x, z;
  right x, z; outer right x, z, altitude; the water's level; how far along the stretch, 0 to 1). The water
  runs on from each bank until the drawn ground stands 8 cm above it (it floods ground drawn too low, as water
  would), and the outermost corners lie 30 cm under the drawn ground, so no edge shows. Left, middle and right
  lie at the level; join the five corners of neighbouring rows into four strips. A stretch's first row is the
  row the one before ended on, number for number (except the last number), so share those vertices or at
  least give them the same uv and colour: the old game shader moved each stretch's rows up and down by its
  own uv and speed, and one river showed a step at every joint. About 1 ms a stretch in .NET.
  **Where a stream meets its river (25 Dec):** a stream's stored level reaches the river's only on the
  river's middle line, so at the river's edge its sheet stood above the river's (median 7 cm, 1 in 100 over
  1 m, measured on 1,500 joints) and lay out in the river as a straight-edged patch or a pale block. `Sheet`
  now brings the stream down to the river's level by the river's edge, as a riffle of at most 10% over 8 to
  30 m (`JoinSlope`, `JoinRunLeast`, `JoinRunMost`), never into its own bed, and lays its rows inside the
  river 3 cm under the river's sheet (`JoinUnder`). `world.JoinFades(reach, i, rows, grid)` gives, for those
  rows, how much of the sheet to show at each of a row's five corners (0 inside the river, 1 from 2 m
  outside its edge; null when the stretch is not near its joint): put it in the vertices' alpha, and give
  any skirt the fade of the corner it hangs from. The river's own sheet is untouched.
  Do not build ribbons from `RiverNet.Width`: the bend makes the real channel up to 40% wider or narrower than
  that width (5% of stretches are more than a quarter wider), so such a ribbon misses its banks.
  `world.Channel(reach, i)` still gives the middle line alone (for bridges, sound, fishing spots).
  `world.Rivers.Stretches` and `world.Rivers.Channel` are in baked positions: not for drawing.
* **Lakes**: `world.Lakes.Lakes[i]` has the name, `Level`, `Lava` and `Closed`. `world.Lakes.WaterCells(i + 1)`
  lists the 250 m cells (index `j * W + i`) the sheet at `Level` must cover. Take each cell's four corners on the
  baked map (`Dem.X0 + i * Cell`, `Dem.Z0 + j * Cell` and one cell on) through `world.ToWorld(u, v, out x, out z)`
  and build the sheet from those bent quads; the ground hides the rest. `LakeInfo.X` and `.Z` are baked positions
  too: use `ToWorld` before placing anything by them.

## The bend

Water routed on a square grid runs along rows, columns and diagonals, and so would every ridge and valley. To
hide that, `Continent.Load` turns on a smooth bend: the ground at a world place is the baked ground up to about
150 m away (380 m at the very most), by a smooth field with wavelengths of 2.4 km, 800 m and 260 m. Rivers and
lakes are bent by the same field, so every river still lies in its own valley, and no height changes.

* `world.Sample`, `Height`, `HeightBroad` and `SiteAltitude` take world positions and do the bending themselves.
* `world.ToBaked(x, z, out u, out v)` and `world.ToWorld(u, v, out x, out z)` convert single points
  (`ToWorld` is exact to a tenth of a millimetre and costs about five `ToBaked`).
* The home valley (x -1300..1300, z -600..2100) is not bent at all, so Willowmere's river is exactly where the
  old one was; the bend grows to full strength over the next 2 km.
* `hearthland.places.tsv` is already in world positions.

## Willowmere

The Silverrun is pinned to the old river bed: it arrives above the falls at (600, 1916), pours over their lip at
(600, 1870) and lands at their foot (600, 1862), then follows the old course to the pond at (92, 60) and the new
outflow (87, 43), (118, -10), (138, -80), (142, -160), (130, -240), (112, -320), (95, -400) and on to the
south-west. Its water stands at altitude 59.4 (game Y -0.6) from the foot of the falls to the pond and is 0.25 m
lower where it leaves the old valley box. Widths follow the old half-widths (4.5 m to 9 m, then 10 m). No other
stream comes within 330 m of the green. The valley's old 110 m rim is gone: the land around the village is the
same land as everywhere else.

The falls are 15 m high (water at 74.4 above, 59.4 below, eight metres apart). All the land that drains over
them stands 15 m higher than it otherwise would, and the river leaves them through a gorge about 60 m wide that
fades out 250 m downstream. A stretch of river is a waterfall when its surface drops more than half a metre per
metre of run: draw falling water, spray and sound there. More falls will come with the mountain re-bake.

## The ground between baked points

`Dem.At` passes through the altitude of every 250 m cell with no creases, and between cells it never goes above
or below the four cells around the place. That is what lets a valley floor hold its river and a summit keep its
exact height. River middle lines use a curve that allows for uneven spacing of their points, so two points close
together (a waterfall) cannot make the channel loop.

## What the bake does

1. Draws the continent by hand at the large scale (coast, ranges, plateaus, giant peaks, the great river corridors),
   with ranges as smooth curves through their drawn points, and lays the whole drawing on the map through a slow bend.
2. Lets rivers carve it: flow is routed over the land, and every valley is rebuilt from the sea upstream with the
   stream-power law (slope falls as the drained area grows), until the land matches the drawing on average.
   On steep faces the routing is partly left to chance and gullies cut a little deeper than the bare rock
   beside them, so faces gather into ribs and gullies; bands of harder rock hold steeper walls.
3. Adds table-lands, volcano craters, dammed lakes, exact summit heights, and Willowmere's home valley.
4. Traces every stream (0.75 km2 of land makes one) from spring to sea, smooths the lowland courses, opens flood
   plains along the big rivers, and sets each water surface just below its own valley floor.
5. Writes the files and checks them by reading them back exactly as the game will. The climate file keeps the
   rain the land was shaped with (so the dry lands are the ones whose streams run dry) and the ash fields of
   the volcanoes, in 1 km cells.
