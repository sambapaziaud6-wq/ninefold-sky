using System;
using System.IO;

namespace Ninefold.PlanetCore
{
    /// <summary>What lies on the ground at a place because of the weather so far.</summary>
    public struct GroundState
    {
        /// <summary>Water held in the snow, millimetres (10 mm is about 10 cm of fresh snow, 3 cm of old).</summary>
        public double SnowWater;
        /// <summary>Depth of the snow, metres.</summary>
        public double SnowDepth;
        /// <summary>Rain and melt water standing on open soil and grass, millimetres. Sinks in within hours.</summary>
        public double Standing;
        /// <summary>The same on tight ground (mud, trodden paths, hollows in rock), which holds it for days.</summary>
        public double StandingTight;
        /// <summary>How damp the top of the soil is, 0 dry to 1 soaked: dark wet earth, mud on the paths.</summary>
        public double Damp;
        /// <summary>The air's temperature here now, degrees.</summary>
        public double Temperature;
        /// <summary>True when standing water here is ice.</summary>
        public bool Frozen => Temperature <= -0.5;
    }

    /// <summary>
    /// Snow that falls and piles up, and rain that stands in puddles, grown hour by hour from the weather.
    ///
    /// Snow does not appear: it falls where the air is at or below freezing (rain above two degrees, sleet
    /// between), about a centimetre of depth for every millimetre of water, settles and grows denser over days,
    /// and melts by the warmth above freezing (the degree-day rule of snow hydrology: 3.5 to 6 mm of water a day
    /// for each degree, more under a clear sky). Rain and melt water stand on the ground, sink in and dry up.
    ///
    /// One storm is different things in different places: rain in the valley, snow on the hill above it. So the
    /// state is not kept per place but per climate: for every degree that a place is warmer or colder than sea
    /// level at Willowmere (<see cref="Warmth"/>: height, latitude, sunny or shady slope) and for three amounts
    /// of rain. Any place reads its own state from that (<see cref="At"/>). Stepping the whole world is a few
    /// hundred numbers, so a month away from the game is caught up in a blink (<see cref="Step"/> in a loop).
    /// Engine-free; not safe to step from two threads at once, safe to read from any thread between steps.
    /// </summary>
    public sealed class GroundWeather
    {
        /// <summary>The warmest and coldest places kept, in degrees against sea level at Willowmere.</summary>
        public const double Warmest = 16.0, Coldest = -80.0;
        private const int Bins = 97;                                       // one per degree
        private static readonly double[] Wetness = { 0.25, 1.0, 4.0 };     // rain against Willowmere's own
        private const int Classes = 3;

        private readonly float[] _snow = new float[Bins * Classes];        // water in the snow, mm
        private readonly float[] _age = new float[Bins * Classes];         // days the snow has had to settle
        private readonly float[] _loose = new float[Bins * Classes];       // standing water on open ground, mm
        private readonly float[] _tight = new float[Bins * Classes];       // standing water on tight ground, mm
        private readonly float[] _damp = new float[Bins * Classes];        // top soil, 0..1
        private double _home = PlanetRules.HomeSeaLevelMean;
        private readonly float[] _shown = new float[Bins * Classes];       // the snow depth the eye last saw, m (only its first centimetres show)
        private readonly int[] _lookAt = new int[Bins * Classes];          // the value of Look when that last changed
        private bool _shownSet;

        /// <summary>
        /// Counts the times the ground's LOOK has changed somewhere: snow that came, went, or grew or shrank by
        /// more than half a centimetre while it is still thin enough for the ground to show (the first 7 cm).
        /// Rain never changes it, nor does deep snow growing deeper. Whoever paints the ground repaints only
        /// when this has moved, and only the land whose climate changed (<see cref="LookOf"/>): in steady rain
        /// or settled weather nothing is repainted at all.
        /// </summary>
        public int Look { get; private set; }

        /// <summary>
        /// The value <see cref="Look"/> had when the ground's look last changed anywhere between two warmths
        /// (<see cref="Warmth"/> of the coldest and warmest point of a piece of land). Keep it with what you
        /// painted; repaint when it is greater.
        /// </summary>
        public int LookOf(double coldest, double warmest)
        {
            if (coldest > warmest) { double t = coldest; coldest = warmest; warmest = t; }
            int from = (int)Math.Floor(Warmest - warmest) - 1, to = (int)Math.Ceiling(Warmest - coldest) + 1;
            if (from < 0) from = 0; if (to > Bins - 1) to = Bins - 1;
            int latest = 0;
            for (int c = 0; c < Classes; c++)
                for (int b = from; b <= to; b++) if (_lookAt[c * Bins + b] > latest) latest = _lookAt[c * Bins + b];
            return latest;
        }

        // After a step: has the snow's look changed anywhere?
        private void Notice(bool all)
        {
            bool changed = false;
            for (int i = 0; i < _shown.Length; i++)
            {
                float depth = (float)Math.Min(0.07, _snow[i] / SnowDensity(_age[i]));
                if (!_shownSet) { _shown[i] = depth; continue; }
                if (!all && Math.Abs(depth - _shown[i]) < 0.005f && (depth > 0) == (_shown[i] > 0)) continue;
                if (!changed) { changed = true; Look++; }
                _shown[i] = depth; _lookAt[i] = Look;
            }
            _shownSet = true;
        }

        /// <summary>Game hours stepped so far.</summary>
        public double Hours { get; private set; }

        /// <summary>The deepest pack kept, mm of water: above it snow turns to ice and flows away as glaciers do.</summary>
        public const double DeepestPack = 4000.0;
        /// <summary>The most water that stands, mm: the rest runs off to the streams.</summary>
        public const double MostStanding = 40.0;

        /// <summary>
        /// How many degrees warmer (negative: colder) a place is than sea level at Willowmere: 6.5 degrees
        /// colder per 1,000 m, 0.05 per km north, and a slope that faces the sun up to a degree and a half
        /// warmer than level ground (see <see cref="Continent.Sunward"/>).
        /// </summary>
        public static double Warmth(double z, double altitude, double sunward = 0.0)
        {
            return -0.05 * (z / 1000.0) + PlanetRules.AltitudeCooling(Math.Max(0.0, altitude)) + 1.5 * sunward;
        }

        /// <summary>The share of what falls that falls as snow at a temperature: all at freezing, none above two degrees.</summary>
        public static double SnowShare(double temperature)
        {
            double t = temperature / 2.0;
            if (t <= 0) return 1.0;
            if (t >= 1) return 0.0;
            return 1.0 - t * t * (3 - 2 * t);
        }

        /// <summary>Kilograms per cubic metre of snow that has lain so many days: 100 fresh, towards 350 when old.</summary>
        public static double SnowDensity(double days) => 100.0 + 250.0 * (1.0 - Math.Exp(-Math.Max(0.0, days) / 6.0));

        /// <summary>
        /// Let time pass. <paramref name="hours"/> of game time (any length; it is taken in steps of an hour at
        /// most), with the air at sea level at Willowmere at <paramref name="homeSeaLevelTemperature"/> degrees
        /// NOW (the hour's own temperature, not the day's mean: snow melts by day and holds by night),
        /// <paramref name="precipitation"/> millimetres of water an hour falling at Willowmere (0 dry, 0.5
        /// drizzle or light snow, 2 steady rain, 8 a downpour), and <paramref name="sun"/> from 0 (night or
        /// thick cloud) to 1 (clear midday).
        /// </summary>
        public void Step(double hours, double homeSeaLevelTemperature, double precipitation, double sun)
        {
            if (!(hours > 0)) return;
            if (precipitation < 0) precipitation = 0;
            sun = sun < 0 ? 0 : sun > 1 ? 1 : sun;
            int parts = (int)Math.Ceiling(hours);
            double dt = hours / parts;
            for (int part = 0; part < parts; part++)
                for (int c = 0; c < Classes; c++)
                    for (int b = 0; b < Bins; b++)
                        StepOne(c * Bins + b, homeSeaLevelTemperature + Warmest - b, precipitation * Wetness[c] * dt, dt, sun);
            _home = homeSeaLevelTemperature;
            Hours += hours;
            Notice(false);
        }

        private const double ContactPack = 5.0;      // mm of water lying (about 5 cm of fresh snow) that shield new snow from warm ground

        private void StepOne(int i, double t, double fell, double dt, double sun)
        {
            double snowfall = fell * SnowShare(t), rain = fell - snowfall;
            double snow = _snow[i], age = _age[i];

            // Above freezing, flakes that land on bare ground melt on it: the ground is as warm as the air, and
            // only once a few centimetres lie does the pack keep the ground's warmth from the new snow. (Without
            // this two hours of sleet at +1 laid 7 cm on Willowmere's green; it is 3 to 4 of wet snow.)
            double onContact = 0;
            if (snowfall > 0 && t > 0)
            {
                double bare = 1.0 - Math.Min(1.0, snow / ContactPack);
                onContact = snowfall * Math.Min(1.0, t / 2.5) * bare;
                snowfall -= onContact;
            }

            // New snow lies loose on the old: the pack's age is the mass-weighted age of its layers.
            if (snowfall > 0) { age = snow + snowfall > 0 ? age * snow / (snow + snowfall) : 0.0; snow += snowfall; }
            age += dt / 24.0;

            double melt = onContact;
            if (snow > 0)
            {
                if (t > 0)
                {
                    // Degree-day melt, and the warmth the rain brings with it.
                    double pack = (3.5 + 2.5 * sun) * t * dt / 24.0 + 0.0125 * rain * t;
                    if (pack > snow) pack = snow;
                    snow -= pack; melt += pack;
                }
                else snow = Math.Max(0.0, snow - 0.008 * dt);                 // a little goes straight to the air in dry frost
                if (snow > DeepestPack) snow = DeepestPack;
                if (snow <= 0) { snow = 0; age = 0; }
            }
            else age = 0;
            _snow[i] = (float)snow; _age[i] = (float)age;

            // Water on the ground: rain that reaches it (snow soaks up light rain) and melt water.
            double soak = snow > 0 ? Math.Min(rain, 0.05 * snow * dt) : 0.0;
            double water = rain - soak + melt;
            double loose = _loose[i], tight = _tight[i], damp = _damp[i];
            if (t > -0.5)
            {
                double dry = (0.02 + 0.012 * Math.Max(0.0, t)) * (0.35 + 0.65 * sun) * dt;       // mm gone to the air
                loose = loose + water - (2.0 * (1.0 - 0.7 * damp) * dt + dry);                  // open soil drinks it within hours
                tight = tight + water - (0.22 * (1.0 - 0.5 * damp) * dt + dry);                 // tight ground holds it for days
                damp += water / 25.0 - (0.0035 + 0.0030 * Math.Max(0.0, t) * (0.3 + 0.7 * sun)) * dt * (snow > 0 ? 0.15 : 1.0);
            }
            else
            {
                // Frozen: nothing sinks in or dries, puddles are ice.
                loose += water; tight += water;
            }
            _loose[i] = (float)(loose < 0 ? 0 : loose > MostStanding ? MostStanding : loose);
            _tight[i] = (float)(tight < 0 ? 0 : tight > MostStanding ? MostStanding : tight);
            _damp[i] = (float)(damp < 0 ? 0 : damp > 1 ? 1 : damp);
        }

        /// <summary>
        /// The ground's state at a place: pass its <see cref="Warmth"/> and how much rain its climate gets
        /// against Willowmere's own (<see cref="Continent.RainAgainstHome"/>; 1 at Willowmere).
        /// </summary>
        public GroundState At(double warmth, double rain)
        {
            double fb = Warmest - warmth;
            if (fb < 0) fb = 0; else if (fb > Bins - 1) fb = Bins - 1;
            int b = (int)fb; if (b > Bins - 2) b = Bins - 2;
            double tb = fb - b;
            // Between the three amounts of rain by their logarithm (each is four times the last).
            double fc = Math.Log(Math.Max(Wetness[0], Math.Min(Wetness[Classes - 1], rain)) / Wetness[0]) / Math.Log(4.0);
            int c = (int)fc; if (c > Classes - 2) c = Classes - 2;
            double tc = fc - c;
            int i00 = c * Bins + b, i01 = i00 + 1, i10 = i00 + Bins, i11 = i10 + 1;
            double w00 = (1 - tb) * (1 - tc), w01 = tb * (1 - tc), w10 = (1 - tb) * tc, w11 = tb * tc;
            var s = new GroundState();
            s.SnowWater = w00 * _snow[i00] + w01 * _snow[i01] + w10 * _snow[i10] + w11 * _snow[i11];
            double age = w00 * _age[i00] + w01 * _age[i01] + w10 * _age[i10] + w11 * _age[i11];
            s.SnowDepth = s.SnowWater / SnowDensity(age);
            s.Standing = w00 * _loose[i00] + w01 * _loose[i01] + w10 * _loose[i10] + w11 * _loose[i11];
            s.StandingTight = w00 * _tight[i00] + w01 * _tight[i01] + w10 * _tight[i10] + w11 * _tight[i11];
            s.Damp = w00 * _damp[i00] + w01 * _damp[i01] + w10 * _damp[i10] + w11 * _damp[i11];
            s.Temperature = _home + warmth;
            return s;
        }

        /// <summary>
        /// How much of the ground the snow hides (0..1) at a depth in metres. The first flakes only dust it: the
        /// ground whitens over the first centimetres, sooner where <paramref name="patch"/> (any fine noise,
        /// -1..1) is low, so thin and melting snow lies in patches instead of fading evenly.
        /// </summary>
        public static double SnowCover(double depth, double patch = 0.0)
        {
            if (depth <= 0) return 0.0;
            double full = 0.035 + 0.025 * patch;                             // 1 to 6 cm hides the ground
            double t = depth / full;
            return t >= 1 ? 1.0 : t * t * (3 - 2 * t);
        }

        /// <summary>
        /// A start without history: the snow a land would carry after weeks at this mean temperature at sea level
        /// at Willowmere (none where the mean is above half a degree of frost), and dry ground. Use it for a new
        /// world; after that <see cref="Save"/> and <see cref="Load"/> keep the state.
        /// </summary>
        public void SettleTo(double homeSeaLevelMean)
        {
            for (int c = 0; c < Classes; c++)
                for (int b = 0; b < Bins; b++)
                {
                    int i = c * Bins + b;
                    double t = homeSeaLevelMean + Warmest - b;
                    double cold = t >= -0.5 ? 0.0 : Math.Min(1.0, (-0.5 - t) / 3.5);
                    _snow[i] = (float)Math.Min(DeepestPack, cold * (60.0 + 25.0 * Math.Max(0.0, -4.0 - t)) * Wetness[c]);
                    _age[i] = cold > 0 ? 12f : 0f;
                    _loose[i] = 0; _tight[i] = 0; _damp[i] = (float)(0.25 + 0.2 * Math.Min(1.0, Wetness[c]));
                }
            _home = homeSeaLevelMean;
            Notice(_shownSet);                                                // settled anew in a running world: everything may look different
        }

        public byte[] Save()
        {
            using (var m = new MemoryStream())
            using (var w = new BinaryWriter(m))
            {
                w.Write(0x57444E47);                                          // "GNDW"
                w.Write(1); w.Write(Bins); w.Write(Classes); w.Write(Hours); w.Write(_home);
                foreach (float[] a in new[] { _snow, _age, _loose, _tight, _damp })
                    for (int i = 0; i < a.Length; i++) w.Write(a[i]);
                w.Flush();
                return m.ToArray();
            }
        }

        /// <summary>The state saved by <see cref="Save"/>, or null if the bytes are not one (start with <see cref="SettleTo"/> then).</summary>
        public static GroundWeather Load(byte[] bytes)
        {
            if (bytes == null || bytes.Length < 28) return null;
            using (var r = new BinaryReader(new MemoryStream(bytes)))
            {
                if (r.ReadInt32() != 0x57444E47 || r.ReadInt32() != 1 || r.ReadInt32() != Bins || r.ReadInt32() != Classes) return null;
                var g = new GroundWeather { Hours = r.ReadDouble(), _home = r.ReadDouble() };
                if (bytes.Length < 28 + 5 * Bins * Classes * 4) return null;
                foreach (float[] a in new[] { g._snow, g._age, g._loose, g._tight, g._damp })
                    for (int i = 0; i < a.Length; i++) a[i] = r.ReadSingle();
                g.Notice(false);
                return g;
            }
        }
    }

    public sealed partial class Continent
    {
        /// <summary>How much rain a place's climate gets against Willowmere's own (1 at Willowmere).</summary>
        public double RainAgainstHome(double x, double z)
        {
            if (Climate == null) return 1.0;
            if (_homeRain <= 0)
            {
                ToBaked(0, 0, out double hu, out double hv);
                _homeRain = Math.Max(0.05, Climate.RainAt(hu, hv));
            }
            ToBaked(x, z, out double u, out double v);
            return Climate.RainAt(u, v) / _homeRain;
        }
        private double _homeRain;

        /// <summary>
        /// The warmth of a place as <see cref="GroundWeather"/> counts it (height, latitude, sunny or shady
        /// slope). Whoever paints a piece of land keeps the least and greatest of this over it and asks
        /// <see cref="GroundWeather.LookOf"/> with the two whether its snow looks different since.
        /// </summary>
        public double WarmthAt(double z, GroundSample g) => GroundWeather.Warmth(z, g.Ground, Sunward(g.SlopeEast, g.SlopeNorth));

        /// <summary>
        /// The ground's weather state at a place (snow, standing water, damp): <see cref="GroundWeather.At"/>
        /// with the place's own warmth and rain filled in.
        /// </summary>
        public GroundState WeatherAt(double x, double z, GroundSample g, GroundWeather weather)
        {
            return weather.At(GroundWeather.Warmth(z, g.Ground, Sunward(g.SlopeEast, g.SlopeNorth)), RainAgainstHome(x, z));
        }

        /// <summary>
        /// Metres of snow lying at this very spot: the land's snow (<see cref="WeatherAt"/>), drifted by the
        /// wind (deeper in the lee of every hummock, thin on the windward side) and shed by steep ground (all of
        /// it stays below 38 degrees, none above 55). None on water.
        /// </summary>
        public double SnowDepthAt(double x, double z, GroundSample g, GroundState state)
        {
            if (g.Wet || state.SnowDepth <= 0) return 0.0;
            double fine = Degrees(Math.Sqrt(g.SlopeEast * g.SlopeEast + g.SlopeNorth * g.SlopeNorth));
            double drift = 1.0 + 0.35 * Noise.Fbm(new Vec3d(x, 0, z), 38.0, 2, 0.5, Seed + 91);
            return state.SnowDepth * drift * (1.0 - Smooth(38.0, 55.0, fine));
        }

        /// <summary>
        /// What the ground shows now: <see cref="CoverAt"/> with the snow that has really fallen and not yet
        /// melted laid over it (a dusting first, patches as it thins). Use it in place of <see cref="CoverOn"/>
        /// once the game steps a <see cref="GroundWeather"/>; <paramref name="inWoods"/> as there.
        /// </summary>
        public Cover CoverUnder(double x, double z, GroundSample g, GroundWeather weather, double inWoods = 0.35)
        {
            Cover c = CoverAt(x, z, g);
            if (g.Wet) return c;
            double depth = SnowDepthAt(x, z, g, WeatherAt(x, z, g, weather));
            if (depth <= 0) return c;
            // Patches some tens of metres across, with ragged edges: the land's paint has a point every two
            // metres or so, and a finer pattern than it can hold came out as grain.
            double patch = Noise.Fbm(new Vec3d(x, 0, z), 34.0, 2, 0.5, Seed + 92);
            return c.UnderSnow(GroundWeather.SnowCover(depth, patch), inWoods);
        }

        /// <summary>
        /// How well a kind of ground holds water on top, 0 (it is gone at once: sand, gravel, scree) to 1 (mud,
        /// bare rock with hollows). Open soil under grass is in between and drinks its puddles within hours.
        /// </summary>
        public static double HoldsWater(Cover c)
        {
            return 1.0 * c.Mud + 0.70 * c.Rock + 0.55 * c.Grass + 0.5 * c.Steppe + 0.5 * c.Tundra + 0.45 * c.Ash
                 + 0.35 * c.Desert + 0.30 * c.Forest + 0.08 * c.Gravel + 0.05 * c.Scree + 0.03 * c.Sand;
        }

        /// <summary>
        /// Depth in metres of the puddle at this very spot, 0 where there is none. Puddles stand in the small
        /// hollows of gentle ground, the deepest hollows first, and grow outward as more water stands. They
        /// stay small: at the most a twentieth of a meadow or a forest floor is under water (soil drinks),
        /// an eighth of bare rock, a quarter of mud and of a rutted lane. None on ground steeper than about seven
        /// degrees, on sand, gravel or scree, under snow, or where the place is already a stream or a lake.
        /// <paramref name="trodden"/>: 0 for open land, 1 on a path, road or yard (tight earth that holds water
        /// for days and gets ruts). When <see cref="GroundState.Frozen"/> the puddle is ice.
        /// </summary>
        public double PuddleAt(double x, double z, GroundSample g, Cover cover, GroundState state, double trodden = 0.0)
        {
            double fill = PuddleFill(g, cover, state, trodden);
            return fill <= 0 ? 0.0 : PuddleDepth(fill, PuddleHollow(x, z));
        }

        /// <summary>
        /// The share of a piece of ground that is under water, 0 (dry) to about 0.28 (a mud lane with every rut
        /// brimming): the part of <see cref="PuddleAt"/> that changes slowly from place to place. A game finds
        /// it at the corners of a patch of ground and asks only <see cref="PuddleHollow"/> for every point
        /// between; where a lane crosses open ground it finds it twice (trodden 0 and 1) and goes between
        /// the two by how trodden each point is.
        /// </summary>
        public double PuddleFill(GroundSample g, Cover cover, GroundState state, double trodden = 0.0)
        {
            if (g.Wet || state.SnowDepth > 0.02) return 0.0;
            double fine = Degrees(Math.Sqrt(g.SlopeEast * g.SlopeEast + g.SlopeNorth * g.SlopeNorth));
            double level = 1.0 - Smooth(2.5, 7.0, fine);
            if (level <= 0) return 0.0;
            double holds = HoldsWater(cover);
            holds += (1.0 - holds) * 0.8 * trodden;
            if (holds <= 0.1) return 0.0;
            // Tight ground keeps the slow water, open ground only the quick.
            double tight = Math.Max(Smooth(0.55, 0.95, holds), trodden);
            double standing = state.Standing + (state.StandingTight - state.Standing) * tight;
            if (standing <= 0.05) return 0.0;
            // 16 mm standing fills every hollow there is; how much ground that is depends on how tight it is.
            double most = 0.05 + 0.23 * tight;
            return Smooth(0.0, 1.0, standing * holds / 16.0) * level * most;
        }

        /// <summary>
        /// The shares of level ground under water where the ground's state is <paramref name="state"/>: of
        /// open grassland, and of a trodden lane. For a ground shader that draws the puddles itself (it
        /// knows each pixel's slope and whether it is a lane; this gives it how much water there is).
        /// </summary>
        public void PuddleShares(GroundState state, out double open, out double trodden)
        {
            var level = new GroundSample { Water = double.NaN, Reach = -1 };
            var grass = new Cover { Grass = 1 };
            open = PuddleFill(level, grass, state, 0.0);
            trodden = PuddleFill(level, grass, state, 1.0);
        }

        /// <summary>Metres of water over a point whose hollow measure is <paramref name="hollow"/> on ground of which the share <paramref name="fill"/> is under water (<see cref="PuddleFill"/>): up to about 5 cm.</summary>
        public static double PuddleDepth(double fill, double hollow)
        {
            double under = fill - hollow;
            return under <= 0 ? 0.0 : under * 0.19;
        }

        /// <summary>
        /// The small unevenness of the ground that decides where water gathers, 0 (the bottom of the deepest
        /// hollows) to 1, spread evenly between: hollows a few metres across, with smaller ones inside them.
        /// </summary>
        public double PuddleHollow(double x, double z)
        {
            var p = new Vec3d(x, 0, z);
            double n = 0.65 * Noise.Fbm(p, 6.5, 2, 0.5, Seed + 93) + 0.35 * Noise.Fbm(p, 1.7, 1, 0.5, Seed + 94);
            return 1.0 / (1.0 + Math.Exp(-n / 0.10));                                  // spread evenly: a tenth of the ground lies below 0.1
        }
    }
}
