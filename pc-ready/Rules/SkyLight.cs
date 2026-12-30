using System;

namespace Ninefold.Rules.Folk
{
    public struct Rgb { public float R, G, B; public Rgb(float r, float g, float b) { R = r; G = g; B = b; } public static Rgb Mix(Rgb a, Rgb b, float t) => new Rgb(a.R + (b.R - a.R) * t, a.G + (b.G - a.G) * t, a.B + (b.B - a.B) * t); }

    public struct LightNow
    {
        /// <summary>Degrees above the horizon; azimuth from north through east.</summary>
        public float Elevation, Azimuth;
        /// <summary>1 is a clear noon.</summary>
        public float Sun;
        public Rgb SunColour, SkyTop, SkyHorizon;
        /// <summary>How soft shadows are: 0 sharp noon, 1 no shadow under cloud.</summary>
        public float Softness;
    }

    /// <summary>
    /// The realism step's first two points: a low golden sun morning and evening, and mist lying in valleys. The numbers only; the sky and the fog
    /// of the game read them once a second and glide to them. Colours follow how air takes blue out of a long slant path, so dawn needs no hand-made colours.
    /// </summary>
    public static class SkyLight
    {
        const double Deg = Math.PI / 180;

        public static void SunAt(double hour, double dayOfYear, double latitude, out float elevation, out float azimuth)
        {
            double dec = -23.44 * Deg * Math.Cos(2 * Math.PI * (dayOfYear + 10) / 365.0), lat = latitude * Deg, h = (hour - 12) * 15 * Deg;
            double s = Math.Sin(lat) * Math.Sin(dec) + Math.Cos(lat) * Math.Cos(dec) * Math.Cos(h);
            elevation = (float)(Math.Asin(Math.Max(-1, Math.Min(1, s))) / Deg);
            double az = Math.Atan2(-Math.Sin(h), Math.Tan(dec) * Math.Cos(lat) - Math.Sin(lat) * Math.Cos(h)) / Deg;
            azimuth = (float)(az < 0 ? az + 360 : az);
        }

        /// <summary>Thickness of air the light crosses, 1 straight up, about 38 at the horizon (Kasten and Young, 1989).</summary>
        public static double AirPath(double elevation)
        {
            double e = Math.Max(0, elevation);
            return 1.0 / (Math.Sin(e * Deg) + 0.50572 * Math.Pow(e + 6.07995, -1.6364));
        }

        /// <param name="cloud">0 clear to 1 overcast.</param>
        /// <param name="haze">0 mountain air to 1 dusty summer.</param>
        public static LightNow At(double hour, double dayOfYear, double latitude, float cloud, float haze)
        {
            var l = new LightNow(); SunAt(hour, dayOfYear, latitude, out l.Elevation, out l.Azimuth);
            double m = AirPath(l.Elevation), low = 0.35;                       // 0.35: eyes and camera adapt, so the horizon is golden, not blood red
            double k = Math.Pow(m, 1 - low), dust = 0.04 + 0.16 * Clamp(haze);
            double r = Math.Exp(-(0.040 + dust * 0.75) * k), g = Math.Exp(-(0.095 + dust * 0.95) * k), b = Math.Exp(-(0.225 + dust * 1.25) * k), top = Math.Max(r, Math.Max(g, b));
            l.SunColour = new Rgb((float)(r / top), (float)(g / top), (float)(b / top));
            double noon = Math.Exp(-(0.095 + dust * 0.95));
            float up = Smooth(-0.8f, 4f, l.Elevation);
            l.Sun = (float)(g / noon) * up * (1f - 0.88f * Clamp(cloud));
            l.Softness = Clamp(0.12f + 0.88f * cloud);
            float day = Smooth(-9f, 12f, l.Elevation), gold = Smooth(-7f, 1f, l.Elevation) * (1f - Smooth(4f, 16f, l.Elevation)) * (1f - 0.85f * Clamp(cloud));
            var grey = new Rgb(0.62f, 0.66f, 0.70f);
            l.SkyTop = Rgb.Mix(Rgb.Mix(new Rgb(0.010f, 0.014f, 0.035f), new Rgb(0.17f, 0.34f, 0.66f), day), Scale(grey, 0.8f * day), 0.8f * Clamp(cloud));
            l.SkyHorizon = Rgb.Mix(Rgb.Mix(Rgb.Mix(new Rgb(0.020f, 0.026f, 0.050f), new Rgb(0.62f, 0.74f, 0.86f), day), new Rgb(1.0f, 0.58f, 0.30f), 0.75f * gold), Scale(grey, 0.05f + 0.95f * day), 0.75f * Clamp(cloud));
            return l;
        }

        /// <summary>
        /// Mist thickness, 0 to 1, for a valley floor: born on clear still nights when the ground cools below the dew point, deepest at sunrise,
        /// gone two to three hours later, never in wind. Autumn is its season.
        /// </summary>
        /// <param name="hoursSinceSunrise">Negative before sunrise.</param>
        /// <param name="nightDrop">How many degrees it cooled since the afternoon.</param>
        /// <param name="humidity">0 to 1 in the evening.</param>
        public static float ValleyMist(float hoursSinceSunrise, float nightDrop, float humidity, float windMs, float nightCloud, bool rainedYesterday)
        {
            float wet = Clamp((humidity - 0.45f) / 0.4f) + (rainedYesterday ? 0.25f : 0f);
            float cool = Clamp(nightDrop / 11f) * (1f - 0.7f * Clamp(nightCloud));
            float still = 1f - Smooth(1.2f, 4.5f, windMs);
            float when = hoursSinceSunrise < 0f ? Smooth(-6f, -0.5f, hoursSinceSunrise) : 1f - Smooth(0.7f, 3f, hoursSinceSunrise);
            return Clamp(wet) * cool * still * when;
        }

        /// <summary>How thick the mist is at a height: a flat lake of it on the valley floor, thinning over its top. Per metre of view.</summary>
        /// <param name="aboveFloor">Metres above the lowest ground within about 600 m.</param>
        /// <param name="depth">Relief there: a plain (under 8 m) holds only a thin veil, a deep valley a lake.</param>
        public static float MistDensity(float aboveFloor, float depth, float mist)
        {
            if (mist <= 0f) return 0f;
            float top = 2f + Math.Min(45f, depth * 0.35f) * mist;
            float inside = aboveFloor <= top ? 1f : (float)Math.Exp(-(aboveFloor - top) / (2f + top * 0.25f));
            return 0.022f * mist * (0.25f + 0.75f * Smooth(4f, 40f, depth)) * inside;
        }

        public static float Smooth(float a, float b, float v) { float t = Clamp((v - a) / (b - a)); return t * t * (3f - 2f * t); }
        static float Clamp(float v) => v < 0f ? 0f : v > 1f ? 1f : v;
        static Rgb Scale(Rgb c, float s) => new Rgb(c.R * s, c.G * s, c.B * s);
    }
}
