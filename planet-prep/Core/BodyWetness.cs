using System;

namespace Ninefold.PlanetCore
{
    /// <summary>What is around a body for one step of <see cref="BodyWetness"/>.</summary>
    public struct WetAir
    {
        /// <summary>
        /// How far the feet and the top of the head are under the water's surface, metres (negative: above it).
        /// Standing to the knees: 0.5 and -1.25. Swimming flat: both near 0.1. No water near: any two negative
        /// numbers. Each part of the body between them is under water or not by its own height, so the body may
        /// stand, lie or swim.
        /// </summary>
        public double FeetUnder, HeadUnder;
        /// <summary>Rain reaching the body, millimetres an hour (0 under a roof, in a cave, or when it falls as snow).</summary>
        public double Rain;
        /// <summary>The air's temperature, degrees.</summary>
        public double Temperature;
        /// <summary>Sun on the body, 0 night or overcast or indoors to 1 clear noon.</summary>
        public double Sun;
        /// <summary>Wind on the body, metres a second.</summary>
        public double Wind;
        /// <summary>Warmth of a fire close by, 0 none to 1 sitting right at it.</summary>
        public double Fire;
        /// <summary>How hard the body moves, 0 still to 1 running or jumping: shakes loose water out sooner.</summary>
        public double Effort;
    }

    /// <summary>
    /// How wet a body is, and what that looks like: water that runs off when it leaves the water, cloth that
    /// stays dark and dries slowly.
    ///
    /// A body coming out of a river does not drip for ever and does not drip evenly. Three waters, each with
    /// its own clock:
    ///   - <b>streaming</b> water pours out of cloth and hair for the first seconds (gone in about ten);
    ///   - a <b>trickle</b> of drops follows, fewer and fewer, the last ones after a minute and a half;
    ///   - the <b>soak</b> held in the cloth neither runs nor drips. It dries: in about two hours in sun and
    ///     wind or by a fire, six in the shade at 20 degrees, most of a day near freezing, not at all in rain.
    /// The first two run in real seconds (they are seen), the soak in game hours (it is lived).
    ///
    /// The body is wet only where it was wet: it is kept in <see cref="Bands"/> bands from the feet to the
    /// head, so wading to the knees darkens the legs and nothing else, and a swimmer whose head stayed out has
    /// dry hair. Rain wets all of it, the shoulders first.
    ///
    /// The game's clock runs 60 times faster than the eye (a game hour is a real minute), so cloth that is
    /// still dripping does not dry yet: otherwise a shirt would be dry in the sun before its last drop fell.
    /// (The game has its own older component called Wetness; this is the model it should run on.)
    ///
    /// Engine-free. One per body; step it from one thread.
    /// </summary>
    public sealed class BodyWetness
    {
        /// <summary>Bands up the body, feet first.</summary>
        public const int Bands = 8;

        /// <summary>Seconds for streaming water to fall to a third.</summary>
        public const double StreamSeconds = 3.5;
        /// <summary>Seconds for the trickle to fall to a third.</summary>
        public const double TrickleSeconds = 24.0;
        /// <summary>Drops a second from a whole body still streaming, and from one that only trickles.</summary>
        public const double StreamDrops = 70.0, TrickleDrops = 7.0;
        /// <summary>Below this many drops a second the dripping has stopped.</summary>
        public const double LastDrop = 0.12;
        /// <summary>Seconds under water for cloth to soak through.</summary>
        public const double SoakSeconds = 1.2;
        /// <summary>Millimetres of rain that soak dry cloth through.</summary>
        public const double RainToSoak = 2.0;
        /// <summary>Share of the soak that dries in a game hour at 20 degrees in still shade.</summary>
        public const double DryPerHour = 0.25;

        private readonly double[] _stream = new double[Bands], _trickle = new double[Bands], _soak = new double[Bands];
        private readonly bool[] _under = new bool[Bands];

        /// <summary>Advance by real seconds (running off) and game hours (soaking by rain, drying). Either may be 0, and either may be large: a month away is caught up in one call.</summary>
        public void Step(double seconds, double gameHours, in WetAir air)
        {
            if (seconds < 0) seconds = 0;
            if (gameHours < 0) gameHours = 0;
            double effort = Clamp01(air.Effort);
            double keepStream = Math.Exp(-seconds * (1 + 1.5 * effort) / StreamSeconds);
            double keepTrickle = Math.Exp(-seconds * (1 + effort) / TrickleSeconds);
            double soakIn = 1 - Math.Exp(-seconds / SoakSeconds);
            double rain = Math.Max(0.0, air.Rain);
            double dry = rain > 0.1 ? 0.0 : Drying(air);

            for (int i = 0; i < Bands; i++)
            {
                double h = (i + 0.5) / Bands;
                _under[i] = air.FeetUnder + (air.HeadUnder - air.FeetUnder) * h > 0;
                if (_under[i])
                {
                    // Under water: the cloth fills, and it will pour when it comes out.
                    _soak[i] += (1 - _soak[i]) * soakIn;
                    _stream[i] = Math.Max(_stream[i], _soak[i]);
                    _trickle[i] = Math.Max(_trickle[i], _soak[i]);
                    continue;
                }
                _stream[i] *= keepStream;
                _trickle[i] *= keepTrickle;
                if (rain > 0.1)
                {
                    // Rain soaks from above; cloth that can hold no more drips for as long as it rains.
                    _soak[i] = Math.Min(1.0, _soak[i] + rain / RainToSoak * (0.6 + 0.8 * h) * gameHours);
                    if (_soak[i] >= 0.95) _trickle[i] = Math.Max(_trickle[i], Math.Min(1.0, rain / 9.0));
                }
                else if (dry > 0 && gameHours > 0 && _soak[i] > 0)
                {
                    // Drying: an even rate while the cloth is wet through, slower as only the inside is damp.
                    // Not while it still drips.
                    double rate = dry * Clamp01(1 - 2.5 * _trickle[i]);
                    int steps = (int)Math.Max(1.0, Math.Min(4000.0, Math.Ceiling(rate * gameHours / 0.02)));
                    double dt = gameHours / steps, s = _soak[i];
                    for (int k = 0; k < steps && s > 0; k++) s -= rate * (0.08 + 0.92 * Math.Min(1.0, s / 0.3)) * dt;
                    _soak[i] = s < 0.01 ? 0.0 : s;
                }
                if (_stream[i] < 1e-4) _stream[i] = 0;
                if (_trickle[i] < 1e-4) _trickle[i] = 0;
            }
        }

        /// <summary>Share of a full soak that dries in a game hour in this air (0 in rain is the caller's rule: see <see cref="Step"/>).</summary>
        public static double Drying(in WetAir air)
        {
            // Evaporation follows how much water the air can take, which doubles about every 12 degrees.
            double warm = Math.Exp(0.055 * (air.Temperature - 20.0));
            if (air.Temperature <= 0) warm *= 0.3;                                   // frozen stiff: it only wears away
            return DryPerHour * warm * (1 + 1.2 * Clamp01(air.Sun)) * (1 + 0.2 * Math.Min(15.0, Math.Max(0.0, air.Wind))) * (1 + 8.0 * Clamp01(air.Fire));
        }

        /// <summary>Drops falling off the body each second, now. A lot at first, then fewer and fewer, then none.</summary>
        public double DripsPerSecond
        {
            get
            {
                double all = Flow();
                return all < LastDrop ? 0.0 : all;
            }
        }

        private double Flow()
        {
            double all = 0;
            for (int i = 0; i < Bands; i++) all += BandDrops(i);
            return all;
        }

        /// <summary>Where up the body (0 feet to 1 head) the next drop leaves from, for a random number in [0, 1). Drops leave where the water is; none from under the water's surface.</summary>
        public double DripHeight(double random01)
        {
            double all = Flow();
            if (all <= 0) return 0.0;
            double pick = Clamp01(random01) * all;
            for (int i = 0; i < Bands; i++)
            {
                double d = BandDrops(i);
                if (pick < d || i == Bands - 1) return (i + (d > 0 ? pick / d : 0.5)) / Bands;
                pick -= d;
            }
            return 1.0;
        }

        private double BandDrops(int i)
        {
            if (_under[i]) return 0.0;
            return (StreamDrops * _stream[i] + TrickleDrops * _trickle[i]) / Bands;
        }

        /// <summary>Water held in the cloth at a height up the body, 0 dry to 1 wet through. Smooth between bands.</summary>
        public double SoakAt(double height) => Read(_soak, height);

        /// <summary>How much darker cloth and hair look at a height, 0 dry to 1 wet through. Cloth stays dark until it is nearly dry.</summary>
        public double Darkness(double height) => Math.Sqrt(SoakAt(height));

        /// <summary>The shine of running water at a height, 0 none to 1 streaming: there while it drips, gone once the cloth is only damp.</summary>
        public double Sheen(double height) => Math.Min(1.0, Read(_stream, height) + 0.5 * Read(_trickle, height));

        /// <summary>The soak of one band (0 feet), for a shader that takes all <see cref="Bands"/>.</summary>
        public double Band(int i) => _soak[i];

        /// <summary>The running water of one band (0 feet), as <see cref="Sheen"/>.</summary>
        public double BandSheen(int i) => Math.Min(1.0, _stream[i] + 0.5 * _trickle[i]);

        /// <summary>How far up the body is wet at all, 0 dry to 1 to the top of the head.</summary>
        public double Line
        {
            get
            {
                for (int i = Bands - 1; i >= 0; i--) if (_soak[i] > 0.02) return (i + 1.0) / Bands;
                return 0.0;
            }
        }

        /// <summary>Water held over the whole body, 0 dry to 1 soaked from head to foot: for cold, weight and the word shown to the player.</summary>
        public double Mean
        {
            get
            {
                double all = 0;
                for (int i = 0; i < Bands; i++) all += _soak[i];
                return all / Bands;
            }
        }

        /// <summary>Dry, Damp, Wet or Soaked.</summary>
        public string Word => Mean < 0.03 ? "Dry" : Mean < 0.3 ? "Damp" : Mean < 0.7 ? "Wet" : "Soaked";

        /// <summary>
        /// Water thrown over the body between two heights (a wave of water magic, a bucket, a fall into a
        /// puddle): amount 0 a splash to 1 a drenching. It runs off and dries like any other.
        /// </summary>
        public void Douse(double amount, double from = 0.0, double to = 1.0)
        {
            amount = Clamp01(amount);
            for (int i = 0; i < Bands; i++)
            {
                double h = (i + 0.5) / Bands;
                if (h < from || h > to) continue;
                _soak[i] = Math.Max(_soak[i], amount);
                _stream[i] = Math.Max(_stream[i], amount);
                _trickle[i] = Math.Max(_trickle[i], amount);
            }
        }

        /// <summary>Make the whole body dry (a new life, a change of clothes).</summary>
        public void Clear()
        {
            Array.Clear(_stream, 0, Bands); Array.Clear(_trickle, 0, Bands); Array.Clear(_soak, 0, Bands); Array.Clear(_under, 0, Bands);
        }

        /// <summary>The state as 25 bytes, for the save.</summary>
        public byte[] Save()
        {
            var bytes = new byte[1 + Bands * 3];
            bytes[0] = 1;
            for (int i = 0; i < Bands; i++)
            {
                bytes[1 + i] = (byte)Math.Round(Clamp01(_soak[i]) * 255);
                bytes[1 + Bands + i] = (byte)Math.Round(Clamp01(_stream[i]) * 255);
                bytes[1 + 2 * Bands + i] = (byte)Math.Round(Clamp01(_trickle[i]) * 255);
            }
            return bytes;
        }

        /// <summary>Take a saved state; anything else (null, another version) leaves the body dry.</summary>
        public void Load(byte[] bytes)
        {
            Clear();
            if (bytes == null || bytes.Length != 1 + Bands * 3 || bytes[0] != 1) return;
            for (int i = 0; i < Bands; i++)
            {
                _soak[i] = bytes[1 + i] / 255.0;
                _stream[i] = bytes[1 + Bands + i] / 255.0;
                _trickle[i] = bytes[1 + 2 * Bands + i] / 255.0;
            }
        }

        private static double Read(double[] bands, double height)
        {
            double f = Clamp01(height) * Bands - 0.5;
            int i = (int)Math.Floor(f);
            double u = f - i;
            double a = bands[Math.Max(0, Math.Min(Bands - 1, i))], b = bands[Math.Max(0, Math.Min(Bands - 1, i + 1))];
            return a + (b - a) * u;
        }

        private static double Clamp01(double v) => v < 0 ? 0 : v > 1 ? 1 : v;
    }
}
