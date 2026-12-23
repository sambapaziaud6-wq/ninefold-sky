using System;

namespace Ninefold.PlanetCore
{
    public enum CoverKind : byte { Grass, Forest, Steppe, Desert, Tundra, Rock, Scree, Snow, Sand, Gravel, Mud, Ash }

    /// <summary>
    /// What covers the ground at a place, as shares that add up to 1. Painters blend their own textures by
    /// these shares; the far view can colour by them, so near and far agree.
    /// </summary>
    public struct Cover
    {
        /// <summary>Meadow and pasture of the well-watered lowlands and hills.</summary>
        public float Grass;
        /// <summary>Forest floor: leaf litter, moss and roots. Trees belong where this is high.</summary>
        public float Forest;
        /// <summary>Thin dry grass of the half-dry lands.</summary>
        public float Steppe;
        /// <summary>Bare dry earth and sand of the lands with almost no rain.</summary>
        public float Desert;
        /// <summary>Low turf, moss and lichen above the trees and in the cold north.</summary>
        public float Tundra;
        /// <summary>Bare rock: cliffs and steep faces.</summary>
        public float Rock;
        /// <summary>Loose stones on steep ground below the rock.</summary>
        public float Scree;
        /// <summary>Snow and ice that never melt.</summary>
        public float Snow;
        /// <summary>Beach and dune sand, and the sandy sea bed near the shore.</summary>
        public float Sand;
        /// <summary>River beds and bars: gravel and cobbles.</summary>
        public float Gravel;
        /// <summary>Silt and mud: lake beds, slow river beds, the deeper sea bed.</summary>
        public float Mud;
        /// <summary>Volcanic ash, cinder and dark lava rock.</summary>
        public float Ash;

        public const int Kinds = 12;

        public float this[CoverKind kind]
        {
            get
            {
                switch (kind)
                {
                    case CoverKind.Grass: return Grass; case CoverKind.Forest: return Forest; case CoverKind.Steppe: return Steppe;
                    case CoverKind.Desert: return Desert; case CoverKind.Tundra: return Tundra; case CoverKind.Rock: return Rock;
                    case CoverKind.Scree: return Scree; case CoverKind.Snow: return Snow; case CoverKind.Sand: return Sand;
                    case CoverKind.Gravel: return Gravel; case CoverKind.Mud: return Mud; default: return Ash;
                }
            }
        }

        /// <summary>The kind with the largest share.</summary>
        public CoverKind Main
        {
            get
            {
                CoverKind best = CoverKind.Grass; float most = Grass;
                for (int k = 1; k < Kinds; k++) { float v = this[(CoverKind)k]; if (v > most) { most = v; best = (CoverKind)k; } }
                return best;
            }
        }

        public float Sum => Grass + Forest + Steppe + Desert + Tundra + Rock + Scree + Snow + Sand + Gravel + Mud + Ash;

        /// <summary>
        /// The same ground on a day when snow lies on it: <paramref name="lying"/> (0..1, from
        /// <see cref="Continent.LyingSnow"/>) of every kind turns white, but of forest only the share
        /// <paramref name="inWoods"/>: about a third for land seen from far, where the trees hide the ground and
        /// stand dark above the snow; about three quarters for the forest floor itself, where the trees are drawn
        /// standing on it. Snow that is always there stays.
        /// </summary>
        public Cover UnderSnow(double lying, double inWoods = 0.35)
        {
            if (lying <= 0) return this;
            float f = (float)Math.Min(1.0, lying), woods = (float)inWoods * f;
            Cover c = this;
            float white = (Grass + Steppe + Desert + Tundra + Rock + Scree + Sand + Gravel + Mud + Ash) * f + Forest * woods;
            c.Grass *= 1 - f; c.Steppe *= 1 - f; c.Desert *= 1 - f; c.Tundra *= 1 - f; c.Rock *= 1 - f; c.Scree *= 1 - f;
            c.Sand *= 1 - f; c.Gravel *= 1 - f; c.Mud *= 1 - f; c.Ash *= 1 - f; c.Forest *= 1 - woods;
            c.Snow += white;
            return c.Whole();
        }

        /// <summary>The same cover with rounding tidied away: no share below zero, and all of them adding up to 1.</summary>
        internal Cover Whole()
        {
            Cover c = this;
            if (c.Grass < 0) c.Grass = 0; if (c.Forest < 0) c.Forest = 0; if (c.Steppe < 0) c.Steppe = 0; if (c.Desert < 0) c.Desert = 0;
            if (c.Tundra < 0) c.Tundra = 0; if (c.Rock < 0) c.Rock = 0; if (c.Scree < 0) c.Scree = 0; if (c.Snow < 0) c.Snow = 0;
            if (c.Sand < 0) c.Sand = 0; if (c.Gravel < 0) c.Gravel = 0; if (c.Mud < 0) c.Mud = 0; if (c.Ash < 0) c.Ash = 0;
            float sum = c.Sum;
            if (sum <= 0) { c.Rock = 1; return c; }
            float k = 1f / sum;
            c.Grass *= k; c.Forest *= k; c.Steppe *= k; c.Desert *= k; c.Tundra *= k; c.Rock *= k;
            c.Scree *= k; c.Snow *= k; c.Sand *= k; c.Gravel *= k; c.Mud *= k; c.Ash *= k;
            return c;
        }
    }

    public sealed partial class Continent
    {
        /// <summary>Yearly rain at a place, relative to the continent's average (1 when no climate map is loaded).</summary>
        public double RainAt(double x, double z)
        {
            if (Climate == null) return 1.0;
            ToBaked(x, z, out double u, out double v);
            return Climate.RainAt(u, v);
        }

        /// <summary>
        /// Mean temperature of the year at sea level, in degrees: 11 at Willowmere, a twentieth of a degree
        /// warmer for every kilometre south and colder for every kilometre north (the warm south and the
        /// frozen north of one continent on a small world).
        /// </summary>
        public static double SeaLevelTemperature(double z) => PlanetRules.HomeSeaLevelMean - 0.05 * (z / 1000.0);

        /// <summary>Mean temperature of the year at a place and altitude.</summary>
        public static double Temperature(double z, double altitude) => SeaLevelTemperature(z) + PlanetRules.AltitudeCooling(altitude);

        /// <summary>The altitude above which snow never melts at this latitude: 3,500 m at Willowmere, lower in the north.</summary>
        public static double SnowLine(double z) => Math.Max(0.0, PlanetRules.SnowLine + (SeaLevelTemperature(z) - PlanetRules.HomeSeaLevelMean) / PlanetRules.CoolingPerMetre);

        /// <summary>The altitude above which no trees grow at this latitude: 2,600 m at Willowmere.</summary>
        public static double TreeLine(double z) => Math.Max(0.0, PlanetRules.TreeLine + (SeaLevelTemperature(z) - PlanetRules.HomeSeaLevelMean) / PlanetRules.CoolingPerMetre);

        private static double Degrees(double slope) => Math.Atan(slope) * (180.0 / Math.PI);

        /// <summary>
        /// How much of the ground lies under snow on a day (0..1), for the look of the land in its season.
        /// Pass the mean temperature at sea level at Willowmere (average it over a week or so, or the snow comes
        /// and goes by the day). Snow that stays needs real cold: none where the day's mean is above about half a
        /// degree of frost, all white below four degrees of frost (as in the Alps, where the valleys at 500 m are
        /// bare or patchy most of the winter and the cover holds from about 1,000 m). So in a midwinter the
        /// far north is white to the shore, the middle lands are white from the hills up, and the far south has
        /// snow only on its high mountains. And it does not hold on steep rock: nothing above 55 degrees, all of it
        /// below 38. In a hard frost it lies down to the shore; in summer only the high tops keep any.
        /// </summary>
        public static double LyingSnow(double z, double altitude, double slopeDegrees, double homeSeaLevelMeanToday, double sunward = 0.0)
        {
            // A slope that faces the sun is up to a degree and a half warmer than level ground, one that faces
            // away as much colder (sunward: 1 facing south, -1 facing north, 0 level; see Sunward).
            double t = homeSeaLevelMeanToday - 0.05 * (z / 1000.0) + PlanetRules.AltitudeCooling(altitude) + 1.5 * sunward;
            double cold = 1.0 - Smooth(-4.0, -0.5, t);
            return cold <= 0 ? 0.0 : cold * (1.0 - Smooth(38.0, 55.0, slopeDegrees));
        }

        /// <summary>
        /// How much a slope faces the midday sun, which stands in the south: 1 for a steep south face, -1 for a
        /// steep north face, 0 on level ground (slopes are rise over run towards the east and the north).
        /// </summary>
        public static double Sunward(double slopeEast, double slopeNorth)
        {
            double steep = Math.Sqrt(slopeEast * slopeEast + slopeNorth * slopeNorth);
            return steep < 1e-6 ? 0.0 : slopeNorth / steep * Smooth(4.0, 22.0, Degrees(steep));
        }

        /// <summary>
        /// How tall trees grow at a height, as a share of their full size: 1 in the forest below, shrinking over
        /// the last 400 m to about a third at the tree line, where they are stunted and wind-bent.
        /// </summary>
        public static double TreeStature(double z, double altitude) => 1.0 - 0.65 * Smooth(TreeLine(z) - 400.0, TreeLine(z), altitude);

        /// <summary>
        /// The share of needle trees (fir, spruce, pine) among the trees at a height and latitude: broadleaf
        /// woods in the warm lowlands, mixed forest above, needle trees alone for the last 600 m below the tree
        /// line and everywhere in the cold north.
        /// </summary>
        public static double ConiferShare(double z, double altitude) => Smooth(TreeLine(z) - 1500.0, TreeLine(z) - 600.0, altitude);

        /// <summary>
        /// What the ground shows on a day of the year: <see cref="CoverAt"/> with the day's snow laid over it
        /// (see <see cref="LyingSnow"/>). The valley, the land near you and the land far away should all be
        /// painted from this one call, so that they agree; pass <paramref name="inWoods"/> 0.75 where the trees
        /// are drawn on the ground and leave it at 0.35 for land seen from far (see <see cref="Cover.UnderSnow"/>).
        /// Where trees and grass GROW is still asked of <see cref="CoverAt"/>: a forest stays a forest in winter.
        /// Water takes no snow. The steepness that sheds the snow is
        /// that of the ground just there (SlopeEast, SlopeNorth), so a ledge on a rock face is white.
        /// </summary>
        public Cover CoverOn(double x, double z, GroundSample g, double homeSeaLevelMeanToday, double inWoods = 0.35)
        {
            Cover c = CoverAt(x, z, g);
            if (g.Wet) return c;
            double fine = Math.Sqrt(g.SlopeEast * g.SlopeEast + g.SlopeNorth * g.SlopeNorth);
            return c.UnderSnow(LyingSnow(z, g.Ground, Degrees(fine), homeSeaLevelMeanToday, Sunward(g.SlopeEast, g.SlopeNorth)), inWoods);
        }

        /// <summary>
        /// What covers the ground at a place: pass the place and what <see cref="Sample"/> said about it.
        /// Decided by altitude and latitude (snow line, tree line), by how steep the land is (rock and scree),
        /// by the rain it gets (forest, meadow, dry grass, desert), by the shade of north faces, and by water:
        /// beach sand, river gravel, lake and sea beds. Volcanoes are ash and cinder. Safe from any thread.
        /// </summary>
        public Cover CoverAt(double x, double z, GroundSample g)
        {
            var c = new Cover();
            double altitude = g.Ground, slope = Degrees(g.BroadSlope);
            var p = new Vec3d(x, 0, z);
            ToBaked(x, z, out double u, out double v);
            double ash = Climate != null ? Climate.AshAt(u, v) : 0.0;

            // ---- under water: the bed ----
            if (g.Wet)
            {
                double rocky = Smooth(30, 42, slope);
                if (g.Kind == WaterKind.Lava) { c.Ash = 1; return c; }
                if (g.Kind == WaterKind.River)
                {
                    // Fast water keeps its bed clean gravel; slow water lets silt settle.
                    double swift = Smooth(0.35, 1.1, g.Speed);
                    c.Rock = (float)(rocky * swift);
                    c.Gravel = (float)((1 - c.Rock) * (0.25 + 0.75 * swift));
                    c.Mud = 1 - c.Rock - c.Gravel;
                    return c.Whole();
                }
                double depth = g.Depth;
                if (g.Kind == WaterKind.Lake)
                {
                    double edge = 1 - Smooth(0.3, 2.0, depth);                 // a strip of sand and stones at the shore
                    c.Rock = (float)rocky;
                    c.Gravel = (float)((1 - rocky) * edge * 0.6);
                    c.Sand = (float)((1 - rocky) * edge * 0.4);
                    c.Mud = 1 - c.Rock - c.Gravel - c.Sand;
                    return c.Whole();
                }
                // The sea: sand near the shore and where waves reach, mud in the quiet deep.
                double deep = Smooth(12, 45, depth);
                c.Rock = (float)rocky;
                c.Ash = (float)((1 - rocky) * ash);
                c.Mud = (float)((1 - rocky) * (1 - ash) * deep);
                c.Sand = 1 - c.Rock - c.Ash - c.Mud;
                return c.Whole();
            }

            // ---- the climate here ----
            double rain = Climate != null ? Climate.RainAt(u, v) : 1.0;
            double wobble = Noise.Fbm(p, 700.0, 3, 0.5, Seed + 81);                              // keeps the lines from following a contour
            // North faces lie in shade and hold snow lower; south faces lose it higher up.
            double shade = g.BroadSlope > 1e-6 ? -g.SlopeNorth / g.BroadSlope * Smooth(4, 22, slope) : 0.0;
            // A wet land keeps its snow lower (more falls than a summer can melt), a dry one only higher up.
            double snowLine = SnowLine(z) + 140.0 * wobble - 220.0 * shade + Math.Max(-250.0, Math.Min(400.0, 500.0 * (0.7 - rain)));
            double treeLine = TreeLine(z) + 110.0 * wobble - 120.0 * shade;

            double left = 1.0;
            // Snow that never melts lies on ground gentle enough to hold it. From about forty degrees it slides
            // off in more and more places, and a face steeper than the mid fifties is dark rock with snow only
            // in its cracks: that is what gives a great peak its ribs and walls.
            double rough = 4.0 * Noise.Fbm(p, 90.0, 2, 0.5, Seed + 85);
            double snow = Smooth(snowLine - 90.0, snowLine + 130.0, altitude) * (1 - Smooth(40, 56, slope + rough));
            c.Snow = (float)snow; left -= snow;

            // Rock and scree: steep ground is bare, and up high the frost bares gentler ground too.
            double high = Smooth(treeLine - 250.0, treeLine + 350.0, altitude);
            double rockFrom = 43.0 - 12.0 * high;                                             // forest soil clings to steeper ground than frost-shattered heights do
            double rock = Smooth(rockFrom, rockFrom + 11.0, slope + rough);
            double scree = Smooth(rockFrom - 10.0, rockFrom - 2.0, slope + rough) * (1 - rock) * (0.10 + 0.90 * high);
            c.Rock = (float)(left * rock); left -= c.Rock;
            c.Scree = (float)(left * scree); left -= c.Scree;

            // Volcanoes: ash and cinder over everything that is not bare rock or snow.
            c.Ash = (float)(left * ash); left -= c.Ash;

            // Wave-built sand.
            c.Sand = (float)(left * g.Beach); left -= c.Sand;

            // The dry part of a river's bed and its bars: gravel (sand and gravel in a desert wash).
            if (g.Reach >= 0 && g.RiverHalfWidth > 0)
            {
                double bed = 1 - Smooth(g.RiverHalfWidth, g.RiverHalfWidth + 2.5, g.RiverDistance);
                if (bed > 0)
                {
                    double stones = left * bed * (g.DryWash ? 0.55 : 0.85);
                    c.Gravel = (float)stones; left -= stones;
                    if (g.DryWash) { double sand = left * bed; c.Sand += (float)sand; left -= sand; }
                }
            }

            // ---- what grows on the rest ----
            double cold = Smooth(treeLine - 120.0, treeLine + 120.0, altitude);             // above the trees
            // The lands whose streams run dry (under about a quarter of the average rain) are desert; a belt
            // of dry grass lies between them and the green country.
            // What counts is the rain the sun leaves behind: the same rain keeps a cool land green and
            // leaves a hot one parched (3% more or less for every degree away from Willowmere's own).
            double damp = rain * Math.Min(1.6, Math.Max(0.6, 1.0 + 0.03 * (PlanetRules.HomeSeaLevelMean - Temperature(z, Math.Max(0.0, altitude)))));
            // Running water feeds a green strip along its banks, even across dry country.
            if (g.Reach >= 0 && !g.DryWash && g.RiverHalfWidth > 0)
            {
                double strip = Math.Min(160.0, 25.0 + 5.0 * g.RiverHalfWidth);
                damp += 0.55 * (1 - Smooth(0.2 * strip, strip, g.RiverDistance - g.RiverHalfWidth));
            }
            double desert = 1 - Smooth(0.22, 0.36, damp);
            double steppe = (1 - desert) * (1 - Smooth(0.34, 0.56, damp));
            double moist = 1 - desert - steppe;
            // Woods and meadows in a mosaic; more woods where it is damper, none on ground too steep for soil.
            // Mountain sides stand in cloud and are left alone by the plough: above the valleys the woods close
            // into a forest belt that reaches up to the timberline.
            double patch = Noise.Fbm(p, 1100.0, 3, 0.5, Seed + 83) + 0.40 * (damp - 0.9) + 0.45 * Smooth(350.0, 1000.0, altitude);
            double woods = Smooth(0.42, 0.85, damp) * Smooth(-0.30, 0.15, patch) * (1 - Smooth(36, 47, slope));

            // Towards the tree line the forest breaks up: over its last 350 m of height it opens into clumps of
            // trees among meadow and dwarf shrub, before the last trees stand alone.
            double open = Smooth(treeLine - 350.0, treeLine - 30.0, altitude);
            if (open > 0) woods *= 1 - open * Smooth(-0.25, 0.30, Noise.Fbm(p, 180.0, 2, 0.5, Seed + 87));

            // Dunes carry tough grass between the bare sand, never trees: the sand moves and holds no water.
            if (g.Dune > 0) woods *= 1 - g.Dune;

            double low = left * (1 - cold), up = left * cold;
            c.Desert = (float)(low * desert + up * desert * 0.7);
            c.Steppe = (float)(low * steppe);
            c.Forest = (float)(low * moist * woods);
            c.Grass = (float)(low * moist * (1 - woods));
            c.Tundra = (float)(up * (1 - desert * 0.7));
            return c.Whole();
        }
    }
}
