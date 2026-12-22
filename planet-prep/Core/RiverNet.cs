using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;

namespace Ninefold.PlanetCore
{
    /// <summary>What the nearest river is doing at a place.</summary>
    public struct RiverSample
    {
        /// <summary>False when no river or stream is close enough to matter.</summary>
        public bool Near;
        public int Reach;
        /// <summary>Metres from the middle of the channel.</summary>
        public double Distance;
        public double HalfWidth, Depth;
        /// <summary>Altitude of the water surface (m above the sea).</summary>
        public double Surface;
        /// <summary>Unit direction the water moves on the map, and its speed in m/s.</summary>
        public double FlowX, FlowZ, Speed;
        public double AreaKm2;
        /// <summary>True for a wash that only runs after rain (dry lands).</summary>
        public bool Dry;
        /// <summary>Lake number when this stretch runs through a lake, else 0.</summary>
        public int Lake;
    }

    /// <summary>One river or stream from its spring to where it joins a bigger one, a lake or the sea.</summary>
    public sealed class Reach
    {
        public string Name;
        public int Parent = -1;
        /// <summary>Which point of the parent river this one joins at (-1 when it reaches a lake shore or the sea).</summary>
        public int ParentIndex = -1;
        public bool Dry;
        public float[] X, Z, Surface, AreaKm2;
        public ushort[] Lake;
        /// <summary>Points placed by hand (the course through Willowmere): the river passes exactly through them, with no bends added. May be null.</summary>
        public bool[] Fixed;
        public int Count => X.Length;
        internal float[][] Fine;      // smooth curve for each stretch between two points, built when first needed
        internal float[] Swing;       // how far the river winds to each side at each point (m)
        internal double[] Phase;      // where each point is in the rhythm of the bends
        internal float[] Wander;      // 0..1: how freely the channel strays from the drawn line at each point
    }

    /// <summary>
    /// Every river and stream of the continent, baked once. Answers "how far is the nearest water, how wide,
    /// how deep, how high is its surface, which way does it flow" fast enough to shape the ground with.
    /// </summary>
    public sealed class RiverNet
    {
        public const double Block = 1000.0;
        public const int MaxSub = 48;                     // most pieces of smooth curve per stretch
        public const double Reach0 = 260.0;               // metres beyond the banks within which a river is reported

        public readonly List<Reach> Reaches = new List<Reach>();
        private double _x0, _z0; private int _bw, _bh;
        private int[] _start; private int[] _items;      // per block: stretches (reach << 12 | index) to look at

        // ---- sizes from the area of land a river drains (spec 01, section 7.2) ----
        public static double Width(double areaKm2) => Math.Min(300.0, 1.5 + 1.1 * Math.Sqrt(Math.Max(0, areaKm2)));
        public static double DepthOf(double areaKm2) => Math.Min(12.0, 0.25 + 0.13 * Math.Sqrt(Math.Max(0, areaKm2)));

        public static double SpeedOf(double slope, double depth)
        {
            // Manning's rule for a natural channel, held to the spec's 0.3 to 4 m/s.
            double v = Math.Pow(Math.Max(0.05, depth), 2.0 / 3.0) * Math.Sqrt(Math.Max(1e-5, slope)) / 0.045;
            return Math.Max(0.3, Math.Min(4.0, v));
        }

        public void Save(Stream stream)
        {
            using (var w = new BinaryWriter(stream, System.Text.Encoding.UTF8, true))
                w.Write(new[] { (byte)'N', (byte)'F', (byte)'R', (byte)'I', (byte)'V', (byte)'2' });
            using (var z = new DeflateStream(stream, CompressionLevel.Optimal, true))
            using (var w = new BinaryWriter(z, System.Text.Encoding.UTF8, true))
            {
                w.Write(Reaches.Count);
                foreach (Reach r in Reaches)
                {
                    w.Write(r.Name ?? ""); w.Write(r.Parent); w.Write(r.ParentIndex); w.Write(r.Dry); w.Write(r.Count);
                    // Positions as steps of a quarter metre from the point before: small numbers pack well.
                    int px = 0, pz = 0;
                    for (int i = 0; i < r.Count; i++)
                    {
                        int qx = (int)Math.Round(r.X[i] * 4.0), qz = (int)Math.Round(r.Z[i] * 4.0);
                        w.Write(qx - px); w.Write(qz - pz); px = qx; pz = qz;
                        w.Write(r.Surface[i]); w.Write(r.AreaKm2[i]); w.Write(r.Lake[i]);
                        w.Write(r.Fixed != null && r.Fixed[i]);
                    }
                }
            }
        }

        public static RiverNet Load(Stream stream)
        {
            var net = new RiverNet();
            using (var r = new BinaryReader(stream, System.Text.Encoding.UTF8, true))
            {
                byte[] m = r.ReadBytes(6);
                if (m.Length != 6 || m[0] != 'N' || m[1] != 'F' || m[2] != 'R' || m[3] != 'I' || m[4] != 'V' || m[5] != '2')
                    throw new InvalidDataException("not a Ninefold river file");
            }
            using (var z = new DeflateStream(stream, CompressionMode.Decompress, true))
            using (var r = new BinaryReader(z, System.Text.Encoding.UTF8, true))
            {
                int count = r.ReadInt32();
                if (count < 0 || count > 4_000_000) throw new InvalidDataException("river count out of range");
                for (int k = 0; k < count; k++)
                {
                    var reach = new Reach { Name = r.ReadString(), Parent = r.ReadInt32(), ParentIndex = r.ReadInt32(), Dry = r.ReadBoolean() };
                    if (reach.Name.Length == 0) reach.Name = null;
                    int n = r.ReadInt32();
                    if (n < 2 || n > 1_000_000) throw new InvalidDataException("river length out of range");
                    reach.X = new float[n]; reach.Z = new float[n]; reach.Surface = new float[n]; reach.AreaKm2 = new float[n]; reach.Lake = new ushort[n];
                    int px = 0, pz = 0;
                    for (int i = 0; i < n; i++)
                    {
                        px += r.ReadInt32(); pz += r.ReadInt32();
                        reach.X[i] = px * 0.25f; reach.Z[i] = pz * 0.25f;
                        reach.Surface[i] = r.ReadSingle(); reach.AreaKm2[i] = r.ReadSingle(); reach.Lake[i] = r.ReadUInt16();
                        if (r.ReadBoolean()) { if (reach.Fixed == null) reach.Fixed = new bool[n]; reach.Fixed[i] = true; }
                    }
                    net.Reaches.Add(reach);
                }
            }
            net.Index();
            return net;
        }

        /// <summary>How far to each side a stretch can shape the ground: banks, the strip beyond, and room for its bends.</summary>
        private static double Margin(double areaKm2)
        {
            double w = Width(areaKm2);
            return w * 0.5 + Reach0 + MeanderSwing(areaKm2, 0) * 1.25 + StrayBig + StraySmall + 30.0;
        }

        /// <summary>Sorts every stretch into 1 km squares so a lookup only reads the few that are close.</summary>
        public void Index()
        {
            for (int ri = 0; ri < Reaches.Count; ri++) Prepare(Reaches[ri]);
            double minX = double.MaxValue, minZ = double.MaxValue, maxX = double.MinValue, maxZ = double.MinValue;
            foreach (Reach r in Reaches)
                for (int i = 0; i < r.Count; i++)
                {
                    if (r.X[i] < minX) minX = r.X[i]; if (r.X[i] > maxX) maxX = r.X[i];
                    if (r.Z[i] < minZ) minZ = r.Z[i]; if (r.Z[i] > maxZ) maxZ = r.Z[i];
                }
            if (Reaches.Count == 0) { minX = minZ = 0; maxX = maxZ = 1; }
            _x0 = minX - 1000; _z0 = minZ - 1000;
            _bw = (int)Math.Ceiling((maxX + 1000 - _x0) / Block) + 1; _bh = (int)Math.Ceiling((maxZ + 1000 - _z0) / Block) + 1;
            var counts = new int[_bw * _bh + 1];
            for (int pass = 0; pass < 2; pass++)
            {
                for (int ri = 0; ri < Reaches.Count; ri++)
                {
                    Reach r = Reaches[ri];
                    if (pass == 0) r.Fine = new float[r.Count - 1][];
                    for (int i = 0; i + 1 < r.Count; i++)
                    {
                        double m = Margin(Math.Max(r.AreaKm2[i], r.AreaKm2[i + 1]));
                        int bx0 = (int)((Math.Min(r.X[i], r.X[i + 1]) - m - _x0) / Block), bx1 = (int)((Math.Max(r.X[i], r.X[i + 1]) + m - _x0) / Block);
                        int bz0 = (int)((Math.Min(r.Z[i], r.Z[i + 1]) - m - _z0) / Block), bz1 = (int)((Math.Max(r.Z[i], r.Z[i + 1]) + m - _z0) / Block);
                        for (int bz = Math.Max(0, bz0); bz <= Math.Min(_bh - 1, bz1); bz++)
                            for (int bx = Math.Max(0, bx0); bx <= Math.Min(_bw - 1, bx1); bx++)
                            {
                                int b = bz * _bw + bx;
                                if (pass == 0) counts[b]++;
                                else { _items[_start[b] + counts[b]] = ri; _items[_start[b] + counts[b] + 1] = i; counts[b] += 2; }
                            }
                    }
                }
                if (pass == 0)
                {
                    _start = new int[_bw * _bh + 1];
                    int total = 0;
                    for (int b = 0; b < _bw * _bh; b++) { _start[b] = total; total += counts[b] * 2; counts[b] = 0; }
                    _start[_bw * _bh] = total;
                    _items = new int[total];
                }
            }
        }

        /// <summary>How far a river of this size swings from side to side as it winds, at a point along it (metres).</summary>
        private static double MeanderSwing(double areaKm2, double slope)
        {
            double w = Width(areaKm2);
            double lazy = 1.0 - Math.Min(1.0, slope / 0.012);          // steep streams run straight; slow ones wind
            return Math.Min(420.0, 2.6 * w) * lazy;
        }

        private static double Wave(double phase) => Math.Sin(phase) * 0.7 + Math.Sin(phase * 0.43 + 1.7) * 0.3;

        /// <summary>How far the whole channel strays sideways from its drawn line, as a smooth field over the map (m).
        /// Being a field of the place alone, two streams that meet are moved together and still meet.</summary>
        public const double StrayBig = 26.0, StraySmall = 8.0;

        private static void Stray(double x, double z, out double sx, out double sz)
        {
            sx = StrayBig * Noise.At(x / 430.0, 3.7, z / 430.0, 1201) + StraySmall * Noise.At(x / 130.0, 9.1, z / 130.0, 1203);
            sz = StrayBig * Noise.At(x / 430.0, 5.3, z / 430.0, 1202) + StraySmall * Noise.At(x / 130.0, 2.9, z / 130.0, 1204);
        }

        /// <summary>
        /// Works out how each river winds: slow lowland rivers swing from side to side about every eleven
        /// widths (some bends wide, some tight, never two alike), steep streams run nearly straight. A stream
        /// that joins a river is moved to end exactly on that river's winding channel. Parents come before
        /// their branches in the list.
        /// </summary>
        private void Prepare(Reach r)
        {
            int n = r.Count;
            r.Swing = new float[n]; r.Phase = new double[n]; r.Wander = new float[n];
            double phase = (r.X[0] * 0.0137 + r.Z[0] * 0.0219) % 6.2831853;
            for (int i = 0; i < n; i++)
            {
                int a = Math.Max(0, i - 1), b = Math.Min(n - 1, i + 1);
                double run = Math.Sqrt((r.X[b] - r.X[a]) * (double)(r.X[b] - r.X[a]) + (r.Z[b] - r.Z[a]) * (double)(r.Z[b] - r.Z[a]));
                double slope = Math.Max(0, (r.Surface[a] - r.Surface[b]) / Math.Max(1.0, run));
                double ends = Math.Min(1.0, Math.Min(i, n - 1 - i) / 2.0);
                bool held = r.Lake[i] != 0 || (r.Fixed != null && r.Fixed[i]);
                // Some stretches wind hard, some hardly at all.
                double mood = 0.5 + 0.5 * Noise.At(r.X[i] / 1900.0, 0.5, r.Z[i] / 1900.0, 1211);
                r.Swing[i] = held ? 0f : (float)(MeanderSwing(r.AreaKm2[i], slope) * ends * (0.25 + 1.0 * mood));
                r.Wander[i] = held ? 0f : (float)(ends * (0.35 + 0.65 * (1.0 - Math.Min(1.0, slope / 0.05))));
                r.Phase[i] = phase;
                if (i + 1 < n)
                {
                    double len = Math.Sqrt((r.X[i + 1] - r.X[i]) * (double)(r.X[i + 1] - r.X[i]) + (r.Z[i + 1] - r.Z[i]) * (double)(r.Z[i + 1] - r.Z[i]));
                    double pace = 0.75 + 0.5 * (0.5 + 0.5 * Noise.At(r.X[i] / 1300.0, 7.5, r.Z[i] / 1300.0, 1213));
                    double wave = Math.Max(150.0, 11.0 * Width(r.AreaKm2[i])) * pace;
                    phase += 2 * Math.PI * len / wave;
                }
            }
            if (r.Parent >= 0 && r.ParentIndex >= 0 && r.Parent < Reaches.Count)
            {
                Reach p = Reaches[r.Parent]; int j = r.ParentIndex;
                if (p.Swing != null && j < p.Count)
                {
                    int a = Math.Max(0, j - 1), b = Math.Min(p.Count - 1, j + 1);
                    double tx = p.X[b] - p.X[a], tz = p.Z[b] - p.Z[a], tl = Math.Sqrt(tx * tx + tz * tz);
                    double off = tl > 1e-6 ? p.Swing[j] * Wave(p.Phase[j]) : 0;
                    double ox = -tz / Math.Max(1e-6, tl) * off, oz = tx / Math.Max(1e-6, tl) * off;
                    r.X[n - 1] = (float)(p.X[j] + ox); r.Z[n - 1] = (float)(p.Z[j] + oz);
                    // The last few points before the meeting move with it (fully when close, not at all when far),
                    // so the stream arrives from its own side instead of doubling back across the river.
                    double span = 2.5 * Math.Abs(off) + 60.0;
                    for (int k = n - 2; k >= 1 && k >= n - 4; k--)
                    {
                        if (r.Fixed != null && r.Fixed[k]) break;
                        double dx = r.X[k] - p.X[j], dz = r.Z[k] - p.Z[j];
                        double f = 1.0 - Math.Sqrt(dx * dx + dz * dz) / span;
                        if (f <= 0) break;
                        r.X[k] += (float)(ox * f); r.Z[k] += (float)(oz * f);
                    }
                    // The meeting point strays exactly as the parent's channel does there.
                    r.Wander[n - 1] = p.Wander[j];
                    r.Swing[n - 1] = 0f;
                }
            }
        }

        /// <summary>The smooth curve of one stretch: Sub+1 points of (x, z).</summary>
        private float[] FineOf(Reach r, int i)
        {
            float[] f = r.Fine[i];
            if (f != null) return f;
            int n = r.Count;
            // Enough pieces to draw each bend with eight or more, and each straight run with pieces under 60 m.
            double run = Math.Sqrt((r.X[i + 1] - r.X[i]) * (double)(r.X[i + 1] - r.X[i]) + (r.Z[i + 1] - r.Z[i]) * (double)(r.Z[i + 1] - r.Z[i]));
            double turns = Math.Abs(r.Phase[i + 1] - r.Phase[i]) / (2 * Math.PI);
            bool winds = Math.Max(r.Swing[i], r.Swing[i + 1]) > 0.25;
            int Sub = (int)Math.Ceiling(Math.Max(run / 60.0, winds ? turns * 9.0 : 0));
            if (Sub < 3) Sub = 3; else if (Sub > MaxSub) Sub = MaxSub;
            f = new float[(Sub + 1) * 2];
            int i0 = Math.Max(0, i - 1), i3 = Math.Min(n - 1, i + 2);
            double x0 = r.X[i0], z0 = r.Z[i0], x1 = r.X[i], z1 = r.Z[i], x2 = r.X[i + 1], z2 = r.Z[i + 1], x3 = r.X[i3], z3 = r.Z[i3];
            // A smooth curve through the points that allows for their uneven spacing (centripetal): where two
            // points sit close together between long stretches, as at a waterfall, it neither loops nor overshoots.
            double k01 = Math.Sqrt(Math.Sqrt((x1 - x0) * (x1 - x0) + (z1 - z0) * (z1 - z0)));
            double k12 = Math.Max(1e-3, Math.Sqrt(run));
            double k23 = Math.Sqrt(Math.Sqrt((x3 - x2) * (x3 - x2) + (z3 - z2) * (z3 - z2)));
            double m1x = x2 - x1, m1z = z2 - z1, m2x = m1x, m2z = m1z;
            if (k01 > 1e-3)
            {
                m1x += k12 * ((x1 - x0) / k01 - (x2 - x0) / (k01 + k12));
                m1z += k12 * ((z1 - z0) / k01 - (z2 - z0) / (k01 + k12));
            }
            if (k23 > 1e-3)
            {
                m2x += k12 * ((x3 - x2) / k23 - (x3 - x1) / (k12 + k23));
                m2z += k12 * ((z3 - z2) / k23 - (z3 - z1) / (k12 + k23));
            }
            for (int k = 0; k <= Sub; k++)
            {
                double t = (double)k / Sub, t2 = t * t, t3 = t2 * t;
                double a1 = 2 * t3 - 3 * t2 + 1, b1 = t3 - 2 * t2 + t, a2 = -2 * t3 + 3 * t2, b2 = t3 - t2;
                double x = a1 * x1 + b1 * m1x + a2 * x2 + b2 * m2x;
                double z = a1 * z1 + b1 * m1z + a2 * z2 + b2 * m2z;
                double swing = r.Swing[i] + (r.Swing[i + 1] - r.Swing[i]) * t;
                if (swing > 0.25)
                {
                    double da = 6 * t2 - 6 * t, db1 = 3 * t2 - 4 * t + 1, db2 = 3 * t2 - 2 * t;
                    double tx = da * (x1 - x2) + db1 * m1x + db2 * m2x;
                    double tz = da * (z1 - z2) + db1 * m1z + db2 * m2z;
                    double tl = Math.Sqrt(tx * tx + tz * tz);
                    if (tl > 1e-6)
                    {
                        double off = swing * Wave(r.Phase[i] + (r.Phase[i + 1] - r.Phase[i]) * t);
                        x += -tz / tl * off; z += tx / tl * off;
                    }
                }
                double wander = r.Wander[i] + (r.Wander[i + 1] - r.Wander[i]) * t;
                if (wander > 0.001) { Stray(x, z, out double sx, out double sz); x += sx * wander; z += sz * wander; }
                f[k * 2] = (float)x; f[k * 2 + 1] = (float)z;
            }
            r.Fine[i] = f;      // a second thread may build the same curve at once; both results are identical
            return f;
        }

        /// <summary>The smooth channel of one stretch (between point i and i+1 of a reach) as x, z pairs, for drawing the water.</summary>
        public float[] Channel(int reach, int i) => FineOf(Reaches[reach], i);

        /// <summary>
        /// Every stretch of river or stream that may touch a rectangle of the map, as (reach, i) pairs: the
        /// stretch runs from point i to point i+1 of that reach. For building water meshes tile by tile.
        /// </summary>
        public void Stretches(double minX, double minZ, double maxX, double maxZ, List<KeyValuePair<int, int>> into)
        {
            if (_items == null) return;
            var seen = new HashSet<long>();
            int bx0 = Math.Max(0, (int)((minX - _x0) / Block)), bx1 = Math.Min(_bw - 1, (int)((maxX - _x0) / Block));
            int bz0 = Math.Max(0, (int)((minZ - _z0) / Block)), bz1 = Math.Min(_bh - 1, (int)((maxZ - _z0) / Block));
            for (int bz = bz0; bz <= bz1; bz++)
                for (int bx = bx0; bx <= bx1; bx++)
                {
                    int b = bz * _bw + bx;
                    for (int q = _start[b]; q < _start[b + 1]; q += 2)
                        if (seen.Add(((long)_items[q] << 24) | (uint)_items[q + 1])) into.Add(new KeyValuePair<int, int>(_items[q], _items[q + 1]));
                }
        }

        /// <summary>
        /// The nearest running river or stream within <paramref name="max"/> metres (or, with
        /// <paramref name="dry"/>, the nearest dry wash): the closest point of its middle line, and how far it
        /// is to its bank. Positions are on the baked map.
        /// </summary>
        public bool Nearest(double x, double z, double max, bool dry, out double px, out double pz, out double distance)
        {
            px = x; pz = z; distance = double.MaxValue;
            if (_items == null) return false;
            int bx0 = Math.Max(0, (int)((x - max - _x0) / Block)), bx1 = Math.Min(_bw - 1, (int)((x + max - _x0) / Block));
            int bz0 = Math.Max(0, (int)((z - max - _z0) / Block)), bz1 = Math.Min(_bh - 1, (int)((z + max - _z0) / Block));
            for (int bz = bz0; bz <= bz1; bz++)
                for (int bx = bx0; bx <= bx1; bx++)
                {
                    int b = bz * _bw + bx;
                    for (int q = _start[b]; q < _start[b + 1]; q += 2)
                    {
                        Reach r = Reaches[_items[q]]; int i = _items[q + 1];
                        if (r.Dry != dry) continue;
                        // Too far to matter, judged from its two ends and the room its bends may take?
                        double limit = Math.Min(max, distance) + Margin(Math.Max(r.AreaKm2[i], r.AreaKm2[i + 1])) - Reach0;
                        double lox = Math.Min(r.X[i], r.X[i + 1]), hix = Math.Max(r.X[i], r.X[i + 1]);
                        double loz = Math.Min(r.Z[i], r.Z[i + 1]), hiz = Math.Max(r.Z[i], r.Z[i + 1]);
                        if (x < lox - limit || x > hix + limit || z < loz - limit || z > hiz + limit) continue;
                        float[] f = FineOf(r, i);
                        int Sub = f.Length / 2 - 1;
                        for (int k = 0; k < Sub; k++)
                        {
                            double ax = f[k * 2], az = f[k * 2 + 1], vx = f[k * 2 + 2] - ax, vz = f[k * 2 + 3] - az;
                            double l2 = vx * vx + vz * vz;
                            double t = l2 > 1e-9 ? ((x - ax) * vx + (z - az) * vz) / l2 : 0;
                            if (t < 0) t = 0; else if (t > 1) t = 1;
                            double cx = ax + vx * t, cz = az + vz * t;
                            double u = (k + t) / Sub;
                            double half = Width(r.AreaKm2[i] + (r.AreaKm2[i + 1] - r.AreaKm2[i]) * u) * 0.5;
                            double d = Math.Max(0.0, Math.Sqrt((cx - x) * (cx - x) + (cz - z) * (cz - z)) - half);
                            if (d < distance) { distance = d; px = cx; pz = cz; }
                        }
                    }
                }
            return distance <= max;
        }

        /// <summary>Forgets the cached smooth curves (they are rebuilt when next needed).</summary>
        public void Trim()
        {
            foreach (Reach r in Reaches) if (r.Fine != null) Array.Clear(r.Fine, 0, r.Fine.Length);
        }

        /// <summary>The nearest river or stream to a map position.</summary>
        public RiverSample Sample(double x, double z)
        {
            var best = new RiverSample();
            if (_items == null) return best;
            int bx = (int)((x - _x0) / Block), bz = (int)((z - _z0) / Block);
            if (bx < 0 || bz < 0 || bx >= _bw || bz >= _bh) return best;
            int b = bz * _bw + bx;
            double bestScore = double.MaxValue;
            for (int q = _start[b]; q < _start[b + 1]; q += 2)
            {
                Reach r = Reaches[_items[q]]; int i = _items[q + 1];
                float[] f = FineOf(r, i);
                int Sub = f.Length / 2 - 1;
                for (int k = 0; k < Sub; k++)
                {
                    double ax = f[k * 2], az = f[k * 2 + 1], vx = f[k * 2 + 2] - ax, vz = f[k * 2 + 3] - az;
                    double l2 = vx * vx + vz * vz;
                    double t = l2 > 1e-9 ? ((x - ax) * vx + (z - az) * vz) / l2 : 0;
                    if (t < 0) t = 0; else if (t > 1) t = 1;
                    double dx = ax + vx * t - x, dz = az + vz * t - z;
                    double d = Math.Sqrt(dx * dx + dz * dz);
                    double u = (k + t) / Sub;
                    double area = r.AreaKm2[i] + (r.AreaKm2[i + 1] - r.AreaKm2[i]) * u;
                    double half = Width(area) * 0.5;
                    // The bigger river wins where two run side by side: compare distance from the bank, not the middle.
                    double score = d - half;
                    if (score >= bestScore) continue;
                    bestScore = score;
                    best.Near = true; best.Reach = _items[q]; best.Distance = d; best.HalfWidth = half;
                    best.Depth = DepthOf(area); best.AreaKm2 = area; best.Dry = r.Dry;
                    best.Surface = r.Surface[i] + (r.Surface[i + 1] - r.Surface[i]) * u;
                    best.Lake = r.Lake[i] != 0 && r.Lake[i + 1] != 0 ? r.Lake[i] : 0;
                    double l = Math.Sqrt(l2);
                    best.FlowX = l > 1e-6 ? vx / l : 0; best.FlowZ = l > 1e-6 ? vz / l : 0;
                    double run = Math.Sqrt((r.X[i + 1] - r.X[i]) * (double)(r.X[i + 1] - r.X[i]) + (r.Z[i + 1] - r.Z[i]) * (double)(r.Z[i + 1] - r.Z[i]));
                    best.Speed = SpeedOf(Math.Max(0, r.Surface[i] - r.Surface[i + 1]) / Math.Max(1.0, run), best.Depth);
                }
            }
            if (best.Near && best.Distance > best.HalfWidth + Reach0) best.Near = false;
            return best;
        }
    }
}
