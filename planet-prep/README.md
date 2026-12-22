# The Hearthland: baked continent and the code that reads it

Everything here is plain C# 9 with no Unity types, so it runs in tests and in the game unchanged.

| Folder | What it is |
| --- | --- |
| `Core/` | The code the game uses (namespace `Ninefold.PlanetCore`). Copy into the Unity project as is. |
| `data/` | The baked world: `hearthland.dem` (heights), `hearthland.rivers`, `hearthland.lakes`. About 10 MB. |
| `Bake/` | The program that makes `data/` (`dotnet run -c Release -- 2048 ../data`, about two minutes). Not needed in the game. |
| `Tests/` | `dotnet test`: the rules the world must keep (summit heights, no river uphill, Willowmere's river and falls, the bend, no flat land). |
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

`Sample` is safe to call from several threads at once and takes about eight millionths of a second.

* `g.Ground` is the solid ground. `g.Water` is the water surface (NaN when dry), `g.Depth` its depth.
* `g.Kind` is `Sea`, `Lake`, `River`, `Lava` or `None`. Rivers give `FlowX`, `FlowZ` (unit direction) and `Speed` (m/s).
* `g.Beach` (0..1) marks wave-built sand. `g.Reach >= 0` with `g.RiverDistance <= g.RiverHalfWidth` is a river bed;
  `g.DryWash` marks a desert wash that holds no water.
* `g.BroadSlope` is the slope of the land without fine relief: use it for rock, scree and snow rules.
* Pass the mesh spacing as `grid`, so that brooks narrower than two mesh cells are widened enough to exist in the mesh.

Pads are levelled building sites (flat to `Inner`, eased back to natural ground by `Outer`). Register them all
while loading, before any thread reads the ground. A river still cuts its channel through a pad.
`world.SiteAltitude(x, z, radius)` gives the natural height a new site would stand at.

## Where to build, and where the water is

```csharp
Continent.Site s = world.FindSite(wantedX, wantedZ, radius);     // search 1.5 km, slope up to 8 degrees, water within 400 m
if (s.Found) world.AddPad(new Pad { X = s.X, Z = s.Z, Altitude = s.Altitude, Inner = radius, Outer = radius * 1.7 });

bool any = world.FreshWaterNear(x, z, 1500, out double wx, out double wz, out double metres);   // river, stream or lake
bool dry = world.WashNear(x, z, 400, out wx, out wz, out metres);                                 // dry wash: dig a well
```

`FindSite` returns the nearest sound place to the wanted one: dry all over, clear of channels and of the tide, gentle,
and with fresh water a short walk away. In dry country a dry wash counts and `s.NeedsWell` is set: put a well there.
`FreshWaterNear` is the one to use for animals going to drink and for "is there water near here".

## Water meshes

Rivers and lakes are stored on the baked map, and the world is that map seen through a gentle bend (see below).
So always take river and lake shapes through `world`, which answers in world positions:

* **Sea**: one sheet at altitude 0 (game Y -60), as before.
* **Rivers**: `world.Stretches(minX, minZ, maxX, maxZ, list)` gives every (reach, i) stretch touching a tile.
  `world.Channel(reach, i)` is that stretch's smooth middle line as world x, z pairs. Along it the water surface
  runs from `Surface[i]` to `Surface[i + 1]` of `world.Rivers.Reaches[reach]`, and the width is
  `RiverNet.Width(area)` with `AreaKm2` interpolated the same way. Draw the ribbon a metre and a half wider than
  the water: the banks hide the edge. Skip stretches whose two ends have `Lake != 0` (the lake sheet covers them)
  and reaches with `Dry`. Do not use `world.Rivers.Stretches` or `world.Rivers.Channel` for drawing: those are in
  baked positions.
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
* `world.ToBaked(x, z, out u, out v)` and `world.ToWorld(u, v, out x, out z)` convert single points.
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

1. Draws the continent by hand at the large scale (coast, ranges, plateaus, giant peaks, the great river corridors).
2. Lets rivers carve it: flow is routed over the land, and every valley is rebuilt from the sea upstream with the
   stream-power law (slope falls as the drained area grows), until the land matches the drawing on average.
   On steep faces the routing is partly left to chance and gullies cut a little deeper than the bare rock
   beside them, so faces gather into ribs and gullies; bands of harder rock hold steeper walls.
3. Adds table-lands, volcano craters, dammed lakes, exact summit heights, and Willowmere's home valley.
4. Traces every stream (0.75 km2 of land makes one) from spring to sea, smooths the lowland courses, opens flood
   plains along the big rivers, and sets each water surface just below its own valley floor.
5. Writes the three files and checks them by reading them back exactly as the game will.
