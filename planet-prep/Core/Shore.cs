using System;
using System.Collections.Concurrent;
using System.Collections.Generic;

namespace Ninefold.PlanetCore
{
    /// <summary>
    /// The sea's edge as a line, and how many metres inland of it a place lies.
    ///
    /// A beach and the dunes behind it are laid out by distance from the water's edge. Height over slope tells
    /// that distance on an even shore only: where the land flattens behind the beach it called a whole plain
    /// "ninety metres inland" and raised one wide mound there, and following the slope down to the water
    /// broke along every low crest. The true distance to the edge line has neither fault (it never changes
    /// faster than a metre per metre), so the line is traced once per 250 m square and kept.
    /// </summary>
    public sealed partial class Continent
    {
        private const double ShoreCell = 250.0;                    // the squares the edge line is traced in (m)
        private const int ShoreSub = 8;                            // each square is read at 9 x 9 points, 31 m apart
        private static readonly float[] NoShore = new float[0];
        private readonly ConcurrentDictionary<long, float[]> _shoreCells = new ConcurrentDictionary<long, float[]>();

        [ThreadStatic] private static float[] _shoreNear;
        [ThreadStatic] private static int _shoreCount;
        [ThreadStatic] private static Continent _shoreOwner;
        [ThreadStatic] private static int _shoreI, _shoreJ, _shoreSpan;

        /// <summary>
        /// Height of the land above the sea's edge line: zero along the water's edge of a sandy shore, positive
        /// inland. It is the broad land's height with the gentle in-and-out that keeps the edge from following
        /// a contour.
        /// </summary>
        public double SeaEdgeHeight(double x, double z)
        {
            ToBaked(x, z, out double u, out double v);
            double rel = Dem.At(u, v);
            return rel + ShoreWiggle(x, z, rel);
        }

        private double ShoreWiggle(double x, double z, double rel)
        {
            return 1.4 * Noise.Fbm(new Vec3d(x, 0, z), 230.0, 3, 0.5, Seed + 51) * (1 - Smooth(4.0, 9.0, Math.Abs(rel)));
        }

        /// <summary>The pieces of the edge line inside one square: x1, z1, x2, z2 for each, in world metres.</summary>
        private float[] ShoreLines(int ci, int cj)
        {
            long key = ((long)ci << 32) ^ (uint)cj;
            if (_shoreCells.TryGetValue(key, out float[] have)) return have;
            int n = ShoreSub;
            double step = ShoreCell / n, x0 = ci * ShoreCell, z0 = cj * ShoreCell;
            var h = new double[(n + 1) * (n + 1)];
            bool above = false, below = false;
            for (int j = 0; j <= n; j++)
                for (int i = 0; i <= n; i++)
                {
                    double v = SeaEdgeHeight(x0 + i * step, z0 + j * step);
                    if (v == 0) v = 1e-9;
                    h[j * (n + 1) + i] = v;
                    if (v > 0) above = true; else below = true;
                }
            float[] lines = NoShore;
            if (above && below)
            {
                var list = new List<float>(64);
                var px = new double[4]; var pz = new double[4];
                for (int j = 0; j < n; j++)
                    for (int i = 0; i < n; i++)
                    {
                        double a = h[j * (n + 1) + i], b = h[j * (n + 1) + i + 1], c = h[(j + 1) * (n + 1) + i + 1], e = h[(j + 1) * (n + 1) + i];
                        double ax = x0 + i * step, az = z0 + j * step;
                        // Where the line crosses this small square's four sides, in order round it.
                        int k = 0;
                        bool s0 = (a > 0) != (b > 0), s1 = (b > 0) != (c > 0), s2 = (c > 0) != (e > 0), s3 = (e > 0) != (a > 0);
                        if (s0) { px[k] = ax + step * a / (a - b); pz[k] = az; k++; }
                        if (s1) { px[k] = ax + step; pz[k] = az + step * b / (b - c); k++; }
                        if (s2) { px[k] = ax + step * e / (e - c); pz[k] = az + step; k++; }
                        if (s3) { px[k] = ax; pz[k] = az + step * a / (a - e); k++; }
                        if (k == 2) Add(list, px[0], pz[0], px[1], pz[1]);
                        else if (k == 4)
                        {
                            // A saddle: the middle says which corners belong together.
                            bool mid = a + b + c + e > 0;
                            if (mid == (a > 0)) { Add(list, px[0], pz[0], px[1], pz[1]); Add(list, px[2], pz[2], px[3], pz[3]); }
                            else { Add(list, px[3], pz[3], px[0], pz[0]); Add(list, px[1], pz[1], px[2], pz[2]); }
                        }
                    }
                lines = list.ToArray();
            }
            _shoreCells[key] = lines;
            return lines;
        }

        private static void Add(List<float> list, double x1, double z1, double x2, double z2)
        {
            list.Add((float)x1); list.Add((float)z1); list.Add((float)x2); list.Add((float)z2);
        }

        /// <summary>
        /// Metres from a place to the sea's edge line, never more than <paramref name="reach"/> (which is what
        /// it answers where no edge lies that near). Always positive: which side the place is on is the sign of
        /// <see cref="SeaEdgeHeight"/> there.
        /// </summary>
        public double SeaEdgeDistance(double x, double z, double reach)
        {
            int ci = (int)Math.Floor(x / ShoreCell), cj = (int)Math.Floor(z / ShoreCell);
            int span = (int)Math.Ceiling(reach / ShoreCell);
            if (_shoreOwner != this || _shoreI != ci || _shoreJ != cj || _shoreSpan < span)
            {
                int count = 0;
                for (int j = cj - span; j <= cj + span; j++)
                    for (int i = ci - span; i <= ci + span; i++) count += ShoreLines(i, j).Length;
                if (_shoreNear == null || _shoreNear.Length < count) _shoreNear = new float[Math.Max(count, 256)];
                count = 0;
                for (int j = cj - span; j <= cj + span; j++)
                    for (int i = ci - span; i <= ci + span; i++)
                    {
                        float[] part = ShoreLines(i, j);
                        Array.Copy(part, 0, _shoreNear, count, part.Length);
                        count += part.Length;
                    }
                _shoreCount = count; _shoreOwner = this; _shoreI = ci; _shoreJ = cj; _shoreSpan = span;
            }
            double best = reach * reach;
            float[] near = _shoreNear;
            for (int k = 0; k < _shoreCount; k += 4)
            {
                double ax = near[k], az = near[k + 1], bx = near[k + 2] - ax, bz = near[k + 3] - az;
                double qx = x - ax, qz = z - az, len2 = bx * bx + bz * bz;
                double t = len2 > 1e-12 ? (qx * bx + qz * bz) / len2 : 0.0;
                if (t < 0) t = 0; else if (t > 1) t = 1;
                double ex = qx - bx * t, ez = qz - bz * t, d2 = ex * ex + ez * ez;
                if (d2 < best) best = d2;
            }
            return Math.Sqrt(best);
        }

        /// <summary>
        /// Metres inland from the sea's edge (negative: out in the water). Right at the edge it is height over
        /// slope, which is exact there; farther off it is the true distance to the edge line.
        /// </summary>
        private double MetresInland(double x, double z, double height, double slope, double reach)
        {
            double far = SeaEdgeDistance(x, z, reach);
            double local = Math.Min(Math.Abs(height) / Math.Max(slope, 0.004), 2 * far + 3);
            double t = Smooth(3.0, 12.0, far);
            double d = local + (far - local) * t;
            return height >= 0 ? d : -d;
        }
    }
}
