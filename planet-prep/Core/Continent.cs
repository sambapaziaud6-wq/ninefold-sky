using System;
using System.Collections.Generic;
using System.IO;

namespace Ninefold.PlanetCore
{
    public enum WaterKind : byte { None, Sea, Lake, River, Lava }

    /// <summary>Everything about one spot of the continent: the ground, and the water over it if any.</summary>
    public struct GroundSample
    {
        /// <summary>Altitude of the solid ground, metres above the sea.</summary>
        public double Ground;
        /// <summary>Altitude of the water surface here, or NaN where the ground is dry.</summary>
        public double Water;
        public WaterKind Kind;
        /// <summary>Unit direction and speed (m/s) of the current; zero in still water.</summary>
        public double FlowX, FlowZ, Speed;
        /// <summary>The river or stream whose channel or banks this is (index into the river list), or -1.</summary>
        public int Reach;
        /// <summary>Metres from the middle of that river, and its half width.</summary>
        public double RiverDistance, RiverHalfWidth;
        /// <summary>Where along that river: the stretch (from point Stretch to the next) and how far along it, 0 to 1.</summary>
        public int Stretch;
        public double Along;
        public bool DryWash;
        public LakeInfo Lake;
        /// <summary>0..1: how much this is beach sand shaped by waves.</summary>
        public double Beach;
        /// <summary>0..1: how much this is wind-blown dune behind a sea beach (never beside a lake or a river).</summary>
        public double Dune;
        /// <summary>How salt the water here is: 1 in the sea, part way in a river's tidal mouth, 0 in fresh water and on dry ground.</summary>
        public double Salt;
        /// <summary>Slope of the broad land here (rise over run), before fine detail.</summary>
        public double BroadSlope;
        /// <summary>The same slope as rise per metre travelled east and per metre travelled north (so a
        /// face that looks north has a negative SlopeNorth).</summary>
        public double SlopeEast, SlopeNorth;
        /// <summary>How many metres the valleys of the streams near have lowered the land here (0 away from them).</summary>
        public double Cut;

        public double Depth => double.IsNaN(Water) ? 0.0 : Math.Max(0.0, Water - Ground);
        public bool Wet => !double.IsNaN(Water) && Water > Ground;
    }

    /// <summary>
    /// A levelled building site: a village green, a town, a sect's terrace. The ground is flat at
    /// <see cref="Altitude"/> out to <see cref="Inner"/> metres from the middle and eases back into the
    /// natural land by <see cref="Outer"/>. Rivers still cut their channel through it.
    /// </summary>
    public sealed class Pad
    {
        public double X, Z, Altitude, Inner, Outer;
        /// <summary>
        /// True for ground that is built on as it lies (a mountain hall on terraces): nothing is levelled and
        /// the fine relief stays, but no stream's valley is cut inside <see cref="Inner"/>; the valley sides
        /// form between there and <see cref="Outer"/>. <see cref="Altitude"/> is not used.
        /// </summary>
        public bool Natural;
    }

    /// <summary>
    /// The finished ground of the home continent. One function answers for everything that needs the land:
    /// the tiles under the player's feet, the far hills, the map, where water lies and how deep.
    /// Built from the baked height map (broad shape, 250 m cells) plus fine relief, river channels with
    /// banks, lake basins and wave-built beaches. Safe to call from several threads at once.
    /// </summary>
    public sealed partial class Continent
    {
        public readonly Dem Dem;
        public readonly RiverNet Rivers;
        public readonly LakeMap Lakes;
        public readonly int Seed;
        /// <summary>Rain and volcanic ash over the continent, or null when the world was loaded without them
        /// (then the climate is taken as average everywhere).</summary>
        public ClimateMap Climate;
        /// <summary>How the ruler-straight drawing was laid on the map (null: it was not moved).</summary>
        public DrawingMap Drawing;

        public Continent(Dem dem, RiverNet rivers, LakeMap lakes, int seed = 9137)
        {
            Dem = dem; Rivers = rivers; Lakes = lakes; Seed = seed;
            if (rivers != null) { rivers.Land = (u, v) => dem.At(u, v); rivers.MeetTheSea(); }
        }

        /// <summary>
        /// Where a place written against the drawn continent lies in the world (metres in, metres out). Lists of
        /// towns, sects and quest places are written against the drawing; the continent's ranges were since swung
        /// into arcs, and everything near them moved with them. Within 8 km of Willowmere nothing moved.
        /// </summary>
        public void FromDrawing(double x, double z, out double wx, out double wz)
        {
            double u = x, v = z;
            if (Drawing != null) { Drawing.Shift(x, z, out double dx, out double dz); u += dx; v += dz; }
            ToWorld(u, v, out wx, out wz);
        }

        /// <summary>
        /// The other way round: where on the drawn continent a place of the world was. Use it to ask a question
        /// that was written against the drawing about a place of the world, such as which side of a drawn
        /// border line it falls on, so that the border bends with the range it was drawn along.
        /// </summary>
        public void ToDrawing(double wx, double wz, out double x, out double z)
        {
            ToBaked(wx, wz, out double u, out double v);
            x = u; z = v;
            if (Drawing == null) return;
            // The bend is slow (a point never moves more than a fraction of the way its neighbours do), so
            // stepping back by the bend found so far closes in on the answer quickly.
            for (int i = 0; i < 60; i++)
            {
                Drawing.Shift(x, z, out double dx, out double dz);
                double nx = u - dx, nz = v - dz, moved = Math.Abs(nx - x) + Math.Abs(nz - z);
                x = nx; z = nz;
                if (moved < 0.01) break;
            }
        }

        /// <summary>Loads hearthland.dem, hearthland.rivers and hearthland.lakes (and the climate and drawing maps, when there) from a folder.</summary>
        public static Continent Load(string folder)
        {
            Continent world;
            using (FileStream d = File.OpenRead(Path.Combine(folder, "hearthland.dem")))
            using (FileStream r = File.OpenRead(Path.Combine(folder, "hearthland.rivers")))
            using (FileStream l = File.OpenRead(Path.Combine(folder, "hearthland.lakes")))
                world = Load(d, r, l);
            string climate = Path.Combine(folder, "hearthland.climate");
            if (File.Exists(climate))
                using (FileStream c = File.OpenRead(climate)) world.Climate = ClimateMap.Load(c);
            string drawing = Path.Combine(folder, "hearthland.drawing");
            if (File.Exists(drawing))
                using (FileStream c = File.OpenRead(drawing)) world.Drawing = DrawingMap.Load(c);
            return world;
        }

        public static Continent Load(Stream dem, Stream rivers, Stream lakes)
        {
            var world = new Continent(Dem.Load(dem), RiverNet.Load(rivers), LakeMap.Load(lakes));
            // The Hearthland is bent everywhere except in the home valley, whose river was placed by hand.
            world.SetBend(1.0, -1300, -600, 1300, 2100, 2000);
            return world;
        }

        public bool Covers(double x, double z, double margin = 0) => Dem.Covers(x, z, margin);

        // ---- the bend ----
        // The baked map is a square grid, and water on a grid runs along rows, columns and diagonals: left as
        // it is, ridges and valleys would follow the grid for kilometres. So the world is the baked map seen
        // through a gentle, smooth bend: the ground at a place is the baked ground a little way off, and the
        // rivers and lakes are bent with it, so everything still fits. Heights do not change at all.
        private double _bend, _stillMinX, _stillMinZ, _stillMaxX, _stillMaxZ, _stillRamp = 1;
        private const double Bend1 = 260.0, BendLength1 = 2400.0, Bend2 = 90.0, BendLength2 = 800.0, Bend3 = 28.0, BendLength3 = 260.0;

        /// <summary>The farthest the bend can move anything, in metres.</summary>
        public const double BendReach = Bend1 + Bend2 + Bend3;

        /// <summary>
        /// Turns the bend on (strength 1 is the full bend, 0 none). Inside the given rectangle the world is
        /// left exactly as baked; the bend grows from nothing at its edge to full strength over
        /// <paramref name="ramp"/> metres. Set once while loading.
        /// </summary>
        public void SetBend(double strength, double stillMinX, double stillMinZ, double stillMaxX, double stillMaxZ, double ramp)
        {
            _bend = Math.Max(0.0, strength);
            _stillMinX = stillMinX; _stillMinZ = stillMinZ; _stillMaxX = stillMaxX; _stillMaxZ = stillMaxZ; _stillRamp = Math.Max(1.0, ramp);
        }

        /// <summary>The place on the baked map that lies under a place of the world.</summary>
        public void ToBaked(double x, double z, out double u, out double v)
        {
            u = x; v = z;
            if (_bend <= 0) return;
            double ox = x < _stillMinX ? _stillMinX - x : (x > _stillMaxX ? x - _stillMaxX : 0);
            double oz = z < _stillMinZ ? _stillMinZ - z : (z > _stillMaxZ ? z - _stillMaxZ : 0);
            double k = _bend * Smooth(0, _stillRamp, Math.Sqrt(ox * ox + oz * oz));
            if (k <= 0) return;
            // Nothing is bent at the rim of the map (open ocean), so the map keeps its square edge.
            double rim = Math.Min(Math.Min(x - Dem.X0, Dem.X0 + Dem.W * Dem.Cell - x), Math.Min(z - Dem.Z0, Dem.Z0 + Dem.H * Dem.Cell - z));
            k *= Smooth(0, 3000, rim);
            if (k <= 0) return;
            u += k * (Bend1 * Noise.At(x / BendLength1, 11.3, z / BendLength1, Seed + 71)
                    + Bend2 * Noise.At(x / BendLength2, 4.1, z / BendLength2, Seed + 73)
                    + Bend3 * Noise.At(x / BendLength3, 8.7, z / BendLength3, Seed + 75));
            v += k * (Bend1 * Noise.At(x / BendLength1, 27.9, z / BendLength1, Seed + 72)
                    + Bend2 * Noise.At(x / BendLength2, 19.5, z / BendLength2, Seed + 74)
                    + Bend3 * Noise.At(x / BendLength3, 23.1, z / BendLength3, Seed + 76));
        }

        // The bend again, with how the baked position changes as the world position does: a = du/dx,
        // b = du/dz, c = dv/dx, d = dv/dz. Gives exactly the u and v of ToBaked.
        private void BendSlopes(double x, double z, out double u, out double v, out double a, out double b, out double c, out double d)
        {
            u = x; v = z; a = 1; b = 0; c = 0; d = 1;
            if (_bend <= 0) return;
            double ox = x < _stillMinX ? _stillMinX - x : (x > _stillMaxX ? x - _stillMaxX : 0);
            double oz = z < _stillMinZ ? _stillMinZ - z : (z > _stillMaxZ ? z - _stillMaxZ : 0);
            double outside = Math.Sqrt(ox * ox + oz * oz);
            double still = Smooth(0, _stillRamp, outside);
            double k = _bend * still;
            if (k <= 0) return;
            double east = Dem.X0 + Dem.W * Dem.Cell - x, west = x - Dem.X0, north = Dem.Z0 + Dem.H * Dem.Cell - z, south = z - Dem.Z0;
            double rim = Math.Min(Math.Min(west, east), Math.Min(south, north));
            double edge = Smooth(0, 3000, rim);
            k *= edge;
            if (k <= 0) return;

            double n1 = Noise.At(x / BendLength1, 11.3, z / BendLength1, Seed + 71, out double n1x, out _, out double n1z);
            double n2 = Noise.At(x / BendLength2, 4.1, z / BendLength2, Seed + 73, out double n2x, out _, out double n2z);
            double n3 = Noise.At(x / BendLength3, 8.7, z / BendLength3, Seed + 75, out double n3x, out _, out double n3z);
            double m1 = Noise.At(x / BendLength1, 27.9, z / BendLength1, Seed + 72, out double m1x, out _, out double m1z);
            double m2 = Noise.At(x / BendLength2, 19.5, z / BendLength2, Seed + 74, out double m2x, out _, out double m2z);
            double m3 = Noise.At(x / BendLength3, 23.1, z / BendLength3, Seed + 76, out double m3x, out _, out double m3z);
            double du = Bend1 * n1 + Bend2 * n2 + Bend3 * n3, dv = Bend1 * m1 + Bend2 * m2 + Bend3 * m3;
            u += k * du; v += k * dv;

            // How the strength itself changes: across the ramp around the still valley and across the rim of the map.
            double kx = 0, kz = 0;
            double ts = outside / _stillRamp;
            if (ts > 0 && ts < 1 && outside > 0)
            {
                double g = 6 * ts * (1 - ts) / _stillRamp * _bend * edge;
                kx += g * (x < _stillMinX ? -ox : ox) / outside; kz += g * (z < _stillMinZ ? -oz : oz) / outside;
            }
            double tr = rim / 3000.0;
            if (tr > 0 && tr < 1)
            {
                double g = 6 * tr * (1 - tr) / 3000.0 * _bend * still;
                if (rim == west) kx += g; else if (rim == east) kx -= g; else if (rim == south) kz += g; else kz -= g;
            }
            a = 1 + k * (Bend1 * n1x / BendLength1 + Bend2 * n2x / BendLength2 + Bend3 * n3x / BendLength3) + du * kx;
            b = k * (Bend1 * n1z / BendLength1 + Bend2 * n2z / BendLength2 + Bend3 * n3z / BendLength3) + du * kz;
            c = k * (Bend1 * m1x / BendLength1 + Bend2 * m2x / BendLength2 + Bend3 * m3x / BendLength3) + dv * kx;
            d = 1 + k * (Bend1 * m1z / BendLength1 + Bend2 * m2z / BendLength2 + Bend3 * m3z / BendLength3) + dv * kz;
        }

        /// <summary>The place of the world where a point of the baked map (a river point, a lake cell corner) lies.</summary>
        public void ToWorld(double u, double v, out double x, out double z)
        {
            x = u; z = v;
            if (_bend > 0) Unbend(u, v, ref x, ref z);
        }

        // Finds the world place of a baked point, starting from a first guess (x, z): Newton's method with the
        // bend's exact slopes, falling back to plain stepping wherever a full step would not come closer.
        private void Unbend(double u, double v, ref double x, ref double z)
        {
            BendSlopes(x, z, out double bu, out double bv, out double a, out double b, out double c, out double d);
            double eu = u - bu, ev = v - bv, miss = eu * eu + ev * ev;
            for (int it = 0; it < 40 && miss > 1e-9; it++)
            {
                double det = a * d - b * c;
                bool full = det > 0.2;
                double nx = full ? x + (d * eu - b * ev) / det : x + eu, nz = full ? z + (a * ev - c * eu) / det : z + ev;
                BendSlopes(nx, nz, out bu, out bv, out double a2, out double b2, out double c2, out double d2);
                double eu2 = u - bu, ev2 = v - bv, miss2 = eu2 * eu2 + ev2 * ev2;
                if (full && miss2 > miss)
                {
                    nx = x + eu; nz = z + ev;
                    BendSlopes(nx, nz, out bu, out bv, out a2, out b2, out c2, out d2);
                    eu2 = u - bu; ev2 = v - bv; miss2 = eu2 * eu2 + ev2 * ev2;
                }
                x = nx; z = nz; eu = eu2; ev = ev2; miss = miss2; a = a2; b = b2; c = c2; d = d2;
            }
        }

        /// <summary>
        /// Every stretch of river or stream that may touch a rectangle of the world, as (reach, i) pairs.
        /// Use this and <see cref="Channel"/> to draw rivers: they answer in world positions.
        /// </summary>
        public void Stretches(double minX, double minZ, double maxX, double maxZ, List<KeyValuePair<int, int>> into)
        {
            double m = _bend > 0 ? BendReach * Math.Min(1.0, _bend) : 0;
            Rivers.Stretches(minX - m, minZ - m, maxX + m, maxZ + m, into);
        }

        /// <summary>The smooth middle line of one stretch of river (point i to i+1 of a reach) as world x, z pairs.</summary>
        public float[] Channel(int reach, int i)
        {
            float[] baked = Rivers.Channel(reach, i);
            if (_bend <= 0) return baked;
            var bent = new float[baked.Length];
            double x = 0, z = 0;
            for (int k = 0; k + 1 < baked.Length; k += 2)
            {
                // Each point starts from where the one before it ended up: they are neighbours.
                if (k == 0) { x = baked[0]; z = baked[1]; } else { x += baked[k] - baked[k - 2]; z += baked[k + 1] - baked[k - 1]; }
                Unbend(baked[k], baked[k + 1], ref x, ref z);
                bent[k] = (float)x; bent[k + 1] = (float)z;
            }
            return bent;
        }

        /// <summary>
        /// The water of one stretch of river (point i to i+1 of a reach), ready to draw as a ribbon. For each
        /// point of its smooth middle line it gives five numbers: the left edge x, z, the right edge x, z
        /// (world positions; left and right as you look downstream) and the altitude of the water there.
        /// The edges are the real water's edges as <see cref="Sample"/> shapes the ground with the same
        /// <paramref name="grid"/> (the bend makes a channel wider or narrower than its nominal width), each
        /// pushed outward by <paramref name="extra"/> metres so that the bank hides it. Neighbouring stretches
        /// of one reach share their end points exactly.
        /// </summary>
        /// <summary>The altitude <see cref="Ribbon"/> gives a river's water where the river has run out into the sea: under the sea's sheet.</summary>
        public const double SunkRibbon = -0.5;

        public float[] Ribbon(int reach, int i, double grid = 0, double extra = 1.5)
        {
            Reach r = Rivers.Reaches[reach];
            float[] mid = Rivers.Channel(reach, i);
            int n = mid.Length / 2, last = n - 1;
            // The channel's direction at each end is taken across the joint with the next stretch.
            double beforeX = mid[0], beforeZ = mid[1], afterX = mid[last * 2], afterZ = mid[last * 2 + 1];
            if (i > 0) { float[] q = Rivers.Channel(reach, i - 1); beforeX = q[q.Length - 4]; beforeZ = q[q.Length - 3]; }
            if (i + 2 < r.Count) { float[] q = Rivers.Channel(reach, i + 1); afterX = q[2]; afterZ = q[3]; }
            bool inLake = r.Lake[i] != 0 && r.Lake[i + 1] != 0;
            var ribbon = new float[n * 5];
            double wx = 0, wz = 0;
            for (int k = 0; k < n; k++)
            {
                double cx = mid[k * 2], cz = mid[k * 2 + 1];
                double px = k > 0 ? mid[k * 2 - 2] : beforeX, pz = k > 0 ? mid[k * 2 - 1] : beforeZ;
                double qx = k < last ? mid[k * 2 + 2] : afterX, qz = k < last ? mid[k * 2 + 3] : afterZ;
                double tx = qx - px, tz = qz - pz, tl = Math.Sqrt(tx * tx + tz * tz);
                if (tl < 1e-9) { tx = 1; tz = 0; } else { tx /= tl; tz /= tl; }
                double t = (double)k / last;
                double half = Math.Max(RiverNet.HalfAt(r, i, t), 0.75 * grid);
                double surface = RiverNet.SurfaceAt(r, i, t);
                if (!inLake && surface < 0) surface = 0;                                   // the tidal reach never lies below the sea
                // Middle, then both edges, each found from its neighbour.
                if (k == 0) { wx = cx; wz = cz; } else { wx += cx - mid[k * 2 - 2]; wz += cz - mid[k * 2 - 1]; }
                if (_bend > 0) Unbend(cx, cz, ref wx, ref wz);
                double lx = wx - tz * half, lz = wz + tx * half, rx = wx + tz * half, rz = wz - tx * half;
                if (_bend > 0) { Unbend(cx - tz * half, cz + tx * half, ref lx, ref lz); Unbend(cx + tz * half, cz - tx * half, ref rx, ref rz); }
                double ll = Math.Sqrt((lx - wx) * (lx - wx) + (lz - wz) * (lz - wz)), rl = Math.Sqrt((rx - wx) * (rx - wx) + (rz - wz) * (rz - wz));
                if (ll > 1e-6) { lx += (lx - wx) / ll * extra; lz += (lz - wz) / ll * extra; }
                if (rl > 1e-6) { rx += (rx - wx) / rl * extra; rz += (rz - wz) / rl * extra; }
                // Where the stream has run out into the sea its water is the sea's: the strip dips under the sea's
                // sheet there, so no band of river water lies out across the sea.
                if (!inLake && surface < 8.0 && Sample(wx, wz, grid).Kind == WaterKind.Sea) surface = SunkRibbon;
                int o = k * 5;
                ribbon[o] = (float)lx; ribbon[o + 1] = (float)lz; ribbon[o + 2] = (float)rx; ribbon[o + 3] = (float)rz; ribbon[o + 4] = (float)surface;
            }
            return ribbon;
        }

        /// <summary>
        /// The ground as the game draws it: heights read at the corners of a square grid (spacing
        /// <see cref="Grid"/>, one corner at (X0, Z0)) and flat triangles between them. A square can be cut
        /// into its two triangles along either diagonal, so <see cref="Low"/> gives the lower of the two.
        /// Corners are remembered, so keep one of these per job and per thread.
        /// </summary>
        public sealed class DrawnGround
        {
            public readonly double Grid, X0, Z0;
            private readonly Continent _world;
            private readonly Dictionary<long, float> _corner = new Dictionary<long, float>();
            public DrawnGround(Continent world, double grid, double x0, double z0) { _world = world; Grid = grid; X0 = x0; Z0 = z0; }

            private float Corner(int i, int j)
            {
                long key = ((long)i << 32) ^ (uint)j;
                if (!_corner.TryGetValue(key, out float h)) { h = (float)_world.Sample(X0 + i * Grid, Z0 + j * Grid, Grid).Ground; _corner[key] = h; }
                return h;
            }

            /// <summary>The lowest the drawn ground can lie at a place, whichever way its square is cut (altitude, m).</summary>
            public double Low(double x, double z)
            {
                double fx = (x - X0) / Grid, fz = (z - Z0) / Grid;
                int i = (int)Math.Floor(fx), j = (int)Math.Floor(fz);
                double u = fx - i, v = fz - j;
                double a = Corner(i, j), b = Corner(i + 1, j), c = Corner(i, j + 1), d = Corner(i + 1, j + 1);
                // Cut from (0,0) to (1,1), and cut from (1,0) to (0,1).
                double one = u >= v ? a + (b - a) * u + (d - b) * v : a + (c - a) * v + (d - c) * u;
                double two = u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
                return one < two ? one : two;
            }
        }

        /// <summary>Numbers per row of <see cref="Sheet"/>.</summary>
        public const int SheetRow = 16;
        private const double SheetReach = 12.0;     // how far past a bank the water looks for ground that stands above it
        private const double SheetHidden = 0.08;    // ground this far above the water hides the sheet's edge
        private const double SheetTuck = 0.30;      // the outermost edge lies this far under the drawn ground

        /// <summary>
        /// One stretch of a stream as the sheet of water to draw on ground that is drawn coarsely
        /// (<paramref name="drawn"/>): rows across the stream about <paramref name="step"/> metres apart, each
        /// of five corners from the left bank's outer edge to the right bank's. Per row, <see cref="SheetRow"/>
        /// numbers: outer left (x, z, altitude), left (x, z), middle (x, z), right (x, z), outer right
        /// (x, z, altitude), the water's level (left, middle and right lie at it), and how far along the
        /// stretch the row is (0 to 1). <see cref="Ribbon"/> stops 1.5 m past the true bank, and the drawn
        /// ground is often lower than the water there, so its edge showed as a hard line hanging over the
        /// bank. Here the water runs on from each bank until the drawn ground stands above it (it floods
        /// ground drawn too low, as water would), and its last edge always dips under the ground. The first
        /// row of a stretch is the last row of the one before, number for number.
        /// </summary>
        public float[] Sheet(int reach, int i, DrawnGround drawn, double step = 4.7)
        {
            float[] rib = Ribbon(reach, i, drawn.Grid, 0);
            int n = rib.Length / 5;
            var rows = new List<float>(n * 12 * SheetRow);
            JoinLine join = JoinOf(reach, i, drawn.Grid);
            for (int k = 0; k < n; k++)
            {
                int pieces = 1;
                if (k + 1 < n)
                {
                    double dx = (rib[k * 5] + rib[k * 5 + 2] - rib[k * 5 + 5] - rib[k * 5 + 7]) * 0.5, dz = (rib[k * 5 + 1] + rib[k * 5 + 3] - rib[k * 5 + 6] - rib[k * 5 + 8]) * 0.5;
                    pieces = Math.Max(1, (int)Math.Ceiling(Math.Sqrt(dx * dx + dz * dz) / step));
                }
                for (int s = 0; s < pieces; s++)
                {
                    double t = (double)s / pieces;
                    int o = k * 5, q = k + 1 < n ? o + 5 : o;
                    double lx = rib[o] + (rib[q] - rib[o]) * t, lz = rib[o + 1] + (rib[q + 1] - rib[o + 1]) * t;
                    double rx = rib[o + 2] + (rib[q + 2] - rib[o + 2]) * t, rz = rib[o + 3] + (rib[q + 3] - rib[o + 3]) * t;
                    double level = rib[o + 4] + (rib[q + 4] - rib[o + 4]) * t;
                    double ax = lx - rx, az = lz - rz, al = Math.Sqrt(ax * ax + az * az);
                    if (al < 1e-6) { ax = 1; az = 0; } else { ax /= al; az /= al; }
                    bool sunk = level < 0.05;                      // under the sea's sheet: nothing to hide
                    if (join != null && !sunk) level = join.Level((lx + rx) * 0.5, (lz + rz) * 0.5, level, (float)((k + t) / Math.Max(1, n - 1)), drawn);
                    SheetEdge(drawn, lx, lz, ax, az, level, sunk, out double elx, out double elz, out double olx, out double olz, out double oly);
                    SheetEdge(drawn, rx, rz, -ax, -az, level, sunk, out double erx, out double erz, out double orx, out double orz, out double ory);
                    rows.Add((float)olx); rows.Add((float)olz); rows.Add((float)oly);
                    rows.Add((float)elx); rows.Add((float)elz);
                    rows.Add((float)((lx + rx) * 0.5)); rows.Add((float)((lz + rz) * 0.5));
                    rows.Add((float)erx); rows.Add((float)erz);
                    rows.Add((float)orx); rows.Add((float)orz); rows.Add((float)ory);
                    rows.Add((float)level); rows.Add((float)((k + t) / Math.Max(1, n - 1)));
                    rows.Add(0f); rows.Add(0f);
                }
            }
            return rows.ToArray();
        }

        // ---- where a stream meets its river ----
        /// <summary>A joining stream's water comes down to the river's level over this slope at most (a riffle), across at least <see cref="JoinRunLeast"/> metres before the river's edge.</summary>
        public const double JoinSlope = 0.10, JoinRunLeast = 8.0, JoinRunMost = 30.0;
        /// <summary>Inside the river's edge the stream's sheet lies this far under the river's own and is faded out (<see cref="JoinFades"/>).</summary>
        public const double JoinUnder = 0.03;

        // The middle line of the river a stream joins, around the joint: x, z, half width and level per point.
        private sealed class JoinLine
        {
            public double[] X, Z, Half, Surface;
            // Metres of stream from the stretch's first and last point down to the joint, and how far up the
            // stream the joint's rule reaches (it lets go over the last 20 m of that).
            public double PathFirst, PathLast, Reach;

            // How much of the joint's rule holds at a row `along` the stretch (0 to 1): 1 near the joint, 0 far above it.
            public double Holds(double along)
            {
                double path = along <= 0 ? PathFirst : along >= 1 ? PathLast : PathLast + (PathFirst - PathLast) * (1 - along);
                return 1 - Smooth(Reach - 20.0, Reach, path);
            }

            // The nearest place on the river's middle line: how far, and the river's half width and level there.
            public double Nearest(double x, double z, out double half, out double surface)
            {
                double best = double.MaxValue; half = 0; surface = 0;
                for (int k = 0; k + 1 < X.Length; k++)
                {
                    double ax = X[k], az = Z[k], bx = X[k + 1] - ax, bz = Z[k + 1] - az, l2 = bx * bx + bz * bz;
                    double t = l2 > 1e-9 ? ((x - ax) * bx + (z - az) * bz) / l2 : 0.0;
                    if (t < 0) t = 0; else if (t > 1) t = 1;
                    double dx = ax + bx * t - x, dz = az + bz * t - z, d2 = dx * dx + dz * dz;
                    if (d2 < best) { best = d2; half = Half[k] + (Half[k + 1] - Half[k]) * t; surface = Surface[k] + (Surface[k + 1] - Surface[k]) * t; }
                }
                return Math.Sqrt(best);
            }

            // The level of the stream's water at a place where it would lie at `level` by its own fall.
            public double Level(double x, double z, double level, double along, DrawnGround drawn)
            {
                double holds = Holds(along);
                if (holds <= 0) return level;
                double d = Nearest(x, z, out double half, out double river);
                double hang = level - river;
                if (hang < -0.05) return level;                                   // the river falls here: leave the stream be
                if (hang < 0) hang = 0;
                double run = Math.Min(JoinRunMost, Math.Max(JoinRunLeast, hang / JoinSlope));
                if (d >= half + run) return level;
                double w = Smooth(half - 2.0, half + run, d);
                double at = river + hang * w - JoinUnder * (1 - w);
                // Outside the river's edge the water never sinks into the stream's own bed.
                if (d > half) at = Math.Max(at, Math.Min(level, drawn.Low(x, z) + 0.06));
                return level + (at - level) * holds;
            }
        }

        // The river's line for a stretch of a stream near enough to its joint to matter, or null.
        private JoinLine JoinOf(int reach, int i, double grid)
        {
            Reach r = Rivers.Reaches[reach];
            int last = r.Count - 1;
            if (r.Dry || r.Parent < 0 || r.ParentIndex < 0 || r.Parent >= Rivers.Reaches.Count || r.Parent == reach || last < 1) return null;
            if (r.Lake[last] != 0) return null;                                    // it ends in a lake: the lake's sheet takes it
            Reach p = Rivers.Reaches[r.Parent];
            if (p.Dry || p.Count < 2) return null;
            int j = Math.Min(p.Count - 1, r.ParentIndex);
            if (p.Lake[j] != 0) return null;
            double half = Math.Max(RiverNet.HalfAt(p, Math.Min(p.Count - 2, j), j >= p.Count - 1 ? 1.0 : 0.0), 0.75 * grid);
            // Metres of stream from this stretch's two ends to the joint, summed from the joint up so that two
            // stretches read the same number for the point they share.
            double left = 0, first = 0;
            for (int k = last - 1; k >= i; k--)
            {
                first += Math.Sqrt((r.X[k + 1] - r.X[k]) * (double)(r.X[k + 1] - r.X[k]) + (r.Z[k + 1] - r.Z[k]) * (double)(r.Z[k + 1] - r.Z[k]));
                if (k == i + 1) left = first;
            }
            double reachUp = 3.0 * half + 120.0;
            if (left >= reachUp) return null;
            var xs = new List<double>(); var zs = new List<double>(); var hs = new List<double>(); var ss = new List<double>();
            for (int q = Math.Max(0, j - 4); q <= Math.Min(p.Count - 2, j + 3); q++)
            {
                float[] rib = Ribbon(r.Parent, q, grid, 0);
                for (int k = xs.Count > 0 ? 1 : 0; k < rib.Length / 5; k++)
                {
                    int o = k * 5;
                    double dx = rib[o] - rib[o + 2], dz = rib[o + 1] - rib[o + 3];
                    xs.Add((rib[o] + rib[o + 2]) * 0.5); zs.Add((rib[o + 1] + rib[o + 3]) * 0.5); hs.Add(0.5 * Math.Sqrt(dx * dx + dz * dz)); ss.Add(rib[o + 4]);
                }
            }
            if (xs.Count < 2) return null;
            return new JoinLine { X = xs.ToArray(), Z = zs.ToArray(), Half = hs.ToArray(), Surface = ss.ToArray(), PathFirst = first, PathLast = left, Reach = reachUp };
        }

        /// <summary>
        /// For the rows of <see cref="Sheet"/> of a stream near the river it joins: how much of the sheet to
        /// show at each of a row's five corners (1 all, 0 none), or null when the stretch is not near its
        /// joint. The stream's water ends at the river's edge: inside it the river's own sheet is the water,
        /// so the stream's is faded out over three metres there and nothing of it (or of a skirt hung from
        /// it) shows in the river.
        /// </summary>
        public float[] JoinFades(int reach, int i, float[] rows, double grid)
        {
            JoinLine join = JoinOf(reach, i, grid);
            if (join == null || rows == null) return null;
            int n = rows.Length / SheetRow;
            var fades = new float[n * 5];
            bool any = false;
            for (int k = 0; k < n; k++)
            {
                int o = k * SheetRow;
                double holds = join.Holds(rows[o + 13]);
                for (int c = 0; c < 5; c++)
                {
                    int at = c == 0 ? o : c == 1 ? o + 3 : c == 2 ? o + 5 : c == 3 ? o + 7 : o + 9;
                    double f = 1.0;
                    if (holds > 0)
                    {
                        double d = join.Nearest(rows[at], rows[at + 1], out double half, out double river);
                        // only where the stream's water has come down to the river's (a river that falls away below is not its edge)
                        if (rows[o + 12] - river <= 0.5) f = 1 - (1 - Smooth(half - 1.0, half + 2.0, d)) * holds;
                    }
                    fades[k * 5 + c] = (float)f;
                    if (f < 1) any = true;
                }
            }
            return any ? fades : null;
        }

        // From a bank outward: the corner that still lies at the water's level, and the outermost one under the ground.
        private static void SheetEdge(DrawnGround drawn, double x, double z, double dx, double dz, double level, bool sunk,
                                      out double ex, out double ez, out double ox, out double oz, out double oy)
        {
            if (sunk) { ex = x + dx * 0.75; ez = z + dz * 0.75; ox = x + dx * 1.5; oz = z + dz * 1.5; oy = level; return; }
            double found = -1;
            for (double d = 0.75; d <= SheetReach; d += 1.5)
                if (drawn.Low(x + dx * d, z + dz * d) >= level + SheetHidden) { found = d; break; }
            double far = found >= 0 ? found : 1.5;
            ex = x + dx * far; ez = z + dz * far;
            ox = x + dx * (far + 1.5); oz = z + dz * (far + 1.5);
            double ground = drawn.Low(ox, oz);
            oy = Math.Min(level, ground) - SheetTuck;
        }

        // ---- a quick "no water near here" ----
        private const double DryCell = 16.0;
        // No step in the world is longer than this many times itself on the baked map (the bend's steepest
        // stretch, worked out from the steepest slope its noise can have, with room to spare).
        private const double Stretchiest = 3.2;
        // Water reaches this far beyond a river's nominal bank at most, for ground read with a grid up to 12 m.
        private const double BankSlack = 12.0;
        private readonly long[] _dry = new long[1 << 15];

        /// <summary>
        /// A quick and safe "no water near here": the distance in metres within which there is certainly no
        /// river, lake or sea water around a place, or 0 when water may be near (then ask <see cref="Sample"/>).
        /// Dry washes are not water. The first question in a 16 m square costs about one ground reading; the
        /// answer is then remembered, so asking every frame for a walking animal costs next to nothing. Never
        /// reports more than 78 m. Holds for ground read with any grid up to 12 m. Safe from any thread.
        /// </summary>
        public double DryWithin(double x, double z)
        {
            double fx = Math.Floor(x / DryCell), fz = Math.Floor(z / DryCell);
            if (fx < -8_000_000 || fx > 8_000_000 || fz < -8_000_000 || fz > 8_000_000) return 0;
            long key = (((long)fx + (1L << 23)) << 24) | ((long)fz + (1L << 23));
            int slot = (int)(((ulong)key * 0x9E3779B97F4A7C15UL) >> 49);
            long want = (1L << 52) | key;                                                  // never 0, so an empty slot matches nothing
            long held = System.Threading.Interlocked.Read(ref _dry[slot]);
            double mx = (fx + 0.5) * DryCell, mz = (fz + 0.5) * DryCell;
            double clear;
            if ((held >> 8) == want) clear = held & 0xFF;
            else
            {
                clear = Clearance(mx, mz);
                System.Threading.Interlocked.Exchange(ref _dry[slot], (want << 8) | (long)clear);
            }
            double left = clear - Math.Sqrt((x - mx) * (x - mx) + (z - mz) * (z - mz));
            return left > 0 ? left : 0;
        }

        // Whole metres around a place within which no water can be, worked out on the baked map.
        private double Clearance(double x, double z)
        {
            const double look = 250.0;
            if (!Dem.Covers(x, z, 0)) return 0;
            ToBaked(x, z, out double u, out double v);
            // The sea stands only where one of the cells the ground is read from lies below sea level.
            if (Dem.LowestWithin(u, v, look) < 0) return 0;
            if (Lakes.AnyWithin(u, v, look)) return 0;
            double room = look;
            if (Rivers.Nearest(u, v, look, false, out _, out _, out double bank)) room = Math.Min(room, bank - BankSlack);
            return room <= 0 ? 0 : Math.Floor(room / Stretchiest);
        }

        // ---- building sites ----
        private const double PadBlock = 2000.0;
        private readonly Dictionary<long, List<Pad>> _pads = new Dictionary<long, List<Pad>>();

        private static long PadKey(int bx, int bz) => ((long)bx << 32) ^ (uint)bz;

        /// <summary>Registers a levelled site. Do this while loading, before any thread reads the ground.</summary>
        public void AddPad(Pad pad)
        {
            int bx0 = (int)Math.Floor((pad.X - pad.Outer) / PadBlock), bx1 = (int)Math.Floor((pad.X + pad.Outer) / PadBlock);
            int bz0 = (int)Math.Floor((pad.Z - pad.Outer) / PadBlock), bz1 = (int)Math.Floor((pad.Z + pad.Outer) / PadBlock);
            for (int bz = bz0; bz <= bz1; bz++)
                for (int bx = bx0; bx <= bx1; bx++)
                {
                    long key = PadKey(bx, bz);
                    if (!_pads.TryGetValue(key, out List<Pad> list)) { list = new List<Pad>(); _pads[key] = list; }
                    list.Add(pad);
                }
        }

        /// <summary>The natural ground this site would stand on: the average of the broad land over its inner circle.</summary>
        public double SiteAltitude(double x, double z, double radius)
        {
            double sum = HeightBroad(x, z); int count = 1;
            for (int k = 0; k < 8; k++)
            {
                double a = k * Math.PI / 4;
                sum += HeightBroad(x + Math.Cos(a) * radius * 0.7, z + Math.Sin(a) * radius * 0.7); count++;
            }
            return sum / count;
        }

        /// <summary>
        /// The nearest fresh water (a running river or stream, or a lake; never the sea, lava or a dry wash)
        /// within <paramref name="reach"/> metres: a spot in that water, and the distance to its edge.
        /// </summary>
        public bool FreshWaterNear(double x, double z, double reach, out double wx, out double wz, out double distance)
        {
            wx = x; wz = z; distance = double.MaxValue;
            ToBaked(x, z, out double u, out double v);
            double wide = _bend > 0 ? reach * 1.6 + 20.0 : reach;          // the bend can squeeze the map a little
            if (Rivers.Nearest(u, v, wide, false, out double pu, out double pv, out double bank))
            {
                ToWorld(pu, pv, out double rx, out double rz);
                double middle = Math.Sqrt((pu - u) * (pu - u) + (pv - v) * (pv - v));
                double d = Math.Max(0.0, Math.Sqrt((rx - x) * (rx - x) + (rz - z) * (rz - z)) - (middle - bank));
                // Not the tidal mouth of a river: that water is the sea's, and nobody drinks it.
                if (d <= reach && Sample(rx, rz).Salt < 0.3) { distance = d; wx = rx; wz = rz; }
            }
            int span = (int)Math.Ceiling(wide / Lakes.Cell) + 1;
            int ci = (int)Math.Floor((u - Lakes.X0) / Lakes.Cell), cj = (int)Math.Floor((v - Lakes.Z0) / Lakes.Cell);
            for (int j = cj - span; j <= cj + span; j++)
                for (int i = ci - span; i <= ci + span; i++)
                {
                    int id = Lakes.CellId(i, j);
                    if (id == 0 || Lakes.Lakes[id - 1].Lava) continue;
                    if (Dem.CentreHeight(i, j) >= Lakes.Lakes[id - 1].Level) continue;          // a lake cell that stands dry
                    ToWorld(Lakes.X0 + (i + 0.5) * Lakes.Cell, Lakes.Z0 + (j + 0.5) * Lakes.Cell, out double lx, out double lz);
                    double d = Math.Max(0.0, Math.Sqrt((lx - x) * (lx - x) + (lz - z) * (lz - z)) - 0.5 * Lakes.Cell);
                    if (d < distance && d <= reach) { distance = d; wx = lx; wz = lz; }
                }
            return distance <= reach;
        }

        /// <summary>
        /// The nearest dry wash within <paramref name="reach"/> metres. No water runs in it, but there is
        /// groundwater under its gravel: the place to dig a well in dry country.
        /// </summary>
        public bool WashNear(double x, double z, double reach, out double wx, out double wz, out double distance)
        {
            wx = x; wz = z; distance = double.MaxValue;
            ToBaked(x, z, out double u, out double v);
            double wide = _bend > 0 ? reach * 1.6 + 20.0 : reach;
            if (!Rivers.Nearest(u, v, wide, true, out double pu, out double pv, out double bank)) return false;
            ToWorld(pu, pv, out wx, out wz);
            double middle = Math.Sqrt((pu - u) * (pu - u) + (pv - v) * (pv - v));
            distance = Math.Max(0.0, Math.Sqrt((wx - x) * (wx - x) + (wz - z) * (wz - z)) - (middle - bank));
            return distance <= reach;
        }

        /// <summary>A place fit to build on, as found by <see cref="FindSite"/>.</summary>
        public struct Site
        {
            public bool Found;
            public double X, Z;
            /// <summary>The height to level the site at (use it as the pad's altitude).</summary>
            public double Altitude;
            /// <summary>Steepest broad slope across the site, in degrees.</summary>
            public double SlopeDegrees;
            /// <summary>Metres from the middle of the site to the nearest fresh water (or, with
            /// <see cref="NeedsWell"/>, to the dry wash where a well will find water).</summary>
            public double WaterDistance;
            /// <summary>True in dry country: no running water or lake is near, so the site needs a well.</summary>
            public bool NeedsWell;
        }

        /// <summary>
        /// Finds the nearest sound place for a village, camp or hall of the given radius to where it is wanted:
        /// dry all over, clear of river channels and of the tide, on ground no steeper than
        /// <paramref name="maxSlopeDegrees"/>, and with fresh water within <paramref name="waterWithin"/> metres
        /// (0 to not ask for water). In dry country a dry wash counts, and the site is marked as needing a
        /// well. Looks no farther than <paramref name="search"/> metres.
        /// </summary>
        public Site FindSite(double x, double z, double radius, double search = 1500.0, double maxSlopeDegrees = 8.0, double waterWithin = 400.0)
        {
            var best = new Site(); double bestScore = double.MaxValue;
            double step = Math.Max(40.0, radius * 0.75);
            for (double r = 0; r <= search; r += step)
            {
                int around = r <= 0 ? 1 : Math.Max(6, (int)(2 * Math.PI * r / step));
                for (int k = 0; k < around; k++)
                {
                    double a = 2 * Math.PI * k / around + r * 0.013, cx = x + Math.Cos(a) * r, cz = z + Math.Sin(a) * r;
                    if (!TrySite(cx, cz, radius, maxSlopeDegrees, waterWithin, false, out Site site)) continue;
                    // Nearest first; among near-equals the gentler ground with water a short walk away wins.
                    double score = r + 12.0 * site.SlopeDegrees + (waterWithin > 0 ? 0.25 * Math.Abs(site.WaterDistance - (radius + 60.0)) : 0);
                    if (score < bestScore) { bestScore = score; best = site; }
                }
                if (best.Found && r >= bestScore) break;        // nothing farther out can score better
            }
            return best;
        }

        /// <summary>
        /// Finds a sound place for a hall on a mountain: like <see cref="FindSite"/>, but only on ground between
        /// two altitudes, and looking much farther (a sect that belongs on a peak takes the nearest ledge or
        /// shoulder of that peak at the height wanted). Mountain ground is rarely level (on the Cloudspear
        /// between 2,400 and 3,300 m only one place in forty is under 14 degrees), so ground up to 20 degrees
        /// is taken: build such a hall on terraces, not on one levelled pad. Water may be a longer walk.
        /// Terraces follow the ground, so the place must be a true shoulder: no stream runs through it or
        /// within <see cref="StreamClear"/> of its edge (a village on a levelled pad may have a brook through
        /// it; this may not). Register the found site with <see cref="KeepNatural"/>, so the valley of the
        /// stream beside it stays outside the terraces.
        /// </summary>
        /// <summary>The room a mountain hall keeps between its ground and the nearest stream, for the valley side.</summary>
        public const double StreamClear = 30.0;

        /// <summary>
        /// How far it is from a place to the nearest stream channel (running or a dry wash), looking out to
        /// <paramref name="max"/> metres; <paramref name="max"/> itself when there is none. Good to about four
        /// metres; meant for laying out a site once, not for every frame.
        /// </summary>
        public double StreamWithin(double x, double z, double max)
        {
            for (double r = 0; r < max; r += 4.0)
            {
                int around = r <= 0 ? 1 : Math.Max(12, (int)(2 * Math.PI * r / 5.0));
                for (int k = 0; k < around; k++)
                {
                    double a = 2 * Math.PI * k / around;
                    GroundSample g = Sample(x + Math.Cos(a) * r, z + Math.Sin(a) * r);
                    if (g.Reach >= 0 && g.RiverDistance <= g.RiverHalfWidth) return r;
                }
            }
            return max;
        }

        /// <summary>
        /// Registers ground that is built on as it lies (a mountain hall on terraces, out to
        /// <paramref name="inner"/> metres): no stream's valley is cut into it, and the valley side of the
        /// nearest stream forms between its edge and that stream. Call it while loading, like
        /// <see cref="AddPad"/>, before any thread reads the ground.
        /// </summary>
        public Pad KeepNatural(double x, double z, double inner)
        {
            double stream = StreamWithin(x, z, inner + 40.0);
            var pad = new Pad { X = x, Z = z, Inner = inner, Outer = Math.Max(inner + 8.0, stream - 1.0), Natural = true };
            AddPad(pad);
            return pad;
        }

        public Site FindSiteBetween(double x, double z, double radius, double minAltitude, double maxAltitude,
            double search = 12000.0, double maxSlopeDegrees = 20.0, double waterWithin = 600.0)
        {
            var best = new Site(); double bestScore = double.MaxValue;
            double step = Math.Max(60.0, radius * 0.75);
            for (double r = 0; r <= search; r += step)
            {
                int around = r <= 0 ? 1 : Math.Max(6, (int)(2 * Math.PI * r / step));
                for (int k = 0; k < around; k++)
                {
                    double a = 2 * Math.PI * k / around + r * 0.013, cx = x + Math.Cos(a) * r, cz = z + Math.Sin(a) * r;
                    // The cheap question first: is the land here in the band at all?
                    double broad = HeightBroad(cx, cz);
                    if (broad < minAltitude - 40.0 || broad > maxAltitude + 40.0) continue;
                    if (!TrySite(cx, cz, radius, maxSlopeDegrees, waterWithin, true, out Site site)) continue;
                    if (site.Altitude < minAltitude || site.Altitude > maxAltitude) continue;
                    double score = r + 40.0 * site.SlopeDegrees;
                    if (score < bestScore) { bestScore = score; best = site; }
                }
                if (best.Found && r >= bestScore) break;
            }
            return best;
        }

        private bool TrySite(double cx, double cz, double radius, double maxSlopeDegrees, double waterWithin, bool clearOfStreams, out Site site)
        {
            site = new Site { X = cx, Z = cz };
            double limit = Math.Tan(maxSlopeDegrees * Math.PI / 180.0);
            GroundSample c = Sample(cx, cz);
            if (c.Wet || c.BroadSlope > limit || c.Ground < 2.0) return false;
            double lo = double.MaxValue, hi = double.MinValue, sum = 0, steepest = c.BroadSlope; int count = 0;
            for (int ring = 0; ring <= 2; ring++)
            {
                double r = ring == 0 ? 0 : radius * (ring == 1 ? 0.55 : 1.0);
                int around = ring == 0 ? 1 : (ring == 1 ? 8 : 14);
                for (int k = 0; k < around; k++)
                {
                    double a = 2 * Math.PI * k / around + ring * 0.4, px = cx + Math.Cos(a) * r, pz = cz + Math.Sin(a) * r;
                    GroundSample g = ring == 0 ? c : Sample(px, pz);
                    if (g.Wet || g.Ground < 2.0) return false;                               // water, or within reach of tide and storm waves
                    if (g.Reach >= 0 && g.RiverDistance < g.RiverHalfWidth + 6.0) return false; // a channel or its bank, running or dry
                    if (g.BroadSlope > limit) return false;
                    if (g.BroadSlope > steepest) steepest = g.BroadSlope;
                    double broad = HeightBroad(px, pz);
                    if (broad < lo) lo = broad; if (broad > hi) hi = broad;
                    sum += broad; count++;
                }
            }
            if (hi - lo > 2.0 * radius * limit) return false;
            site.Altitude = sum / count;
            site.SlopeDegrees = Math.Atan(steepest) * 180.0 / Math.PI;
            if (waterWithin > 0)
            {
                if (FreshWaterNear(cx, cz, waterWithin, out _, out _, out double d)) site.WaterDistance = d;
                else if (WashNear(cx, cz, waterWithin, out _, out _, out d)) { site.WaterDistance = d; site.NeedsWell = true; }
                else return false;
            }
            // Room between the hall's ground and the nearest stream for that stream's valley side.
            if (clearOfStreams && StreamWithin(cx, cz, radius + StreamClear) < radius + StreamClear) return false;
            site.Found = true;
            return true;
        }

        private double ApplyPads(double x, double z, double natural, ref double calm, ref double uncut)
        {
            if (_pads.Count == 0) return natural;
            if (!_pads.TryGetValue(PadKey((int)Math.Floor(x / PadBlock), (int)Math.Floor(z / PadBlock)), out List<Pad> list)) return natural;
            for (int k = 0; k < list.Count; k++)
            {
                Pad pad = list[k];
                double dx = x - pad.X, dz = z - pad.Z, d2 = dx * dx + dz * dz;
                if (d2 >= pad.Outer * pad.Outer) continue;
                double t = Smooth(pad.Inner, pad.Outer, Math.Sqrt(d2));
                uncut *= t;
                if (pad.Natural) continue;
                natural = pad.Altitude + (natural - pad.Altitude) * t;
                calm *= t;
            }
            return natural;
        }

        /// <summary>Altitude of the ground. <paramref name="grid"/> is the spacing of the mesh that will use it
        /// (0 for exact): narrow brooks are widened to two mesh cells so the mesh can hold them.</summary>
        public double Height(double x, double z, double grid = 0) => Sample(x, z, grid).Ground;

        /// <summary>The broad shape only (no fine relief, no channels): for far views and maps.</summary>
        public double HeightBroad(double x, double z)
        {
            ToBaked(x, z, out double u, out double v);
            return Dem.At(u, v);
        }

        private static double Smooth(double a, double b, double v)
        {
            double t = (v - a) / (b - a);
            if (t <= 0) return 0; if (t >= 1) return 1;
            return t * t * (3 - 2 * t);
        }

        /// <summary>How far below the valley floor the water runs (the same rule the bake used).</summary>
        public static double Freeboard(double depth) => 0.25 + 0.3 * depth;

        // A channel's bed as a mesh must have it: beside the water's edge it shelves at the bank's own slope
        // for one square of the mesh, corner to corner (so that no corner on the bank is paired with a deep one; see where the
        // bank is shaped), then goes down to the bed. In a channel too narrow for both, the middle keeps its depth.
        private static double Shelved(double bed, double surface, double bankSlope, double half, double distance, double bankRun, double grid)
        {
            double inside = half - distance, margin = Math.Min(Math.Max(bankRun, 1.42 * grid), 0.5 * half);   // a square's diagonal
            if (margin <= 0) return bed;
            double shelf = surface - bankSlope * inside;
            return shelf + (bed - shelf) * Smooth(margin, Math.Min(half, margin + 0.6 * grid), inside);
        }

        /// <summary>
        /// How high a stream's banks stand above its water where the water lies at <paramref name="surface"/>
        /// metres above the sea. A deep river far inland has banks metres high; the same river coming down to
        /// the sea has low ones (the last of its way is tidal flats, not a cutting): by <see cref="Freeboard(double)"/>
        /// alone an estuary eleven metres deep stood between walls of three and a half metres, built up out of
        /// the beach, and the sea met them in a scarp.
        /// </summary>
        public static double Freeboard(double depth, double surface)
        {
            double far = 0.25 + 0.3 * depth, tidal = 0.4 + 0.6 * (surface > 0 ? surface : 0.0);
            return far < tidal ? far : tidal;
        }

        /// <summary>Fine relief the height map is too coarse to hold: swells and hollows on the plains,
        /// knolls on the hills, spurs and gullies on the mountain sides.</summary>
        public double Detail(double x, double z, double slope)
        {
            var p = new Vec3d(x, 0, z);
            double s = Math.Min(slope, 0.6);
            double soft = Noise.Fbm(p, 420.0, 3, 0.5, Seed + 11);
            double mix = Smooth(0.15, 0.45, slope);
            double big = soft;
            if (mix > 0) big += mix * ((Noise.Ridged(p, 300.0, 3, 0.5, Seed + 23) - 0.45) * 1.2 - soft);
            double fine = Noise.Fbm(p, 26.0, 2, 0.5, Seed + 37);
            return (2.5 + 55.0 * s) * big + (0.15 + 1.2 * s) * fine;
        }

        /// <summary>A sandy shore in cross-section: height above still water at d metres inland (negative: out in the water).</summary>
        public static double BeachProfile(double d, double dune)
        {
            if (d < 0) { double off = -d; return -(0.9 * (1 - Math.Exp(-off / 9.0)) + off / 28.0); }
            double face = 1.5 * (1 - Math.Exp(-d / 9.0));                                // the wave-washed slope up to the berm
            double trough = 0.25 * Smooth(25, 55, d) * (1 - Smooth(60, 90, d));          // the dry flat behind it dips a little
            double u = (d - 88.0) / 38.0;
            return face - trough + dune * Math.Exp(-u * u) * Smooth(15, 50, d);          // then the dune ridge
        }

        public GroundSample Sample(double x, double z, double grid = 0)
        {
            var g = new GroundSample { Water = double.NaN, Reach = -1 };
            ToBaked(x, z, out double u0, out double v0);                                   // where this place lies on the baked map
            double h = Dem.At(u0, v0, out double gx, out double gz, out double low);
            double slope = Math.Sqrt(gx * gx + gz * gz);
            g.BroadSlope = slope; g.SlopeEast = gx; g.SlopeNorth = gz;
            var p = new Vec3d(x, 0, z);
            bool seaNear = low < 0;

            RiverSample rs = Rivers.Sample(u0, v0);
            bool river = rs.Near && rs.Lake == 0;

            // ---- still water nearby: a lake, or the sea ----
            LakeInfo lake = Lakes.Near(u0, v0, out double hold);
            double level = lake != null ? lake.Level : 0.0;
            double rel = h - level;
            // The sea's shore reaches as far inland as the sea is near, and that fades out smoothly (whether one of
            // the cells around is sea flips along cell edges, which left a step of some metres across low coast land).
            double seaHold = lake == null && Math.Abs(rel) < 9.0 ? Dem.SeaNearness(u0, v0) : 0.0;
            bool shoreZone = Math.Abs(rel) < 9.0 && (lake != null || seaHold > 0);
            double shoreHold = lake != null ? hold : seaHold;

            // ---- how much fine relief is allowed here ----
            double half = 0, bankRun = 0, free = 0, beyond = 1;
            if (river)
            {
                half = Math.Max(rs.HalfWidth, 0.75 * grid);
                free = Freeboard(rs.Depth, rs.Surface);
                bankRun = Math.Max(1.6 * free, 0.8 * grid);
                beyond = rs.Distance - half - bankRun;
            }
            // Stilled beside every stream near, not only the nearest; none at all in a channel or on its banks.
            double calm = beyond <= 0 ? 0.0 : Rivers.Calm(u0, v0, grid);
            double rocky = Smooth(0.09, 0.20, slope);
            if (shoreZone)
            {
                double still = Smooth(0.4, 6.0, Math.Abs(rel)) * (1 - rocky) + rocky * Smooth(-1.0, 3.0, Math.Abs(rel));
                if (lake != null && rel < 0) still = 0;                                   // lake beds are smooth silt
                calm *= 1 - shoreHold * (1 - still);
            }
            else if (lake != null && rel < 0) calm *= 1 - hold;
            double padCalm = 1.0, uncut = 1.0;
            double site = ApplyPads(x, z, h, ref padCalm, ref uncut);
            calm *= padCalm;
            double natural = site + (calm > 0 ? calm * Detail(x, z, slope) : 0.0);

            // ---- the shore: wave-built beach on gentle coasts ----
            if (shoreZone && rocky < 1)
            {
                double wiggle = 1.4 * Noise.Fbm(p, 230.0, 3, 0.5, Seed + 51) * (1 - Smooth(4.0, 9.0, Math.Abs(rel)));
                double inland = lake != null ? 0.4 : 1.0;                                 // lake beaches are narrow and have no dunes
                // Behind a sea beach the wind piles the sand into dunes: a single ridge on most coasts, a field of
                // ridges some hundreds of metres deep on others. Only the sea builds them: a lake's waves are too
                // small and a river's bank is gravel and mud.
                double field = lake != null ? 0.0 : Smooth(-0.25, 0.30, Noise.Fbm(p, 5200.0, 2, 0.5, Seed + 58));
                double reach = 200 * inland + 260 * field;
                // Metres inland from the water's edge (negative: out in the water): by the sea the true distance
                // to the edge line, by a lake (a narrow beach on an even shore) height over slope.
                double d = lake != null ? (rel + wiggle) / Math.Max(slope, 0.004) : MetresInland(x, z, rel + wiggle, slope, reach);
                if (d > -160 && d < reach)
                {
                    double sandy = Smooth(-0.25, 0.10, Noise.Fbm(p, 2600.0, 2, 0.5, Seed + 53)) * (1 - rocky) * shoreHold;
                    if (lake != null && lake.Lava) sandy = 0;
                    double w = (d >= 0 ? 1 - Smooth(0.55 * reach, reach, d) : 1 - Smooth(60, 160, -d)) * sandy;
                    w *= 1 - Smooth(6.0, 8.8, Math.Abs(rel));                             // gone before the shore zone ends, on a steep coast too
                    if (d > 90) w *= 1 - (1 - padCalm) * Smooth(90, 130, d);              // a building site behind the beach keeps its level
                    if (w > 0)
                    {
                        double duneHeight = lake != null ? 0.0 : 2.2 + 2.6 * (0.5 + 0.5 * Noise.Fbm(p, 310.0, 2, 0.5, Seed + 57));
                        double shore = level + BeachProfile(d, 0.0);                    // the beach itself; the dunes come on top
                        double front = 1 - Smooth(95 * inland, 150 * inland, d), sand = front, dune = 0;
                        if (lake == null && d > 15)
                        {
                            double u = (d - 88.0) / 38.0;
                            double fore = Math.Exp(-u * u) * Smooth(15, 50, d);            // the first ridge, behind the dry flat
                            double back = field > 0 && d > 100 ? field * Smooth(100, 150, d) * (1 - Smooth(0.6 * reach, 0.92 * reach, d)) : 0.0;
                            if (fore > 0.002 || back > 0)
                            {
                                // The first ridge is one line along the beach, a little broken; behind it the field's
                                // sharp winding crests come every sixty to a hundred metres, with damp flats between.
                                double crests = Noise.Ridged(p, 110.0, 1, 0.5, Seed + 59);
                                double broken = 0.78 + 0.22 * Noise.Fbm(p, 60.0, 2, 0.5, Seed + 60);
                                shore += duneHeight * (fore * broken + (1 - fore) * back * (1.0 + 0.8 * field) * (0.12 + crests));
                                sand = Math.Max(sand, Math.Max(fore, back) * (0.40 + 0.55 * crests));
                                dune = Math.Max(fore, back);
                            }
                        }
                        natural += (shore - natural) * w;
                        g.Beach = w * sand;
                        g.Dune = w * dune;
                    }
                }
            }

            double ground = natural;

            // ---- the river: channel and banks ----
            bool shaped = false;
            double atLevel = 0.0;                    // 1: the stream here has come down to the still water it ends in
            if (river)
            {
                g.Reach = rs.Reach; g.RiverDistance = rs.Distance; g.RiverHalfWidth = rs.HalfWidth; g.DryWash = rs.Dry; g.Stretch = rs.Stretch; g.Along = rs.Along;
                double surf = rs.Surface;
                if (surf < level && lake == null) surf = level;                          // tidal reach: never below the sea
                double depth = rs.Dry ? Math.Min(rs.Depth, 0.8) : rs.Depth;
                // Where the river has run out into the sea or a lake there are no banks left to build:
                // its channel only deepens the bed a little way out, and the water there is the sea's or the lake's.
                // That holds wherever the land without the stream lies under that still water, not only where the
                // stream's own surface has come down to it: a brook drawn a hand above the sea across the sea bed
                // stood there between banks of its own, a spit of land with a ditch along it. (`sunk`: 0 a stream
                // on land, 1 one that has run out into still water; between, near the water's edge, a mix.)
                double sunk = 0.0, sunkGround = natural;
                // Where the stream lies at the level of the sea or of its lake, that water's own flat sheet
                // meets the land, and a mesh draws the water's edge where its triangles cross it (see the
                // bank below). Higher up the stream's own strip of water has its own clean edge.
                double flat = grid > 0 ? 1 - Smooth(0.05, 0.35, surf - level) : 0.0;
                if (lake != null || seaNear) atLevel = 1 - Smooth(0.05, 0.35, surf - level);
                if ((lake != null || seaNear) && natural < level)
                {
                    sunk = Math.Max(1 - Smooth(0.05, 0.35, surf - level), Smooth(0.0, 0.8, level - natural));
                    if (rs.Distance <= half)
                    {
                        double u = rs.Distance / half;
                        double bed = surf - depth * (1 - u * u * u);
                        if (flat > 0) bed += (Shelved(bed, surf, free / bankRun, half, rs.Distance, bankRun, grid) - bed) * flat;
                        sunkGround = Math.Min(bed, natural);
                    }
                }
                bool drowned = sunk >= 0.5;
                if (sunk >= 1)
                {
                    shaped = true;
                    ground = sunkGround;
                }
                else if (rs.Distance <= half)
                {
                    shaped = true;
                    double u = rs.Distance / half;
                    double bed = surf - depth * (1 - u * u * u);
                    // Gravel bars and pools along the bed.
                    bed += 0.18 * depth * Noise.Fbm(p, 6.0 * (2 * half) + 20.0, 2, 0.5, Seed + 61) * (1 - u * u);
                    // The bed is the bed even where the land beside lies lower than the stream (its banks are
                    // then built up like a levee): the water is never deeper than the stream is.
                    ground = bed;
                    if (flat > 0) ground += (Shelved(bed, surf, free / bankRun, half, rs.Distance, bankRun, grid) - bed) * flat;
                }
                else if (beyond <= 0)
                {
                    // The bank rises from the water's edge to its top, whatever the land behind it does.
                    shaped = true;
                    double t = (rs.Distance - half) / bankRun;
                    // A mesh draws the edge of the sea or of a lake where its flat triangles cross that water:
                    // between a corner on the bank and a corner in the channel. That is the true edge only
                    // where the ground goes through the edge in one straight slope, the same on both sides.
                    // (A bank that leaves the water level and a bed that falls away at once put the drawn
                    // edge at the bank's corners: saw teeth as long as the mesh's squares along a tidal river.)
                    double curve = t * t * (3 - 2 * t);
                    ground = surf + free * (curve + (t - curve) * flat);
                }
                if (shaped && sunk > 0 && sunk < 1) ground += (sunkGround - ground) * sunk;
                bool channel = rs.Distance <= half + 0.35 * bankRun;
                if (channel && !rs.Dry && !drowned && ground < surf)
                {
                    g.Water = surf; g.Kind = WaterKind.River;
                    if (lake == null && seaNear) g.Salt = 0.6 * (1 - Smooth(0.0, 0.6, surf));   // the tide brings salt into a river's mouth
                    g.FlowX = rs.FlowX; g.FlowZ = rs.FlowZ; g.Speed = rs.Speed;
                    if (_bend > 0)
                    {
                        // The current's direction in the world: one step along it on the baked map, brought back.
                        ToWorld(u0 + rs.FlowX * 2.0, v0 + rs.FlowZ * 2.0, out double ax, out double az);
                        double fx = ax - x, fz = az - z, fl = Math.Sqrt(fx * fx + fz * fz);
                        if (fl > 1e-6) { g.FlowX = fx / fl; g.FlowZ = fz / fl; }
                    }
                }
            }

            // ---- the land beside the streams: eased to their banks, opened into their valleys ----
            // The height map's cells are 250 m, and a stream winds off the line the map was cut along, so its
            // channel can lie tens of metres under the land beside it. Left alone that made a slot: a brook
            // three metres wide in a cleft forty deep and twenty-five across, which no mesh can hold and no
            // path can cross. So the land comes down to each stream as a valley's sides do, some thirty or forty
            // degrees steeper than the land itself at most. Every stream near the place is weighed, so there
            // is no seam between one stream's land and the next. (A building site keeps its level, and so
            // does a shore.)
            if (!shaped)
            {
                double sideGrade = 0.66 + 0.24 * Noise.Fbm(p, 1300.0, 2, 0.5, Seed + 71);
                double cutting = uncut * Smooth(0.5, 4.0, natural - level);
                if (Rivers.Beside(u0, v0, sideGrade, cutting, grid, natural, out double beside))
                {
                    if (beside < natural) g.Cut = natural - beside;
                    // No levee stands up out of the sea or a lake; and beside a stream that has come down to
                    // that water's level none stands on the shore either: it grows with the land's height
                    // above the water. (It stood at its full height on the last dry metre and was gone on
                    // the first wet one: a step along the water's edge beside every river mouth.)
                    else if (lake != null || seaNear)
                    {
                        double keep = natural < level
                            ? (1 - Smooth(0.0, 0.8, level - natural)) * (1 - atLevel)
                            : 1 - atLevel * (1 - Smooth(0.0, 0.8, natural - level));
                        beside = natural + (beside - natural) * keep;
                    }
                    ground = beside;
                }
            }

            g.Ground = ground;
            if (g.Kind == WaterKind.None)
            {
                if (lake != null && ground < lake.Level) { g.Water = lake.Level; g.Kind = lake.Lava ? WaterKind.Lava : WaterKind.Lake; g.Lake = lake; }
                else if (ground < 0)
                {
                    if (seaNear) { g.Water = 0; g.Kind = WaterKind.Sea; g.Salt = 1; }
                    else g.Ground = 0.3;                                                  // dry land never lies below the sea
                }
            }
            if (g.Dune > 0 && g.Wet) g.Dune = 0;                                          // a stream that crosses the dunes has its own bed
            return g;
        }
    }
}
