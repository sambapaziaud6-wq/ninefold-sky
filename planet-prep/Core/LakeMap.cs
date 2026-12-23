using System;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;

namespace Ninefold.PlanetCore
{
    public sealed class LakeInfo
    {
        public string Name;
        /// <summary>Altitude of the water surface, deepest point below it, size, and the middle of the lake on the map.</summary>
        public double Level, MaxDepth, AreaKm2, X, Z;
        /// <summary>A lake of molten rock in a crater.</summary>
        public bool Lava;
        /// <summary>No river leaves it (crater lakes).</summary>
        public bool Closed;
        /// <summary>What its water carries, each 0..1 (see <see cref="WaterTone"/>); filled by <see cref="Continent.EnsureTones"/>.</summary>
        public double Silt, Milk, Peat;
    }

    /// <summary>Which lake, if any, covers each cell of the height map, and every lake's water level.</summary>
    public sealed class LakeMap
    {
        public readonly int W, H;
        public readonly double X0, Z0, Cell;
        public readonly ushort[] Id;
        public readonly List<LakeInfo> Lakes;

        public LakeMap(int w, int h, double x0, double z0, double cell, ushort[] id, List<LakeInfo> lakes)
        {
            if (id == null || id.Length != w * h) throw new ArgumentException("lake data does not match the grid size");
            W = w; H = h; X0 = x0; Z0 = z0; Cell = cell; Id = id; Lakes = lakes;
        }

        public int CellId(int i, int j) => (i < 0 || j < 0 || i >= W || j >= H) ? 0 : Id[j * W + i];

        /// <summary>
        /// The lake at or right beside a place (its cell or one of the eight around it), or null. Ground there
        /// that lies below <see cref="LakeInfo.Level"/> is under that lake's water. (The bake keeps the ring of
        /// cells around every lake above its water, so the water can never spill past that ring.)
        /// </summary>
        public LakeInfo Near(double x, double z)
        {
            int ci = (int)Math.Floor((x - X0) / Cell), cj = (int)Math.Floor((z - Z0) / Cell);
            if (ci < -1 || cj < -1 || ci > W || cj > H) return null;
            int id = CellId(ci, cj);
            if (id == 0)
            {
                // Look to the nearer side first, so the closest lake is the one found.
                double fx = (x - X0) / Cell - ci, fz = (z - Z0) / Cell - cj;
                int sx = fx < 0.5 ? -1 : 1, sz = fz < 0.5 ? -1 : 1;
                id = CellId(ci + sx, cj); if (id == 0) id = CellId(ci, cj + sz); if (id == 0) id = CellId(ci + sx, cj + sz);
                if (id == 0) id = CellId(ci - sx, cj); if (id == 0) id = CellId(ci, cj - sz);
                if (id == 0) id = CellId(ci - sx, cj + sz); if (id == 0) id = CellId(ci + sx, cj - sz); if (id == 0) id = CellId(ci - sx, cj - sz);
            }
            return id == 0 ? null : Lakes[id - 1];
        }

        /// <summary>
        /// True when <see cref="Near(double, double)"/> could answer with a lake for some place within
        /// <paramref name="reach"/> metres of this one. False means: certainly no lake water in that circle.
        /// </summary>
        public bool AnyWithin(double x, double z, double reach)
        {
            int more = 1 + (int)Math.Ceiling(Math.Max(0.0, reach) / Cell);
            int ci = (int)Math.Floor((x - X0) / Cell), cj = (int)Math.Floor((z - Z0) / Cell);
            for (int j = cj - more; j <= cj + more; j++)
                for (int i = ci - more; i <= ci + more; i++)
                    if (CellId(i, j) != 0) return true;
            return false;
        }

        /// <summary>
        /// As <see cref="Near(double, double)"/>, with how strongly the lake holds the place: 1 over the lake
        /// itself, fading smoothly to 0 across the ring of shore cells, so nothing changes abruptly at a cell edge.
        /// </summary>
        public LakeInfo Near(double x, double z, out double hold)
        {
            hold = 0;
            LakeInfo lake = Near(x, z);
            if (lake == null) return null;
            int id = Lakes.IndexOf(lake) + 1;
            double gx = (x - X0) / Cell - 0.5, gz = (z - Z0) / Cell - 0.5;
            int ix = (int)Math.Floor(gx), iz = (int)Math.Floor(gz);
            double tx = gx - ix, tz = gz - iz;
            double m = (CellId(ix, iz) == id ? (1 - tx) * (1 - tz) : 0) + (CellId(ix + 1, iz) == id ? tx * (1 - tz) : 0)
                     + (CellId(ix, iz + 1) == id ? (1 - tx) * tz : 0) + (CellId(ix + 1, iz + 1) == id ? tx * tz : 0);
            double t = m / 0.45;
            hold = t >= 1 ? 1 : t * t * (3 - 2 * t);
            return hold > 0 ? lake : null;
        }

        /// <summary>
        /// The grid cells a lake's water sheet must cover: its own cells and the ring of shore cells around
        /// them (where the ground rises through the water). Each entry is a cell index j * W + i.
        /// </summary>
        public List<int> WaterCells(int lakeId)
        {
            var cells = new List<int>(); var seen = new HashSet<int>();
            for (int j = 0; j < H; j++)
                for (int i = 0; i < W; i++)
                {
                    if (Id[j * W + i] != lakeId) continue;
                    for (int dj = -1; dj <= 1; dj++)
                        for (int di = -1; di <= 1; di++)
                        {
                            int x = i + di, z = j + dj;
                            if (x < 0 || z < 0 || x >= W || z >= H) continue;
                            int c = z * W + x;
                            if (seen.Add(c)) cells.Add(c);
                        }
                }
            return cells;
        }

        // ---- file format: "NFLAKE1", grid, the lakes, then the cell numbers deflated ----

        public void Save(Stream stream)
        {
            using (var w = new BinaryWriter(stream, System.Text.Encoding.UTF8, true))
            {
                w.Write(new[] { (byte)'N', (byte)'F', (byte)'L', (byte)'A', (byte)'K', (byte)'E', (byte)'1' });
                w.Write(W); w.Write(H); w.Write(X0); w.Write(Z0); w.Write(Cell);
                w.Write(Lakes.Count);
                foreach (LakeInfo l in Lakes)
                {
                    w.Write(l.Name ?? ""); w.Write(l.Level); w.Write(l.MaxDepth); w.Write(l.AreaKm2); w.Write(l.X); w.Write(l.Z);
                    w.Write(l.Lava); w.Write(l.Closed);
                }
            }
            using (var z = new DeflateStream(stream, CompressionLevel.Optimal, true))
            {
                var row = new byte[W * 2];
                for (int j = 0; j < H; j++)
                {
                    for (int i = 0; i < W; i++) { ushort v = Id[j * W + i]; row[i * 2] = (byte)(v & 255); row[i * 2 + 1] = (byte)(v >> 8); }
                    z.Write(row, 0, row.Length);
                }
            }
        }

        public static LakeMap Load(Stream stream)
        {
            int w, h; double x0, z0, cell; var lakes = new List<LakeInfo>();
            using (var r = new BinaryReader(stream, System.Text.Encoding.UTF8, true))
            {
                byte[] m = r.ReadBytes(7);
                if (m.Length != 7 || m[0] != 'N' || m[1] != 'F' || m[2] != 'L' || m[3] != 'A' || m[4] != 'K' || m[5] != 'E' || m[6] != '1')
                    throw new InvalidDataException("not a Ninefold lake map");
                w = r.ReadInt32(); h = r.ReadInt32(); x0 = r.ReadDouble(); z0 = r.ReadDouble(); cell = r.ReadDouble();
                if (w < 4 || h < 4 || w > 16384 || h > 16384) throw new InvalidDataException("lake map size out of range");
                int count = r.ReadInt32();
                if (count < 0 || count > 65535) throw new InvalidDataException("lake count out of range");
                for (int k = 0; k < count; k++)
                {
                    var l = new LakeInfo { Name = r.ReadString(), Level = r.ReadDouble(), MaxDepth = r.ReadDouble(), AreaKm2 = r.ReadDouble(), X = r.ReadDouble(), Z = r.ReadDouble(), Lava = r.ReadBoolean(), Closed = r.ReadBoolean() };
                    if (l.Name.Length == 0) l.Name = null;
                    lakes.Add(l);
                }
            }
            var id = new ushort[w * h];
            using (var z = new DeflateStream(stream, CompressionMode.Decompress, true))
            {
                var row = new byte[w * 2];
                for (int j = 0; j < h; j++)
                {
                    int got = 0;
                    while (got < row.Length)
                    {
                        int n = z.Read(row, got, row.Length - got);
                        if (n <= 0) throw new EndOfStreamException("lake map is cut short");
                        got += n;
                    }
                    for (int i = 0; i < w; i++)
                    {
                        ushort v = (ushort)(row[i * 2] | (row[i * 2 + 1] << 8));
                        if (v > lakes.Count) throw new InvalidDataException("lake map names a lake that is not listed");
                        id[j * w + i] = v;
                    }
                }
            }
            return new LakeMap(w, h, x0, z0, cell, id, lakes);
        }
    }
}
