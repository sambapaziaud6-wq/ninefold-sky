using System;
using System.Collections.Generic;

namespace Ninefold.PlanetCore
{
    public enum TrailKind : byte { Path, Steps, Bridge, Ford }

    public struct TrailPoint
    {
        public double X, Z;
        /// <summary>Altitude of the walking surface: the ground eased over a few metres, or a bridge's level deck.</summary>
        public double Altitude;
        /// <summary>Altitude of the natural ground (or the river bed) under it.</summary>
        public double Ground;
        public TrailKind Kind;
    }

    /// <summary>What a way may ask of the land. Grades and slopes are rise over run.</summary>
    public sealed class TrailRules
    {
        /// <summary>Spacing of the search, in metres. Long ways are searched more coarsely by themselves.</summary>
        public double Cell = 20.0;
        /// <summary>
        /// Spacing of the ground mesh the way will be laid on (0 = the exact ground). A mesh widens every brook
        /// and its banks to hold them, so beside a brook its ground lies lower than the exact ground; a way
        /// found with the mesh's spacing follows the ground the player will see.
        /// </summary>
        public double Grid = 0.0;
        /// <summary>The grade it would rather keep: steeper costs more and more, so it zigzags instead.</summary>
        public double EasyGrade = 0.14;
        /// <summary>Steeper than this it is built as steps.</summary>
        public double StepsGrade = 0.22;
        /// <summary>Nothing steeper is ever built.</summary>
        public double MaxGrade = 0.38;
        /// <summary>Hillsides steeper than this are costly to cut a ledge into; steeper than MaxSide, impossible.</summary>
        public double EasySide = 0.6, MaxSide = 1.4;
        /// <summary>The widest river an ordinary bridge will cross, in metres.</summary>
        public double BridgeMax = PlanetRules.BridgeMaxWidth;
        /// <summary>
        /// The widest river a great bridge will cross (a chain bridge on a path, a many-arched stone bridge on a
        /// road). It costs four times an ordinary bridge for each metre, so a way goes a few kilometres round to a
        /// narrow place first. Nothing wider is crossed, unless a way that is already there crosses it.
        /// </summary>
        public double GreatBridgeMax = 120.0;
        /// <summary>How much cheaper it is to follow a way that is already there (0..1).</summary>
        public double Reuse = 0.35;

        /// <summary>A cart road: gentle, wide loops, keeps off steep hillsides.</summary>
        public static TrailRules Road => new TrailRules { Cell = 30.0, EasyGrade = 0.06, StepsGrade = 9.0, MaxGrade = 0.13, EasySide = 0.35, MaxSide = 0.9, GreatBridgeMax = 260.0 };
        /// <summary>A foot and mule path: zigzags up a mountainside.</summary>
        public static TrailRules Path => new TrailRules();
        /// <summary>A stone stairway to a mountain sect: goes where a path cannot, mostly as steps.</summary>
        public static TrailRules Stairway => new TrailRules { EasyGrade = 0.30, StepsGrade = 0.22, MaxGrade = 0.62, EasySide = 0.8, MaxSide = 1.8, GreatBridgeMax = 0.0 };
    }

    public sealed class Trail
    {
        public bool Found;
        /// <summary>The way, a point every five metres or so, from the start to the end.</summary>
        public readonly List<TrailPoint> Points = new List<TrailPoint>();
        public double Length, Climb, Descent, Steepest, StepsLength;
        /// <summary>The most the walking surface stands above the natural ground on land (causeways and step walls).</summary>
        public double HighestFill;
        public int Bridges, Fords;
        /// <summary>The longest water crossing on a bridge, in metres.</summary>
        public double LongestBridge;
        /// <summary>How many places the search looked at, and the spacing it used.</summary>
        public int Searched; public double Cell;

        /// <summary>
        /// Remembers this way, so that later ones join it instead of running beside it, and cross water on its
        /// bridges. The set can be shared by ways of every kind (a path joins a road), whatever spacing each was
        /// searched with.
        /// </summary>
        public void Mark(HashSet<long> used)
        {
            if (used == null) return;
            for (int i = 0; i < Points.Count; i++) TrailFinder.MarkPoint(used, Points[i].X, Points[i].Z);
        }
    }

    /// <summary>
    /// Finds the way a road-builder would take between two places: the cheapest in effort, where effort grows
    /// with the grade, with the steepness of the hillside a ledge must be cut into, with water to bridge and with
    /// snow. On a steep mountain that is a zigzag; across a range it is the pass; over a river it is the
    /// narrowest crossing near the line. (The method of Galin and others for roads on terrain: a shortest path
    /// over a grid with many headings, costed along each step.)
    /// </summary>
    public static class TrailFinder
    {
        // Thirty-two headings: every step of up to three cells that is not a multiple of a shorter one.
        private static readonly int[] StepX, StepZ;
        static TrailFinder()
        {
            var xs = new List<int>(); var zs = new List<int>();
            for (int dz = -3; dz <= 3; dz++)
                for (int dx = -3; dx <= 3; dx++)
                {
                    if (dx == 0 && dz == 0) continue;
                    if (Gcd(Math.Abs(dx), Math.Abs(dz)) != 1) continue;
                    xs.Add(dx); zs.Add(dz);
                }
            StepX = xs.ToArray(); StepZ = zs.ToArray();
        }
        private static int Gcd(int a, int b) { while (b != 0) { int t = a % b; a = b; b = t; } return a; }

        private const byte Unknown = 0, Land = 1, FordHere = 2, BridgeHere = 3, Blocked = 4, GreatBridgeHere = 5, Snow = 16, Used = 32;
        private const int MaxNodes = 3_000_000;

        public static long Key(double x, double z, double cell) => ((long)Math.Round(x / cell) << 32) ^ (uint)(int)Math.Round(z / cell);

        // Ways are remembered on a ten-metre lattice of their own, with a coarse one beside it that says quickly
        // where no way is near.
        private const double MarkCell = 10.0, CoarseCell = 320.0;
        private const long CoarseTag = 1L << 60;

        internal static void MarkPoint(HashSet<long> used, double x, double z)
        {
            used.Add(Key(x, z, MarkCell));
            used.Add(Key(x, z, CoarseCell) ^ CoarseTag);
        }

        /// <summary>Whether a remembered way passes within the given distance of a place (as a square).</summary>
        public static bool Near(HashSet<long> used, double x, double z, double within)
        {
            if (used == null || used.Count == 0) return false;
            int cx0 = (int)Math.Round((x - within) / CoarseCell), cx1 = (int)Math.Round((x + within) / CoarseCell);
            int cz0 = (int)Math.Round((z - within) / CoarseCell), cz1 = (int)Math.Round((z + within) / CoarseCell);
            bool any = false;
            for (int ix = cx0; ix <= cx1 && !any; ix++)
                for (int iz = cz0; iz <= cz1; iz++)
                    if (used.Contains((((long)ix << 32) ^ (uint)iz) ^ CoarseTag)) { any = true; break; }
            if (!any) return false;
            int x0 = (int)Math.Round((x - within) / MarkCell), x1 = (int)Math.Round((x + within) / MarkCell);
            int z0 = (int)Math.Round((z - within) / MarkCell), z1 = (int)Math.Round((z + within) / MarkCell);
            for (int ix = x0; ix <= x1; ix++)
                for (int iz = z0; iz <= z1; iz++)
                    if (used.Contains(((long)ix << 32) ^ (uint)iz)) return true;
            return false;
        }

        public static Trail Find(Continent world, double ax, double az, double bx, double bz, TrailRules rules = null, HashSet<long> used = null)
        {
            rules = rules ?? TrailRules.Path;
            double straight = Math.Sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
            // Near the straight line first; when nothing is found there (a wide river, a wall of rock), once more
            // with room to go far round.
            Trail trail = Find(world, ax, az, bx, bz, rules, used, Math.Max(1500.0, 0.45 * straight));
            if (!trail.Found)
            {
                Trail wide = Find(world, ax, az, bx, bz, rules, used, Math.Max(6000.0, 1.2 * straight));
                wide.Searched += trail.Searched;
                trail = wide;
            }
            return trail;
        }

        private static Trail Find(Continent world, double ax, double az, double bx, double bz, TrailRules rules, HashSet<long> used, double margin)
        {
            var trail = new Trail();
            double cell = rules.Cell;
            int gx0, gz0, w, h;
            while (true)
            {
                gx0 = (int)Math.Floor((Math.Min(ax, bx) - margin) / cell); gz0 = (int)Math.Floor((Math.Min(az, bz) - margin) / cell);
                w = (int)Math.Ceiling((Math.Max(ax, bx) + margin) / cell) - gx0 + 1; h = (int)Math.Ceiling((Math.Max(az, bz) + margin) / cell) - gz0 + 1;
                if ((long)w * h <= MaxNodes) break;
                cell *= 1.25;
            }
            trail.Cell = cell;
            var grid = new Grid(world, rules, cell, gx0, gz0, w, h, used);

            int start = grid.Nearest(ax, az), goal = grid.Nearest(bx, bz);
            if (start < 0 || goal < 0) return trail;

            var cost = new float[w * h]; var parent = new int[w * h]; var closed = new bool[w * h];
            for (int k = 0; k < cost.Length; k++) cost[k] = float.MaxValue;
            var heap = new Heap(4096);
            double least = used != null ? rules.Reuse : 1.0;
            int goalX = goal % w, goalZ = goal / w;
            cost[start] = 0; parent[start] = -1; heap.Push(0, start);
            bool reached = false;
            while (heap.Count > 0)
            {
                int c = heap.Pop();
                if (closed[c]) continue;
                closed[c] = true; trail.Searched++;
                if (c == goal) { reached = true; break; }
                int cx = c % w, cz = c / w;
                bool onUsed = grid.IsUsed(c);
                for (int q = 0; q < StepX.Length; q++)
                {
                    int nx = cx + StepX[q], nz = cz + StepZ[q];
                    if (nx < 1 || nz < 1 || nx >= w - 1 || nz >= h - 1) continue;
                    int n = nz * w + nx;
                    if (closed[n]) continue;
                    double step = grid.StepCost(cx, cz, StepX[q], StepZ[q]);
                    if (double.IsInfinity(step)) continue;
                    if (onUsed && grid.IsUsed(n)) step *= rules.Reuse;
                    float g = (float)(cost[c] + step);
                    if (g >= cost[n]) continue;
                    cost[n] = g; parent[n] = c;
                    double dx = (nx - goalX) * cell, dz = (nz - goalZ) * cell;
                    heap.Push((float)(g + least * Math.Sqrt(dx * dx + dz * dz)), n);
                }
            }
            if (!reached) return trail;

            // ---- the way as a line: through the grid places, corners eased, a point every five metres ----
            var nodes = new List<int>();
            for (int c = goal; c >= 0; c = parent[c]) nodes.Add(c);
            nodes.Reverse();
            var line = new List<double>();
            line.Add(ax); line.Add(az);
            for (int i = 0; i < nodes.Count; i++)
            {
                int cx = nodes[i] % w, cz = nodes[i] / w;
                if (i == 0 || i == nodes.Count - 1) continue;                // the ends are the asked places themselves
                line.Add((gx0 + cx) * cell); line.Add((gz0 + cz) * cell);
            }
            line.Add(bx); line.Add(bz);
            for (int pass = 0; pass < 2; pass++) line = Ease(line);
            Lay(world, rules, line, trail);
            trail.Found = true;
            return trail;
        }

        // Cuts each corner a quarter of the way along its two sides (twice over, this turns a kinked line into a curve).
        private static List<double> Ease(List<double> p)
        {
            int n = p.Count / 2;
            if (n < 3) return p;
            var q = new List<double>(p.Count * 2) { p[0], p[1] };
            for (int i = 0; i + 1 < n; i++)
            {
                double x0 = p[i * 2], z0 = p[i * 2 + 1], x1 = p[i * 2 + 2], z1 = p[i * 2 + 3];
                if (i > 0) { q.Add(x0 * 0.75 + x1 * 0.25); q.Add(z0 * 0.75 + z1 * 0.25); }
                if (i + 2 < n) { q.Add(x0 * 0.25 + x1 * 0.75); q.Add(z0 * 0.25 + z1 * 0.75); }
            }
            q.Add(p[p.Count - 2]); q.Add(p[p.Count - 1]);
            return q;
        }

        private static void Lay(Continent world, TrailRules rules, List<double> line, Trail trail)
        {
            const double spacing = 5.0;
            var pts = trail.Points;
            int n = line.Count / 2;
            double carry = 0;
            for (int i = 0; i + 1 < n; i++)
            {
                double x0 = line[i * 2], z0 = line[i * 2 + 1], x1 = line[i * 2 + 2], z1 = line[i * 2 + 3];
                double len = Math.Sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0));
                if (len < 1e-6) continue;
                double d = carry;
                for (; d < len; d += spacing) pts.Add(At(world, rules.Grid, x0 + (x1 - x0) * d / len, z0 + (z1 - z0) * d / len));
                carry = d - len;
            }
            pts.Add(At(world, rules.Grid, line[line.Count - 2], line[line.Count - 1]));

            // A run of water is one crossing: a bridge with a level deck from bank to bank, unless all of it can be waded.
            for (int i = 0; i < pts.Count; i++)
            {
                if (pts[i].Kind != TrailKind.Bridge && pts[i].Kind != TrailKind.Ford) continue;
                int j = i; bool bridge = false;
                while (j < pts.Count && (pts[j].Kind == TrailKind.Bridge || pts[j].Kind == TrailKind.Ford)) { bridge |= pts[j].Kind == TrailKind.Bridge; j++; }
                if (bridge)
                {
                    int a = Math.Max(0, i - 1), b = Math.Min(pts.Count - 1, j);
                    double from = pts[a].Altitude, to = pts[b].Altitude, top = double.MinValue;
                    for (int k = i; k < j; k++) top = Math.Max(top, pts[k].Altitude);
                    for (int k = i; k < j; k++)
                    {
                        TrailPoint p = pts[k];
                        double t = (k - a) / (double)Math.Max(1, b - a);
                        p.Kind = TrailKind.Bridge; p.Altitude = Math.Max(top, from + (to - from) * t);
                        pts[k] = p;
                    }
                    trail.Bridges++;
                    double across = 0;
                    for (int k = Math.Max(1, i); k <= Math.Min(pts.Count - 1, j); k++) across += Math.Sqrt(Math.Pow(pts[k].X - pts[k - 1].X, 2) + Math.Pow(pts[k].Z - pts[k - 1].Z, 2));
                    if (across > trail.LongestBridge) trail.LongestBridge = across;
                }
                else trail.Fords++;
                i = j - 1;
            }

            // The walking surface: never below the ground, never steeper than allowed. Where that lifts it more
            // than two metres clear of the ground it is a span over a gully.
            var deck = new double[pts.Count]; var run0 = new double[pts.Count];
            for (int i = 0; i < pts.Count; i++) deck[i] = pts[i].Altitude;
            for (int i = 1; i < pts.Count; i++) run0[i] = Math.Sqrt(Math.Pow(pts[i].X - pts[i - 1].X, 2) + Math.Pow(pts[i].Z - pts[i - 1].Z, 2));
            Deck(deck, run0, rules.MaxGrade);
            bool span = false;
            for (int i = 0; i < pts.Count; i++)
            {
                TrailPoint p = pts[i]; p.Altitude = deck[i];
                if (p.Kind == TrailKind.Path)
                {
                    double fill = deck[i] - p.Ground;
                    if (fill > trail.HighestFill) trail.HighestFill = fill;
                    if (fill > 2.0) { p.Kind = TrailKind.Bridge; if (!span) trail.Bridges++; span = true; } else span = false;
                }
                else span = false;
                pts[i] = p;
            }

            // Length; climb and descent counted on the lie of the land over twenty-five metres, not on every bump.
            double lastLevel = double.NaN;
            for (int i = 0; i < pts.Count; i++)
            {
                if (i + 1 < pts.Count) trail.Length += run0[i + 1];
                if (i % 5 != 0 && i != pts.Count - 1) continue;
                if (!double.IsNaN(lastLevel)) { double rise = deck[i] - lastLevel; if (rise > 0) trail.Climb += rise; else trail.Descent -= rise; }
                lastLevel = deck[i];
            }
            for (int i = 0; i < pts.Count; i++)
            {
                int a = Math.Max(0, i - 1), b = Math.Min(pts.Count - 1, i + 2);
                double run = 0;
                for (int k = a; k < b; k++) run += Math.Sqrt(Math.Pow(pts[k + 1].X - pts[k].X, 2) + Math.Pow(pts[k + 1].Z - pts[k].Z, 2));
                if (run < 1) continue;
                double grade = Math.Abs(pts[b].Altitude - pts[a].Altitude) / run;
                if (grade > trail.Steepest) trail.Steepest = grade;
                if (grade > rules.StepsGrade && pts[i].Kind == TrailKind.Path)
                {
                    TrailPoint p = pts[i]; p.Kind = TrailKind.Steps; pts[i] = p;
                    trail.StepsLength += spacing;
                }
            }
        }

        /// <summary>
        /// Turns ground heights along a way into its walking surface: the lowest surface that is nowhere below
        /// the ground and nowhere steeper than the grade allowed. Hollows are filled (a causeway, a flight of
        /// steps on a wall), never dug. <paramref name="run"/>[i] is the distance from point i - 1 to point i.
        /// Whoever lays the way on a mesh should give this the mesh's own heights.
        /// </summary>
        public static void Deck(double[] altitude, double[] run, double maxGrade)
        {
            for (int i = 1; i < altitude.Length; i++) altitude[i] = Math.Max(altitude[i], altitude[i - 1] - maxGrade * run[i]);
            for (int i = altitude.Length - 2; i >= 0; i--) altitude[i] = Math.Max(altitude[i], altitude[i + 1] - maxGrade * run[i + 1]);
        }

        private static TrailPoint At(Continent world, double grid, double x, double z)
        {
            GroundSample s = world.Sample(x, z, grid);
            var p = new TrailPoint { X = x, Z = z, Ground = s.Ground, Altitude = s.Ground, Kind = TrailKind.Path };
            if (s.Wet)
            {
                bool wade = s.Kind == WaterKind.River && s.Depth < PlanetRules.FordDepth && s.Speed < 1.5;
                p.Kind = wade ? TrailKind.Ford : TrailKind.Bridge;
                if (!wade) p.Altitude = s.Water + 0.8;
            }
            return p;
        }

        // ---- the land as the search sees it: read once for each place, on first need ----
        private sealed class Grid
        {
            private readonly Continent _world; private readonly TrailRules _rules;
            private readonly double _cell; private readonly int _gx0, _gz0, _w, _h;
            private readonly float[] _height, _side; private readonly byte[] _flag;
            private readonly HashSet<long> _used;

            public Grid(Continent world, TrailRules rules, double cell, int gx0, int gz0, int w, int h, HashSet<long> used)
            {
                _world = world; _rules = rules; _cell = cell; _gx0 = gx0; _gz0 = gz0; _w = w; _h = h;
                _used = used != null && used.Count > 0 ? used : null;
                _height = new float[w * h]; _side = new float[w * h]; _flag = new byte[w * h];
            }

            /// <summary>Whether a way that is already there passes through a place (the place must have been read).</summary>
            public bool IsUsed(int k) => (_flag[k] & Used) != 0;

            private void Read(int cx, int cz)
            {
                int k = cz * _w + cx;
                if (_flag[k] != Unknown) return;
                double x = (_gx0 + cx) * _cell, z = (_gz0 + cz) * _cell;
                if (!_world.Covers(x, z, 500)) { _flag[k] = Blocked; return; }
                GroundSample s = _world.Sample(x, z, _rules.Grid);
                bool used = _used != null && Near(_used, x, z, 0.5 * _cell);
                byte flag;
                double height = s.Ground;
                if (s.Wet)
                {
                    if (s.Kind != WaterKind.River) flag = Blocked;
                    else if (s.Depth < PlanetRules.FordDepth && s.Speed < 1.5) flag = FordHere;
                    else if (2 * s.RiverHalfWidth <= _rules.BridgeMax || used) { flag = BridgeHere; height = s.Water + 0.8; }
                    else if (2 * s.RiverHalfWidth <= _rules.GreatBridgeMax) { flag = GreatBridgeHere; height = s.Water + 0.8; }
                    else flag = Blocked;
                }
                else if (s.BroadSlope > _rules.MaxSide) flag = Blocked;
                else if (s.Reach >= 0 && 2 * s.RiverHalfWidth < _cell && s.RiverDistance < s.RiverHalfWidth + 1.1 * _cell)
                    // A brook or a wash too narrow for the search to see as water: the places beside it stand for it,
                    // so that a way crosses it once, squarely, and does not wander back and forth over it.
                    flag = s.DryWash || 2 * s.RiverHalfWidth <= 3.0 ? FordHere : BridgeHere;
                else flag = Land;
                if (flag != Blocked && height > Continent.SnowLine(z)) flag |= Snow;
                if (flag != Blocked && used) flag |= Used;
                _height[k] = (float)height; _side[k] = (float)s.BroadSlope; _flag[k] = flag;
            }

            /// <summary>The open place nearest to a point (within a few cells), or -1.</summary>
            public int Nearest(double x, double z)
            {
                int cx = (int)Math.Round(x / _cell) - _gx0, cz = (int)Math.Round(z / _cell) - _gz0;
                int best = -1; double bestD = double.MaxValue;
                for (int dz = -6; dz <= 6; dz++)
                    for (int dx = -6; dx <= 6; dx++)
                    {
                        int px = cx + dx, pz = cz + dz;
                        if (px < 1 || pz < 1 || px >= _w - 1 || pz >= _h - 1) continue;
                        Read(px, pz);
                        if ((_flag[pz * _w + px] & 15) == Blocked) continue;
                        double ex = (_gx0 + px) * _cell - x, ez = (_gz0 + pz) * _cell - z, d = ex * ex + ez * ez;
                        if (d < bestD) { bestD = d; best = pz * _w + px; }
                    }
                return best;
            }

            [ThreadStatic] private static double[] _stepH, _stepSide; [ThreadStatic] private static byte[] _stepFlag;

            /// <summary>The effort of one step from a place, in metres of level walking; infinite when it cannot be made.</summary>
            public double StepCost(int cx, int cz, int dx, int dz)
            {
                int parts = Math.Max(Math.Abs(dx), Math.Abs(dz));
                double part = _cell * Math.Sqrt(dx * dx + dz * dz) / parts;
                Read(cx, cz);
                int k0 = cz * _w + cx;
                if ((_flag[k0] & 15) == Blocked) return double.PositiveInfinity;
                double[] hs = _stepH ?? (_stepH = new double[4]), sides = _stepSide ?? (_stepSide = new double[4]);
                byte[] flags = _stepFlag ?? (_stepFlag = new byte[4]);
                hs[0] = _height[k0]; sides[0] = _side[k0]; flags[0] = _flag[k0];
                for (int i = 1; i <= parts; i++)
                {
                    double here, side; byte flag;
                    if (i == parts || parts == 1)
                    {
                        int px = cx + dx, pz = cz + dz;
                        Read(px, pz);
                        int k = pz * _w + px;
                        flag = _flag[k]; here = _height[k]; side = _side[k];
                    }
                    else if (Math.Abs(dx) >= Math.Abs(dz))
                    {
                        // On a grid line across x: between the two places above and below on that line.
                        int px = cx + Math.Sign(dx) * i; double fz = cz + dz * (double)i / parts; int z0 = (int)Math.Floor(fz); double t = fz - z0;
                        Read(px, z0); Read(px, z0 + 1);
                        int ka = z0 * _w + px, kb = ka + _w;
                        if ((_flag[ka] & 15) == Blocked || (_flag[kb] & 15) == Blocked) return double.PositiveInfinity;
                        flag = t < 0.5 ? _flag[ka] : _flag[kb];
                        here = _height[ka] * (1 - t) + _height[kb] * t; side = _side[ka] * (1 - t) + _side[kb] * t;
                    }
                    else
                    {
                        int pz = cz + Math.Sign(dz) * i; double fx = cx + dx * (double)i / parts; int x0 = (int)Math.Floor(fx); double t = fx - x0;
                        Read(x0, pz); Read(x0 + 1, pz);
                        int ka = pz * _w + x0, kb = ka + 1;
                        if ((_flag[ka] & 15) == Blocked || (_flag[kb] & 15) == Blocked) return double.PositiveInfinity;
                        flag = t < 0.5 ? _flag[ka] : _flag[kb];
                        here = _height[ka] * (1 - t) + _height[kb] * t; side = _side[ka] * (1 - t) + _side[kb] * t;
                    }
                    if ((flag & 15) == Blocked) return double.PositiveInfinity;
                    hs[i] = here; sides[i] = side; flags[i] = flag;
                }

                double total = 0;
                bool walkable = true;
                for (int i = 1; i <= parts; i++)
                {
                    int kind = flags[i] & 15;
                    double grade = Math.Abs(hs[i] - hs[i - 1]) / part;
                    if (grade > _rules.MaxGrade) { walkable = false; break; }
                    double g = grade / _rules.EasyGrade, s = 0.5 * (sides[i] + sides[i - 1]) / _rules.EasySide;
                    double effort = part * (1 + g * g) * (1 + s * s);
                    // Where a way is already built, its bridge stands and its snow is trodden: no more than the walk.
                    if ((flags[i] & Used) == 0)
                    {
                        if (kind == BridgeHere) effort *= 10; else if (kind == GreatBridgeHere) effort *= 40; else if (kind == FordHere) effort *= 4;
                        if ((flags[i] & Snow) != 0) effort *= 2.5;
                    }
                    total += effort;
                }
                if (walkable) return total;
                return parts >= 2 ? SpanCost(hs, sides, flags, parts, part) : double.PositiveInfinity;
            }

            // A step the ground will not carry, because a gully or a stream's valley lies between its ends, can
            // still be made on a bridge from side to side: an ordinary one over a narrow gap, a great one over
            // a wider, and nothing where the gap is deeper than a bridge of that kind is built high.
            private double SpanCost(double[] hs, double[] sides, byte[] flags, int parts, double part)
            {
                double length = part * parts, grade = Math.Abs(hs[parts] - hs[0]) / length;
                if (grade > _rules.MaxGrade) return double.PositiveInfinity;
                int under = 0; double deepest = 0;
                for (int i = 1; i < parts; i++)
                {
                    double below = hs[0] + (hs[parts] - hs[0]) * i / parts - hs[i];
                    if (below < -0.5) return double.PositiveInfinity;             // a rise between the ends is no gap to bridge
                    if (below > 2.0) under++;
                    if (below > deepest) deepest = below;
                }
                if (under == 0) return double.PositiveInfinity;
                double gap = (under + 0.5) * part;                                // the hollow itself; the rest of the step is its approaches
                bool great = gap > _rules.BridgeMax;
                if (great && gap > _rules.GreatBridgeMax) return double.PositiveInfinity;
                if (deepest > (great ? 45.0 : 25.0)) return double.PositiveInfinity;
                double g = grade / _rules.EasyGrade, s = 0.5 * (sides[0] + sides[parts]) / _rules.EasySide;
                double effort = (1 + g * g) * (1 + s * s) * ((length - gap) + gap * (great ? 40.0 : 10.0));
                if ((flags[0] & Snow) != 0 || (flags[parts] & Snow) != 0) effort *= 2.5;
                return effort;
            }
        }

        private sealed class Heap
        {
            private float[] _key; private int[] _value; public int Count;
            public Heap(int capacity) { _key = new float[capacity]; _value = new int[capacity]; }
            public void Push(float key, int value)
            {
                if (Count == _key.Length) { Array.Resize(ref _key, Count * 2); Array.Resize(ref _value, Count * 2); }
                int i = Count++;
                while (i > 0)
                {
                    int p = (i - 1) >> 1;
                    if (_key[p] <= key) break;
                    _key[i] = _key[p]; _value[i] = _value[p]; i = p;
                }
                _key[i] = key; _value[i] = value;
            }
            public int Pop()
            {
                int top = _value[0]; Count--;
                float key = _key[Count]; int value = _value[Count];
                int i = 0;
                while (true)
                {
                    int c = 2 * i + 1;
                    if (c >= Count) break;
                    if (c + 1 < Count && _key[c + 1] < _key[c]) c++;
                    if (_key[c] >= key) break;
                    _key[i] = _key[c]; _value[i] = _value[c]; i = c;
                }
                _key[i] = key; _value[i] = value;
                return top;
            }
        }
    }
}
