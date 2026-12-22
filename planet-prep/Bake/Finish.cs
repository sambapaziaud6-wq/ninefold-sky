using System;
using System.Collections.Generic;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetBake
{
    /// <summary>
    /// The touches made after the rivers have shaped the land: table-lands on the steppe, volcanoes,
    /// lakes held behind natural dams, the giant peaks brought to their exact heights, and the sea floor.
    /// </summary>
    public static class Finish
    {
        public sealed class Volcano
        {
            public string Name; public double X, Z, Summit, Radius, CraterRadius, CraterDepth; public bool Lava, Caldera, OnPeak;
        }

        public static readonly Volcano[] Volcanoes =
        {
            // The two great volcanoes are mountains the rivers have already shaped; only their tops are cut here.
            // Cinderhold: a wide caldera with a level floor for the demon capital, drained by one notch in its rim.
            new Volcano { Name = "Cinderhold", X = 205, Z = 2, CraterRadius = 2.8, Caldera = true, OnPeak = true },
            new Volcano { Name = "Ashfall Crater", X = 216, Z = -96, CraterRadius = 0.9, CraterDepth = 80, Lava = true, OnPeak = true },
            // The Emberstone Hills: young cones standing on the lowland.
            new Volcano { Name = "Emberstone Hills", X = -102, Z = -18, Summit = 520, Radius = 3.0, CraterRadius = 0.55, CraterDepth = 90 },
            new Volcano { Name = "Emberstone Hills", X = -97, Z = -23, Summit = 380, Radius = 2.3 },
            new Volcano { Name = "Emberstone Hills", X = -106, Z = -24, Summit = 430, Radius = 2.5, CraterRadius = 0.4, CraterDepth = 40 },
            new Volcano { Name = "Emberstone Hills", X = -108, Z = -15, Summit = 300, Radius = 1.9 },
            new Volcano { Name = "Emberstone Hills", X = -99, Z = -12, Summit = 340, Radius = 2.1, CraterRadius = 0.35, CraterDepth = 35 },
        };

        public sealed class LakeSite
        {
            public string Name; public double X, Z, Rise, Deepen; public int Cell = -1;
            public LakeSite(string name, double x, double z, double rise, double deepen) { Name = name; X = x; Z = z; Rise = rise; Deepen = deepen; }
        }

        /// <summary>Where a natural dam (old landslide or moraine) holds a lake: the river near x, z rises by this many metres.</summary>
        public static readonly LakeSite[] LakeSites =
        {
            new LakeSite("Lake Aldermere", -12, -19, 9, 2.5),
            new LakeSite("Lake of the Sunken Palace", -118, 55, 16, 7),
            new LakeSite("Coilmere", 106, -70, 22, 2),
            new LakeSite("Long Tarn", -62, 139, 70, 2),
            new LakeSite("Frostmirror", -18, 144, 60, 2),
            new LakeSite("Lake Hollowbell", 60, 128, 30, 2),
            new LakeSite("Pinewater", -140, 112, 12, 3),
            new LakeSite("The Drowned Fields", 2, -118, 5, 1),
        };

        // Volcanoes and lake sites are drawn like the rest of the continent: lay them on the map the same way.
        static Finish()
        {
            foreach (Volcano v in Volcanoes) Hearthland.Place(v.X, v.Z, out v.X, out v.Z);
            foreach (LakeSite s in LakeSites) Hearthland.Place(s.X, s.Z, out s.X, out s.Z);
        }

        public sealed class Lake
        {
            public int Id; public string Name; public double Level, MaxDepth, AreaKm2, X, Z; public bool Lava;
            public int OutletCell = -1;
        }

        /// <summary>Flat-topped table-lands with cliff steps on the Ashmane Steppe.</summary>
        public static void Mesas(Landscape land)
        {
            int n = land.N;
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                {
                    int k = j * n + i;
                    if (!land.Land[k]) continue;
                    double x = land.Xkm(i), z = land.Zkm(j);
                    double dx = (x - 108) / 46, dz = z / 125;
                    double w = Field.Clamp(1.5 * Math.Exp(-(dx * dx + dz * dz)) - 0.25, 0, 1);
                    double h = land.H[k];
                    w *= Field.Smooth(350, 600, h) * (1 - Field.Smooth(1700, 2300, h));
                    if (w <= 0) continue;
                    const double step = 150;
                    double u = (h + 70 * Hearthland.N2(x, z, 34, 2, 81)) / step;
                    double f = u - Math.Floor(u);
                    double shelf = (Math.Floor(u) + Field.Smooth(0.62, 0.97, f)) * step;
                    double t = shelf - (u * step - h);
                    land.H[k] = Field.Lerp(h, Math.Max(1, t), 0.8 * w);
                }
        }

        public static void RaiseVolcanoes(Landscape land, Action<string> log)
        {
            int n = land.N; double km = land.Cell / 1000.0;
            foreach (Volcano v in Volcanoes)
            {
                int ci = (int)((v.X * 1000 - Hearthland.X0) / land.Cell), cj = (int)((v.Z * 1000 - Hearthland.Z0) / land.Cell);
                // Centre on the highest ground nearby: the mountain's own top, or a rise between streams for a small cone.
                int look = (int)((v.OnPeak ? 6.0 : 1.5) / km), top = cj * n + ci;
                for (int j = Math.Max(0, cj - look); j <= Math.Min(n - 1, cj + look); j++)
                    for (int i = Math.Max(0, ci - look); i <= Math.Min(n - 1, ci + look); i++)
                        if (land.Land[j * n + i] && land.H[j * n + i] > land.H[top]) top = j * n + i;
                ci = top % n; cj = top / n;
                double cx = land.Xkm(ci), cz = land.Zkm(cj);
                v.X = cx; v.Z = cz;
                double reachKm = Math.Max(v.Radius, v.CraterRadius * 1.4);
                int span = (int)(reachKm / km) + 2;

                if (!v.OnPeak)
                {
                    double foot = land.H[top];
                    for (int j = Math.Max(0, cj - span); j <= Math.Min(n - 1, cj + span); j++)
                        for (int i = Math.Max(0, ci - span); i <= Math.Min(n - 1, ci + span); i++)
                        {
                            int k = j * n + i;
                            if (!land.Land[k]) continue;
                            double x = land.Xkm(i) - cx, z = land.Zkm(j) - cz, r = Math.Sqrt(x * x + z * z);
                            if (r >= v.Radius) continue;
                            // A volcano's side: gentle at the foot, steep near the top, with lava-flow ribs.
                            double rib = 1 + 0.08 * Hearthland.N2(cx + x * 3, cz + z * 3, 4, 2, 83) * Field.Smooth(0, 0.3, r / v.Radius);
                            double t = Field.Clamp((r - v.CraterRadius) / (v.Radius - v.CraterRadius), 0, 1);
                            double cone = foot + v.Summit * Math.Pow(1 - t, 1.9) * rib;
                            if (cone > land.H[k]) land.H[k] = cone;
                        }
                }
                if (v.CraterRadius <= 0) continue;

                // The lowest point of the rim decides how the crater drains (or how deep it can hold a lake).
                double rimLow = double.MaxValue, rimR = v.CraterRadius * (v.Caldera ? 1.25 : 1.0);
                for (int q = 0; q < 96; q++)
                {
                    double a = q * Math.PI / 48;
                    int x = ci + (int)Math.Round(Math.Cos(a) * rimR / km), z = cj + (int)Math.Round(Math.Sin(a) * rimR / km);
                    if (x < 0 || z < 0 || x >= n || z >= n || !land.Land[z * n + x]) continue;
                    rimLow = Math.Min(rimLow, land.H[z * n + x]);
                }
                if (rimLow == double.MaxValue) continue;
                for (int j = Math.Max(0, cj - span); j <= Math.Min(n - 1, cj + span); j++)
                    for (int i = Math.Max(0, ci - span); i <= Math.Min(n - 1, ci + span); i++)
                    {
                        int k = j * n + i;
                        if (!land.Land[k]) continue;
                        double x = land.Xkm(i) - cx, z = land.Zkm(j) - cz, r = Math.Sqrt(x * x + z * z);
                        if (v.Caldera)
                        {
                            if (r >= rimR) continue;
                            // A level floor just above the lowest notch, so rain runs out and the floor stays dry.
                            double floor = rimLow + 8;
                            double wall = Field.Smooth(0.78, 1.0, r / rimR);
                            land.H[k] = Math.Min(land.H[k], Field.Lerp(floor, Math.Max(floor, land.H[k]), wall));
                        }
                        else
                        {
                            if (r >= v.CraterRadius) continue;
                            double u = r / v.CraterRadius;
                            land.H[k] = Math.Min(land.H[k], rimLow - v.CraterDepth * (1 - u * u));
                        }
                    }
                log($"  {v.Name}: crater at ({cx:F1}, {cz:F1}) km, rim low point {rimLow:F0} m");
            }
        }

        /// <summary>Raises a natural dam across the river near each chosen place, so the valley behind it floods into a lake.</summary>
        public static void DamLakes(Landscape land, Action<string> log)
        {
            int n = land.N; double km = land.Cell / 1000.0;
            foreach (LakeSite s in LakeSites)
            {
                int ci = (int)((s.X * 1000 - Hearthland.X0) / land.Cell), cj = (int)((s.Z * 1000 - Hearthland.Z0) / land.Cell);
                int reach = (int)(5.0 / km), best = -1;
                for (int j = Math.Max(1, cj - reach); j <= Math.Min(n - 2, cj + reach); j++)
                    for (int i = Math.Max(1, ci - reach); i <= Math.Min(n - 2, ci + reach); i++)
                    {
                        int k = j * n + i;
                        if (land.Land[k] && (best < 0 || land.Acc[k] > land.Acc[best])) best = k;
                    }
                if (best < 0) { log($"  lake {s.Name}: no land here"); continue; }
                s.Cell = best;
                // Walk a little downstream so the dam sits below the chosen spot.
                int dam = best;
                for (int q = 0; q < (int)(0.8 / km) && land.Recv[dam] >= 0 && land.Land[land.Recv[dam]]; q++) dam = land.Recv[dam];
                double level = land.H[dam] + s.Rise;
                int di = dam % n, dj = dam / n;
                // Width: enough to close the valley floor (wider for great rivers).
                double rad = 0.9 + 0.35 * Math.Log10(1 + land.Acc[dam] / 1e8);
                int span = (int)(rad / km) + 1;
                for (int j = Math.Max(0, dj - span); j <= Math.Min(n - 1, dj + span); j++)
                    for (int i = Math.Max(0, di - span); i <= Math.Min(n - 1, di + span); i++)
                    {
                        int k = j * n + i;
                        if (!land.Land[k]) continue;
                        double d = Math.Sqrt((i - di) * (i - di) + (j - dj) * (j - dj)) * km / rad;
                        if (d >= 1) continue;
                        double crest = level + 3 * (1 - d * d);
                        double bump = Field.Lerp(land.H[k], crest, (1 - d * d) * (1 - d * d));
                        if (bump > land.H[k]) land.H[k] = bump;
                    }
                log($"  lake {s.Name}: dam at ({land.Xkm(di):F1}, {land.Zkm(dj):F1}) km, river {land.Acc[dam] / 1e6:F0} km2, water level about {level:F0} m");
            }
        }

        /// <summary>Brings each named peak to its exact height by stretching the mountain around its top.</summary>
        public static void FixSummits(Landscape land, Action<string> log, bool mountainsOnly = false)
        {
            int n = land.N; double km = land.Cell / 1000.0;
            foreach (var p in Hearthland.Peaks)
            {
                if (p.Summit <= 0) continue;
                if (mountainsOnly)
                {
                    // Volcanoes have had their craters cut since: their rims stay as they are.
                    bool volcano = false;
                    foreach (Volcano v in Volcanoes) if (v.Name == p.Name) volcano = true;
                    if (volcano) continue;
                }
                int ci = (int)((p.X * 1000 - Hearthland.X0) / land.Cell), cj = (int)((p.Z * 1000 - Hearthland.Z0) / land.Cell);
                int reach = (int)(6 / km), top = -1;
                for (int j = Math.Max(0, cj - reach); j <= Math.Min(n - 1, cj + reach); j++)
                    for (int i = Math.Max(0, ci - reach); i <= Math.Min(n - 1, ci + reach); i++)
                        if (top < 0 || land.H[j * n + i] > land.H[top]) top = j * n + i;
                double gain = p.Summit / land.H[top];
                double radius = Math.Max(p.Radius, 12);
                int ti = top % n, tj = top / n, span = (int)(radius / km) + 1;
                for (int j = Math.Max(0, tj - span); j <= Math.Min(n - 1, tj + span); j++)
                    for (int i = Math.Max(0, ti - span); i <= Math.Min(n - 1, ti + span); i++)
                    {
                        int k = j * n + i;
                        if (!land.Land[k]) continue;
                        double r = Math.Sqrt((i - ti) * (i - ti) + (j - tj) * (j - tj)) * km / radius;
                        if (r >= 1) continue;
                        double w = (1 - r * r) * (1 - r * r);
                        land.H[k] *= 1 + (gain - 1) * w;
                    }
                log($"  {p.Name}: summit at ({land.Xkm(ti):F1}, {land.Zkm(tj):F1}) km set to {land.H[top]:F0} m (stretched by {gain:F3})");
            }
        }

        /// <summary>
        /// Fills the land's hollows with water. Big ones become lakes (their beds stay as they are and the water
        /// level is recorded); puddle-sized ones are simply levelled. Returns the lake number of each cell (0 = none).
        /// </summary>
        public static int[] FindLakes(Landscape land, List<Lake> lakes, Action<string> log)
        {
            // First pass: find every hollow. Deep or wide ones nobody asked for get their outlet cut down, as a
            // river would do in time, so they shrink to a modest lake. Second pass: the lakes that remain.
            // (A drained lake can leave another behind a sill further up, so this repeats until none is left.)
            int[] id = null; double[] level = null; int[] from = null; int cut = 0;
            for (int round = 0; round < 8; round++)
            {
                lakes.Clear();
                id = Flood(land, lakes, out level, out from);
                int cutNow = 0;
                foreach (Lake lake in lakes)
                {
                    bool wanted = false;
                    foreach (LakeSite s in LakeSites) if (s.Cell >= 0 && id[s.Cell] == lake.Id) wanted = true;
                    foreach (Volcano v in Volcanoes) if (v.CraterRadius > 0 && !v.Caldera && Math.Abs(v.X - lake.X) < 2 && Math.Abs(v.Z - lake.Z) < 2 && lake.AreaKm2 < 4) wanted = true;
                    double keep = 6 + 10 * Noise.Random01((long)(lake.X * 4), (long)(lake.Z * 4), 0, 17);
                    // A caldera's floor must stay dry (a city stands there): its notch is cut right down to the floor.
                    bool caldera = false;
                    foreach (Volcano v in Volcanoes) if (v.Caldera && Math.Abs(v.X - lake.X) < 4 && Math.Abs(v.Z - lake.Z) < 4) caldera = true;
                    if (caldera) keep = 0;
                    // A small hollow on a big river is only a pool of that river: fill it level.
                    if (!wanted && lake.AreaKm2 < 3 && lake.OutletCell >= 0 && land.Acc[lake.OutletCell] / 1e6 > 400)
                    {
                        for (int k = 0; k < id.Length; k++) if (id[k] == lake.Id) land.H[k] = level[k];
                        cutNow++;
                        continue;
                    }
                    if (wanted || (caldera ? lake.MaxDepth < 0.05 : lake.MaxDepth <= keep + 2)) continue;
                    // Cut the outlet: follow the way the water spills, lowering the ground until it meets lower land,
                    // and cut back through the lake's shallows until deep water is reached.
                    double floor = lake.Level - (lake.MaxDepth - keep);
                    int c = lake.OutletCell; int steps = 0;
                    while (c >= 0 && land.Land[c] && steps < 4000)
                    {
                        double want = floor - 0.0004 * land.Cell * steps;
                        if (id[c] != lake.Id && level[c] <= want) break;
                        if (land.H[c] > want) land.H[c] = Math.Max(0.3, want);
                        c = from[c]; steps++;
                    }
                    CutInward(land, id, lake, level, floor);
                    cutNow++;
                }
                cut += cutNow;
                if (cutNow == 0) break;
            }

            foreach (LakeSite s in LakeSites)
            {
                if (s.Cell < 0 || id[s.Cell] == 0) { log($"  lake {s.Name}: no lake formed"); continue; }
                Lake lake = lakes[id[s.Cell] - 1];
                lake.Name = s.Name;
                if (s.Deepen > 1) Deepen(land, id, lake, level, s.Deepen);
            }
            foreach (Lake lake in lakes)
                foreach (Volcano v in Volcanoes)
                {
                    double d = Math.Sqrt((v.X - lake.X) * (v.X - lake.X) + (v.Z - lake.Z) * (v.Z - lake.Z));
                    if (v.CraterRadius > 0 && d < 6 && lake.AreaKm2 < 4 && lake.Name == null) { lake.Name = v.Lava ? v.Name : v.Name + " crater lake"; lake.Lava = v.Lava; }
                }
            double total = 0;
            foreach (Lake lake in lakes)
            {
                total += lake.AreaKm2;
                if (lake.Name != null || lake.AreaKm2 > 8)
                    log($"  lake {lake.Id} {(lake.Name ?? "(unnamed)")}: {lake.AreaKm2:F1} km2, level {lake.Level:F0} m, deepest {lake.MaxDepth:F0} m, at ({lake.X:F0}, {lake.Z:F0}) km");
            }
            log($"  {lakes.Count} lakes in all, {total:F0} km2 of water; {cut} hollows had their outlets cut down");
            return id;
        }

        private static void CutInward(Landscape land, int[] id, Lake lake, double[] level, double floor)
        {
            int n = land.N;
            var parent = new Dictionary<int, int>(); var queue = new Queue<int>();
            queue.Enqueue(lake.OutletCell); parent[lake.OutletCell] = -1;
            int found = -1;
            while (queue.Count > 0 && found < 0)
            {
                int c = queue.Dequeue(); int ci = c % n, cj = c / n;
                if (c != lake.OutletCell && land.H[c] <= floor) { found = c; break; }
                for (int q = 0; q < 8; q++)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x < 0 || z < 0 || x >= n || z >= n) continue;
                    int k = z * n + x;
                    if (parent.ContainsKey(k) || !land.Land[k] || Math.Abs(level[k] - lake.Level) > 0.5 || level[k] - land.H[k] < 0.05) continue;
                    parent[k] = c; queue.Enqueue(k);
                }
            }
            for (int c = found; c >= 0; c = parent[c]) if (land.H[c] > floor) land.H[c] = floor;
        }

        private static int[] Flood(Landscape land, List<Lake> lakes, out double[] level, out int[] from)
        {
            int n = land.N; int len = n * n;
            level = new double[len]; from = new int[len];
            var closed = new bool[len];
            var heap = new CellHeap(len / 4 + 1024);
            for (int k = 0; k < len; k++)
            {
                from[k] = -1;
                if (land.Land[k]) continue;
                closed[k] = true; level[k] = 0;
                int ci = k % n, cj = k / n;
                for (int q = 0; q < 8; q++)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x >= 0 && z >= 0 && x < n && z < n && land.Land[z * n + x]) { heap.Push(0, k); break; }
                }
            }
            while (heap.Count > 0)
            {
                int c = heap.Pop(out double lv); int ci = c % n, cj = c / n;
                for (int q = 0; q < 8; q++)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x < 0 || z < 0 || x >= n || z >= n) continue;
                    int k = z * n + x;
                    if (closed[k]) continue;
                    closed[k] = true; from[k] = c;
                    level[k] = Math.Max(land.H[k], lv);
                    heap.Push(level[k], k);
                }
            }
            var id = new int[len]; var group = new List<int>();
            double cellKm2 = land.Cell * land.Cell / 1e6;
            for (int s = 0; s < len; s++)
            {
                if (!land.Land[s] || id[s] != 0 || level[s] - land.H[s] < 0.4) continue;
                group.Clear(); group.Add(s); id[s] = -1;
                for (int g = 0; g < group.Count; g++)
                {
                    int c = group[g]; int ci = c % n, cj = c / n;
                    for (int q = 0; q < 8; q++)
                    {
                        int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                        if (x < 0 || z < 0 || x >= n || z >= n) continue;
                        int k = z * n + x;
                        if (land.Land[k] && id[k] == 0 && level[k] - land.H[k] >= 0.4 && Math.Abs(level[k] - level[s]) < 0.5) { id[k] = -1; group.Add(k); }
                    }
                }
                double area = group.Count * cellKm2, deepest = 0, sx = 0, sz = 0;
                foreach (int c in group) { deepest = Math.Max(deepest, level[c] - land.H[c]); sx += land.Xkm(c % n); sz += land.Zkm(c / n); }
                if (area < 0.3 || deepest < 1.5)
                {
                    foreach (int c in group) { land.H[c] = level[c]; id[c] = 0; }    // a puddle: level it
                    continue;
                }
                var lake = new Lake { Id = lakes.Count + 1, Level = level[s], MaxDepth = deepest, AreaKm2 = area, X = sx / group.Count, Z = sz / group.Count };
                // The outlet: the lake cell the flood reached first, coming up from lower ground.
                foreach (int c in group) if (from[c] >= 0 && id[from[c]] != -1 && (lake.OutletCell < 0)) lake.OutletCell = c;
                lakes.Add(lake);
                foreach (int c in group) id[c] = lake.Id;
            }
            return id;
        }

        private static void Deepen(Landscape land, int[] id, Lake lake, double[] level, double factor)
        {
            double deepest = 0;
            for (int k = 0; k < id.Length; k++)
            {
                if (id[k] != lake.Id) continue;
                double depth = level[k] - land.H[k];
                // Shallow near the shore, much deeper in the middle.
                double d = depth * (1 + (factor - 1) * Field.Smooth(0.15, 0.9, depth / lake.MaxDepth));
                land.H[k] = level[k] - d;
                if (d > deepest) deepest = d;
            }
            lake.MaxDepth = deepest;
        }
    }
}
