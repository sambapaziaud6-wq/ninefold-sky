using System;

namespace Ninefold.PlanetBake
{
    /// <summary>Paints a shaded relief map so the land can be judged by eye.</summary>
    public static class Preview
    {
        private static readonly double[] LandStops = { 0, 40, 150, 400, 900, 1600, 2600, 3500, 5200, 8000 };
        private static readonly int[] LandColours =
        {
            0x8FB277, 0x9DBD7C, 0xB7CB85, 0xD3D193, 0xCDB37C, 0xB08F65, 0x9C8468, 0xB9B4AE, 0xECEFF2, 0xFFFFFF
        };
        private static readonly double[] SeaStops = { 0, 30, 150, 1000, 3200 };
        private static readonly int[] SeaColours = { 0x9CCBD6, 0x74B3CB, 0x4C8FB8, 0x2B6096, 0x173B6C };

        private static void Ramp(double v, double[] stops, int[] cols, out double r, out double g, out double b)
        {
            int k = 0;
            while (k < stops.Length - 2 && v > stops[k + 1]) k++;
            double t = Field.Clamp((v - stops[k]) / (stops[k + 1] - stops[k]), 0, 1);
            int a = cols[k], c = cols[k + 1];
            r = Field.Lerp((a >> 16) & 255, (c >> 16) & 255, t);
            g = Field.Lerp((a >> 8) & 255, (c >> 8) & 255, t);
            b = Field.Lerp(a & 255, c & 255, t);
        }

        /// <summary>
        /// Renders a window of the height grid. <paramref name="height"/> holds land and sea-floor heights,
        /// <paramref name="acc"/> the drained area for rivers (may be null), <paramref name="lake"/> lake depth (may be null).
        /// </summary>
        public static void Render(string path, double[] height, double[] acc, double[] lake, int n, double cell,
                                  int x0, int z0, int size, int outSize, double exaggeration, double riverKm2)
        {
            var rgb = new byte[outSize * outSize * 3];
            double step = (double)size / outSize;
            for (int py = 0; py < outSize; py++)
            {
                for (int px = 0; px < outSize; px++)
                {
                    double gx = x0 + (px + 0.5) * step, gz = z0 + size - (py + 0.5) * step;
                    int i = (int)Field.Clamp(gx, 1, n - 2), j = (int)Field.Clamp(gz, 1, n - 2);
                    int k = j * n + i;
                    double h = height[k];
                    double dhx = (height[k + 1] - height[k - 1]) / (2 * cell) * exaggeration;
                    double dhz = (height[k + n] - height[k - n]) / (2 * cell) * exaggeration;
                    // Light from the north-west, 45 degrees up.
                    double nx = -dhx, ny = 1, nz = -dhz;
                    double nl = Math.Sqrt(nx * nx + ny * ny + nz * nz);
                    double lit = (nx * -0.5 + ny * 0.7071 + nz * 0.5) / nl;
                    double shade = Field.Clamp(0.35 + 0.95 * lit, 0.15, 1.35);
                    double r, g, b;
                    bool water = h <= 0 || (lake != null && lake[k] > 0.3);
                    if (h <= 0) { Ramp(-h, SeaStops, SeaColours, out r, out g, out b); shade = 0.9 + 0.1 * shade; }
                    else if (water) { r = 0x5F; g = 0xA3; b = 0xC7; shade = 1; }
                    else Ramp(h, LandStops, LandColours, out r, out g, out b);
                    if (!water && acc != null)
                    {
                        // Rivers: look at every grid cell this pixel covers.
                        double biggest = 0;
                        int span = Math.Max(1, (int)Math.Ceiling(step));
                        for (int dj = 0; dj < span; dj++)
                            for (int di = 0; di < span; di++)
                            {
                                int kk = Math.Min(n - 1, j + dj) * n + Math.Min(n - 1, i + di);
                                if (height[kk] > 0 && acc[kk] > biggest) biggest = acc[kk];
                            }
                        double km2 = biggest / 1e6;
                        if (km2 >= riverKm2)
                        {
                            double a = Field.Clamp(0.45 + 0.2 * Math.Log10(km2 / riverKm2), 0.45, 1.0);
                            r = Field.Lerp(r * shade, 0x2F, a); g = Field.Lerp(g * shade, 0x6F, a); b = Field.Lerp(b * shade, 0xB5, a);
                            shade = 1;
                        }
                    }
                    int o = (py * outSize + px) * 3;
                    rgb[o] = (byte)Field.Clamp(r * shade, 0, 255);
                    rgb[o + 1] = (byte)Field.Clamp(g * shade, 0, 255);
                    rgb[o + 2] = (byte)Field.Clamp(b * shade, 0, 255);
                }
            }
            Png.Save(path, rgb, outSize, outSize);
        }

        /// <summary>
        /// Paints the finished ground exactly as the game reads it, seen from straight above: a square of
        /// <paramref name="metres"/> on a side centred on (cx, cz). Water is blue, beach sand pale, the rest
        /// tinted by height and lit from the north-west.
        /// </summary>
        public static void Ground(string path, Ninefold.PlanetCore.Continent world, double cx, double cz, double metres, int outSize)
        {
            double step = metres / outSize;
            var hs = new double[outSize * outSize]; var kind = new byte[outSize * outSize]; var depth = new float[outSize * outSize]; var beach = new float[outSize * outSize]; var wet = new byte[outSize * outSize * 3];
            System.Threading.Tasks.Parallel.For(0, outSize, py =>
            {
                for (int px = 0; px < outSize; px++)
                {
                    double x = cx - metres / 2 + (px + 0.5) * step, z = cz + metres / 2 - (py + 0.5) * step;
                    var g = world.Sample(x, z);
                    int o = py * outSize + px;
                    hs[o] = g.Wet ? g.Water : g.Ground; kind[o] = g.Wet ? (byte)g.Kind : (byte)0; depth[o] = (float)g.Depth; beach[o] = (float)g.Beach;
                    if (g.DryWash && g.RiverDistance <= g.RiverHalfWidth) beach[o] = Math.Max(beach[o], 0.8f);
                    if (g.Wet && g.Kind != Ninefold.PlanetCore.WaterKind.Lava)
                    {
                        // One rule for every water: its depth over a pale bed, and what it carries; a little of the
                        // sky lies on it; then from linear light to the picture's bytes.
                        Ninefold.PlanetCore.WaterColour.Of(g.Depth, world.ToneAt(g), 0.52, 0.47, 0.36, out double lr, out double lg, out double lb);
                        wet[o * 3] = (byte)(255 * Math.Pow(lr * 0.93 + 0.07 * 0.55, 1 / 2.2)); wet[o * 3 + 1] = (byte)(255 * Math.Pow(lg * 0.93 + 0.07 * 0.68, 1 / 2.2)); wet[o * 3 + 2] = (byte)(255 * Math.Pow(lb * 0.93 + 0.07 * 0.85, 1 / 2.2));
                    }
                }
            });
            var rgb = new byte[outSize * outSize * 3];
            for (int py = 0; py < outSize; py++)
                for (int px = 0; px < outSize; px++)
                {
                    int o = py * outSize + px;
                    int xl = Math.Max(0, px - 1), xr = Math.Min(outSize - 1, px + 1), yu = Math.Max(0, py - 1), yd = Math.Min(outSize - 1, py + 1);
                    double dhx = (hs[py * outSize + xr] - hs[py * outSize + xl]) / ((xr - xl) * step);
                    double dhz = (hs[yu * outSize + px] - hs[yd * outSize + px]) / ((yd - yu) * step);
                    double nx = -dhx, ny = 1, nz = -dhz, nl = Math.Sqrt(nx * nx + ny * ny + nz * nz);
                    double lit = (nx * -0.5 + ny * 0.7071 + nz * 0.5) / nl;
                    double shade = Field.Clamp(0.30 + 1.0 * lit, 0.15, 1.35);
                    double r, g, b;
                    if (kind[o] != 0)
                    {
                        double d = depth[o];
                        if (kind[o] == 4) { r = 0xE8; g = 0x5A; b = 0x1E; }
                        else { r = wet[o * 3]; g = wet[o * 3 + 1]; b = wet[o * 3 + 2]; }
                        shade = 1;
                    }
                    else
                    {
                        Ramp(hs[o], LandStops, LandColours, out r, out g, out b);
                        double sand = beach[o];
                        r = Field.Lerp(r, 0xEA, sand); g = Field.Lerp(g, 0xDC, sand); b = Field.Lerp(b, 0xB0, sand);
                    }
                    rgb[o * 3] = (byte)Field.Clamp(r * shade, 0, 255);
                    rgb[o * 3 + 1] = (byte)Field.Clamp(g * shade, 0, 255);
                    rgb[o * 3 + 2] = (byte)Field.Clamp(b * shade, 0, 255);
                }
            Png.Save(path, rgb, outSize, outSize);
        }

        // One colour for each kind of ground cover, in the order of CoverKind.
        private static readonly int[] CoverColours =
        {
            0x6E9A4C,   // grass
            0x345F2E,   // forest
            0xB9AE6A,   // steppe
            0xD9BF8C,   // desert
            0x8C8E68,   // tundra
            0x77706A,   // rock
            0x9C958C,   // scree
            0xF5F8FC,   // snow
            0xE8DAA6,   // sand
            0xA39C8E,   // gravel
            0x6B5A44,   // mud
            0x3A3432,   // ash
        };

        /// <summary>The land coloured by what covers it (snow, rock, forest, meadow, dry grass, desert, sand, ash), lit from the north-west.</summary>
        /// <summary>Ways to draw over the next cover picture: paths dark brown, steps red, bridges and fords white.</summary>
        public static readonly System.Collections.Generic.List<Ninefold.PlanetCore.Trail> Ways = new System.Collections.Generic.List<Ninefold.PlanetCore.Trail>();

        private static void Draw(byte[] rgb, int outSize, double cx, double cz, double metres)
        {
            double step = metres / outSize; int fat = 1;
            foreach (Ninefold.PlanetCore.Trail way in Ways)
                foreach (Ninefold.PlanetCore.TrailPoint p in way.Points)
                {
                    int px = (int)((p.X - (cx - metres / 2)) / step), py = (int)(((cz + metres / 2) - p.Z) / step);
                    byte r = 0x1C, g = 0x0C, b = 0x04;
                    if (p.Kind == Ninefold.PlanetCore.TrailKind.Steps) { r = 0xD0; g = 0x20; b = 0x20; }
                    else if (p.Kind != Ninefold.PlanetCore.TrailKind.Path) { r = 0xFF; g = 0xFF; b = 0xFF; }
                    for (int dy = -fat; dy <= fat; dy++)
                        for (int dx = -fat; dx <= fat; dx++)
                        {
                            int x = px + dx, y = py + dy;
                            if (x < 0 || y < 0 || x >= outSize || y >= outSize) continue;
                            int o = (y * outSize + x) * 3; rgb[o] = r; rgb[o + 1] = g; rgb[o + 2] = b;
                        }
                }
        }

        /// <summary>The ground cover of a square of the world; with a temperature (the day's mean at sea level at Willowmere), as it looks on such a day.</summary>
        public static void CoverMap(string path, Ninefold.PlanetCore.Continent world, double cx, double cz, double metres, int outSize, double day = double.NaN, Ninefold.PlanetCore.GroundWeather weather = null)
        {
            double step = metres / outSize;
            var rgb = new byte[outSize * outSize * 3];
            System.Threading.Tasks.Parallel.For(0, outSize, py =>
            {
                for (int px = 0; px < outSize; px++)
                {
                    double x = cx - metres / 2 + (px + 0.5) * step, z = cz + metres / 2 - (py + 0.5) * step;
                    var g = world.Sample(x, z);
                    int o = (py * outSize + px) * 3;
                    double r, gr, b;
                    if (g.Wet)
                    {
                        if (g.Kind == Ninefold.PlanetCore.WaterKind.Lava) { r = 0xE8; gr = 0x5A; b = 0x1E; }
                        else
                        {
                            // One rule for every water: its depth over a pale bed, and what it carries.
                            Ninefold.PlanetCore.WaterColour.Of(g.Depth, world.ToneAt(g), 0.52, 0.47, 0.36, out double lr, out double lg, out double lb);
                            // A little of the sky lies on it; then from linear light to the picture's bytes.
                            r = 255 * Math.Pow(lr * 0.93 + 0.07 * 0.55, 1 / 2.2); gr = 255 * Math.Pow(lg * 0.93 + 0.07 * 0.68, 1 / 2.2); b = 255 * Math.Pow(lb * 0.93 + 0.07 * 0.85, 1 / 2.2);
                        }
                    }
                    else
                    {
                        Ninefold.PlanetCore.Cover c = weather != null ? world.CoverUnder(x, z, g, weather) : double.IsNaN(day) ? world.CoverAt(x, z, g) : world.CoverOn(x, z, g, day);
                        r = gr = b = 0;
                        for (int k = 0; k < Ninefold.PlanetCore.Cover.Kinds; k++)
                        {
                            double w = c[(Ninefold.PlanetCore.CoverKind)k]; int col = CoverColours[k];
                            r += w * ((col >> 16) & 255); gr += w * ((col >> 8) & 255); b += w * (col & 255);
                        }
                        // Light from the north-west, with the relief drawn a little stronger than life.
                        double nx = -g.SlopeEast * 1.6, ny = 1, nz = -g.SlopeNorth * 1.6, nl = Math.Sqrt(nx * nx + ny * ny + nz * nz);
                        double lit = (nx * -0.5 + ny * 0.7071 + nz * 0.5) / nl;
                        double shade = Field.Clamp(0.42 + 0.82 * lit, 0.25, 1.25);
                        r *= shade; gr *= shade; b *= shade;
                    }
                    rgb[o] = (byte)Field.Clamp(r, 0, 255); rgb[o + 1] = (byte)Field.Clamp(gr, 0, 255); rgb[o + 2] = (byte)Field.Clamp(b, 0, 255);
                }
            });
            Draw(rgb, outSize, cx, cz, metres);
            Png.Save(path, rgb, outSize, outSize);
        }
    }
}
