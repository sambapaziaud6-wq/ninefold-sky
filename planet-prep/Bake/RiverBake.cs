using System;
using System.Collections.Generic;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetBake
{
    /// <summary>
    /// Traces every river and stream of the finished land from its spring to the sea (or a lake), gives each
    /// a smooth course and a water surface that only ever goes down, and opens flood plains along the big ones.
    /// </summary>
    public static class RiverBake
    {
        /// <summary>A stream begins where this much land (km2) drains to one spot.</summary>
        public const double StreamKm2 = 0.75;

        public sealed class Result
        {
            public RiverNet Net;
            /// <summary>Per grid cell: the reach running through it, or -1.</summary>
            public int[] ReachOf;
            /// <summary>Per grid cell: plain area drained (m2) and the same weighted by rainfall.</summary>
            public double[] Plain, Wet;
            public bool[] ClosedLake;
        }

        /// <summary>How far below the valley floor the water runs: little for a brook, some metres for a great river.</summary>
        public static double Freeboard(double areaKm2) => 0.25 + 0.3 * RiverNet.DepthOf(areaKm2);

        public static Result Build(Landscape land, int[] lakeId, List<Finish.Lake> lakes, Action<string> log)
        {
            int n = land.N, len = n * n; double cell = land.Cell, cellArea = cell * cell;
            var res = new Result { Plain = new double[len], Wet = new double[len], ReachOf = new int[len] };

            // ---- which lakes have no way out (crater lakes, lava): water leaves them only into the air ----
            var closed = new bool[lakes.Count + 1];
            Accumulate(land, lakeId, closed, res.Plain, res.Wet);
            var lakeCatch = new double[lakes.Count + 1];
            for (int k = 0; k < len; k++) if (lakeId[k] > 0 && res.Plain[k] > lakeCatch[lakeId[k]]) lakeCatch[lakeId[k]] = res.Plain[k];
            int closedCount = 0;
            foreach (Finish.Lake lake in lakes)
            {
                double catchKm2 = lakeCatch[lake.Id] / 1e6;
                if (lake.Lava || catchKm2 < Math.Max(4.0, 5.0 * lake.AreaKm2)) { closed[lake.Id] = true; closedCount++; }
            }
            Accumulate(land, lakeId, closed, res.Plain, res.Wet);
            res.ClosedLake = closed;

            // ---- stream cells and who flows into whom ----
            double thr = StreamKm2 * 1e6;
            var stream = new bool[len];
            var first = new int[len]; var next = new int[len];
            for (int k = 0; k < len; k++) { first[k] = -1; next[k] = -1; res.ReachOf[k] = -1; }
            var mouths = new List<int>();
            for (int o = 0; o < land.OrderCount; o++) { int c = land.Order[o]; if (res.Plain[c] >= thr) stream[c] = true; }
            for (int o = 0; o < land.OrderCount; o++)
            {
                int c = land.Order[o]; if (!stream[c]) continue;
                int r = land.Recv[c];
                if (r >= 0 && land.Land[r] && stream[r] && Passes(lakeId, closed, c, r)) { next[c] = first[r]; first[r] = c; }
                else mouths.Add(c);
            }
            mouths.Sort((a, b) => res.Wet[b].CompareTo(res.Wet[a]));

            var net = new RiverNet();
            var pointIndex = new int[len];              // for a kept cell: its place in its reach's final list
            var joinCell = new bool[len];
            var stack = new Stack<(int start, int parent, int join)>();
            for (int m = mouths.Count - 1; m >= 0; m--) stack.Push((mouths[m], -1, -1));
            var cells = new List<int>();
            long points = 0; double totalKm = 0;
            while (stack.Count > 0)
            {
                var job = stack.Pop();
                int reachIndex = net.Reaches.Count;
                cells.Clear();
                for (int c = job.start; ;)
                {
                    cells.Add(c); res.ReachOf[c] = reachIndex;
                    int main = -1;
                    for (int d = first[c]; d != -1; d = next[d]) if (main == -1 || res.Wet[d] > res.Wet[main]) main = d;
                    for (int d = first[c]; d != -1; d = next[d]) if (d != main) { stack.Push((d, reachIndex, c)); joinCell[c] = true; }
                    if (main == -1) break;
                    c = main;
                }
                cells.Reverse();                         // spring first

                // The last point: where it meets its parent, or one step out to sea.
                int count = cells.Count; int extra = -1; bool toSea = false;
                if (job.parent >= 0) extra = job.join;
                else
                {
                    int r = land.Recv[job.start];
                    if (r >= 0 && !land.Land[r]) { extra = r; toSea = true; }
                }
                int total = count + (extra >= 0 ? 1 : 0);
                if (total < 2) { res.ReachOf[cells[0]] = -1; continue; }
                var x = new double[total]; var z = new double[total]; var s = new double[total]; var a = new double[total];
                var lk = new ushort[total]; var keep = new bool[total];
                for (int i = 0; i < count; i++)
                {
                    int c = cells[i];
                    x[i] = Hearthland.X0 + (c % n + 0.5) * cell; z[i] = Hearthland.Z0 + (c / n + 0.5) * cell;
                    a[i] = res.Wet[c] / 1e6;
                    int id = lakeId[c];
                    lk[i] = (ushort)id;
                    s[i] = id > 0 ? lakes[id - 1].Level : Math.Max(0.0, land.Fill[c] - Freeboard(a[i]));
                    keep[i] = joinCell[c];
                }
                Reach parent = job.parent >= 0 ? net.Reaches[job.parent] : null;
                int parentPoint = -1;
                if (parent != null)
                {
                    parentPoint = pointIndex[job.join];
                    x[count] = parent.X[parentPoint]; z[count] = parent.Z[parentPoint];
                    s[count] = parent.Surface[parentPoint]; a[count] = a[count - 1]; lk[count] = parent.Lake[parentPoint];
                }
                else if (toSea)
                {
                    x[count] = Hearthland.X0 + (extra % n + 0.5) * cell; z[count] = Hearthland.Z0 + (extra / n + 0.5) * cell;
                    s[count] = 0; a[count] = a[count - 1]; lk[count] = 0;
                }
                keep[0] = keep[total - 1] = true;
                for (int i = 1; i < total; i++) if (lk[i] != lk[i - 1]) { keep[i] = true; keep[i - 1] = true; }

                // Water never runs uphill: springs stay above everything downstream of them.
                for (int i = total - 2; i >= 0; i--) if (s[i] < s[i + 1]) s[i] = s[i + 1];

                // How lazily the water runs at each point: 1 on the plains, 0 where it tumbles down a mountain side.
                var lazy = new double[total];
                for (int i = 0; i < total; i++)
                {
                    int p0 = Math.Max(0, i - 1), p1 = Math.Min(total - 1, i + 1);
                    double run = Math.Sqrt((x[p1] - x[p0]) * (x[p1] - x[p0]) + (z[p1] - z[p0]) * (z[p1] - z[p0]));
                    lazy[i] = 1.0 - Math.Min(1.0, Math.Max(0, s[p0] - s[p1]) / Math.Max(1.0, run) / 0.012);
                }
                // Smooth the stair-steps of the grid away on the plains (bigger rivers more). Mountain streams keep
                // to the very bottom of their valleys, so they are left where the land put them.
                int passes = 3 + (int)Math.Min(12.0, Math.Sqrt(a[total - 1]) / 8.0);
                var tx = new double[total]; var tz = new double[total];
                for (int p = 0; p < passes; p++)
                {
                    for (int i = 1; i < total - 1; i++) { tx[i] = 0.25 * x[i - 1] + 0.5 * x[i] + 0.25 * x[i + 1]; tz[i] = 0.25 * z[i - 1] + 0.5 * z[i] + 0.25 * z[i + 1]; }
                    for (int i = 1; i < total - 1; i++) { x[i] += (tx[i] - x[i]) * lazy[i]; z[i] += (tz[i] - z[i]) * lazy[i]; }
                }

                // A stream coming down to a river reaches the river's level before it enters the river's banks.
                if (parent != null)
                {
                    double pa = parent.AreaKm2[parentPoint], ph = RiverNet.Width(pa) * 0.5, pf = Freeboard(pa);
                    double la = ph + 1.6 * pf + Math.Min(120.0, Math.Max(14.0, 10.0 + 4.0 * ph)) + 10.0;
                    double lx = x[total - 1] - x[total - 2], lz = z[total - 1] - z[total - 2], ll = Math.Sqrt(lx * lx + lz * lz);
                    double cap = s[total - 1] + 0.8 * pf;
                    if (ll > 1.4 * la && s[total - 2] > cap + 0.5)
                    {
                        Array.Resize(ref x, total + 1); Array.Resize(ref z, total + 1); Array.Resize(ref s, total + 1); Array.Resize(ref a, total + 1);
                        Array.Resize(ref lk, total + 1); Array.Resize(ref keep, total + 1); Array.Resize(ref lazy, total + 1);
                        int e = total;                           // the old last point moves to the new end
                        x[e] = x[e - 1]; z[e] = z[e - 1]; s[e] = s[e - 1]; a[e] = a[e - 1]; lk[e] = lk[e - 1]; keep[e] = true; lazy[e] = lazy[e - 1];
                        double f = 1.0 - la / ll;
                        x[e - 1] = x[e - 2] + lx * f; z[e - 1] = z[e - 2] + lz * f; s[e - 1] = cap; a[e - 1] = a[e - 2]; lk[e - 1] = 0; keep[e - 1] = true;
                        total++;
                    }
                }

                // Keep a point about every 400 m on the plains (the game draws a smooth curve through them), and
                // every cell in steep country, where the water's height must follow the ground closely.
                double since = 0;
                for (int i = 1; i < total - 1; i++)
                {
                    since += Math.Sqrt((x[i] - x[i - 1]) * (x[i] - x[i - 1]) + (z[i] - z[i - 1]) * (z[i] - z[i - 1]));
                    double spacing = Math.Max(400.0, cell * 1.2) * (0.3 + 0.7 * lazy[i]);
                    if (keep[i] || since >= spacing) { keep[i] = true; since = 0; }
                }
                int kept = 0; for (int i = 0; i < total; i++) if (keep[i]) kept++;
                var reach = new Reach
                {
                    Parent = job.parent, ParentIndex = parentPoint,
                    X = new float[kept], Z = new float[kept], Surface = new float[kept], AreaKm2 = new float[kept], Lake = new ushort[kept],
                };
                for (int i = 0, q = 0; i < total; i++)
                {
                    if (i < count) pointIndex[cells[i]] = keep[i] ? q : -1;
                    if (!keep[i]) continue;
                    reach.X[q] = (float)x[i]; reach.Z[q] = (float)z[i]; reach.Surface[q] = (float)s[i]; reach.AreaKm2[q] = (float)a[i]; reach.Lake[q] = lk[i];
                    if (q > 0) totalKm += Math.Sqrt((x[i] - reach.X[q - 1]) * (x[i] - reach.X[q - 1]) + (z[i] - reach.Z[q - 1]) * (z[i] - reach.Z[q - 1])) / 1000.0;
                    q++;
                }
                // Float rounding must not make the water climb.
                for (int q = kept - 2; q >= 0; q--) if (reach.Surface[q] < reach.Surface[q + 1]) reach.Surface[q] = reach.Surface[q + 1];
                // Washes of the dry lands: little rain over the whole of what they drain, and not yet a real river.
                int mouthCell = cells[count - 1];
                double wetness = res.Wet[mouthCell] / Math.Max(1.0, res.Plain[mouthCell]);
                reach.Dry = wetness < 0.27 && res.Wet[mouthCell] / 1e6 < 60.0;
                net.Reaches.Add(reach);
                points += kept;
            }

            Name(net, log);
            res.Net = net;
            log($"  {net.Reaches.Count} rivers and streams, {totalKm:F0} km of running water in all, {points} points; {closedCount} lakes without an outlet");
            return res;
        }

        private static bool Passes(int[] lakeId, bool[] closed, int c, int r)
        {
            int id = lakeId[c];
            return !(id > 0 && closed[id] && lakeId[r] != id);
        }

        private static void Accumulate(Landscape land, int[] lakeId, bool[] closed, double[] plain, double[] wet)
        {
            double area = land.Cell * land.Cell;
            for (int o = 0; o < land.OrderCount; o++) { int c = land.Order[o]; plain[c] = area; wet[c] = land.Rain[c] * area; }
            for (int o = land.OrderCount - 1; o >= 0; o--)
            {
                int c = land.Order[o]; int r = land.Recv[c];
                if (r < 0 || !land.Land[r] || !Passes(lakeId, closed, c, r)) continue;
                plain[r] += plain[c]; wet[r] += wet[c];
            }
        }

        // Our own river names, given to the great rivers in order of size once the drawn ones are named.
        private static readonly string[] MoreNames =
        {
            "The Ashwater", "The Lanternflow", "The Whitecourse", "The Stonewash", "The Mirrorbeck", "The Hollowrun",
            "The Amberwater", "The Ravenbeck", "The Thornwater", "The Mistrill", "The Goldwash", "The Wolfwater",
            "The Emberbrook", "The Saltrun", "The Harrowflow", "The Kestrel", "The Marrowater", "The Blueroot",
            "The Longmere Water", "The Cindertrickle", "The Oakwash", "The Silt", "The Moonrill", "The Brackenflow",
            "The Tarnwater", "The Heronrun", "The Dustwash", "The Pilgrim's Water", "The Ironbeck", "The Starwater",
            "The Coldrill", "The Greenwash", "The Fennrun", "The Gullwater", "The Hartbeck", "The Smokewater",
        };

        private static void Name(RiverNet net, Action<string> log)
        {
            // A drawn river's name goes to the reach that follows most of its line.
            foreach (Hearthland.Corridor cor in Hearthland.Corridors)
            {
                int best = -1; double bestScore = 0;
                for (int ri = 0; ri < net.Reaches.Count; ri++)
                {
                    Reach r = net.Reaches[ri];
                    if (r.Name != null || r.AreaKm2[r.Count - 1] < 60) continue;
                    double score = 0;
                    for (int i = 0; i < r.Count; i++)
                    {
                        double px = r.X[i] / 1000.0, pz = r.Z[i] / 1000.0;
                        for (int k = 0; k + 5 < cor.P.Length; k += 3)
                        {
                            double ax = cor.P[k], az = cor.P[k + 1], vx = cor.P[k + 3] - ax, vz = cor.P[k + 4] - az;
                            double l2 = vx * vx + vz * vz, t = l2 > 1e-9 ? Field.Clamp(((px - ax) * vx + (pz - az) * vz) / l2, 0, 1) : 0;
                            double dx = ax + vx * t - px, dz = az + vz * t - pz;
                            if (dx * dx + dz * dz < 16) { score += 1; break; }
                        }
                    }
                    if (score > bestScore) { bestScore = score; best = ri; }
                }
                if (best >= 0) net.Reaches[best].Name = cor.Name;
            }
            var order = new List<int>();
            for (int ri = 0; ri < net.Reaches.Count; ri++) { Reach r = net.Reaches[ri]; if (r.Name == null && !r.Dry && r.AreaKm2[r.Count - 1] >= 700) order.Add(ri); }
            order.Sort((p, q) => net.Reaches[q].AreaKm2[net.Reaches[q].Count - 1].CompareTo(net.Reaches[p].AreaKm2[net.Reaches[p].Count - 1]));
            for (int k = 0; k < order.Count && k < MoreNames.Length; k++) net.Reaches[order[k]].Name = MoreNames[k];
            int named = 0; foreach (Reach r in net.Reaches) if (r.Name != null) named++;
            log($"  {named} rivers named");
        }

        /// <summary>
        /// Cuts the home valley of Willowmere into the land before the last routing of the water: a gentle
        /// valley along the hand-placed course, with the river's bed lowest, so that the Silverrun truly flows
        /// that way and every side stream finds it from its own side. Call after the solve, before the lakes.
        /// </summary>
        public static void BurnWillowmere(Landscape land, Action<string> log)
        {
            int n = land.N; double cell = land.Cell;
            double[] c = Hearthland.WillowmereCourse; int m = c.Length / 3;
            double water = Hearthland.WillowmereWater;
            // Where the natural river is, above the falls and below the valley.
            int capture = Biggest(land, c[0] - 250, c[1] + 900, 700);
            double ex = c[(m - 1) * 3] - 0.414 * 1100, ez = c[(m - 1) * 3 + 1] - 0.910 * 1100;
            int rejoin = Biggest(land, ex, ez, 800);
            var px = new List<double>(); var pz = new List<double>(); var floor = new List<double>();
            double capH = land.H[capture] - 0.3;
            double topFloor = water + 0.9;
            px.Add(Hearthland.X0 + (capture % n + 0.5) * cell); pz.Add(Hearthland.Z0 + (capture / n + 0.5) * cell); floor.Add(capH);
            for (int k = 0; k < m; k++)
            {
                px.Add(c[k * 3]); pz.Add(c[k * 3 + 1]);
                floor.Add(k == 0 ? topFloor : water + 0.9);
            }
            px.Add(Hearthland.X0 + (rejoin % n + 0.5) * cell); pz.Add(Hearthland.Z0 + (rejoin / n + 0.5) * cell); floor.Add(water + 0.9);

            double along = 0; int last = -1; double bed = 0;
            for (int k = 0; k + 1 < px.Count; k++)
            {
                double run = Math.Sqrt((px[k + 1] - px[k]) * (px[k + 1] - px[k]) + (pz[k + 1] - pz[k]) * (pz[k + 1] - pz[k]));
                int steps = Math.Max(1, (int)Math.Ceiling(run / (cell * 0.2)));
                for (int q = 0; q <= steps; q++)
                {
                    double t = (double)q / steps;
                    double x = px[k] + (px[k + 1] - px[k]) * t, z = pz[k] + (pz[k + 1] - pz[k]) * t;
                    double f = floor[k] + (floor[k + 1] - floor[k]) * t;
                    double here = along + run * t;
                    int ci = (int)Math.Floor((x - Hearthland.X0) / cell), cj = (int)Math.Floor((z - Hearthland.Z0) / cell);
                    // The valley: level floor 150 m to each side, then slopes of 12 in 100.
                    int rad = (int)Math.Ceiling(1500.0 / cell);
                    for (int j = cj - rad; j <= cj + rad; j++)
                        for (int i = ci - rad; i <= ci + rad; i++)
                        {
                            if (i < 0 || j < 0 || i >= n || j >= n || !land.Land[j * n + i]) continue;
                            double dx = Hearthland.X0 + (i + 0.5) * cell - x, dz = Hearthland.Z0 + (j + 0.5) * cell - z;
                            double d = Math.Sqrt(dx * dx + dz * dz);
                            double top = f + 0.12 * Math.Max(0, d - 150.0);
                            if (land.H[j * n + i] > top) land.H[j * n + i] = top;
                        }
                    // The bed: always a little lower than the cell before it.
                    int cc = cj * n + ci;
                    if (cc != last && land.Land[cc])
                    {
                        double want = Math.Min(f - 0.35 - 0.0001 * here, last >= 0 ? bed - 0.01 : double.MaxValue);
                        if (land.H[cc] > want) land.H[cc] = want;
                        bed = land.H[cc]; last = cc;
                    }
                }
                along += run;
            }
            // Below the valley the water must keep falling: ease the natural bed down until it does so by itself.
            int guard = 0;
            for (int cc = land.Recv[rejoin]; cc >= 0 && land.Land[cc] && guard < 4000; cc = land.Recv[cc], guard++)
            {
                double want = bed - 0.0003 * cell;
                if (land.H[cc] <= want) break;
                land.H[cc] = Math.Max(0.3, want); bed = land.H[cc];
            }
            // The village stands on a gentle shelf beside its river: nothing within a kilometre towers over the green.
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                {
                    int k = j * n + i; if (!land.Land[k]) continue;
                    double r = Math.Sqrt(land.Xkm(i) * land.Xkm(i) + land.Zkm(j) * land.Zkm(j)) * 1000.0;
                    if (r < 1200) land.H[k] = Math.Min(land.H[k], Hearthland.WillowmereGreen + 0.3 + 0.06 * Math.Max(0, r - 170));
                }
            log($"Willowmere: home valley cut along the placed course; river taken in at {capH:F1} m, {guard} cells of bed eased below the valley");
        }

        /// <summary>
        /// Makes the falls at the head of the home valley: all the land that drains over their lip is lifted by
        /// the height of the falls, as one block. Nothing inside it changes its slope, so every stream there
        /// runs as before; the only new step is the one the river pours over (a band of hard rock across its bed).
        /// </summary>
        public static void RaiseFalls(Landscape land, Action<string> log)
        {
            int n = land.N, len = n * n; double cell = land.Cell;
            double[] c = Hearthland.WillowmereCourse; int lip = Hearthland.WillowmereLip;
            int ci = (int)Math.Floor((c[lip * 3] - Hearthland.X0) / cell), cj = (int)Math.Floor((c[lip * 3 + 1] - Hearthland.Z0) / cell);
            int top = cj * n + ci;
            land.Route(10, true);
            var state = new byte[len];                  // 1 drains over the lip, 2 does not, 3 being followed
            state[top] = 1;
            var path = new List<int>();
            for (int k = 0; k < len; k++)
            {
                if (!land.Land[k] || state[k] != 0) continue;
                path.Clear(); int q = k;
                while (q >= 0 && land.Land[q] && state[q] == 0) { path.Add(q); state[q] = 3; q = land.Recv[q]; }
                byte s = q >= 0 && land.Land[q] && state[q] == 1 ? (byte)1 : (byte)2;
                foreach (int p in path) state[p] = s;
            }
            int count = 0;
            for (int k = 0; k < len; k++) if (state[k] == 1) { land.H[k] += Hearthland.WillowmereFalls; count++; }
            log($"Willowmere: {count * cell * cell / 1e6:F0} km2 of land above the falls lifted by {Hearthland.WillowmereFalls:F0} m");
        }

        private static int Biggest(Landscape land, double x, double z, double radius)
        {
            int n = land.N; double cell = land.Cell;
            int ci = (int)Math.Floor((x - Hearthland.X0) / cell), cj = (int)Math.Floor((z - Hearthland.Z0) / cell), rad = (int)Math.Ceiling(radius / cell);
            int best = cj * n + ci;
            for (int j = cj - rad; j <= cj + rad; j++)
                for (int i = ci - rad; i <= ci + rad; i++)
                    if (i >= 0 && j >= 0 && i < n && j < n && land.Land[j * n + i] && land.Acc[j * n + i] > land.Acc[best]) best = j * n + i;
            return best;
        }

        /// <summary>
        /// Lays the Silverrun on its hand-placed course through Willowmere (falls, old river bed, village pond,
        /// the new outflow), with the water level the village was built for. Streams that used to join it there
        /// are led to the new course without crossing the village.
        /// </summary>
        public static void PinWillowmere(RiverNet net, Action<string> log)
        {
            double[] c = Hearthland.WillowmereCourse; int m = c.Length / 3;
            // The river: the one passing closest to the top of the falls that is big enough to be it.
            int ri = -1, iNear = -1; double best = double.MaxValue;
            for (int k = 0; k < net.Reaches.Count; k++)
            {
                Reach r = net.Reaches[k];
                for (int i = 0; i < r.Count; i++)
                {
                    if (r.AreaKm2[i] < 100) continue;
                    double dx = r.X[i] - c[0], dz = r.Z[i] - c[1], d = dx * dx + dz * dz;
                    if (d < best) { best = d; ri = k; iNear = i; }
                }
            }
            if (ri < 0) { log("  Willowmere: no river found to pin"); return; }
            Reach s = net.Reaches[ri];
            // Leave the natural course half a kilometre above the falls, rejoin it 600 m beyond the last placed point.
            int iA = iNear;
            while (iA > 0 && Dist(s, iA, c[0], c[1]) < 500) iA--;
            int iEnd = iNear; best = double.MaxValue;
            for (int i = iNear; i < s.Count; i++) { double d = Dist(s, i, c[(m - 1) * 3], c[(m - 1) * 3 + 1]); if (d < best) { best = d; iEnd = i; } }
            int iB = iEnd;
            while (iB < s.Count - 1 && (Dist(s, iB, c[(m - 1) * 3], c[(m - 1) * 3 + 1]) < 600 || s.Z[iB] > c[(m - 1) * 3 + 1] - 300)) iB++;
            int oldCount = s.Count, newCount = iA + 1 + m + (oldCount - iB);
            var X = new float[newCount]; var Z = new float[newCount]; var S = new float[newCount]; var A = new float[newCount];
            var L = new ushort[newCount]; var F = new bool[newCount];
            for (int i = 0; i <= iA; i++) { X[i] = s.X[i]; Z[i] = s.Z[i]; S[i] = s.Surface[i]; A[i] = s.AreaKm2[i]; L[i] = s.Lake[i]; }
            double water = Hearthland.WillowmereWater;
            for (int k = 0; k < m; k++)
            {
                int q = iA + 1 + k;
                X[q] = (float)c[k * 3]; Z[q] = (float)c[k * 3 + 1]; F[q] = true;
                double hw = c[k * 3 + 2], root = (2 * hw - 1.5) / 1.1;
                A[q] = (float)(root * root);                              // the drained area that gives this width
                int lip = Hearthland.WillowmereLip, pond = Hearthland.WillowmerePond;
                if (k <= lip) S[q] = (float)(water + Hearthland.WillowmereFalls);   // the river above its falls
                else if (k <= pond) S[q] = (float)water;                  // level from the foot of the falls to the pond, as it always was
                else S[q] = (float)(water - 0.25 * (k - pond) / (m - 1 - pond)); // a slight fall along the outflow
            }
            for (int i = iB; i < oldCount; i++)
            {
                int q = iA + 1 + m + (i - iB);
                X[q] = s.X[i]; Z[q] = s.Z[i]; A[q] = s.AreaKm2[i]; L[q] = s.Lake[i];
                S[q] = (float)Math.Min(s.Surface[i], water - 0.25);
            }
            for (int q = newCount - 2; q >= 0; q--) if (S[q] < S[q + 1] && !F[q]) S[q] = S[q + 1];
            s.X = X; s.Z = Z; s.Surface = S; s.AreaKm2 = A; s.Lake = L; s.Fixed = F;
            if (s.Name == null) s.Name = "The Silverrun";

            // Streams that joined along the replaced stretch.
            int moved = 0, crossing = 0;
            foreach (Reach t in net.Reaches)
            {
                if (t.Parent != ri || t.ParentIndex < 0) continue;
                if (t.ParentIndex <= iA) continue;
                if (t.ParentIndex >= iB) { t.ParentIndex += newCount - oldCount; continue; }
                // Join the nearest placed point that is well clear of the village; from the west, join below the valley instead.
                int n = t.Count; double px = t.X[Math.Max(0, n - 2)], pz = t.Z[Math.Max(0, n - 2)];
                int pick = -1; double bd = double.MaxValue;
                for (int q = iA + 1; q < newCount; q++)
                {
                    if (q > iA + m + 6) break;
                    if (X[q] * X[q] + Z[q] * Z[q] < 330.0 * 330.0) continue;
                    if (SegmentToOrigin(px, pz, X[q], Z[q]) < 260.0) continue;
                    double d = (X[q] - px) * (X[q] - px) + (Z[q] - pz) * (Z[q] - pz);
                    if (d < bd) { bd = d; pick = q; }
                }
                if (pick < 0) { pick = iA + 1 + m; crossing++; }
                t.ParentIndex = pick; t.X[n - 1] = X[pick]; t.Z[n - 1] = Z[pick]; t.Surface[n - 1] = S[pick];
                moved++;
            }
            // No other stream may run through the village: any that would is led round it, 330 m from the green.
            int skirted = 0;
            for (int k = 0; k < net.Reaches.Count; k++)
            {
                if (k == ri) continue;
                Reach t = net.Reaches[k];
                for (int i = 0; i < t.Count; i++)
                {
                    double d = Math.Sqrt(t.X[i] * (double)t.X[i] + t.Z[i] * (double)t.Z[i]);
                    if (d >= 330.0) continue;
                    if (i == t.Count - 1 && t.Parent == ri) continue;          // its meeting point is the river's own
                    double ux = d > 1 ? t.X[i] / d : -1, uz = d > 1 ? t.Z[i] / d : 0;
                    t.X[i] = (float)(ux * 330.0); t.Z[i] = (float)(uz * 330.0);
                    skirted++;
                }
            }
            log($"  Willowmere: {skirted} points of other streams moved out of the village");
            log($"  Willowmere: the Silverrun follows its placed course ({m} points, water at {water:F1} m below falls of {Hearthland.WillowmereFalls:F0} m); {moved} side streams led to it, {crossing} of them could not avoid the village");
        }

        private static double Dist(Reach r, int i, double x, double z) => Math.Sqrt((r.X[i] - x) * (r.X[i] - x) + (r.Z[i] - z) * (r.Z[i] - z));

        private static double SegmentToOrigin(double ax, double az, double bx, double bz)
        {
            double vx = bx - ax, vz = bz - az, l2 = vx * vx + vz * vz;
            double t = l2 > 1e-9 ? Math.Max(0, Math.Min(1, (-ax * vx - az * vz) / l2)) : 0;
            double x = ax + vx * t, z = az + vz * t;
            return Math.Sqrt(x * x + z * z);
        }

        /// <summary>
        /// Once the ground is final, sets every river's water to run just below its own valley floor, never
        /// uphill, and to meet the river it joins at that river's level. Call before saving.
        /// </summary>
        public static void Settle(RiverNet net, Dem dem)
        {
            foreach (Reach r in net.Reaches)
            {
                int n = r.Count;
                for (int i = 0; i < n - 1; i++)
                {
                    if (r.Lake[i] != 0 || (r.Fixed != null && r.Fixed[i])) continue;
                    double ground = dem.At(r.X[i], r.Z[i]) - Freeboard(r.AreaKm2[i]);
                    if (ground < r.Surface[i]) r.Surface[i] = (float)Math.Max(0.0, ground);
                }
                if (r.Parent >= 0 && r.ParentIndex >= 0) r.Surface[n - 1] = net.Reaches[r.Parent].Surface[r.ParentIndex];
                float last = r.Surface[n - 1];
                for (int i = 1; i < n - 1; i++) if (r.Surface[i] > r.Surface[i - 1] && !(r.Fixed != null && r.Fixed[i])) r.Surface[i] = r.Surface[i - 1];
                for (int i = n - 2; i >= 0; i--) if (r.Surface[i] < r.Surface[i + 1]) r.Surface[i] = r.Surface[i + 1];
                if (r.Surface[n - 1] != last) r.Surface[n - 1] = last;
            }
            net.Index();
        }

        /// <summary>
        /// Opens the valley floor along every river so the land beside the water is never a wall the river
        /// could not have cut: a flat flood plain as wide as the river's bends, then gentle valley sides.
        /// Only ever lowers ground, and never below the river's own bank.
        /// </summary>
        public static int OpenValleys(Landscape land, int[] lakeId, RiverNet net)
        {
            int n = land.N; double cell = land.Cell; int lowered = 0;
            // Where the water was placed by hand it cannot be moved to suit the ground, so the cell that carries
            // it keeps its bank: the gorge below a waterfall must not eat the lip the water pours over.
            var hold = new Dictionary<int, double>();
            foreach (Reach r in net.Reaches)
            {
                if (r.Fixed == null) continue;
                for (int i = 0; i < r.Count; i++)
                {
                    if (!r.Fixed[i]) continue;
                    int hi = (int)Math.Floor((r.X[i] - Hearthland.X0) / cell), hj = (int)Math.Floor((r.Z[i] - Hearthland.Z0) / cell);
                    if (hi < 0 || hj < 0 || hi >= n || hj >= n) continue;
                    double keep = r.Surface[i] + Freeboard(r.AreaKm2[i]);
                    if (!hold.TryGetValue(hj * n + hi, out double had) || keep > had) hold[hj * n + hi] = keep;
                }
            }
            foreach (Reach r in net.Reaches)
            {
                for (int i = 0; i + 1 < r.Count; i++)
                {
                    if (r.Lake[i] != 0 && r.Lake[i + 1] != 0) continue;
                    double ax = r.X[i], az = r.Z[i], bx = r.X[i + 1], bz = r.Z[i + 1];
                    double run = Math.Sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
                    double slope = Math.Max(0, r.Surface[i] - r.Surface[i + 1]) / Math.Max(1.0, run);
                    int steps = Math.Max(1, (int)Math.Ceiling(run / (cell * 0.5)));
                    for (int k = 0; k <= steps; k++)
                    {
                        double t = (double)k / steps;
                        double px = ax + (bx - ax) * t, pz = az + (bz - az) * t;
                        double area = r.AreaKm2[i] + (r.AreaKm2[i + 1] - r.AreaKm2[i]) * t;
                        double surf = r.Surface[i] + (r.Surface[i + 1] - r.Surface[i]) * t;
                        double w = RiverNet.Width(area);
                        double lazy = 1.0 - Math.Min(1.0, slope / 0.012);
                        double flat = w * 0.5 + Math.Min(420.0, 2.6 * w) * lazy + 0.35 * cell;
                        double bank = surf + Freeboard(area);
                        // Valley sides: bluffs in the lowlands, as steep as the rock holds where a mountain stream cuts down.
                        double side = 0.35 + (2.2 - 0.35) * Math.Min(1.0, slope / 0.03);
                        int rad = (int)Math.Ceiling((flat + 2.5 * cell) / cell);
                        int ci = (int)Math.Floor((px - Hearthland.X0) / cell), cj = (int)Math.Floor((pz - Hearthland.Z0) / cell);
                        for (int j = cj - rad; j <= cj + rad; j++)
                            for (int ii = ci - rad; ii <= ci + rad; ii++)
                            {
                                if (ii < 0 || j < 0 || ii >= n || j >= n) continue;
                                int c = j * n + ii;
                                if (!land.Land[c] || lakeId[c] > 0) continue;
                                double dx = Hearthland.X0 + (ii + 0.5) * cell - px, dz = Hearthland.Z0 + (j + 0.5) * cell - pz;
                                double d = Math.Sqrt(dx * dx + dz * dz);
                                if (slope >= 0.03 && d > flat) continue;      // a mountain torrent leaves its valley walls alone
                                double top = bank + side * Math.Max(0, d - flat);
                                if (d > flat && land.H[c] - top > 25.0) continue; // real hills and crater walls stay; only low banks are eased
                                if (hold.TryGetValue(c, out double keep) && top < keep) top = keep;
                                if (land.H[c] > top) { land.H[c] = top; lowered++; }
                            }
                    }
                }
            }
            return lowered;
        }

        /// <summary>
        /// Keeps two rings of land around every lake above its water (a natural dam is never one cell thin),
        /// so the smooth ground the game reads cannot dip below the lake outside the lake. The outflowing river
        /// still cuts its own notch through the rim.
        /// </summary>
        public static int HardenLakeRims(Landscape land, int[] lakeId, List<Finish.Lake> lakes)
        {
            int n = land.N, len = n * n, raised = 0;
            var ring = new byte[len]; var level = new double[len];
            for (int pass = 1; pass <= 2; pass++)
                for (int k = 0; k < len; k++)
                {
                    bool src = pass == 1 ? lakeId[k] > 0 : ring[k] == 1;
                    if (!src) continue;
                    double lv = pass == 1 ? lakes[lakeId[k] - 1].Level : level[k];
                    int ci = k % n, cj = k / n;
                    for (int q = 0; q < 8; q++)
                    {
                        int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                        if (x < 0 || z < 0 || x >= n || z >= n) continue;
                        int c = z * n + x;
                        if (!land.Land[c] || lakeId[c] > 0) continue;
                        if (ring[c] == 0) { ring[c] = (byte)pass; level[c] = lv; }
                        else if (ring[c] == pass && lv > level[c]) level[c] = lv;
                    }
                }
            for (int k = 0; k < len; k++)
            {
                if (ring[k] == 0) continue;
                double want = level[k] + (ring[k] == 1 ? 1.5 : 0.75);
                if (land.H[k] < want) { land.H[k] = want; raised++; }
            }
            // Shallows: the first lake cells in from the shore are wading depth, so the shoreline is a slope, not a step.
            for (int k = 0; k < len; k++)
            {
                if (lakeId[k] == 0) continue;
                int ci = k % n, cj = k / n; bool shore = false;
                for (int q = 0; q < 8 && !shore; q++)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x >= 0 && z >= 0 && x < n && z < n && lakeId[z * n + x] == 0) shore = true;
                }
                double lv = lakes[lakeId[k] - 1].Level;
                if (shore && land.H[k] < lv - 2.5) land.H[k] = lv - 2.5;
                if (land.H[k] > lv - 0.4) land.H[k] = lv - 0.4;
            }
            return raised;
        }
    }
}
