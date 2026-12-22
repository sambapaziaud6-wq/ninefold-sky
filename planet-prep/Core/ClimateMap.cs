using System;
using System.IO;
using System.IO.Compression;

namespace Ninefold.PlanetCore
{
    /// <summary>
    /// The slow-changing things that decide what covers the ground, baked once on a coarse grid (a kilometre
    /// a cell): how much rain a place gets in a year, relative to the continent's average (about 0.12 in the
    /// driest lands to 3.5 on the wettest mountain sides, from the wind off the western sea and the ranges in
    /// its way), and how much volcanic ash lies there (0 to 1, around the volcanoes).
    /// </summary>
    public sealed class ClimateMap
    {
        public readonly int W, H;
        public readonly double X0, Z0, Cell;
        public readonly byte[] Rain;                       // rain * 60, row by row from the south-west corner
        public readonly byte[] Ash;                        // ash * 255
        public const double RainPerStep = 1.0 / 60.0;

        public ClimateMap(int w, int h, double x0, double z0, double cell, byte[] rain, byte[] ash)
        {
            if (rain == null || rain.Length != w * h || ash == null || ash.Length != w * h) throw new ArgumentException("climate map size does not match its data");
            W = w; H = h; X0 = x0; Z0 = z0; Cell = cell; Rain = rain; Ash = ash;
        }

        /// <summary>
        /// Makes the coarse map from fine grids (n by n cells) of rain over the land and of ash: each coarse
        /// cell is the mean over its land, and cells at sea take the rain of the nearest coast, so that shores
        /// are not read as deserts.
        /// </summary>
        public static ClimateMap FromFine(double[] rain, double[] ash, bool[] land, int n, double x0, double z0, double cell, int factor)
        {
            int w = (n + factor - 1) / factor, h = w;
            var value = new double[w * h]; var known = new bool[w * h]; var ashes = new byte[w * h];
            for (int j = 0; j < h; j++)
                for (int i = 0; i < w; i++)
                {
                    double sum = 0, ashSum = 0; int count = 0, all = 0;
                    for (int dj = 0; dj < factor; dj++)
                        for (int di = 0; di < factor; di++)
                        {
                            int x = i * factor + di, z = j * factor + dj;
                            if (x >= n || z >= n) continue;
                            ashSum += ash[z * n + x]; all++;
                            if (!land[z * n + x]) continue;
                            sum += rain[z * n + x]; count++;
                        }
                    if (count > 0) { value[j * w + i] = sum / count; known[j * w + i] = true; }
                    if (all > 0) ashes[j * w + i] = (byte)Math.Max(0, Math.Min(255, (int)Math.Round(ashSum / all * 255.0)));
                }
            // Spread outward from the coast, one ring of cells at a time.
            for (int pass = 0; pass < w + h; pass++)
            {
                var next = (bool[])known.Clone(); bool any = false;
                for (int j = 0; j < h; j++)
                    for (int i = 0; i < w; i++)
                    {
                        if (known[j * w + i]) continue;
                        double sum = 0; int count = 0;
                        for (int dj = -1; dj <= 1; dj++)
                            for (int di = -1; di <= 1; di++)
                            {
                                int x = i + di, z = j + dj;
                                if (x < 0 || z < 0 || x >= w || z >= h || !known[z * w + x]) continue;
                                sum += value[z * w + x]; count++;
                            }
                        if (count > 0) { value[j * w + i] = sum / count; next[j * w + i] = true; any = true; }
                    }
                known = next;
                if (!any) break;
            }
            var data = new byte[w * h];
            for (int k = 0; k < data.Length; k++)
            {
                double v = known[k] ? value[k] : 1.0;
                data[k] = (byte)Math.Max(1, Math.Min(255, (int)Math.Round(v / RainPerStep)));
            }
            return new ClimateMap(w, h, x0, z0, cell * factor, data, ashes);
        }

        private double Blend(byte[] data, double x, double z)
        {
            double gx = (x - X0) / Cell - 0.5, gz = (z - Z0) / Cell - 0.5;
            double fx = Math.Floor(gx), fz = Math.Floor(gz);
            int i = (int)fx, j = (int)fz;
            double tx = gx - fx, tz = gz - fz;
            tx = tx * tx * (3 - 2 * tx); tz = tz * tz * (3 - 2 * tz);
            int i0 = i < 0 ? 0 : (i >= W ? W - 1 : i), i1 = i + 1 < 0 ? 0 : (i + 1 >= W ? W - 1 : i + 1);
            int j0 = j < 0 ? 0 : (j >= H ? H - 1 : j), j1 = j + 1 < 0 ? 0 : (j + 1 >= H ? H - 1 : j + 1);
            double a = data[j0 * W + i0] + (data[j0 * W + i1] - data[j0 * W + i0]) * tx;
            double b = data[j1 * W + i0] + (data[j1 * W + i1] - data[j1 * W + i0]) * tx;
            return a + (b - a) * tz;
        }

        /// <summary>Relative yearly rain at a place of the baked map (1 is the continent's average).</summary>
        public double RainAt(double x, double z) => Blend(Rain, x, z) * RainPerStep;

        /// <summary>How much volcanic ash and cinder covers a place of the baked map, 0 to 1.</summary>
        public double AshAt(double x, double z) => Blend(Ash, x, z) / 255.0;

        // ---- file format: "NFCLIM1", grid, then rain and ash, one byte a cell each, deflated ----

        public void Save(Stream stream)
        {
            using (var w = new BinaryWriter(stream, System.Text.Encoding.ASCII, true))
            {
                w.Write(new[] { (byte)'N', (byte)'F', (byte)'C', (byte)'L', (byte)'I', (byte)'M', (byte)'1' });
                w.Write(W); w.Write(H); w.Write(X0); w.Write(Z0); w.Write(Cell);
            }
            using (var z = new DeflateStream(stream, CompressionLevel.Optimal, true))
            {
                z.Write(Rain, 0, Rain.Length);
                z.Write(Ash, 0, Ash.Length);
            }
        }

        public static ClimateMap Load(Stream stream)
        {
            int w, h; double x0, z0, cell;
            using (var r = new BinaryReader(stream, System.Text.Encoding.ASCII, true))
            {
                byte[] m = r.ReadBytes(7);
                if (m.Length != 7 || m[0] != 'N' || m[1] != 'F' || m[2] != 'C' || m[3] != 'L' || m[4] != 'I' || m[5] != 'M' || m[6] != '1')
                    throw new InvalidDataException("not a Ninefold climate map");
                w = r.ReadInt32(); h = r.ReadInt32(); x0 = r.ReadDouble(); z0 = r.ReadDouble(); cell = r.ReadDouble();
            }
            if (w < 2 || h < 2 || w > 8192 || h > 8192) throw new InvalidDataException("climate map size out of range");
            var both = new byte[w * h * 2];
            using (var z = new DeflateStream(stream, CompressionMode.Decompress, true))
            {
                int got = 0;
                while (got < both.Length)
                {
                    int n = z.Read(both, got, both.Length - got);
                    if (n <= 0) throw new EndOfStreamException("climate map is cut short");
                    got += n;
                }
            }
            var rain = new byte[w * h]; var ash = new byte[w * h];
            Array.Copy(both, 0, rain, 0, rain.Length); Array.Copy(both, rain.Length, ash, 0, ash.Length);
            return new ClimateMap(w, h, x0, z0, cell, rain, ash);
        }
    }
}
