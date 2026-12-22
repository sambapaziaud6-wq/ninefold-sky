using System;

namespace Ninefold.PlanetBake
{
    /// <summary>Small helpers for square grids stored row by row (row 0 is the southern edge).</summary>
    public static class Field
    {
        public static readonly int[] Dx = { 1, 1, 0, -1, -1, -1, 0, 1 };
        public static readonly int[] Dz = { 0, 1, 1, 1, 0, -1, -1, -1 };
        public static readonly double[] Dd = { 1, Math.Sqrt(2), 1, Math.Sqrt(2), 1, Math.Sqrt(2), 1, Math.Sqrt(2) };

        public static double Smooth(double a, double b, double x)
        {
            double t = (x - a) / (b - a);
            if (t <= 0) return 0; if (t >= 1) return 1;
            return t * t * (3 - 2 * t);
        }

        public static double Clamp(double v, double lo, double hi) => v < lo ? lo : (v > hi ? hi : v);
        public static double Lerp(double a, double b, double t) => a + (b - a) * t;

        /// <summary>Near-Gaussian blur (three box passes), edges clamped.</summary>
        public static double[] Blur(double[] src, int n, double sigmaCells)
        {
            int r = Math.Max(1, (int)Math.Round(Math.Sqrt(sigmaCells * sigmaCells * 12.0 / 3.0 + 1.0) / 2.0 - 0.5));
            var a = (double[])src.Clone();
            var b = new double[src.Length];
            for (int pass = 0; pass < 3; pass++)
            {
                BoxRows(a, b, n, r);
                BoxCols(b, a, n, r);
            }
            return a;
        }

        private static void BoxRows(double[] s, double[] d, int n, int r)
        {
            double inv = 1.0 / (2 * r + 1);
            for (int j = 0; j < n; j++)
            {
                int o = j * n;
                double sum = 0;
                for (int k = -r; k <= r; k++) sum += s[o + Math.Min(n - 1, Math.Max(0, k))];
                for (int i = 0; i < n; i++)
                {
                    d[o + i] = sum * inv;
                    sum += s[o + Math.Min(n - 1, i + r + 1)] - s[o + Math.Max(0, i - r)];
                }
            }
        }

        private static void BoxCols(double[] s, double[] d, int n, int r)
        {
            double inv = 1.0 / (2 * r + 1);
            var sum = new double[n];
            for (int k = -r; k <= r; k++)
            {
                int o = Math.Min(n - 1, Math.Max(0, k)) * n;
                for (int i = 0; i < n; i++) sum[i] += s[o + i];
            }
            for (int j = 0; j < n; j++)
            {
                int o = j * n;
                int add = Math.Min(n - 1, j + r + 1) * n, sub = Math.Max(0, j - r) * n;
                for (int i = 0; i < n; i++)
                {
                    d[o + i] = sum[i] * inv;
                    sum[i] += s[add + i] - s[sub + i];
                }
            }
        }

        /// <summary>Distance in cells to the nearest cell of the other kind: positive on land, negative at sea.</summary>
        public static double[] CoastDistance(bool[] land, int n)
        {
            const double big = 1e9, diag = 1.41421356237;
            var toSea = new double[land.Length];
            var toLand = new double[land.Length];
            for (int i = 0; i < land.Length; i++) { toSea[i] = land[i] ? big : 0; toLand[i] = land[i] ? 0 : big; }
            Chamfer(toSea, n, diag);
            Chamfer(toLand, n, diag);
            var d = new double[land.Length];
            for (int i = 0; i < d.Length; i++) d[i] = land[i] ? toSea[i] - 0.5 : -(toLand[i] - 0.5);
            return d;
        }

        private static void Chamfer(double[] d, int n, double diag)
        {
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                {
                    int o = j * n + i; double v = d[o];
                    if (i > 0) v = Math.Min(v, d[o - 1] + 1);
                    if (j > 0)
                    {
                        v = Math.Min(v, d[o - n] + 1);
                        if (i > 0) v = Math.Min(v, d[o - n - 1] + diag);
                        if (i < n - 1) v = Math.Min(v, d[o - n + 1] + diag);
                    }
                    d[o] = v;
                }
            for (int j = n - 1; j >= 0; j--)
                for (int i = n - 1; i >= 0; i--)
                {
                    int o = j * n + i; double v = d[o];
                    if (i < n - 1) v = Math.Min(v, d[o + 1] + 1);
                    if (j < n - 1)
                    {
                        v = Math.Min(v, d[o + n] + 1);
                        if (i < n - 1) v = Math.Min(v, d[o + n + 1] + diag);
                        if (i > 0) v = Math.Min(v, d[o + n - 1] + diag);
                    }
                    d[o] = v;
                }
        }

        /// <summary>Doubles the grid size, reading the coarse grid smoothly.</summary>
        public static double[] Upsample(double[] src, int n)
        {
            int m = n * 2;
            var d = new double[m * m];
            for (int j = 0; j < m; j++)
            {
                double gz = (j + 0.5) / 2.0 - 0.5;
                int z0 = (int)Math.Floor(gz); double tz = gz - z0;
                int za = Math.Max(0, Math.Min(n - 1, z0)), zb = Math.Max(0, Math.Min(n - 1, z0 + 1));
                for (int i = 0; i < m; i++)
                {
                    double gx = (i + 0.5) / 2.0 - 0.5;
                    int x0 = (int)Math.Floor(gx); double tx = gx - x0;
                    int xa = Math.Max(0, Math.Min(n - 1, x0)), xb = Math.Max(0, Math.Min(n - 1, x0 + 1));
                    double a = src[za * n + xa] * (1 - tx) + src[za * n + xb] * tx;
                    double b = src[zb * n + xa] * (1 - tx) + src[zb * n + xb] * tx;
                    d[j * m + i] = a * (1 - tz) + b * tz;
                }
            }
            return d;
        }
    }

    /// <summary>A binary min-heap of (height, cell) pairs.</summary>
    public sealed class CellHeap
    {
        private double[] _key; private int[] _val; private int _n;
        public CellHeap(int capacity) { _key = new double[capacity]; _val = new int[capacity]; }
        public int Count => _n;

        public void Push(double key, int val)
        {
            if (_n == _key.Length) { Array.Resize(ref _key, _n * 2); Array.Resize(ref _val, _n * 2); }
            int i = _n++;
            while (i > 0)
            {
                int p = (i - 1) >> 1;
                if (_key[p] <= key) break;
                _key[i] = _key[p]; _val[i] = _val[p]; i = p;
            }
            _key[i] = key; _val[i] = val;
        }

        public int Pop(out double key)
        {
            key = _key[0]; int top = _val[0];
            _n--;
            if (_n > 0)
            {
                double k = _key[_n]; int v = _val[_n];
                int i = 0;
                while (true)
                {
                    int c = 2 * i + 1;
                    if (c >= _n) break;
                    if (c + 1 < _n && _key[c + 1] < _key[c]) c++;
                    if (_key[c] >= k) break;
                    _key[i] = _key[c]; _val[i] = _val[c]; i = c;
                }
                _key[i] = k; _val[i] = v;
            }
            return top;
        }
    }
}
