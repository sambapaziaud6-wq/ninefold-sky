using System;

namespace Ninefold.PlanetCore
{
    public enum Stratum { Topsoil, Subsoil, WeatheredRock, Bedrock, Mantle, OuterCore, InnerCore }
    public enum SeaZone { Surface, Sunlit, Twilight, Midnight, Abyss, Trench }
    public enum SlopeBand { Walk, Scramble, Climb, SkilledClimb, ToolsOrQi, Overhang }
    public enum FallResult { Fine, Hurt, Crippled, Dead }

    /// <summary>The planet's physical rules as plain numbers (spec 01, game-mountains, game-geography).</summary>
    public static class PlanetRules
    {
        public const double SurfaceGravity = 9.81;
        public const double SpaceStarts = 100_000.0;
        public const double CrustBase = 20_000.0;
        public const double MantleBase = 780_000.0;
        public const double OuterCoreBase = 1_407_000.0;

        // ---- gravity, horizon, air ----

        /// <summary>Gravity at a height above (or depth below, negative) sea level. A solid ball pulls less the deeper you go.</summary>
        public static double Gravity(double altitude)
        {
            double r = Geo.Radius + altitude;
            if (r <= 0) return 0;
            if (altitude >= 0) { double k = Geo.Radius / r; return SurfaceGravity * k * k; }
            return SurfaceGravity * r / Geo.Radius;
        }

        /// <summary>Distance to the horizon for an eye this high above smooth ground.</summary>
        public static double Horizon(double eyeHeight) =>
            eyeHeight <= 0 ? 0 : Math.Sqrt(2.0 * Geo.Radius * eyeHeight + eyeHeight * eyeHeight);

        /// <summary>How much of a far thing's base is hidden below the horizon, in metres.</summary>
        public static double HiddenBelowHorizon(double eyeHeight, double distance)
        {
            double h = Horizon(eyeHeight);
            if (distance <= h) return 0;
            double beyond = (distance - h) / Geo.Radius;
            return Geo.Radius / Math.Cos(Math.Min(beyond, 1.5)) - Geo.Radius;
        }

        /// <summary>Air pressure as a share of sea level. Thin above the high peaks, gone at the edge of space.</summary>
        public static double Air(double altitude)
        {
            if (altitude >= SpaceStarts) return 0;
            if (altitude <= 0) return 1;
            double a = Math.Exp(-altitude / 8500.0);
            double fade = 1.0 - Smooth((altitude - 60_000.0) / 40_000.0);
            return a * fade;
        }

        /// <summary>Air temperature change with height: 6.5 °C colder per 1,000 m, levelling off above 11 km.</summary>
        public static double AltitudeCooling(double altitude) => -6.5 * Math.Min(Math.Max(altitude, 0), 11_000.0) / 1000.0;

        /// <summary>Where trees stop and where snow never melts, at Willowmere's latitude (metres above the sea).</summary>
        public const double TreeLine = 2600.0;
        public const double SnowLine = 3500.0;

        /// <summary>Degrees lost for each metre climbed.</summary>
        public const double CoolingPerMetre = 0.0065;

        /// <summary>
        /// Mean temperature of the year at sea level at Willowmere's latitude. The village, 60 to 80 m up, has
        /// about 10.5: the game's own weather (about 20 in high summer, about 1 in deep winter).
        /// </summary>
        public const double HomeSeaLevelMean = 11.0;

        /// <summary>
        /// Today's snow line: the altitude above which fallen snow lies today, from today's mean temperature
        /// at sea level (take the village's temperature and add 0.0065 for each metre the village stands above
        /// the sea). Snow lies where the day's mean is below about half a degree. In a hard frost the answer is
        /// 0: snow down to the shore. Permanent snow (the cover's Snow) is a different, fixed line.
        /// </summary>
        public static double SnowLineToday(double seaLevelMeanToday) => Math.Max(0.0, (seaLevelMeanToday - 0.5) / CoolingPerMetre);

        // ---- under the ground ----

        /// <summary>Which layer you are in, by depth below the original ground surface.</summary>
        public static Stratum StratumAt(double depth, double crustThickness = CrustBase)
        {
            if (depth < 0.5) return Stratum.Topsoil;
            if (depth < 4.0) return Stratum.Subsoil;
            if (depth < 15.0) return Stratum.WeatheredRock;
            if (depth < crustThickness) return Stratum.Bedrock;
            if (depth < MantleBase) return Stratum.Mantle;
            if (depth < OuterCoreBase) return Stratum.OuterCore;
            return Stratum.InnerCore;
        }

        /// <summary>The crust is thicker under great mountains: 20 km normally, up to 40 km.</summary>
        public static double CrustThickness(double surfaceAltitude) =>
            CrustBase + 20_000.0 * Clamp01((surfaceAltitude - 1500.0) / 4500.0);

        private static readonly double[] GeoDepth = { 0, 4_000, 20_000, 780_000, 1_407_000, 1_737_000 };
        private static readonly double[] GeoRise = { 0, 120, 635, 1_685, 2_385, 2_585 };

        /// <summary>Rock temperature in °C at a depth, given the temperature at the surface above it.</summary>
        public static double RockTemperature(double depth, double surfaceTemperature)
        {
            if (depth <= 0) return surfaceTemperature;
            for (int i = 1; i < GeoDepth.Length; i++)
                if (depth <= GeoDepth[i])
                {
                    double t = (depth - GeoDepth[i - 1]) / (GeoDepth[i] - GeoDepth[i - 1]);
                    return surfaceTemperature + GeoRise[i - 1] + t * (GeoRise[i] - GeoRise[i - 1]);
                }
            return surfaceTemperature + GeoRise[GeoRise.Length - 1];
        }

        // ---- the sea ----

        public static SeaZone ZoneAt(double depth)
        {
            if (depth <= 0) return SeaZone.Surface;
            if (depth <= 200) return SeaZone.Sunlit;
            if (depth <= 1000) return SeaZone.Twilight;
            if (depth <= 2500) return SeaZone.Midnight;
            if (depth <= 4000) return SeaZone.Abyss;
            return SeaZone.Trench;
        }

        /// <summary>Pressure in atmospheres: one more for every 10 m of water.</summary>
        public static double WaterPressure(double depth) => 1.0 + Math.Max(0, depth) / 10.0;

        /// <summary>How far you can see under water without a light: 40 m at the surface, 15 m at 200 m, 5 m from 1,000 m.</summary>
        public static double UnderwaterSight(double depth)
        {
            if (depth <= 0) return 40;
            if (depth <= 200) return 40 + (15 - 40) * depth / 200.0;
            if (depth <= 1000) return 15 + (5 - 15) * (depth - 200) / 800.0;
            return 5;
        }

        /// <summary>Daylight left at a depth, 1 at the surface to 0 in the dark.</summary>
        public static double UnderwaterLight(double depth)
        {
            if (depth <= 0) return 1;
            if (depth >= 1000) return 0;
            return depth <= 200 ? 1.0 - 0.9 * depth / 200.0 : 0.1 * (1.0 - (depth - 200) / 800.0);
        }

        /// <summary>Water temperature in a temperate sea: warm on top, the thermocline, then near freezing.</summary>
        public static double SeaTemperature(double depth, double surfaceTemperature = 18.0)
        {
            if (depth <= 0) return surfaceTemperature;
            if (depth <= 200) return surfaceTemperature + (10 - surfaceTemperature) * depth / 200.0;
            if (depth <= 1000) return 10 + (4 - 10) * (depth - 200) / 800.0;
            if (depth <= 2500) return 4 + (2.5 - 4) * (depth - 1000) / 1500.0;
            if (depth <= 4000) return 2.5 + (1.5 - 2.5) * (depth - 2500) / 1500.0;
            return 1.5;
        }

        /// <summary>Deepest water a character of this level can bear.</summary>
        public static double SafeDepth(int level)
        {
            if (level >= 90) return double.PositiveInfinity;
            if (level >= 70) return 4000;
            if (level >= 50) return 1000;
            if (level >= 30) return 200;
            if (level >= 20) return 100;
            if (level >= 10) return 40;
            return 10;
        }

        /// <summary>Seconds of breath under water. Infinite once the body no longer needs air.</summary>
        public static double BreathSeconds(int level)
        {
            if (level >= 90) return double.PositiveInfinity;
            if (level >= 70) return 3600;
            if (level >= 50) return 1200;
            if (level >= 30) return 360;
            if (level >= 20) return 180;
            if (level >= 10) return 90;
            return 45;
        }

        /// <summary>Share of maximum health lost per second to pressure: 2% for each 10% past the safe depth.</summary>
        public static double CrushPerSecond(double depth, int level)
        {
            double safe = SafeDepth(level);
            if (depth <= safe) return 0;
            return 0.02 * ((depth - safe) / safe) / 0.10;
        }

        public const double AirDensity = 1.29, FreshWater = 997.0, SeaWater = 1027.0, BodyDensity = 985.0;

        /// <summary>Upward acceleration on something fully under water (negative: it sinks).</summary>
        public static double BuoyantAcceleration(double fluidDensity, double objectDensity, double gravity = SurfaceGravity) =>
            (fluidDensity / objectDensity - 1.0) * gravity;

        /// <summary>Share of a floating thing that sits under the surface (1 or more: it sinks).</summary>
        public static double SubmergedShare(double fluidDensity, double objectDensity) => objectDensity / fluidDensity;

        /// <summary>Density of a body carrying gear: armour and ore pull you under.</summary>
        public static double LoadedDensity(double bodyMass, double gearMass, double gearDensity = 7800.0)
        {
            double volume = bodyMass / BodyDensity + gearMass / gearDensity;
            return (bodyMass + gearMass) / volume;
        }

        /// <summary>Sea level change from the tide, ±0.6 m on a 12.4 game-hour cycle.</summary>
        public static double Tide(double gameHours) => 0.6 * Math.Sin(2.0 * Math.PI * gameHours / 12.4);

        // ---- rivers ----

        /// <summary>River width in metres from the land that drains into it, in km².</summary>
        public static double RiverWidth(double upstreamKm2) => Math.Min(300.0, 1.5 + 1.1 * Math.Sqrt(Math.Max(0, upstreamKm2)));
        public static double RiverDepth(double upstreamKm2) => Math.Min(12.0, 0.25 + 0.13 * Math.Sqrt(Math.Max(0, upstreamKm2)));

        /// <summary>Current speed from the slope of the bed (rise over run): slow on plains, white water in the mountains.</summary>
        public static double RiverSpeed(double slope)
        {
            double s = Math.Max(0, slope);
            if (s < 0.002) return 0.3 + 0.5 * s / 0.002;
            if (s < 0.02) return 0.8 + 1.2 * (s - 0.002) / 0.018;
            return Math.Min(4.0, 2.0 + 2.0 * (s - 0.02) / 0.08);
        }

        public const double FordDepth = 0.8, BridgeMaxWidth = 40.0;
        /// <summary>A waterfall wherever the bed drops more than 4 m in 10 m.</summary>
        public static bool IsWaterfall(double dropMetres, double overMetres) => overMetres > 0 && dropMetres / overMetres > 0.4 && dropMetres > 4.0;

        // ---- slopes and falls ----

        public static SlopeBand BandFor(double slopeDegrees)
        {
            if (slopeDegrees < 30) return SlopeBand.Walk;
            if (slopeDegrees < 45) return SlopeBand.Scramble;
            if (slopeDegrees < 60) return SlopeBand.Climb;
            if (slopeDegrees < 75) return SlopeBand.SkilledClimb;
            if (slopeDegrees <= 90) return SlopeBand.ToolsOrQi;
            return SlopeBand.Overhang;
        }

        /// <summary>
        /// What a fall does: 5 to 10 m hurts, 10 to 30 m cripples, more kills. Each realm above the first
        /// lets the body take a 60% longer drop, so the strong shrug off what kills a mortal.
        /// </summary>
        public static FallResult Fall(double metresFallen, int realm = 0)
        {
            double tough = Math.Pow(1.6, Math.Max(0, realm));
            if (metresFallen < 5 * tough) return FallResult.Fine;
            if (metresFallen < 10 * tough) return FallResult.Hurt;
            if (metresFallen < 30 * tough) return FallResult.Crippled;
            return FallResult.Dead;
        }

        /// <summary>Share of maximum health lost on landing, 0 to 1, rising smoothly through the bands above.</summary>
        public static double FallDamage(double metresFallen, int realm = 0)
        {
            double m = metresFallen / Math.Pow(1.6, Math.Max(0, realm));
            if (m < 5) return 0;
            if (m < 10) return 0.10 + 0.25 * (m - 5) / 5;
            if (m < 30) return 0.35 + 0.60 * (m - 10) / 20;
            return 1;
        }

        public static double Clamp01(double t) => t < 0 ? 0 : t > 1 ? 1 : t;
        public static double Smooth(double t) { t = Clamp01(t); return t * t * (3 - 2 * t); }
        public static double Lerp(double a, double b, double t) => a + (b - a) * t;
    }
}
