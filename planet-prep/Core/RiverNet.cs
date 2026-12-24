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
        /// <summary>Where along the river this is: the stretch (from point Stretch to the next) and how far along it, 0 to 1.</summary>
        public int Stretch;
        public double Along;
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
        internal float[][] Cut;       // for each stretch, once asked: how deep its channel lies in the broad land at each point of the curve, and last the deepest
        internal float[] Tone;        // once asked for: what the water carries at each point (silt, milk, peat)
        internal float[][] Fall;      // for a stretch that comes down a coast into the sea: the water's height at each point of its curve; else null
        internal float[] Ring;        // for each stretch, once its curve is built: a circle holding the whole curve (x, z, radius) and its greatest half-width
        internal float[] Swing;       // how far the river winds to each side at each point (m)
        internal double[] Phase;      // where each point is in the rhythm of the bends
        internal float[] Wander;      // 0..1: how freely the channel strays from the drawn line at each point
        internal float[] Flare;       // for a river that ends in the sea: how many times its plain width the channel is at each point (1 inland, more towards the mouth); else null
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

        /// <summary>
        /// Half the channel's width at a place along a stretch (point <paramref name="i"/> to the next,
        /// <paramref name="u"/> from 0 to 1): <see cref="Width"/> of what drains here, and, on the last
        /// kilometre or two of a river that ends in the sea, widened as an estuary.
        /// </summary>
        public static double HalfAt(Reach r, int i, double u)
        {
            double half = Width(r.AreaKm2[i] + (r.AreaKm2[i + 1] - r.AreaKm2[i]) * u) * 0.5;
            float[] flare = r.Flare;
            return flare == null ? half : half * (flare[i] + (flare[i + 1] - flare[i]) * u);
        }

        // A river does not meet the sea as a canal: over its last stretch the tide and the slack water widen it
        // into a funnel, the more the bigger the river. The line the channel follows is left as it is.
        private static void Estuary(Reach r)
        {
            int last = r.Count - 1;
            if (r.Parent >= 0 || r.ParentIndex >= 0 || r.Dry || last < 1 || r.Lake[last] != 0 || r.Surface[last] > 0.5f) return;
            double w = Width(r.AreaKm2[last]);
            double length = Math.Min(2500.0, Math.Max(250.0, 14.0 * w));
            double t = (w - 3.0) / 57.0; if (t < 0) t = 0; else if (t > 1) t = 1;
            double most = 1.25 + 1.4 * t * t * (3 - 2 * t);
            var flare = new float[r.Count];
            double along = 0; bool any = false;
            for (int i = last; i >= 0; i--)
            {
                if (i < last) { double dx = r.X[i + 1] - r.X[i], dz = r.Z[i + 1] - r.Z[i]; along += Math.Sqrt(dx * dx + dz * dz); }
                double s = along / length;
                // No funnel through a lake on the way down, and none above the reach of the tide.
                if (s >= 1 || r.Lake[i] != 0 || r.Surface[i] > 6.0f) { for (int k = i; k >= 0; k--) flare[k] = 1f; break; }
                flare[i] = (float)(1.0 + (most - 1.0) * (1 - s) * (1 - s));
                any = true;
            }
            if (any) r.Flare = flare;
        }

        private bool _metSea;

        /// <summary>
        /// Brings each stream down to the land where it reaches the sea. A stream's heights are kept at the
        /// 250 m map's points and run straight between them, but a coast falls to the sea in less than that:
        /// a brook that is 18 m up one point from the sea arrived at the beach metres above it, on an
        /// embankment of its own. Along its last stretch such a stream follows the land down instead (never
        /// rising again, so it still only runs downhill) and is at the sea's level from the shore on.
        /// Needs <see cref="Land"/>; done once. The lines the channels follow do not change.
        /// </summary>
        public void MeetTheSea()
        {
            if (_metSea || Land == null) return;
            _metSea = true;
            foreach (Reach r in Reaches)
                for (int i = 0; i + 1 < r.Count; i++)
                {
                    float s0 = r.Surface[i], s1 = r.Surface[i + 1];
                    if (r.Lake[i] != 0 || r.Lake[i + 1] != 0 || s1 > 0.5f || s0 < s1 + 0.5f) continue;
                    if (Land(r.X[i + 1], r.Z[i + 1]) >= 0) continue;
                    float[] f = FineOf(r, i);
                    int n = f.Length / 2;
                    var fall = new float[n];
                    fall[0] = s0;
                    double off = 0;
                    for (int k = 1; k < n; k++)
                    {
                        double line = s0 + (s1 - s0) * ((double)k / (n - 1));
                        double v = Math.Min(line, Math.Max(Land(f[k * 2], f[k * 2 + 1]) + 0.3, s1));
                        if (v > fall[k - 1]) v = fall[k - 1];
                        fall[k] = (float)v;
                        if (line - v > off) off = line - v;
                    }
                    fall[n - 1] = s1;
                    if (off < 0.3) continue;
                    if (r.Fall == null) r.Fall = new float[r.Count - 1][];
                    r.Fall[i] = fall;
                }
        }

        /// <summary>The height of a stream's water along a stretch (point <paramref name="i"/> to the next, <paramref name="u"/> from 0 to 1).</summary>
        public static double SurfaceAt(Reach r, int i, double u)
        {
            float[][] falls = r.Fall;
            float[] fall = falls != null ? falls[i] : null;
            if (fall == null) return r.Surface[i] + (r.Surface[i + 1] - r.Surface[i]) * u;
            double p = u * (fall.Length - 1);
            int k = (int)p;
            if (k < 0) return fall[0];
            if (k >= fall.Length - 1) return fall[fall.Length - 1];
            return fall[k] + (fall[k + 1] - fall[k]) * (p - k);
        }

        private static double FlareMost(Reach r, int i) => r.Flare == null ? 1.0 : Math.Max(r.Flare[i], r.Flare[i + 1]);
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
            // Unpack the whole file in large pieces and read the numbers from memory: asking the unpacker
            // for one number at a time is many times slower on some runtimes.
            byte[] raw; int end;
            using (var z = new DeflateStream(stream, CompressionMode.Decompress, true))
            using (var all = new MemoryStream(16 << 20))
            {
                var piece = new byte[1 << 16];
                int got;
                while ((got = z.Read(piece, 0, piece.Length)) > 0) all.Write(piece, 0, got);
                raw = all.GetBuffer(); end = (int)all.Length;
            }
            int p = 0;
            int count = Int(raw, ref p, end);
            if (count < 0 || count > 4_000_000) throw new InvalidDataException("river count out of range");
            net.Reaches.Capacity = count;
            var bits = new FloatBits();
            for (int k = 0; k < count; k++)
            {
                var reach = new Reach { Name = Text(raw, ref p, end) };
                reach.Parent = Int(raw, ref p, end); reach.ParentIndex = Int(raw, ref p, end);
                if (p >= end) throw new EndOfStreamException("river file is cut short");
                reach.Dry = raw[p++] != 0;
                if (reach.Name.Length == 0) reach.Name = null;
                int n = Int(raw, ref p, end);
                if (n < 2 || n > 1_000_000) throw new InvalidDataException("river length out of range");
                if ((long)p + (long)n * 19 > end) throw new EndOfStreamException("river file is cut short");
                float[] xs = new float[n], zs = new float[n], surface = new float[n], area = new float[n]; var lake = new ushort[n];
                int px = 0, pz = 0;
                for (int i = 0; i < n; i++)
                {
                    px += raw[p] | (raw[p + 1] << 8) | (raw[p + 2] << 16) | (raw[p + 3] << 24);
                    pz += raw[p + 4] | (raw[p + 5] << 8) | (raw[p + 6] << 16) | (raw[p + 7] << 24);
                    xs[i] = px * 0.25f; zs[i] = pz * 0.25f;
                    bits.I = raw[p + 8] | (raw[p + 9] << 8) | (raw[p + 10] << 16) | (raw[p + 11] << 24); surface[i] = bits.F;
                    bits.I = raw[p + 12] | (raw[p + 13] << 8) | (raw[p + 14] << 16) | (raw[p + 15] << 24); area[i] = bits.F;
                    lake[i] = (ushort)(raw[p + 16] | (raw[p + 17] << 8));
                    if (raw[p + 18] != 0) { if (reach.Fixed == null) reach.Fixed = new bool[n]; reach.Fixed[i] = true; }
                    p += 19;
                }
                reach.X = xs; reach.Z = zs; reach.Surface = surface; reach.AreaKm2 = area; reach.Lake = lake;
                net.Reaches.Add(reach);
            }
            net.Index();
            return net;
        }

        // The same four bytes read as a whole number or as a number with a fraction, whatever the machine's byte order.
        [System.Runtime.InteropServices.StructLayout(System.Runtime.InteropServices.LayoutKind.Explicit)]
        private struct FloatBits
        {
            [System.Runtime.InteropServices.FieldOffset(0)] public int I;
            [System.Runtime.InteropServices.FieldOffset(0)] public float F;
        }

        private static int Int(byte[] raw, ref int p, int end)
        {
            if (p + 4 > end) throw new EndOfStreamException("river file is cut short");
            int v = raw[p] | (raw[p + 1] << 8) | (raw[p + 2] << 16) | (raw[p + 3] << 24);
            p += 4;
            return v;
        }

        // A name as BinaryWriter stores it: its length in bytes (seven bits at a time), then UTF-8.
        private static string Text(byte[] raw, ref int p, int end)
        {
            int length = 0, shift = 0;
            while (true)
            {
                if (p >= end || shift > 28) throw new InvalidDataException("river name is damaged");
                byte b = raw[p++];
                length |= (b & 0x7F) << shift;
                if ((b & 0x80) == 0) break;
                shift += 7;
            }
            if (length < 0 || p + length > end) throw new EndOfStreamException("river file is cut short");
            string text = length == 0 ? "" : System.Text.Encoding.UTF8.GetString(raw, p, length);
            p += length;
            return text;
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
            for (int ri = 0; ri < Reaches.Count; ri++) { Prepare(Reaches[ri]); Estuary(Reaches[ri]); }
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
            var margins = new float[Reaches.Count][];                 // worked out on the first pass, used again on the second
            for (int pass = 0; pass < 2; pass++)
            {
                for (int ri = 0; ri < Reaches.Count; ri++)
                {
                    Reach r = Reaches[ri];
                    if (pass == 0) { r.Fine = new float[r.Count - 1][]; r.Cut = new float[r.Count - 1][]; r.Ring = new float[(r.Count - 1) * 4]; margins[ri] = new float[r.Count - 1]; }
                    float[] margin = margins[ri];
                    for (int i = 0; i + 1 < r.Count; i++)
                    {
                        if (pass == 0) margin[i] = (float)(Margin(Math.Max(r.AreaKm2[i], r.AreaKm2[i + 1])) + (FlareMost(r, i) - 1.0) * Width(Math.Max(r.AreaKm2[i], r.AreaKm2[i + 1])) * 0.5 + 0.01);
                        double m = margin[i];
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
                    _cells = new int[_bw * _bh][][];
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
            float[] f = System.Threading.Volatile.Read(ref r.Fine[i]);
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
            // A circle that holds the whole curve, and the stretch's greatest half-width: with them a lookup
            // can tell at once that this stretch is too far away to matter.
            double lox = double.MaxValue, loz = double.MaxValue, hix = double.MinValue, hiz = double.MinValue;
            for (int k = 0; k <= Sub; k++)
            {
                if (f[k * 2] < lox) lox = f[k * 2]; if (f[k * 2] > hix) hix = f[k * 2];
                if (f[k * 2 + 1] < loz) loz = f[k * 2 + 1]; if (f[k * 2 + 1] > hiz) hiz = f[k * 2 + 1];
            }
            float cx = (float)(0.5 * (lox + hix)), cz = (float)(0.5 * (loz + hiz));
            double far2 = 0;
            for (int k = 0; k <= Sub; k++)
            {
                double dx = f[k * 2] - cx, dz = f[k * 2 + 1] - cz, d2 = dx * dx + dz * dz;
                if (d2 > far2) far2 = d2;
            }
            float[] ring = r.Ring; int o = i * 4;
            ring[o] = cx; ring[o + 1] = cz; ring[o + 2] = (float)(Math.Sqrt(far2) + 0.02);
            ring[o + 3] = (float)(Width(Math.Max(r.AreaKm2[i], r.AreaKm2[i + 1])) * 0.5 * FlareMost(r, i) + 0.002);
            // A second thread may build the same curve at once; both results are identical. The ring is
            // written first, so whoever sees the curve also sees its ring.
            System.Threading.Volatile.Write(ref r.Fine[i], f);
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
                        float[] ring = r.Ring; int o = i * 4;
                        // Its bank must come nearer than the best so far (and than max) for it to matter.
                        double need = Math.Min(max, distance) + ring[o + 3];
                        double rx = ring[o] - x, rz = ring[o + 1] - z, far = need + ring[o + 2];
                        if (rx * rx + rz * rz > far * far) continue;
                        int Sub = f.Length / 2 - 1;
                        for (int k = 0; k < Sub; k++)
                        {
                            double ax = f[k * 2], az = f[k * 2 + 1], vx = f[k * 2 + 2] - ax, vz = f[k * 2 + 3] - az;
                            double l2 = vx * vx + vz * vz;
                            double t = l2 > 1e-9 ? ((x - ax) * vx + (z - az) * vz) / l2 : 0;
                            if (t < 0) t = 0; else if (t > 1) t = 1;
                            double cx = ax + vx * t, cz = az + vz * t;
                            if ((cx - x) * (cx - x) + (cz - z) * (cz - z) > need * need) continue;
                            double u = (k + t) / Sub;
                            double half = HalfAt(r, i, u);
                            double d = Math.Max(0.0, Math.Sqrt((cx - x) * (cx - x) + (cz - z) * (cz - z)) - half);
                            if (d < distance) { distance = d; px = cx; pz = cz; }
                        }
                    }
                }
            return distance <= max;
        }

        /// <summary>How far out from a stream's banks its valley sides can reach, in metres.</summary>
        private const double FloorRise = 0.05, FloorSoft = 2.0;        // a valley floor's rise away from its stream; how softly it meets the side (m)
        private const double FloorBowl = 500.0;                         // the floor curves upward away from the stream: metres squared per metre of rise

        /// <summary>The gentlest a valley side is asked to be (as a grade on top of the land's own slope).</summary>
        public const double SideLeast = 0.42;

        /// <summary>
        /// The altitude of the broad land at a place of the baked map, without channels or fine relief. Set by
        /// whoever owns the height map; the valleys of the streams are measured against it.
        /// </summary>
        public Func<double, double, double> Land;

        // How deep the channel of a stretch lies in the broad land, at each point of its curve; the deepest last.
        private float[] CutOf(Reach r, int i, float[] f)
        {
            float[] c = System.Threading.Volatile.Read(ref r.Cut[i]);
            if (c != null) return c;
            int n = f.Length / 2;
            c = new float[n + 1];
            float most = 0;
            if (Land != null && !(r.Lake[i] != 0 && r.Lake[i + 1] != 0))
                for (int k = 0; k < n; k++)
                {
                    double u = (double)k / (n - 1);
                    double area = r.AreaKm2[i] + (r.AreaKm2[i + 1] - r.AreaKm2[i]) * u;
                    double level = Math.Max(0.0, SurfaceAt(r, i, u)), top = level + Continent.Freeboard(DepthOf(area), level);
                    double cut = Land(f[k * 2], f[k * 2 + 1]) - top;
                    // Where a stream ends in a lake or the sea its valley has opened out already.
                    if (r.Lake[i] != 0) cut *= u; else if (r.Lake[i + 1] != 0) cut *= 1 - u;
                    c[k] = cut > 0 ? (float)cut : 0f;
                    if (c[k] > most) most = c[k];
                }
            c[n] = most;
            System.Threading.Volatile.Write(ref r.Cut[i], c);
            return c;
        }

        /// <summary>How far beyond a stream's banks it can still shape the ground or still its fine relief.</summary>
        public const double BesideReach = 250.0;

        // Per stream piece near the last place asked: beyond its (grid-widened) banks, bank top, strip, depth of cut,
        // floor strip, reach, beyond its true banks.
        private const int Stride = 7;
        [ThreadStatic] private static double[] _near;
        [ThreadStatic] private static int _nearCount;
        [ThreadStatic] private static RiverNet _nearOwner;
        [ThreadStatic] private static double _nearX, _nearZ, _nearGrid;

        /// <summary>
        /// How far beyond its banks a stretch can matter: a brook that lies in no deep valley stills and eases
        /// the land for a few tens of metres only, and most places can pass it by. <paramref name="most"/> is
        /// the farthest a piece of it can lie from a place and still have its banks within that.
        /// </summary>
        private static double ReachOf(double halfRing, float[] cut, double grid, out double most)
        {
            double halfMost = Math.Max(halfRing, 0.75 * grid);
            double stripMost = Math.Min(120.0, Math.Max(14.0, 10.0 + 4.0 * halfRing)) + grid;
            double reach = Math.Max(Math.Min(2.5 * stripMost, BesideReach), stripMost);
            if (cut != null) reach = Math.Max(reach, Math.Min(60.0, 4.0 + 1.5 * halfMost) + Math.Max(1.5 * cut[cut.Length - 1] / SideLeast, stripMost));
            if (reach > BesideReach) reach = BesideReach;
            most = reach + halfMost + 0.8 * grid + 7.0;                // the bank takes up 0.8 grid + 7 m beyond the channel at most
            return reach;
        }

        private const int CellsAcross = 8;                            // each square kilometre keeps short lists for 125 m cells
        private const double CellGrid = 12.0;                         // ... good for readings with a grid up to this
        private int[][][] _cells;

        /// <summary>For each 125 m cell of a square kilometre, the stretches that can matter anywhere in it.</summary>
        private int[][] CellsOf(int b, int bx, int bz)
        {
            int[][] cells = System.Threading.Volatile.Read(ref _cells[b]);
            if (cells != null) return cells;
            var lists = new List<int>[CellsAcross * CellsAcross];
            double size = Block / CellsAcross, corner = size * 0.7072, ox = _x0 + bx * Block, oz = _z0 + bz * Block;
            for (int q = _start[b]; q < _start[b + 1]; q += 2)
            {
                Reach r = Reaches[_items[q]]; int i = _items[q + 1];
                if (r.Lake[i] != 0 && r.Lake[i + 1] != 0) continue;
                float[] f = FineOf(r, i);
                float[] ring = r.Ring; int o = i * 4;
                ReachOf(ring[o + 3], Land != null ? CutOf(r, i, f) : null, CellGrid, out double most);
                double far = most + ring[o + 2] + corner;             // from a cell's middle, to cover its corners
                int x0 = Math.Max(0, (int)Math.Floor((ring[o] - far - ox) / size)), x1 = Math.Min(CellsAcross - 1, (int)Math.Floor((ring[o] + far - ox) / size));
                int z0 = Math.Max(0, (int)Math.Floor((ring[o + 1] - far - oz) / size)), z1 = Math.Min(CellsAcross - 1, (int)Math.Floor((ring[o + 1] + far - oz) / size));
                for (int iz = z0; iz <= z1; iz++)
                    for (int ix = x0; ix <= x1; ix++)
                    {
                        double dx = ox + (ix + 0.5) * size - ring[o], dz = oz + (iz + 0.5) * size - ring[o + 1];
                        if (dx * dx + dz * dz >= far * far) continue;
                        (lists[iz * CellsAcross + ix] ?? (lists[iz * CellsAcross + ix] = new List<int>())).Add(q);
                    }
            }
            cells = new int[lists.Length][];
            for (int k = 0; k < lists.Length; k++) cells[k] = lists[k] != null ? lists[k].ToArray() : Array.Empty<int>();
            // A second thread may build the same lists at once; both results are identical.
            System.Threading.Volatile.Write(ref _cells[b], cells);
            return cells;
        }

        /// <summary>
        /// Every piece of stream within <see cref="BesideReach"/> of a place: how far the place lies beyond
        /// its banks, how high its bank top stands, how wide the strip is over which the land is eased to it,
        /// and how deep the stream lies in the broad land there. Kept for the next question about the same place.
        /// </summary>
        private int Gather(double x, double z, double grid)
        {
            if (_nearOwner == this && _nearX == x && _nearZ == z && _nearGrid == grid) return _nearCount;
            _nearOwner = this; _nearX = x; _nearZ = z; _nearGrid = grid; _nearCount = 0;
            if (_items == null) return 0;
            int bx = (int)((x - _x0) / Block), bz = (int)((z - _z0) / Block);
            if (bx < 0 || bz < 0 || bx >= _bw || bz >= _bh) return 0;
            int b = bz * _bw + bx;
            double[] near = _near ?? (_near = new double[256]);
            int n = 0;
            // The stretches worth a look: for ordinary readings a short list kept for this part of the square
            // kilometre, for coarse ones (far land) every stretch of the square.
            int first = _start[b], count = (_start[b + 1] - first) / 2;
            int[] few = null;
            if (grid <= CellGrid)
            {
                int ix = (int)((x - (_x0 + bx * Block)) * (CellsAcross / Block)), iz = (int)((z - (_z0 + bz * Block)) * (CellsAcross / Block));
                if (ix < 0) ix = 0; else if (ix >= CellsAcross) ix = CellsAcross - 1;
                if (iz < 0) iz = 0; else if (iz >= CellsAcross) iz = CellsAcross - 1;
                few = CellsOf(b, bx, bz)[iz * CellsAcross + ix];
                count = few.Length;
            }
            for (int m = 0; m < count; m++)
            {
                int q = few != null ? few[m] : first + m * 2;
                Reach r = Reaches[_items[q]]; int i = _items[q + 1];
                if (r.Lake[i] != 0 && r.Lake[i + 1] != 0) continue;             // a line through a lake: the lake shapes its own shore
                float[] f = FineOf(r, i);
                float[] ring = r.Ring; int o = i * 4;
                double cx = ring[o] - x, cz = ring[o + 1] - z;
                float[] c = Land != null ? CutOf(r, i, f) : null;
                double reach = ReachOf(ring[o + 3], c, grid, out double most);
                // The farthest a piece of it can lie and still have its banks within reach is `most`; then the
                // same from the circle that holds its curve.
                double far = most + ring[o + 2];
                if (cx * cx + cz * cz >= far * far) continue;
                most *= most;
                double s0 = r.Surface[i], s1 = r.Surface[i + 1];
                float[] fall = r.Fall != null ? r.Fall[i] : null;
                int Sub = f.Length / 2 - 1;
                for (int k = 0; k < Sub; k++)
                {
                    double ax = f[k * 2], az = f[k * 2 + 1], vx = f[k * 2 + 2] - ax, vz = f[k * 2 + 3] - az;
                    double l2 = vx * vx + vz * vz;
                    double t = l2 > 1e-9 ? ((x - ax) * vx + (z - az) * vz) / l2 : 0;
                    if (t < 0) t = 0; else if (t > 1) t = 1;
                    double dx = ax + vx * t - x, dz = az + vz * t - z;
                    double d2 = dx * dx + dz * dz;
                    if (d2 >= most) continue;
                    double u = (k + t) / Sub;
                    double area = r.AreaKm2[i] + (r.AreaKm2[i + 1] - r.AreaKm2[i]) * u;
                    double width = HalfAt(r, i, u), half = Math.Max(width, 0.75 * grid);
                    double level = Math.Max(0.0, fall == null ? s0 + (s1 - s0) * u : SurfaceAt(r, i, u));
                    double free = Continent.Freeboard(DepthOf(area), level);
                    double beyond = Math.Sqrt(d2) - half - Math.Max(1.6 * free, 0.8 * grid);
                    if (beyond >= reach) continue;
                    if (n + Stride > near.Length) { Array.Resize(ref near, near.Length * 2); _near = near; }
                    near[n] = beyond < 0 ? 0 : beyond;
                    near[n + 1] = level + free;
                    // The strip beside the banks over which the land is eased to the bank top: wider by a bigger river.
                    near[n + 2] = Math.Min(120.0, Math.Max(14.0, 10.0 + 4.0 * width)) + grid;
                    near[n + 3] = c != null ? c[k] + (c[k + 1] - c[k]) * t : 0.0;
                    // The valley is measured from the stream's true banks, whatever the grid: a mesh needs the
                    // channel and its banks widened to hold them, but the valley's sides stand where they stand.
                    near[n + 4] = Math.Min(60.0, 4.0 + 1.5 * width);
                    near[n + 5] = reach;
                    near[n + 6] = Math.Max(0.0, Math.Sqrt(d2) - width - 1.6 * free);
                    n += Stride;
                }
            }
            return _nearCount = n;
        }

        /// <summary>
        /// How much of the land's fine relief is left beside the streams near a place: none on their banks,
        /// all of it a few bank-strips away. Every stream near is weighed, so there is no seam where the
        /// nearest stream changes. Positions are on the baked map.
        /// </summary>
        public double Calm(double x, double z, double grid)
        {
            int n = Gather(x, z, grid);
            double[] near = _near;
            double calm = 1.0;
            for (int j = 0; j < n; j += Stride)
            {
                // From the stream's true banks and with its true strip, whatever the grid: the fine relief of a
                // hillside must not change with the mesh that draws it.
                double e = near[j + 6] / Math.Min(2.5 * (near[j + 2] - grid), BesideReach);
                if (e >= 1) continue;
                double s = e * e * (3 - 2 * e);
                if (s < calm) calm = s;
            }
            return calm;
        }

        /// <summary>
        /// The ground beside the streams near a place, outside their channels and banks. The height map is
        /// too coarse to hold a stream's own valley, and a stream winds away from the line the map was cut
        /// along, so its channel can lie tens of metres under the land beside it, or above it. Given the
        /// land's height at a place (<paramref name="natural"/>), this answers how high the ground stands
        /// once every stream near it is given its due:
        ///  - the land comes down to meet each stream's bank top, eased over a strip beside it;
        ///  - a stream that lies deep in the broad land has a valley, with a strip of floor and sides that
        ///    rise no more steeply than <paramref name="side"/> (on top of the land's own slope), scaled by
        ///    <paramref name="cutting"/> (0 where a building site must stay as it is);
        ///  - a stream that runs above the land beside it has a levee, which gives way to a lower stream's
        ///    banks; and no valley cuts the ground from under another stream's banks.
        /// Every stream within <see cref="BesideReach"/> is weighed, not only the nearest, so the ground has
        /// no seam where the land of one stream meets the land of the next. False when no stream changes the
        /// ground here. Positions are on the baked map; <paramref name="grid"/> widens channels as
        /// <see cref="Continent.Sample"/> does.
        /// </summary>
        public bool Beside(double x, double z, double side, double cutting, double grid, double natural, out double ground)
        {
            ground = natural;
            int n = Gather(x, z, grid);
            if (n == 0) return false;
            if (side < SideLeast) side = SideLeast;
            double[] near = _near;
            const double Shoulder = 1.2;                              // how steeply the ground may fall away below a high stream's bank
            double lowered = natural, raise = 0.0, under = double.MaxValue, floor = double.MinValue;
            for (int j = 0; j < n; j += Stride)
            {
                double beyond = near[j], top = near[j + 1], strip = near[j + 2];
                double e = beyond / strip, ease = e >= 1 ? 1.0 : e * e * (3 - 2 * e);
                if (top < natural)
                {
                    double here = top + (natural - top) * ease;
                    if (here < lowered) lowered = here;
                    double full = near[j + 3], deep = cutting * full;
                    if (deep > natural - lowered)
                    {
                        // Wide enough that the side adds no more than the slope asked; never wider than the reach.
                        // (As wide as the whole valley even where only part of it may be cut, beside a building
                        // site: the side then only grows gentler towards the site.)
                        double wide = Math.Min(near[j + 5] - near[j + 4], Math.Max(1.5 * full / side, strip));
                        // A strip of valley floor beside the banks before the sides rise.
                        double w = (near[j + 6] - near[j + 4]) / wide;
                        if (w < 1)
                        {
                            if (w < 0) w = 0;
                            // The floor is not a table: it rises a little away from the stream and meets the
                            // valley side in a curve, not a crease.
                            double side0 = natural - deep * (1 - w * w * (3 - 2 * w)), floor0 = top + FloorRise * beyond + beyond * beyond / FloorBowl, apart = side0 - floor0;
                            here = Math.Min(natural, 0.5 * (side0 + floor0 + Math.Sqrt(apart * apart + FloorSoft * FloorSoft)));
                            if (here < lowered) lowered = here;
                        }
                    }
                }
                else if (e < 1)
                {
                    // A stream above the land: its levee is a rise on top of whatever the ground is here,
                    // fading to nothing at the strip's edge.
                    double up = (top - natural) * (1 - ease);
                    if (up > raise) raise = up;
                }
                // A bank holds up the ground below it, and no levee buries it; both let go towards the edge of
                // the stream's reach, so nothing changes at a stroke where the stream is left behind.
                double q = beyond / near[j + 5], away = beyond / (1 - q * q);
                double roof = top + away; if (roof < under) under = roof;
                double fl = top - Shoulder * away; if (fl > floor) floor = fl;
            }
            if (floor > natural) floor = natural;
            ground = Math.Max(lowered, floor);
            if (raise > 0) ground = Math.Min(ground + raise, Math.Max(ground, under));
            return ground != natural;
        }

        /// <summary>Forgets the cached smooth curves (they are rebuilt when next needed).</summary>
        public void Trim()
        {
            foreach (Reach r in Reaches) if (r.Fine != null) { Array.Clear(r.Fine, 0, r.Fine.Length); Array.Clear(r.Cut, 0, r.Cut.Length); }
        }

        /// <summary>
        /// The nearest river or stream to a map position (nearest by its bank, so the bigger river wins where
        /// two run side by side). When none has its bank within <see cref="Reach0"/> metres, Near is false and
        /// the other fields mean nothing.
        /// </summary>
        public RiverSample Sample(double x, double z)
        {
            var best = new RiverSample();
            if (_items == null) return best;
            int bx = (int)((x - _x0) / Block), bz = (int)((z - _z0) / Block);
            if (bx < 0 || bz < 0 || bx >= _bw || bz >= _bh) return best;
            int b = bz * _bw + bx;
            // Only a channel whose bank is within Reach0 counts, so start from there: far stretches drop out at once.
            double bestScore = Reach0 + 1e-6;
            int bestQ = -1, bestK = 0; double bestT = 0, bestD = 0, bestHalf = 0, bestArea = 0;
            for (int q = _start[b]; q < _start[b + 1]; q += 2)
            {
                Reach r = Reaches[_items[q]]; int i = _items[q + 1];
                float[] f = FineOf(r, i);
                float[] ring = r.Ring; int o = i * 4;
                // To win, some point of this stretch must lie nearer than `need`; its whole curve lies in a circle.
                double halfMost = ring[o + 3], need = bestScore + halfMost;
                double cx = ring[o] - x, cz = ring[o + 1] - z, far = need + ring[o + 2];
                if (far <= 0 || cx * cx + cz * cz >= far * far) continue;
                int Sub = f.Length / 2 - 1;
                for (int k = 0; k < Sub; k++)
                {
                    double ax = f[k * 2], az = f[k * 2 + 1], vx = f[k * 2 + 2] - ax, vz = f[k * 2 + 3] - az;
                    double l2 = vx * vx + vz * vz;
                    double t = l2 > 1e-9 ? ((x - ax) * vx + (z - az) * vz) / l2 : 0;
                    if (t < 0) t = 0; else if (t > 1) t = 1;
                    double dx = ax + vx * t - x, dz = az + vz * t - z;
                    double d2 = dx * dx + dz * dz;
                    if (d2 >= need * need) continue;                    // too far to win whatever its width here
                    double d = Math.Sqrt(d2);
                    double area = r.AreaKm2[i] + (r.AreaKm2[i + 1] - r.AreaKm2[i]) * ((k + t) / Sub);
                    double half = HalfAt(r, i, (k + t) / Sub);
                    // The bigger river wins where two run side by side: compare distance from the bank, not the middle.
                    double score = d - half;
                    if (score >= bestScore) continue;
                    bestScore = score; need = bestScore + halfMost;
                    bestQ = q; bestK = k; bestT = t; bestD = d; bestHalf = half; bestArea = area;
                    if (need <= 0) break;                               // deep inside this channel: nothing here can beat it
                }
            }
            if (bestQ < 0 || bestD > bestHalf + Reach0) return best;
            {
                Reach r = Reaches[_items[bestQ]]; int i = _items[bestQ + 1];
                float[] f = FineOf(r, i);
                int Sub = f.Length / 2 - 1, k = bestK;
                double ax = f[k * 2], az = f[k * 2 + 1], vx = f[k * 2 + 2] - ax, vz = f[k * 2 + 3] - az, l = Math.Sqrt(vx * vx + vz * vz);
                double u = (k + bestT) / Sub;
                best.Near = true; best.Reach = _items[bestQ]; best.Distance = bestD; best.HalfWidth = bestHalf;
                best.Stretch = i; best.Along = u;
                best.Depth = DepthOf(bestArea); best.AreaKm2 = bestArea; best.Dry = r.Dry;
                best.Surface = SurfaceAt(r, i, u);
                best.Lake = r.Lake[i] != 0 && r.Lake[i + 1] != 0 ? r.Lake[i] : 0;
                best.FlowX = l > 1e-6 ? vx / l : 0; best.FlowZ = l > 1e-6 ? vz / l : 0;
                double run = Math.Sqrt((r.X[i + 1] - r.X[i]) * (double)(r.X[i + 1] - r.X[i]) + (r.Z[i + 1] - r.Z[i]) * (double)(r.Z[i + 1] - r.Z[i]));
                best.Speed = SpeedOf(Math.Max(0, r.Surface[i] - r.Surface[i + 1]) / Math.Max(1.0, run), best.Depth);
            }
            return best;
        }
    }
}
