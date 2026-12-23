using System;
using System.IO;
using System.IO.Compression;

namespace Ninefold.PlanetCore
{
    /// <summary>
    /// A baked height map of one continent on its home map: a square grid of altitudes in metres above
    /// sea level. Reading it gives a smooth surface (no creases) through every baked altitude, and its slope.
    /// </summary>
    public sealed class Dem
    {
        public const double Lowest = -6000.0;
        public const double Step = 0.25;

        public readonly int W, H;
        /// <summary>Map position of the south-west corner of cell (0,0); cell centres sit half a cell in.</summary>
        public readonly double X0, Z0;
        public readonly double Cell;
        /// <summary>The altitude at the middle of every cell, packed (see <see cref="Unpack"/>).</summary>
        public readonly ushort[] Data;

        public Dem(int w, int h, double x0, double z0, double cell, ushort[] data)
        {
            if (data == null || data.Length != w * h) throw new ArgumentException("height data does not match the grid size");
            W = w; H = h; X0 = x0; Z0 = z0; Cell = cell; Data = data;
        }

        /// <summary>Builds the map from the altitude wanted at the middle of every cell.</summary>
        public static Dem FromHeights(double[] heights, int w, int h, double x0, double z0, double cell)
        {
            if (heights == null || heights.Length != w * h) throw new ArgumentException("heights do not match the grid size");
            var data = new ushort[w * h];
            for (int k = 0; k < data.Length; k++) data[k] = Pack(heights[k]);
            return new Dem(w, h, x0, z0, cell, data);
        }

        public static ushort Pack(double metres)
        {
            double v = Math.Round((metres - Lowest) / Step);
            return (ushort)Math.Max(0.0, Math.Min(65535.0, v));
        }

        public static double Unpack(ushort v) => Lowest + v * Step;

        public bool Covers(double x, double z, double margin)
        {
            return x >= X0 + margin && z >= Z0 + margin && x <= X0 + W * Cell - margin && z <= Z0 + H * Cell - margin;
        }

        /// <summary>Altitude of the ground at the middle of a cell (clamped at the edges of the map).</summary>
        public double CentreHeight(int i, int j)
        {
            if (i < 0) i = 0; else if (i >= W) i = W - 1;
            if (j < 0) j = 0; else if (j >= H) j = H - 1;
            return Lowest + Data[j * W + i] * Step;
        }

        public double At(double x, double z) => At(x, z, out _, out _, out _);

        /// <summary>
        /// The lowest cell among all those <see cref="At(double, double, out double, out double, out double)"/>
        /// can read from for any place within <paramref name="reach"/> metres of this one. The ground read
        /// anywhere in that circle is never lower than this.
        /// </summary>
        public double LowestWithin(double x, double z, double reach)
        {
            int more = (int)Math.Ceiling(Math.Max(0.0, reach) / Cell);
            int ix = (int)Math.Floor((x - X0) / Cell - 0.5), iz = (int)Math.Floor((z - Z0) / Cell - 0.5);
            double low = double.MaxValue;
            for (int j = iz - 1 - more; j <= iz + 2 + more; j++)
                for (int i = ix - 1 - more; i <= ix + 2 + more; i++)
                {
                    double h = CentreHeight(i, j);
                    if (h < low) low = h;
                }
            return low;
        }

        /// <summary>
        /// How near the sea is, without a step anywhere: 1 where the middle of a cell below sea level lies within
        /// 2.5 cells, falling to 0 at 3.5 cells. (Whether one of the sixteen cells around is below the sea, as
        /// <see cref="At(double, double, out double, out double, out double)"/> reports, flips along cell edges.)
        /// </summary>
        public double SeaNearness(double x, double z)
        {
            double fx = (x - X0) / Cell - 0.5, fz = (z - Z0) / Cell - 0.5;
            int ix = (int)Math.Floor(fx), iz = (int)Math.Floor(fz);
            double least = double.MaxValue;
            for (int j = iz - 3; j <= iz + 4; j++)
                for (int i = ix - 3; i <= ix + 4; i++)
                {
                    if (CentreHeight(i, j) >= 0) continue;
                    double ax = i - fx, az = j - fz, d2 = ax * ax + az * az;
                    if (d2 < least) least = d2;
                }
            if (least >= 12.25) return 0.0;
            double t = 3.5 - Math.Sqrt(least);
            return t >= 1 ? 1.0 : t * t * (3 - 2 * t);
        }

        /// <summary>Smooth altitude and its slope (metres of rise per metre east and per metre north).</summary>
        public double At(double x, double z, out double dx, out double dz) => At(x, z, out dx, out dz, out _);

        /// <summary>
        /// As above, and also the lowest altitude among the sixteen cells around the place: below zero means
        /// open sea lies within a cell or two.
        ///
        /// The surface passes through every cell's altitude and has no creases. Between cells it never rises
        /// above nor dips below the four cells around the place (a shape-keeping curve, not a free one), so a
        /// valley floor stays a floor that holds its river and a summit stays the summit.
        /// </summary>
        public double At(double x, double z, out double dx, out double dz, out double low)
        {
            double gx = (x - X0) / Cell - 0.5, gz = (z - Z0) / Cell - 0.5;
            double fx0 = Math.Floor(gx), fz0 = Math.Floor(gz);
            int ix = (int)fx0, iz = (int)fz0;
            double tx = gx - fx0, tz = gz - fz0;

            double h00 = CentreHeight(ix - 1, iz - 1), h10 = CentreHeight(ix, iz - 1), h20 = CentreHeight(ix + 1, iz - 1), h30 = CentreHeight(ix + 2, iz - 1);
            double h01 = CentreHeight(ix - 1, iz), h11 = CentreHeight(ix, iz), h21 = CentreHeight(ix + 1, iz), h31 = CentreHeight(ix + 2, iz);
            double h02 = CentreHeight(ix - 1, iz + 1), h12 = CentreHeight(ix, iz + 1), h22 = CentreHeight(ix + 1, iz + 1), h32 = CentreHeight(ix + 2, iz + 1);
            double h03 = CentreHeight(ix - 1, iz + 2), h13 = CentreHeight(ix, iz + 2), h23 = CentreHeight(ix + 1, iz + 2), h33 = CentreHeight(ix + 2, iz + 2);

            low = Math.Min(Math.Min(Math.Min(Math.Min(h00, h10), Math.Min(h20, h30)), Math.Min(Math.Min(h01, h11), Math.Min(h21, h31))),
                           Math.Min(Math.Min(Math.Min(h02, h12), Math.Min(h22, h32)), Math.Min(Math.Min(h03, h13), Math.Min(h23, h33))));

            // Once along the rows and then across them, once the other way round; the mean of the two treats
            // east-west and north-south alike.
            double a = Curve(Curve(h00, h10, h20, h30, tx, out _), Curve(h01, h11, h21, h31, tx, out _),
                             Curve(h02, h12, h22, h32, tx, out _), Curve(h03, h13, h23, h33, tx, out _), tz, out double sz);
            double b = Curve(Curve(h00, h01, h02, h03, tz, out _), Curve(h10, h11, h12, h13, tz, out _),
                             Curve(h20, h21, h22, h23, tz, out _), Curve(h30, h31, h32, h33, tz, out _), tx, out double sx);
            dx = sx / Cell; dz = sz / Cell;
            return 0.5 * (a + b);
        }

        // The slope of the surface at a cell, from the steps to its two neighbours: their mean, but never more
        // than three times the smaller one, and level where they change sign (a crest or a floor).
        private static double Lean(double a, double b)
        {
            if (a * b <= 0) return 0.0;
            double m = 0.5 * (a + b), limit = 3.0 * Math.Min(Math.Abs(a), Math.Abs(b));
            return m > limit ? limit : (m < -limit ? -limit : m);
        }

        // A smooth curve from y1 (t = 0) to y2 (t = 1) that never leaves the range between them.
        private static double Curve(double y0, double y1, double y2, double y3, double t, out double slope)
        {
            double s0 = y1 - y0, s1 = y2 - y1, s2 = y3 - y2;
            double m1 = Lean(s0, s1), m2 = Lean(s1, s2);
            double t2 = t * t, t3 = t2 * t;
            slope = s1 * (6.0 * t - 6.0 * t2) + m1 * (3.0 * t2 - 4.0 * t + 1.0) + m2 * (3.0 * t2 - 2.0 * t);
            return y1 + s1 * (3.0 * t2 - 2.0 * t3) + m1 * (t3 - 2.0 * t2 + t) + m2 * (t3 - t2);
        }

        // ---- file format: "NFDEM1", grid, then each row as differences from the cell to its west, deflated ----

        public void Save(Stream stream)
        {
            using (var w = new BinaryWriter(stream, System.Text.Encoding.ASCII, true))
            {
                w.Write(new[] { (byte)'N', (byte)'F', (byte)'D', (byte)'E', (byte)'M', (byte)'1' });
                w.Write(W); w.Write(H); w.Write(X0); w.Write(Z0); w.Write(Cell);
            }
            using (var z = new DeflateStream(stream, CompressionLevel.Optimal, true))
            {
                var row = new byte[W * 2];
                for (int j = 0; j < H; j++)
                {
                    ushort prev = 0;
                    for (int i = 0; i < W; i++)
                    {
                        ushort v = Data[j * W + i];
                        ushort d = unchecked((ushort)(v - prev));
                        prev = v;
                        row[i * 2] = (byte)(d & 255);
                        row[i * 2 + 1] = (byte)(d >> 8);
                    }
                    z.Write(row, 0, row.Length);
                }
            }
        }

        public static Dem Load(Stream stream)
        {
            int w, h; double x0, z0, cell;
            using (var r = new BinaryReader(stream, System.Text.Encoding.ASCII, true))
            {
                byte[] magic = r.ReadBytes(6);
                if (magic.Length != 6 || magic[0] != 'N' || magic[1] != 'F' || magic[2] != 'D' || magic[3] != 'E' || magic[4] != 'M' || magic[5] != '1')
                    throw new InvalidDataException("not a Ninefold height map");
                w = r.ReadInt32(); h = r.ReadInt32(); x0 = r.ReadDouble(); z0 = r.ReadDouble(); cell = r.ReadDouble();
            }
            if (w < 4 || h < 4 || w > 16384 || h > 16384) throw new InvalidDataException("height map size out of range");
            var data = new ushort[w * h];
            using (var z = new DeflateStream(stream, CompressionMode.Decompress, true))
            {
                var row = new byte[w * 2];
                for (int j = 0; j < h; j++)
                {
                    int got = 0;
                    while (got < row.Length)
                    {
                        int n = z.Read(row, got, row.Length - got);
                        if (n <= 0) throw new EndOfStreamException("height map is cut short");
                        got += n;
                    }
                    ushort prev = 0;
                    for (int i = 0; i < w; i++)
                    {
                        ushort d = (ushort)(row[i * 2] | (row[i * 2 + 1] << 8));
                        prev = unchecked((ushort)(prev + d));
                        data[j * w + i] = prev;
                    }
                }
            }
            return new Dem(w, h, x0, z0, cell, data);
        }
    }
}
