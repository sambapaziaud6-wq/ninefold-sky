using System;
using System.IO;
using System.IO.Compression;

namespace Ninefold.PlanetCore
{
    /// <summary>
    /// The continent was drawn with a ruler and then laid on the map through a slow bend, so that its ranges
    /// swing in arcs. This is that bend, on a coarse grid: how far (in metres, east and north) a point of the
    /// drawing was moved. Whoever keeps a list of places written against the drawing (towns, sects, quests)
    /// asks <see cref="Continent.FromDrawing"/> where each one lies now, and so keeps a town at the foot of
    /// its mountain however the mountain was moved.
    /// </summary>
    public sealed class DrawingMap
    {
        public readonly int W, H;
        public readonly double X0, Z0, Cell;               // the value at node (i, j) belongs to (X0 + i * Cell, Z0 + j * Cell)
        public readonly float[] Dx, Dz;

        public DrawingMap(int w, int h, double x0, double z0, double cell, float[] dx, float[] dz)
        {
            if (dx == null || dz == null || dx.Length != w * h || dz.Length != w * h) throw new ArgumentException("drawing map size does not match its data");
            W = w; H = h; X0 = x0; Z0 = z0; Cell = cell; Dx = dx; Dz = dz;
        }

        /// <summary>How far the drawn point (x, z) was moved, in metres. Smooth between the nodes; held at the edge outside the map.</summary>
        public void Shift(double x, double z, out double dx, out double dz)
        {
            double fx = Math.Min(Math.Max((x - X0) / Cell, 0.0), W - 1.0), fz = Math.Min(Math.Max((z - Z0) / Cell, 0.0), H - 1.0);
            int i = Math.Min((int)fx, W - 2), j = Math.Min((int)fz, H - 2);
            double tx = fx - i, tz = fz - j;
            int k = j * W + i;
            dx = (Dx[k] * (1 - tx) + Dx[k + 1] * tx) * (1 - tz) + (Dx[k + W] * (1 - tx) + Dx[k + W + 1] * tx) * tz;
            dz = (Dz[k] * (1 - tx) + Dz[k + 1] * tx) * (1 - tz) + (Dz[k + W] * (1 - tx) + Dz[k + W + 1] * tx) * tz;
        }

        public void Save(Stream stream)
        {
            using (var w = new BinaryWriter(stream, System.Text.Encoding.ASCII, true))
            {
                w.Write(new[] { (byte)'N', (byte)'F', (byte)'D', (byte)'R', (byte)'A', (byte)'W', (byte)'1' });
                w.Write(W); w.Write(H); w.Write(X0); w.Write(Z0); w.Write(Cell);
            }
            using (var z = new DeflateStream(stream, CompressionLevel.Optimal, true))
            using (var w = new BinaryWriter(z, System.Text.Encoding.ASCII, true))
            {
                for (int k = 0; k < Dx.Length; k++) w.Write(Dx[k]);
                for (int k = 0; k < Dz.Length; k++) w.Write(Dz[k]);
            }
        }

        public static DrawingMap Load(Stream stream)
        {
            int w, h; double x0, z0, cell;
            using (var r = new BinaryReader(stream, System.Text.Encoding.ASCII, true))
            {
                byte[] m = r.ReadBytes(7);
                if (m.Length != 7 || m[0] != 'N' || m[1] != 'F' || m[2] != 'D' || m[3] != 'R' || m[4] != 'A' || m[5] != 'W' || m[6] != '1')
                    throw new InvalidDataException("not a Ninefold drawing map");
                w = r.ReadInt32(); h = r.ReadInt32(); x0 = r.ReadDouble(); z0 = r.ReadDouble(); cell = r.ReadDouble();
            }
            if (w < 2 || h < 2 || w > 4096 || h > 4096 || !(cell > 0)) throw new InvalidDataException("drawing map size out of range");
            var dx = new float[w * h]; var dz = new float[w * h];
            using (var z = new DeflateStream(stream, CompressionMode.Decompress, true))
            using (var r = new BinaryReader(z, System.Text.Encoding.ASCII, true))
            {
                for (int k = 0; k < dx.Length; k++) dx[k] = r.ReadSingle();
                for (int k = 0; k < dz.Length; k++) dz[k] = r.ReadSingle();
            }
            return new DrawingMap(w, h, x0, z0, cell, dx, dz);
        }
    }
}
