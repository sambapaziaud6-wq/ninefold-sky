using System;
using System.IO;
using System.IO.Compression;

namespace Ninefold.PlanetBake
{
    /// <summary>Writes a plain 8-bit RGB PNG.</summary>
    public static class Png
    {
        public static void Save(string path, byte[] rgb, int w, int h)
        {
            using var fs = File.Create(path);
            fs.Write(new byte[] { 137, 80, 78, 71, 13, 10, 26, 10 });
            var head = new byte[13];
            WriteBE(head, 0, w); WriteBE(head, 4, h); head[8] = 8; head[9] = 2;
            Chunk(fs, "IHDR", head);
            using var ms = new MemoryStream();
            using (var z = new ZLibStream(ms, CompressionLevel.Fastest, true))
            {
                var zero = new byte[] { 0 };
                for (int y = 0; y < h; y++) { z.Write(zero, 0, 1); z.Write(rgb, y * w * 3, w * 3); }
            }
            Chunk(fs, "IDAT", ms.ToArray());
            Chunk(fs, "IEND", Array.Empty<byte>());
        }

        private static void WriteBE(byte[] b, int o, int v) { b[o] = (byte)(v >> 24); b[o + 1] = (byte)(v >> 16); b[o + 2] = (byte)(v >> 8); b[o + 3] = (byte)v; }

        private static readonly uint[] Table = MakeTable();
        private static uint[] MakeTable()
        {
            var t = new uint[256];
            for (uint n = 0; n < 256; n++) { uint c = n; for (int k = 0; k < 8; k++) c = (c & 1) != 0 ? 0xEDB88320u ^ (c >> 1) : c >> 1; t[n] = c; }
            return t;
        }

        private static void Chunk(Stream s, string type, byte[] data)
        {
            var len = new byte[4]; WriteBE(len, 0, data.Length); s.Write(len);
            var tag = System.Text.Encoding.ASCII.GetBytes(type); s.Write(tag);
            s.Write(data);
            uint c = 0xFFFFFFFFu;
            foreach (byte b in tag) c = Table[(c ^ b) & 255] ^ (c >> 8);
            foreach (byte b in data) c = Table[(c ^ b) & 255] ^ (c >> 8);
            c ^= 0xFFFFFFFFu;
            var crc = new byte[4]; WriteBE(crc, 0, (int)c); s.Write(crc);
        }
    }
}
