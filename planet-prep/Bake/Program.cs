using System;
using System.Diagnostics;
using System.IO;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetBake
{
    public static class Program
    {
        public static int Main(string[] args)
        {
            // "view <folder> <x> <z> <metres across> <picture.png>": draw the finished ground of a baked world.
            if (args.Length >= 6 && args[0] == "view")
            {
                var ci = System.Globalization.CultureInfo.InvariantCulture;
                Preview.Ground(args[5], Continent.Load(args[1]), double.Parse(args[2], ci), double.Parse(args[3], ci), double.Parse(args[4], ci), 1000);
                return 0;
            }
            if (args.Length >= 6 && args[0] == "cover")
            {
                // PlanetBake.dll cover <folder> <x> <z> <metres> <picture.png> [degrees]: the ground cover of any square
                // of the world; with degrees (the day's mean at sea level at Willowmere), as it looks on such a day.
                var ci = System.Globalization.CultureInfo.InvariantCulture;
                Preview.CoverMap(args[5], Continent.Load(args[1]), double.Parse(args[2], ci), double.Parse(args[3], ci), double.Parse(args[4], ci), 1000,
                    args.Length >= 7 ? double.Parse(args[6], ci) : double.NaN);
                return 0;
            }
            if (args.Length >= 6 && args[0] == "snowfall")
            {
                // PlanetBake.dll snowfall <folder> <x> <z> <metres> <picture prefix>: six pictures of one square of
                // the world through a snowfall and the thaw after it (GroundWeather stepped an hour at a time).
                var ci = System.Globalization.CultureInfo.InvariantCulture;
                Continent snowLand = Continent.Load(args[1]);
                double x = double.Parse(args[2], ci), z = double.Parse(args[3], ci), metres = double.Parse(args[4], ci);
                var weather = new GroundWeather();
                weather.SettleTo(6.0);
                int shot = 0;
                void Shoot(string what)
                {
                    GroundSample here = snowLand.Sample(x, z);
                    GroundState st = snowLand.WeatherAt(x, z, here, weather);
                    Console.WriteLine($"{shot}: {what}; at the middle {st.SnowDepth * 100:F1} cm of snow, {st.Standing:F1} mm standing");
                    Preview.CoverMap($"{args[5]}{shot++}.png", snowLand, x, z, metres, 500, double.NaN, weather);
                }
                Shoot("before, a mild day");
                for (int h = 0; h < 2; h++) weather.Step(1.0, -2.5, 1.5, 0.0);
                Shoot("two hours of snowfall");
                for (int h = 0; h < 6; h++) weather.Step(1.0, -2.5, 1.5, 0.0);
                Shoot("eight hours of snowfall");
                for (int h = 0; h < 16; h++) weather.Step(1.0, -3.0, 1.5, 0.0);
                Shoot("a night and a day of snowfall");
                for (int h = 0; h < 48; h++) weather.Step(1.0, 4.0 + 3.0 * Math.Sin(h / 24.0 * 2 * Math.PI), 0.0, h % 24 > 7 && h % 24 < 17 ? 0.7 : 0.0);
                Shoot("two days of thaw");
                for (int h = 0; h < 96; h++) weather.Step(1.0, 5.0 + 3.0 * Math.Sin(h / 24.0 * 2 * Math.PI), 0.0, h % 24 > 7 && h % 24 < 17 ? 0.7 : 0.0);
                Shoot("six days of thaw");
                return 0;
            }
            if (args.Length >= 8 && args[0] == "trail")
            {
                // PlanetBake.dll trail <folder> <ax> <az> <bx> <bz> <road|path|stairway> <picture.png>: the way between two places.
                var ci = System.Globalization.CultureInfo.InvariantCulture;
                Continent w = Continent.Load(args[1]);
                double ax = double.Parse(args[2], ci), az = double.Parse(args[3], ci), bx = double.Parse(args[4], ci), bz = double.Parse(args[5], ci);
                TrailRules rules = args[6] == "road" ? TrailRules.Road : args[6] == "stairway" ? TrailRules.Stairway : TrailRules.Path;
                var sw = Stopwatch.StartNew();
                Trail t = TrailFinder.Find(w, ax, az, bx, bz, rules);
                Console.WriteLine($"found {t.Found} in {sw.Elapsed.TotalSeconds:F2} s: searched {t.Searched} places at {t.Cell:F0} m; {t.Length / 1000:F2} km against {Math.Sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az)) / 1000:F2} km straight, up {t.Climb:F0} m, down {t.Descent:F0} m, steepest {t.Steepest * 100:F0}%, steps {t.StepsLength:F0} m, bridges {t.Bridges}, fords {t.Fords}, highest fill {t.HighestFill:F1} m");
                if (t.Found) Console.WriteLine($"from {w.Height(ax, az):F0} m to {w.Height(bx, bz):F0} m");
                Preview.Ways.Add(t);
                double span = Math.Max(Math.Abs(bx - ax), Math.Abs(bz - az)) * 1.5 + 1500;
                Preview.CoverMap(args[7], w, 0.5 * (ax + bx), 0.5 * (az + bz), span, 1000);
                return t.Found ? 0 : 1;
            }
            int finest = args.Length > 0 ? int.Parse(args[0]) : 2048;
            string outDir = args.Length > 1 ? args[1] : "out";
            Directory.CreateDirectory(outDir);
            var clock = Stopwatch.StartNew();
            Action<string> log = s => Console.WriteLine($"[{clock.Elapsed.TotalSeconds,6:F1}s] {s}");

            // A half-size run first tunes how steep each region must be; the full-size run then starts
            // again from a rough plain with that knowledge, so its streams are its own.
            Landscape land = null;
            for (int n = finest >= 1024 ? finest / 2 : finest; n <= finest; n *= 2)
            {
                var next = new Landscape(n);
                next.Draw(land);
                land = next;
                log($"grid {n} ({land.Cell:F0} m cells) drawn");
                bool final = n == finest;
                land.Solve(final && finest >= 1024 ? 46 : 80, final ? 5 : 2, 6.0, log);
            }

            // The village of Willowmere was built for a river whose water stands 59.4 m above the sea (0.6 m below
            // the village green). Lift or lower the land around it, fading out over 9 km, so the Silverrun's
            // valley floor arrives at exactly the right height.
            {
                int ci = (int)((0 - Hearthland.X0) / land.Cell), cj = (int)((0 - Hearthland.Z0) / land.Cell), best = cj * land.N + ci;
                for (int j = cj - 3; j <= cj + 3; j++) for (int i = ci - 3; i <= ci + 3; i++) if (land.Acc[j * land.N + i] > land.Acc[best]) best = j * land.N + i;
                double floor = Hearthland.WillowmereWater + RiverBake.Freeboard(land.Acc[best] / 1e6);
                double delta = floor - land.H[best];
                for (int j = 0; j < land.N; j++)
                    for (int i = 0; i < land.N; i++)
                    {
                        int k = j * land.N + i; if (!land.Land[k]) continue;
                        double r = Math.Sqrt(land.Xkm(i) * land.Xkm(i) + land.Zkm(j) * land.Zkm(j));
                        if (r < 9) land.H[k] = Math.Max(0.2, land.H[k] + delta * (1 - Field.Smooth(1.5, 9, r)));
                    }
                log($"Willowmere: land moved by {delta:F1} m so the river's valley floor stands at {floor:F1} m");
            }

            RiverBake.BurnWillowmere(land, log);
            RiverBake.RaiseFalls(land, log);

            // Low coasts still stand clear of the tide: 0.8 m at the shore, 2 m a few kilometres in.
            for (int k = 0; k < land.H.Length; k++)
                if (land.Land[k]) land.H[k] = Math.Max(land.H[k], 0.8 + 1.2 * (1 - Math.Exp(-Math.Max(0, land.Coast[k]) / 2.0)));

            log("finishing touches");
            Finish.Mesas(land);
            Finish.FixSummits(land, log);
            Finish.RaiseVolcanoes(land, log);
            land.Route(11, true); land.Accumulate();
            Finish.DamLakes(land, log);
            var lakes = new System.Collections.Generic.List<Finish.Lake>();
            int[] lakeId = Finish.FindLakes(land, lakes, log);
            Finish.FixSummits(land, log, true);       // the last touches may have shaved a summit: set the giants exactly again
            land.Route(12, true); land.Accumulate();

            log("tracing rivers");
            RiverBake.Result rivers = RiverBake.Build(land, lakeId, lakes, log);
            RiverBake.PinWillowmere(rivers.Net, log);
            int opened = RiverBake.OpenValleys(land, lakeId, rivers.Net);
            int rims = RiverBake.HardenLakeRims(land, lakeId, lakes);
            log($"  valley floors opened at {opened} cells, lake rims raised at {rims}");

            int len = land.N * land.N;
            var height = new double[len];
            var lakeDepth = new double[len];
            var lakeCells = new ushort[len];
            for (int j = 0; j < land.N; j++)
                for (int i = 0; i < land.N; i++)
                {
                    int k = j * land.N + i;
                    height[k] = land.Land[k] ? land.H[k] : Hearthland.SeaFloor(land.Xkm(i), land.Zkm(j), -land.Coast[k]);
                    if (lakeId[k] > 0) { lakeDepth[k] = lakes[lakeId[k] - 1].Level - land.H[k]; lakeCells[k] = (ushort)lakeId[k]; }
                }

            // ---- the files the game reads ----
            Dem dem = Dem.FromHeights(height, land.N, land.N, Hearthland.X0, Hearthland.Z0, land.Cell);
            RiverBake.Settle(rivers.Net, dem);
            var infos = new System.Collections.Generic.List<LakeInfo>();
            foreach (Finish.Lake l in lakes)
                infos.Add(new LakeInfo { Name = l.Name, Level = l.Level, MaxDepth = l.MaxDepth, AreaKm2 = l.AreaKm2, X = l.X * 1000.0, Z = l.Z * 1000.0, Lava = l.Lava, Closed = rivers.ClosedLake[l.Id] });
            var lakeMap = new LakeMap(land.N, land.N, Hearthland.X0, Hearthland.Z0, land.Cell, lakeCells, infos);
            using (FileStream f = File.Create(Path.Combine(outDir, "hearthland.dem"))) dem.Save(f);
            using (FileStream f = File.Create(Path.Combine(outDir, "hearthland.rivers"))) rivers.Net.Save(f);
            using (FileStream f = File.Create(Path.Combine(outDir, "hearthland.lakes"))) lakeMap.Save(f);
            // Rain as the land's shaping saw it, and ash around the volcanoes: what the ground cover is decided from.
            {
                var ash = new double[len];
                foreach (Finish.Volcano v in Finish.Volcanoes)
                {
                    double reach = v.OnPeak ? (v.Caldera ? 12.0 : 9.0) : v.Radius * 1.5;       // km
                    int span = (int)Math.Ceiling(reach * 1000.0 / land.Cell) + 1;
                    int ci = (int)((v.X * 1000 - Hearthland.X0) / land.Cell), cj = (int)((v.Z * 1000 - Hearthland.Z0) / land.Cell);
                    for (int j = Math.Max(0, cj - span); j <= Math.Min(land.N - 1, cj + span); j++)
                        for (int i = Math.Max(0, ci - span); i <= Math.Min(land.N - 1, ci + span); i++)
                        {
                            double dx = land.Xkm(i) - v.X, dz = land.Zkm(j) - v.Z, d = Math.Sqrt(dx * dx + dz * dz);
                            // Ash lies thick near the vent and thins out in tongues, not in a clean ring.
                            double tongues = 1.0 + 0.35 * Hearthland.N2(land.Xkm(i), land.Zkm(j), 2.5, 3, 97);
                            double a = Field.Smooth(reach * tongues, reach * 0.3 * tongues, d);
                            if (a > ash[j * land.N + i]) ash[j * land.N + i] = a;
                        }
                }
                ClimateMap climate = ClimateMap.FromFine(land.Rain, ash, land.Land, land.N, Hearthland.X0, Hearthland.Z0, land.Cell, 4);
                using (FileStream f = File.Create(Path.Combine(outDir, "hearthland.climate"))) climate.Save(f);
            }
            // How the drawing was laid on the map, for whoever keeps places written against the drawing.
            {
                const double step = 4000.0; int nodes = (int)Math.Round(Hearthland.Size / step) + 1;
                var dx = new float[nodes * nodes]; var dz = new float[nodes * nodes];
                for (int j = 0; j < nodes; j++)
                    for (int i = 0; i < nodes; i++)
                    {
                        double x = (Hearthland.X0 + i * step) / 1000.0, z = (Hearthland.Z0 + j * step) / 1000.0;
                        Hearthland.Place(x, z, out double px, out double pz);
                        dx[j * nodes + i] = (float)((px - x) * 1000.0); dz[j * nodes + i] = (float)((pz - z) * 1000.0);
                    }
                using (FileStream f = File.Create(Path.Combine(outDir, "hearthland.drawing"))) new DrawingMap(nodes, nodes, Hearthland.X0, Hearthland.Z0, step, dx, dz).Save(f);
            }
            log($"files written: heights {new FileInfo(Path.Combine(outDir, "hearthland.dem")).Length / 1024} KB, rivers {new FileInfo(Path.Combine(outDir, "hearthland.rivers")).Length / 1024} KB, lakes {new FileInfo(Path.Combine(outDir, "hearthland.lakes")).Length / 1024} KB");

            // ---- read the files back exactly as the game will ----
            Continent world = Continent.Load(outDir);

            // ---- where things ended up, in world positions: a plain list for whoever places towns, sects and quests ----
            var inv = System.Globalization.CultureInfo.InvariantCulture;
            using (var places = new StreamWriter(Path.Combine(outDir, "hearthland.places.tsv")))
            {
                places.WriteLine("kind\tname\tx_m\tz_m\taltitude_m\tnote");
                foreach (var p in Hearthland.Peaks)
                {
                    double best = 0; int bi = 0, bj = 0;
                    for (int j = 0; j < land.N; j++)
                        for (int i = 0; i < land.N; i++)
                        {
                            double dx = land.Xkm(i) - p.X, dz = land.Zkm(j) - p.Z;
                            if (dx * dx + dz * dz < 81 && height[j * land.N + i] > best) { best = height[j * land.N + i]; bi = i; bj = j; }
                        }
                    if (p.Summit > 0) log($"{p.Name}: summit {best:F0} m at ({land.Xkm(bi):F1}, {land.Zkm(bj):F1}) km (wanted {p.Summit:F0})");
                    world.ToWorld(land.Xkm(bi) * 1000, land.Zkm(bj) * 1000, out double px, out double pz);
                    places.WriteLine(string.Format(inv, "peak\t{0}\t{1:F0}\t{2:F0}\t{3:F0}\t{4}", p.Name, px, pz, best, p.Summit > 0 ? "summit" : "table-land, highest point"));
                }
                foreach (var pass in Hearthland.Passes)
                {
                    world.ToWorld(pass.X * 1000, pass.Z * 1000, out double px, out double pz);
                    places.WriteLine(string.Format(inv, "pass\t{0}\t{1:F0}\t{2:F0}\t{3:F0}\t", pass.Name, px, pz, dem.At(pass.X * 1000, pass.Z * 1000)));
                }
                foreach (LakeInfo l in infos)
                {
                    world.ToWorld(l.X, l.Z, out double px, out double pz);
                    places.WriteLine(string.Format(inv, "lake\t{0}\t{1:F0}\t{2:F0}\t{3:F1}\t{4:F1} km2, {5:F0} m deep{6}{7}", l.Name ?? "(unnamed)", px, pz, l.Level, l.AreaKm2, l.MaxDepth, l.Lava ? ", lava" : "", l.Closed ? ", no outlet" : ""));
                }
                foreach (Reach r in rivers.Net.Reaches)
                {
                    if (r.Name == null) continue;
                    double km = 0;
                    for (int i = 0; i + 1 < r.Count; i++) km += Math.Sqrt((r.X[i + 1] - r.X[i]) * (double)(r.X[i + 1] - r.X[i]) + (r.Z[i + 1] - r.Z[i]) * (double)(r.Z[i + 1] - r.Z[i])) / 1000.0;
                    int e = r.Count - 1;
                    world.ToWorld(r.X[0], r.Z[0], out double sx, out double sz);
                    world.ToWorld(r.X[e], r.Z[e], out double ex, out double ez);
                    places.WriteLine(string.Format(inv, "river-source\t{0}\t{1:F0}\t{2:F0}\t{3:F0}\t{4:F0} km long", r.Name, sx, sz, r.Surface[0], km));
                    places.WriteLine(string.Format(inv, "river-end\t{0}\t{1:F0}\t{2:F0}\t{3:F0}\t{4:F0} m wide, {5}", r.Name, ex, ez, r.Surface[e], RiverNet.Width(r.AreaKm2[e]), r.Parent >= 0 ? "joins " + (rivers.Net.Reaches[r.Parent].Name ?? "a river") : "reaches the sea"));
                }
            }
            {
                int ci = (int)((0 - Hearthland.X0) / land.Cell), cj = (int)((0 - Hearthland.Z0) / land.Cell), best = cj * land.N + ci;
                for (int j = cj - 3; j <= cj + 3; j++) for (int i = ci - 3; i <= ci + 3; i++) if (land.Acc[j * land.N + i] > land.Acc[best]) best = j * land.N + i;
                log($"Willowmere: ground {height[cj * land.N + ci]:F1} m; nearest river cell {height[best]:F1} m, drains {land.Acc[best] / 1e6:F0} km2");
            }

            Preview.Render(Path.Combine(outDir, "continent.png"), height, land.Acc, lakeDepth, land.N, land.Cell, 0, 0, land.N, 1024, 3.0, 60);
            int home = (int)(120_000 / land.Cell);
            int hx = (int)((0 - Hearthland.X0) / land.Cell) - home / 2, hz = (int)((0 - Hearthland.Z0) / land.Cell) - home / 2;
            Preview.Render(Path.Combine(outDir, "home.png"), height, land.Acc, lakeDepth, land.N, land.Cell, hx, hz, home, 960, 1.5, 6);
            int near = (int)(40_000 / land.Cell);
            int nx = (int)((0 - Hearthland.X0) / land.Cell) - near / 2, nz = (int)((0 - Hearthland.Z0) / land.Cell) - near / 2;
            Preview.Render(Path.Combine(outDir, "vale.png"), height, land.Acc, lakeDepth, land.N, land.Cell, nx, nz, near, 960, 1.0, 1.0);
            log("previews written");

            // ---- check the world as the game will read it, and draw the ground at walking scale ----
            Check.Run(world, log);
            Preview.Ground(Path.Combine(outDir, "walk_willowmere.png"), world, 0, 0, 3000, 1000);
            Preview.Ground(Path.Combine(outDir, "walk_river.png"), world, -5000, -11000, 4000, 1000);
            Preview.Ground(Path.Combine(outDir, "walk_coast.png"), world, -53000, -56000, 6000, 1000);
            Preview.Ground(Path.Combine(outDir, "walk_peak.png"), world, 24000, -32000, 12000, 1000);
            Preview.CoverMap(Path.Combine(outDir, "cover.png"), world, Hearthland.X0 + 0.5 * land.N * land.Cell, Hearthland.Z0 + 0.5 * land.N * land.Cell, land.N * land.Cell, 1024);
            Preview.CoverMap(Path.Combine(outDir, "cover_home.png"), world, 0, 0, 120_000, 960);
            Preview.CoverMap(Path.Combine(outDir, "cover_willowmere.png"), world, 0, 0, 6000, 1000);
            log("walking-scale and ground-cover pictures written");
            return 0;
        }
    }
}
