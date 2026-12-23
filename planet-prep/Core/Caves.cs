using System;
using System.Collections.Concurrent;
using System.Collections.Generic;

namespace Ninefold.PlanetCore
{
    /// <summary>How a person gets along the stretch of passage that leads to a node from the one before it.</summary>
    public enum CaveStretch : byte
    {
        /// <summary>Upright, on a floor no steeper than a hillside path.</summary>
        Walk,
        /// <summary>Too low to stand: crouched or on the stomach.</summary>
        Crawl,
        /// <summary>A steep drop of rock, 40 to 60 degrees: climbed.</summary>
        Pitch,
        /// <summary>A vertical shaft: climbed down the wall, or fallen into.</summary>
        Shaft
    }

    /// <summary>One point along a cave's passages.</summary>
    public struct CaveNode
    {
        /// <summary>The middle of the floor here: x east, y altitude, z north, metres.</summary>
        public Vec3d Floor;
        /// <summary>Half the passage's width and its clear height from floor to roof, metres.</summary>
        public double HalfWidth, Height;
        /// <summary>The node this one was reached from, or -1 for the first mouth.</summary>
        public int Parent;
        public CaveStretch Way;
        /// <summary>A hall where passages meet or end.</summary>
        public bool Chamber;
        /// <summary>Where the cave opens to the sky.</summary>
        public bool Mouth;
        /// <summary>Metres from the first mouth along the passages.</summary>
        public double Along;
    }

    /// <summary>One cave: a tree of passages from a mouth on a hillside into the rock.</summary>
    public sealed class CaveSystem
    {
        public long Id;
        public CaveNode[] Nodes;
        /// <summary>A box round all its empty space, with room to spare.</summary>
        public double MinX, MaxX, MinY, MaxY, MinZ, MaxZ;
        /// <summary>Metres of passage in all, and how far the lowest floor lies below the first mouth.</summary>
        public double Length, Depth;
        public int Mouths;
        public Vec3d Mouth => Nodes[0].Floor;
        /// <summary>Unit direction, level, in which the first passage runs into the hill.</summary>
        public double InX, InZ;

        internal double[] Box;                                      // per node past the first: the box of its stretch, six numbers
        internal HashSet<long> Open;                                // land squares the cave breaks through
    }

    /// <summary>
    /// The caves of the continent: where they are, how their passages run, where there is rock and where there
    /// is air. Made on demand from the land and the world's seed, the same every time; nothing is stored.
    ///
    /// They are limestone caves as water makes them. A mouth opens on a hillside (20 to 45 degrees) in the lime
    /// country, a passage runs into the hill falling gently, winding, now wide now narrow, here a low crawl,
    /// there a drop to climb; halls open where it widens; side passages leave it; a large cave goes down shafts
    /// for hundreds of metres. No passage comes nearer the surface than a growing thickness of rock (8 m once
    /// well inside) except where it opens as a second mouth, none runs under a stream or a lake with less than
    /// 25 m of rock between, none goes below the sea, none lies under a building site.
    ///
    /// The game draws them from <see cref="Distance"/> (see <see cref="CaveMesher"/>) and leaves out the land
    /// squares named by <see cref="OpensLand"/>, where a block of the cave's own mesh draws ground and cave
    /// together. Safe from any thread.
    /// </summary>
    public sealed class CaveNet
    {
        /// <summary>The land is searched for caves in squares of this size, metres: at most one cave starts in each.</summary>
        public const double Cell = 1600.0;
        /// <summary>The spacing of the land mesh the player walks on, metres. Set it before the first question.</summary>
        public double LandSquare = 9.375;
        /// <summary>
        /// Where the land mesh's squares start: square (q, r) runs from LandX0 + q * LandSquare to the next, and
        /// from LandZ0 + r * LandSquare north. The game's tiles start at (-1200, -400), which in z is 3.125 m off
        /// a grid through the origin: give that remainder here. Set them before the first question.
        /// </summary>
        public double LandX0, LandZ0;
        /// <summary>Rectangles (x0, z0, x1, z1) no cave may start in or run under, such as hand-built terrain.</summary>
        public readonly List<double[]> NoCaves = new List<double[]>();

        private readonly Continent _world;
        private readonly int _seed;
        private readonly ConcurrentDictionary<long, CaveSystem[]> _cells = new ConcurrentDictionary<long, CaveSystem[]>();
        private static readonly CaveSystem[] None = new CaveSystem[0];

        public CaveNet(Continent world)
        {
            _world = world;
            _seed = world.Seed + 4001;
            NoCaves.Add(new[] { -1400.0, -700.0, 1400.0, 2200.0 });                 // the home valley's own terrain
        }

        // ---- a small random number source, the same on every machine ----
        private struct Rng
        {
            private ulong _s;
            public Rng(long a, long b, long c)
            {
                unchecked
                {
                    _s = (ulong)a * 0x9E3779B97F4A7C15UL ^ (ulong)b * 0xC2B2AE3D27D4EB4FUL ^ (ulong)c * 0x165667B19E3779F9UL ^ 0x94D049BB133111EBUL;
                }
                Next(); Next();
            }
            public double Next()
            {
                unchecked
                {
                    _s += 0x9E3779B97F4A7C15UL;
                    ulong z = _s;
                    z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9UL;
                    z = (z ^ (z >> 27)) * 0x94D049BB133111EBUL;
                    z ^= z >> 31;
                    return (z >> 11) * (1.0 / 9007199254740992.0);
                }
            }
            public double Range(double a, double b) => a + (b - a) * Next();
        }

        /// <summary>How much the rock at a place is the kind caves form in, 0..1 (about half the land is above 0.5).</summary>
        public double Limestone(double x, double z)
        {
            double n = Noise.Fbm(new Vec3d(x, 0, z), 11000.0, 2, 0.5, _seed + 3);
            double t = (n + 0.12) / 0.24;
            double lime = t <= 0 ? 0.0 : t >= 1 ? 1.0 : t * t * (3 - 2 * t);
            // The hills round Willowmere are lime country whatever the rest says: a child of the village can
            // walk to a cave.
            double home = Math.Sqrt(x * x + z * z);
            double nearHome = home <= 3500.0 ? 1.0 : home >= 6500.0 ? 0.0 : 1.0 - (home - 3500.0) / 3000.0;
            return Math.Max(lime, nearHome);
        }

        private bool Barred(double x, double z, double margin)
        {
            for (int k = 0; k < NoCaves.Count; k++)
            {
                double[] b = NoCaves[k];
                if (x > b[0] - margin && x < b[2] + margin && z > b[1] - margin && z < b[3] + margin) return true;
            }
            return _world.NearASite(x, z, margin);
        }

        /// <summary>The caves that start in one search square (often none).</summary>
        public CaveSystem[] InCell(int cx, int cz)
        {
            long key = ((long)cx << 32) ^ (uint)cz;
            if (_cells.TryGetValue(key, out CaveSystem[] have)) return have;
            CaveSystem made = Grow(cx, cz);
            CaveSystem[] list = made == null ? None : new[] { made };
            return _cells.GetOrAdd(key, list);                          // two threads may grow the same square; both get the one that was kept
        }

        /// <summary>Adds every cave whose empty space comes within <paramref name="radius"/> metres of a place (on the map) to <paramref name="into"/>.</summary>
        public void Near(double x, double z, double radius, List<CaveSystem> into)
        {
            // A cave's passages stay within Reach of its mouth, so the squares that far out are enough.
            int c0 = (int)Math.Floor((x - radius - Reach) / Cell), c1 = (int)Math.Floor((x + radius + Reach) / Cell);
            int d0 = (int)Math.Floor((z - radius - Reach) / Cell), d1 = (int)Math.Floor((z + radius + Reach) / Cell);
            for (int cz = d0; cz <= d1; cz++)
                for (int cx = c0; cx <= c1; cx++)
                {
                    CaveSystem[] list = InCell(cx, cz);
                    for (int k = 0; k < list.Length; k++)
                    {
                        CaveSystem s = list[k];
                        if (x + radius < s.MinX || x - radius > s.MaxX || z + radius < s.MinZ || z - radius > s.MaxZ) continue;
                        into.Add(s);
                    }
                }
        }

        /// <summary>No passage runs farther than this from its cave's first mouth, on the map, metres.</summary>
        public const double Reach = 1500.0;

        private const double StepLength = 5.0;

        private double Ground(double x, double z) => _world.Sample(x, z, LandSquare).Ground;

        private CaveSystem Grow(int cx, int cz)
        {
            var rng = new Rng(cx, cz, _seed);
            double mid = Math.Sqrt((cx + 0.5) * (cx + 0.5) + (cz + 0.5) * (cz + 0.5)) * Cell;
            bool home = mid < 4000.0;                                              // the squares round Willowmere are searched harder
            if (rng.Next() > 0.62 && !home) return null;                           // not every square has one
            for (int attempt = 0, tries = home ? 160 : 24; attempt < tries; attempt++)
            {
                double x = (cx + rng.Next()) * Cell, z = (cz + rng.Next()) * Cell;
                double kind = rng.Next(), size = rng.Next();
                if (Limestone(x, z) < 0.5) continue;
                if (!_world.Dem.Covers(_world.BakedX(x, z), _world.BakedZ(x, z), 2000.0)) continue;
                GroundSample g = _world.Sample(x, z, LandSquare);
                if (g.Wet || g.Ground < 8.0) continue;
                if (g.BroadSlope > 1.0) continue;
                // Many mouths open in a valley's side above its stream (that is where water comes out of the
                // rock), but not on the bank itself.
                if (g.Reach >= 0 && g.RiverDistance < g.RiverHalfWidth + 10.0) continue;
                if (Barred(x, z, 120.0)) continue;
                // A real bank or hillside just here (17 to 48 degrees), whatever the broad land does: the mouth
                // faces down it and the passage runs in under it.
                double ex = (Ground(x + 8, z) - Ground(x - 8, z)) / 16.0, ez = (Ground(x, z + 8) - Ground(x, z - 8)) / 16.0;
                double local = Math.Sqrt(ex * ex + ez * ez);
                if (local < 0.27 || local > 1.1) continue;
                double inX = ex / local, inZ = ez / local;
                if (Ground(x + inX * 12.0, z + inZ * 12.0) < g.Ground + 3.5) continue;
                if (Ground(x + inX * 25.0, z + inZ * 25.0) < g.Ground + 6.5) continue;
                if (Ground(x - inX * 6.0, z - inZ * 6.0) > g.Ground - 0.8) continue;
                CaveSystem made = Dig(cx, cz, x, g.Ground, z, inX, inZ, size, ref rng);
                if (made != null) return made;
            }
            return null;
        }

        private struct Branch { public int From; public double Heading, Budget; }

        private CaveSystem Dig(int cx, int cz, double mx, double my, double mz, double inX, double inZ, double size, ref Rng rng)
        {
            // Most caves are short; a few are long and deep.
            int rank = size < 0.58 ? 0 : size < 0.90 ? 1 : 2;
            double budget = rank == 0 ? rng.Range(60, 220) : rank == 1 ? rng.Range(300, 900) : rng.Range(1200, 3000);
            double pitchOdds = rank == 0 ? 0.015 : rank == 1 ? 0.045 : 0.07, shaftOdds = rank == 2 ? 0.03 : rank == 1 ? 0.006 : 0.0;
            double branchOdds = rank == 0 ? 0.02 : rank == 1 ? 0.04 : 0.055, big = rank == 2 ? 1.25 : 1.0;
            long id = ((long)cx << 32) ^ (uint)cz;
            int wobble = _seed + (int)(id * 31 % 100000);

            var nodes = new List<CaveNode>(64);
            nodes.Add(new CaveNode { Floor = new Vec3d(mx, my, mz), HalfWidth = rng.Range(1.8, 2.6), Height = rng.Range(2.6, 3.4), Parent = -1, Mouth = true });
            var todo = new Stack<Branch>();
            todo.Push(new Branch { From = 0, Heading = Math.Atan2(inZ, inX), Budget = budget });
            int mouths = 1;
            double total = 0;

            while (todo.Count > 0 && nodes.Count < 900)
            {
                Branch br = todo.Pop();
                int at = br.From;
                double heading = br.Heading, left = br.Budget;
                double pitchLeft = 0, pitchAngle = 0; int crawlLeft = 0; double nextHall = rng.Range(60, 150);
                bool first = true;
                while (left > 0 && nodes.Count < 900)
                {
                    CaveNode from = nodes[at];
                    double along = from.Along;
                    heading += 0.20 * Noise.At(along / 34.0, at * 0.37, 1.5, wobble) + (first ? 0 : 0.05 * (rng.Next() - 0.5));
                    first = false;

                    // What kind of stretch comes next.
                    CaveStretch way = CaveStretch.Walk;
                    double angle = -(0.03 + 0.13 * rng.Next());                         // falling gently into the hill
                    if (rng.Next() < 0.12) angle = 0.05 * rng.Next();                   // or level, or rising a little
                    if (along < 12 && br.From == 0) angle = -(0.20 + 0.08 * rng.Next()); // the way in goes down under the hillside, so the roof closes within a few steps
                    double run = StepLength;
                    if (pitchLeft > 0) { way = CaveStretch.Pitch; angle = pitchAngle; pitchLeft -= run; }
                    else if (along > 25 && rng.Next() < shaftOdds) { way = CaveStretch.Shaft; angle = -1.45; run = rng.Range(10, 34); }
                    else if (along > 20 && rng.Next() < pitchOdds) { way = CaveStretch.Pitch; pitchAngle = -rng.Range(0.70, 1.05); angle = pitchAngle; pitchLeft = rng.Range(0, 14); }
                    else if (crawlLeft > 0) { way = CaveStretch.Crawl; crawlLeft--; }
                    else if (along > 30 && rank > 0 && rng.Next() < 0.03) { way = CaveStretch.Crawl; crawlLeft = 1; }

                    double shape = 0.5 + 0.5 * Noise.At(along / 41.0, 3.3, at * 0.011, wobble + 7), tall = 0.5 + 0.5 * Noise.At(along / 57.0, 9.1, at * 0.013, wobble + 11);
                    double half = (1.3 + 1.5 * shape) * big, height = (2.2 + 2.3 * tall) * big;
                    double plainHalf = half, plainHeight = height;
                    bool hall = false;
                    if (way == CaveStretch.Crawl) { height = 1.15; half = Math.Max(half, 1.6); }
                    else if (way == CaveStretch.Shaft) { half = rng.Range(2.0, 3.6); height = 3.0; }
                    else if (way == CaveStretch.Walk && along + run >= nextHall) { hall = true; half = rng.Range(5.0, 10.5) * big; height = rng.Range(5.0, 9.5) * big; nextHall = along + rng.Range(80, 170); }
                    if (along < 15) { half = Math.Max(half, 1.9); height = Math.Max(height, 2.6); }

                    // Try the stretch as wished, then turned a little, then more, then steeper down.
                    // Where a hall finds no room the passage goes on at its plain size.
                    bool placed = false, surfaced = false; Vec3d spot = default(Vec3d);
                    for (int variant = 0; variant < (hall ? 14 : 7) && !placed; variant++)
                    {
                        if (variant == 7) { hall = false; half = plainHalf; height = plainHeight; if (along < 15) { half = Math.Max(half, 1.9); height = Math.Max(height, 2.6); } }
                        int turn = variant % 7;
                        double h = heading + (turn == 1 ? 0.45 : turn == 2 ? -0.45 : turn == 3 ? 0.95 : turn == 4 ? -0.95 : 0.0);
                        double a = turn == 5 ? angle - 0.30 : turn == 6 ? angle - 0.60 : angle;
                        if (way == CaveStretch.Shaft && variant > 0) break;
                        double level = run * Math.Cos(a);
                        var p = new Vec3d(from.Floor.X + Math.Cos(h) * level, from.Floor.Y + run * Math.Sin(a), from.Floor.Z + Math.Sin(h) * level);
                        double far = (p.X - mx) * (p.X - mx) + (p.Z - mz) * (p.Z - mz);
                        if (far > (Reach - 40) * (Reach - 40) || p.Y < 3.0) continue;
                        if (Barred(p.X, p.Z, 40.0)) continue;
                        double need = Math.Min(8.0, 0.3 * (along + run) - 3.5);
                        double cover = Cover(p.X, p.Z, h, half, p.Y + height, out bool water);
                        if (water && cover < 25.0) continue;
                        if (cover < need)
                        {
                            // Near the surface again, far from the first mouth: the passage may break out as a second mouth.
                            if (turn == 0 && way == CaveStretch.Walk && mouths < 2 && along > 80 && cover > -2.0 && !water) { surfaced = true; spot = p; heading = h; placed = true; }
                            continue;
                        }
                        if (Crowded(nodes, at, p, half, height)) continue;
                        spot = p; heading = h; placed = true;
                        if (turn >= 5 && way != CaveStretch.Pitch && a < -0.30) way = CaveStretch.Pitch;
                    }
                    if (!placed) break;

                    double length = (spot - from.Floor).Length;
                    var node = new CaveNode { Floor = spot, HalfWidth = half, Height = height, Parent = at, Way = way, Chamber = hall, Along = along + length };
                    if (surfaced)
                    {
                        node.Floor = new Vec3d(spot.X, Math.Min(spot.Y, Ground(spot.X, spot.Z) - 0.3), spot.Z);
                        node.Mouth = true; node.HalfWidth = Math.Max(half, 1.8); node.Height = Math.Max(2.4, Math.Min(height, 3.2)); mouths++;
                    }
                    nodes.Add(node);
                    at = nodes.Count - 1;
                    left -= length; total += length;
                    if (surfaced) break;

                    if (left > 70 && way == CaveStretch.Walk && rng.Next() < (hall ? 0.6 : branchOdds))
                    {
                        double share = rng.Range(0.25, 0.5);
                        todo.Push(new Branch { From = at, Heading = heading + (rng.Next() < 0.5 ? 1 : -1) * rng.Range(0.7, 1.4), Budget = left * share });
                        left *= 1 - share;
                    }
                }
                // A passage that just stops ends in a small round hall more often than in a blank wall.
                if (at != br.From && !nodes[at].Mouth && !nodes[at].Chamber && nodes[at].Way == CaveStretch.Walk && rng.Next() < 0.4)
                {
                    CaveNode end = nodes[at];
                    end.Chamber = true; end.HalfWidth = Math.Max(end.HalfWidth, rng.Range(3.0, 5.5)); end.Height = Math.Max(end.Height, rng.Range(3.5, 6.0));
                    if (Cover(end.Floor.X, end.Floor.Z, 0, end.HalfWidth, end.Floor.Y + end.Height, out bool wet) >= (wet ? 25.0 : 8.0)
                        && !Crowded(nodes, at, end.Floor, end.HalfWidth, end.Height)) nodes[at] = end;
                }
            }
            if (total < 30.0) return null;

            var s = new CaveSystem { Id = id, Nodes = nodes.ToArray(), Length = total, Mouths = mouths, InX = inX, InZ = inZ };
            Measure(s);
            return s;
        }

        /// <summary>
        /// Metres of rock between a passage's roof and the ground above it, the least over its middle and both
        /// sides. <paramref name="water"/>: a stream, a lake or the sea lies above.
        /// </summary>
        private double Cover(double x, double z, double heading, double half, double roof, out bool water)
        {
            double sx = -Math.Sin(heading) * (half + 1.0), sz = Math.Cos(heading) * (half + 1.0);
            double least = double.MaxValue; water = false;
            for (int k = -1; k <= 1; k++)
            {
                GroundSample g = _world.Sample(x + sx * k, z + sz * k, LandSquare);
                if (g.Wet || (g.Reach >= 0 && g.RiverDistance < g.RiverHalfWidth + 5.0)) water = true;
                if (g.Ground - roof < least) least = g.Ground - roof;
            }
            return least;
        }

        // True where a new stretch would run into a passage that is already there (its own last stretches,
        // which it grows out of, do not count).
        private static bool Crowded(List<CaveNode> nodes, int from, Vec3d p, double half, double height)
        {
            double here = nodes[from].Along;
            for (int k = 0; k < nodes.Count; k++)
            {
                CaveNode n = nodes[k];
                double dx = n.Floor.X - p.X, dy = n.Floor.Y - p.Y, dz = n.Floor.Z - p.Z, room = n.HalfWidth + half + 5.0;
                double flat2 = dx * dx + dz * dz;
                // Six metres of rock between the two, counted from each one's floor to the other's roof.
                if (flat2 >= room * room || dy - height >= 6.0 || -dy - n.Height >= 6.0) continue;
                // Part of the same few metres of cave the stretch grows out of? (The nodes behind it, and where
                // a side passage leaves, the first nodes of the passage it leaves.)
                bool own = false;
                double near = room + 14.0;
                for (int mine = from, hops = 0; mine >= 0 && hops < 16 && here - nodes[mine].Along < near && !own; mine = nodes[mine].Parent, hops++)
                    for (int up = k, climbed = 0; up >= 0 && climbed < 16 && nodes[up].Along >= nodes[mine].Along; up = nodes[up].Parent, climbed++)
                        if (up == mine) { own = n.Along - nodes[mine].Along < near; break; }
                if (!own) return true;
                // Near where it joins, a passage may run level with its neighbours or clear of them, but never
                // under or over them: a hall would open a pit in the other's floor, or a hole in its roof. Only
                // the drop it has just come down, and the place that drop left, lie above it by right.
                double apart = n.HalfWidth + half + 1.0;
                if (Math.Abs(dy) < 2.0 || flat2 >= apart * apart) continue;
                bool above = k == from;
                for (int mine = from; !above && mine >= 0 && (nodes[mine].Way == CaveStretch.Pitch || nodes[mine].Way == CaveStretch.Shaft); )
                {
                    mine = nodes[mine].Parent;
                    above = k == mine;
                }
                if (!above) return true;
            }
            return false;
        }

        private const double Rough = 0.6;                              // the most the walls' roughness moves them, metres

        private void Measure(CaveSystem s)
        {
            CaveNode[] n = s.Nodes;
            s.MinX = s.MinY = s.MinZ = double.MaxValue; s.MaxX = s.MaxY = s.MaxZ = double.MinValue;
            s.Box = new double[n.Length * 6];
            double lowest = n[0].Floor.Y;
            for (int k = 0; k < n.Length; k++)
            {
                CaveNode a = n[k], b = a.Parent >= 0 ? n[a.Parent] : a;
                double r = Math.Max(a.HalfWidth, b.HalfWidth) + Rough + 1.0, up = Math.Max(a.Height, b.Height) + Rough + 1.0;
                double x0 = Math.Min(a.Floor.X, b.Floor.X) - r, x1 = Math.Max(a.Floor.X, b.Floor.X) + r;
                double z0 = Math.Min(a.Floor.Z, b.Floor.Z) - r, z1 = Math.Max(a.Floor.Z, b.Floor.Z) + r;
                double y0 = Math.Min(a.Floor.Y, b.Floor.Y) - r, y1 = Math.Max(a.Floor.Y, b.Floor.Y) + up;
                s.Box[k * 6] = x0; s.Box[k * 6 + 1] = x1; s.Box[k * 6 + 2] = y0; s.Box[k * 6 + 3] = y1; s.Box[k * 6 + 4] = z0; s.Box[k * 6 + 5] = z1;
                if (x0 < s.MinX) s.MinX = x0; if (x1 > s.MaxX) s.MaxX = x1;
                if (y0 < s.MinY) s.MinY = y0; if (y1 > s.MaxY) s.MaxY = y1;
                if (z0 < s.MinZ) s.MinZ = z0; if (z1 > s.MaxZ) s.MaxZ = z1;
                if (a.Floor.Y < lowest) lowest = a.Floor.Y;
            }
            s.Depth = n[0].Floor.Y - lowest;

            // The land squares the cave breaks through, or comes so near that its roughness might: there the
            // cave's own mesh draws the ground too.
            s.Open = new HashSet<long>();
            for (int k = 0; k < n.Length; k++)
            {
                CaveNode a = n[k], b = a.Parent >= 0 ? n[a.Parent] : a;
                double length = (a.Floor - b.Floor).Length;
                int parts = Math.Max(1, (int)Math.Ceiling(length / 2.0));
                for (int i = 0; i <= parts; i++)
                {
                    double t = i / (double)parts;
                    double x = b.Floor.X + (a.Floor.X - b.Floor.X) * t, z = b.Floor.Z + (a.Floor.Z - b.Floor.Z) * t;
                    double roof = b.Floor.Y + (a.Floor.Y - b.Floor.Y) * t + b.Height + (a.Height - b.Height) * t + Rough;
                    double half = b.HalfWidth + (a.HalfWidth - b.HalfWidth) * t + Rough + 1.5;
                    int q0 = (int)Math.Floor((x - half - LandX0) / LandSquare), q1 = (int)Math.Floor((x + half - LandX0) / LandSquare);
                    int r0 = (int)Math.Floor((z - half - LandZ0) / LandSquare), r1 = (int)Math.Floor((z + half - LandZ0) / LandSquare);
                    for (int rz = r0; rz <= r1; rz++)
                        for (int qx = q0; qx <= q1; qx++)
                        {
                            long key = ((long)qx << 32) ^ (uint)rz;
                            if (s.Open.Contains(key)) continue;
                            // The lowest ground of the square against the roof here.
                            double low = double.MaxValue;
                            for (int c = 0; c < 4; c++)
                            {
                                double gy = Ground(LandX0 + (qx + (c & 1)) * LandSquare, LandZ0 + (rz + (c >> 1)) * LandSquare);
                                if (gy < low) low = gy;
                            }
                            if (low - roof < 2.5) s.Open.Add(key);
                        }
                }
            }
        }

        /// <summary>
        /// True where the land mesh's square (qx, qz) (the one from LandX0 + qx * LandSquare to the next, likewise north from LandZ0)
        /// must be left out because a cave opens through it; the cave's mesh draws the ground there instead.
        /// </summary>
        public bool OpensLand(int qx, int qz)
        {
            double x = LandX0 + (qx + 0.5) * LandSquare, z = LandZ0 + (qz + 0.5) * LandSquare;
            var near = Borrow();
            Near(x, z, LandSquare, near);
            long key = ((long)qx << 32) ^ (uint)qz;
            bool open = false;
            for (int k = 0; k < near.Count && !open; k++) open = near[k].Open.Contains(key);
            near.Clear();
            return open;
        }

        /// <summary>
        /// The land squares one cave opens, as pairs (qx, qz) added to <paramref name="into"/>. A game loads the
        /// ground of these from farther off than the rest of the cave: where they are left out of the land and
        /// not yet drawn by the cave there is nothing to stand on.
        /// </summary>
        public void OpenSquares(CaveSystem s, List<int> into)
        {
            foreach (long key in s.Open) { into.Add((int)(key >> 32)); into.Add(unchecked((int)key)); }
        }

        /// <summary>
        /// False when the box from (x0, y0, z0) to (x1, y1, z1) surely holds no cave surface and no ground of an
        /// opened land square, so that <see cref="CaveMesher.Build"/> need not be run for it. Cheap: boxes only.
        /// </summary>
        public bool Touches(double x0, double y0, double z0, double x1, double y1, double z1)
        {
            var near = Borrow();
            Near((x0 + x1) * 0.5, (z0 + z1) * 0.5, Math.Max(x1 - x0, z1 - z0) * 0.75 + 4.0, near);
            bool touched = false;
            for (int k = 0; k < near.Count && !touched; k++)
            {
                CaveSystem s = near[k];
                if (s.MaxX < x0 - 1 || s.MinX > x1 + 1 || s.MaxZ < z0 - 1 || s.MinZ > z1 + 1) continue;
                double[] box = s.Box;
                for (int n = 0; n < s.Nodes.Length && !touched; n++)
                    touched = box[n * 6] <= x1 + 1 && box[n * 6 + 1] >= x0 - 1 && box[n * 6 + 2] <= y1 + 1 && box[n * 6 + 3] >= y0 - 1 && box[n * 6 + 4] <= z1 + 1 && box[n * 6 + 5] >= z0 - 1;
                if (touched || s.Open.Count == 0) continue;
                // The ground of an opened square, and the cutting between it and the cave below.
                int qa = (int)Math.Floor((x0 - LandX0) / LandSquare + 1e-9), qb = (int)Math.Ceiling((x1 - LandX0) / LandSquare - 1e-9) - 1;
                int ra = (int)Math.Floor((z0 - LandZ0) / LandSquare + 1e-9), rb = (int)Math.Ceiling((z1 - LandZ0) / LandSquare - 1e-9) - 1;
                for (int r = ra; r <= rb && !touched; r++)
                    for (int q = qa; q <= qb && !touched; q++)
                    {
                        if (!s.Open.Contains(((long)q << 32) ^ (uint)r)) continue;
                        double low = double.MaxValue, high = double.MinValue;
                        for (int c = 0; c < 4; c++)
                        {
                            double gy = Ground(LandX0 + (q + (c & 1)) * LandSquare, LandZ0 + (r + (c >> 1)) * LandSquare);
                            if (gy < low) low = gy; if (gy > high) high = gy;
                        }
                        touched = low - 9.0 <= y1 && high + 1.0 >= y0;
                    }
            }
            near.Clear();
            return touched;
        }

        [ThreadStatic] private static List<CaveSystem> _borrowed;
        private static List<CaveSystem> Borrow()
        {
            if (_borrowed == null) _borrowed = new List<CaveSystem>(8);
            _borrowed.Clear();
            return _borrowed;
        }

        /// <summary>
        /// Metres from a point to the nearest cave wall: negative in a cave's air, positive in rock (and never
        /// more than 50). Only the caves are asked, not the ground: a point in the open sky is "rock" to this.
        /// </summary>
        public double Distance(Vec3d p)
        {
            var near = Borrow();
            Near(p.X, p.Z, 12.0, near);
            double d = 50.0;
            for (int k = 0; k < near.Count; k++) d = Math.Min(d, Distance(near[k], p));
            near.Clear();
            return d;
        }

        /// <summary>True in the air of a cave (a little inside its walls, so a body there is in the dark and out of the rain).</summary>
        public bool Inside(Vec3d p) => Distance(p) < 0;

        /// <summary>The distance to the walls of one stretch alone (the one that leads to node <paramref name="node"/>), without roughness: for tests and for finding faults.</summary>
        public double StretchDistance(CaveSystem s, int node, Vec3d p)
        {
            CaveNode a = s.Nodes[node];
            return a.Parent >= 0 ? Stretch(s.Nodes[a.Parent], a, p, out _) : Stretch(a, a, p, out _);
        }

        /// <summary>As <see cref="Distance(Vec3d)"/>, for one cave.</summary>
        public double Distance(CaveSystem s, Vec3d p)
        {
            if (p.X < s.MinX || p.X > s.MaxX || p.Y < s.MinY || p.Y > s.MaxY || p.Z < s.MinZ || p.Z > s.MaxZ) return 50.0;
            CaveNode[] n = s.Nodes; double[] box = s.Box;
            double best = 50.0, roughHere = 1.0;
            for (int k = 0; k < n.Length; k++)
            {
                int o = k * 6;
                if (p.X < box[o] || p.X > box[o + 1] || p.Y < box[o + 2] || p.Y > box[o + 3] || p.Z < box[o + 4] || p.Z > box[o + 5]) continue;
                CaveNode a = n[k];
                double d = a.Parent >= 0 ? Stretch(n[a.Parent], a, p, out double r) : Stretch(a, a, p, out r);
                if (d < best) { best = d; roughHere = r; }
            }
            if (best >= 3.0) return best;
            // Rough walls: the rock bulges and hollows by up to Rough metres, less in a low passage, and the
            // floor much less than the walls and roof.
            double rough = Rough * (0.62 * Noise.At(p.X / 4.1, p.Y / 3.3, p.Z / 4.1, _seed + 21) + 0.38 * Noise.At(p.X / 1.35, p.Y / 1.2, p.Z / 1.35, _seed + 22));
            return best + rough * roughHere;
        }

        // The empty space of one stretch between two nodes: an egg-shaped tube (round for a shaft) cut off flat
        // at the floor. Its distance is in metres near the wall, which is all the mesh and the game need.
        private static double Stretch(CaveNode a, CaveNode b, Vec3d p, out double rough)
        {
            // The tube's axis runs between the middles of the two cross-sections, 0.39 of the height above the floor.
            double ax = a.Floor.X, ay = a.Floor.Y + 0.39 * a.Height, az = a.Floor.Z;
            double ux = b.Floor.X - ax, uy = b.Floor.Y + 0.39 * b.Height - ay, uz = b.Floor.Z - az;
            double len2 = ux * ux + uy * uy + uz * uz;
            double px = p.X - ax, py = p.Y - ay, pz = p.Z - az;
            double len = Math.Sqrt(len2), steep = len > 1e-9 ? Math.Abs(uy) / len : 0.0;
            // How far along the stretch the point is. A passage one walks through has upright cross-sections,
            // so only the place on the map counts (else the floor of a stretch that falls away would be read
            // under the stretch before it); a drop is measured along its own slanting line.
            double flat2 = ux * ux + uz * uz;
            double t = steep < 0.8 ? (flat2 > 1e-9 ? (px * ux + pz * uz) / flat2 : 0.0) : (len2 > 1e-9 ? (px * ux + py * uy + pz * uz) / len2 : 0.0);
            if (t < 0) t = 0; else if (t > 1) t = 1;
            double vx = px - ux * t, vy = py - uy * t, vz = pz - uz * t;
            double half = a.HalfWidth + (b.HalfWidth - a.HalfWidth) * t, height = a.Height + (b.Height - a.Height) * t;
            // A drop is a hole of its own size in the floor it leaves, not as wide as the hall above it.
            if (steep >= 0.8) { half = Math.Min(a.HalfWidth, b.HalfWidth); height = Math.Min(a.Height, b.Height); }
            double tall = height / 0.82 * 0.5;                                    // half the egg's full height
            // A level passage is as wide as its half width and as tall as its height; a shaft is round.
            double upScale = tall + (half - tall) * steep * steep;
            double hx = vx / half, hz = vz / half, hv = vy / upScale;
            double q = Math.Sqrt(hx * hx + hz * hz + hv * hv);
            double small = Math.Min(half, upScale);
            double d = (q - 1.0) * small;
            rough = Math.Min(1.0, height / 3.0);
            if (steep < 0.8)
            {
                // The floor: fill up to the floor line, so there is a flat way to walk three quarters of the width.
                double floor = a.Floor.Y + (b.Floor.Y - a.Floor.Y) * t;
                double under = floor - p.Y;
                if (under > d) { d = under; rough *= 0.15; }
            }
            return d;
        }
    }

    public sealed partial class Continent
    {
        /// <summary>True within <paramref name="margin"/> metres of the outer edge of any building site.</summary>
        public bool NearASite(double x, double z, double margin)
        {
            if (_pads.Count == 0) return false;
            int b0 = (int)Math.Floor((x - margin) / PadBlock), b1 = (int)Math.Floor((x + margin) / PadBlock);
            int c0 = (int)Math.Floor((z - margin) / PadBlock), c1 = (int)Math.Floor((z + margin) / PadBlock);
            for (int cz = c0; cz <= c1; cz++)
                for (int bx = b0; bx <= b1; bx++)
                {
                    if (!_pads.TryGetValue(PadKey(bx, cz), out List<Pad> list)) continue;
                    for (int k = 0; k < list.Count; k++)
                    {
                        Pad pad = list[k];
                        double dx = x - pad.X, dz = z - pad.Z, r = pad.Outer + margin;
                        if (dx * dx + dz * dz < r * r) return true;
                    }
                }
            return false;
        }

        /// <summary>Where a place lies on the baked map (see <see cref="ToBaked"/>).</summary>
        public double BakedX(double x, double z) { ToBaked(x, z, out double u, out _); return u; }
        public double BakedZ(double x, double z) { ToBaked(x, z, out _, out double v); return v; }
    }
}
