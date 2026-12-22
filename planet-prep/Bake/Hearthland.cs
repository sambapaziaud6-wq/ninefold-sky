using System;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetBake
{
    /// <summary>
    /// The drawn outline of the home continent, in kilometres on the home map (x east, z north, origin at
    /// Willowmere). This is the hand-made part: coasts, mountain ranges, plateaus, great rivers, passes and
    /// the giant peaks. The builder then carves it with rain and rivers so the valleys and ridges are natural.
    /// </summary>
    public static class Hearthland
    {
        public const double X0 = -236_000, Z0 = -256_000, Size = 512_000;
        public const int Seed = 9137;

        // ---- the slow bends of the drawing ----
        // Everything below is drawn with a ruler: ranges as lines from point to point, regions as ovals.
        // Real ranges swing in arcs. So every drawn point is laid on the map through a slow bend: a few
        // deliberate pushes (centre, reach, how far and which way, all in km) and a gentle wander. Ranges,
        // peaks, passes, rivers, lakes, volcanoes and coasts all move together, so each keeps its neighbours.
        // Nothing moves within 8 km of Willowmere.
        private static readonly double[] Pushes =
        {
            52, 190, 60,   -30, 0,      // the Ironspine's northern end swings north-west into Halvern
            46, 118, 38,    13, 0,      // north of where the Skyreach leaves it, it bows east first
            36, -140, 62,   30, 0,      // its southern tail swings south-east toward the Blackroot Hills
            190, 125, 48,  -24, 0,      // the Cinder Range: a crescent, its horns turned inland
            186, -120, 48, -22, 0,
            -100, 30, 45,    0, 12,     // the Skyreach's western tail lifts north toward the Varen
        };

        /// <summary>Where a point of the drawing lies on the map (km).</summary>
        public static void Place(double x, double z, out double px, out double pz)
        {
            double dx = 11 * N2(x, z, 150, 2, 91), dz = 11 * N2(x, z, 150, 2, 92);
            for (int k = 0; k + 4 < Pushes.Length; k += 5)
            {
                double ux = (x - Pushes[k]) / Pushes[k + 2], uz = (z - Pushes[k + 1]) / Pushes[k + 2];
                double w = Math.Exp(-(ux * ux + uz * uz));
                dx += w * Pushes[k + 3]; dz += w * Pushes[k + 4];
            }
            double free = Field.Smooth(8, 60, Math.Sqrt(x * x + z * z));
            px = x + free * dx; pz = z + free * dz;
        }

        private readonly struct Blob
        {
            public readonly double Cx, Cz, Rx, Rz, Cos, Sin, W;
            public Blob(double cx, double cz, double rx, double rz, double rotDeg, double w)
            {
                Place(cx, cz, out cx, out cz);
                Cx = cx; Cz = cz; Rx = rx; Rz = rz; W = w;
                Cos = Math.Cos(rotDeg * Math.PI / 180); Sin = Math.Sin(rotDeg * Math.PI / 180);
            }
            public double At(double x, double z)
            {
                double dx = x - Cx, dz = z - Cz;
                double u = (dx * Cos + dz * Sin) / Rx, v = (-dx * Sin + dz * Cos) / Rz;
                return W * Math.Exp(-(u * u + v * v));
            }
        }

        // ---- where there is land ----
        private static readonly Blob[] LandBlobs =
        {
            new Blob(-85, 55, 125, 135, 0, 1.0),      // west: Varendell, Silverleaf
            new Blob(25, 10, 95, 190, 0, 1.0),        // centre: the Ironspine
            new Blob(135, 5, 125, 175, 0, 1.0),       // east: Ashmane, the March, the Ember Wastes
            new Blob(5, -125, 85, 62, 0, 1.0),        // south: Reedlands, jungle
            new Blob(-105, -134, 62, 30, -6, 1.0),    // the Tidemark peninsula
            new Blob(-172, -118, 34, 22, 35, 0.85),   // its western hook
            new Blob(168, 140, 46, 44, 0, 0.8),       // north-east cape
            new Blob(10, 150, 150, 50, 0, 0.8),       // north: Halvern, the White Silence
            new Blob(-135, -75, 105, 24, 4, -1.7),    // Tidemark Bay (sea)
            new Blob(234, 213, 14, 11, 30, 1.3),      // Dragon Isle
            new Blob(-207, -18, 8, 6, 20, 1.1),       // western isle
            new Blob(72, -214, 9, 6, -15, 1.1),       // southern isles
            new Blob(-32, -211, 6, 5, 0, 1.1),
        };

        /// <summary>Positive on land, negative at sea.</summary>
        public static double LandField(double x, double z)
        {
            // Bend the map a little so no coast is a clean oval.
            double wx = x + 20 * N2(x, z, 130, 3, 11), wz = z + 20 * N2(x, z, 130, 3, 12);
            double s = 0;
            for (int i = 0; i < LandBlobs.Length; i++) s += LandBlobs[i].At(wx, wz);
            s += 0.34 * N2(x, z, 85, 5, 13) + 0.16 * N2(x, z, 30, 4, 15) + 0.09 * N2(x, z, 9, 4, 14);
            // Open sea all round the edge of the map.
            double edge = Math.Min(Math.Min(x - X0 / 1000, (X0 + Size) / 1000 - x), Math.Min(z - Z0 / 1000, (Z0 + Size) / 1000 - z));
            s -= 2.0 * (1 - Field.Smooth(6, 26, edge));
            return s - 0.5;
        }

        public static double N2(double x, double z, double wavelengthKm, int octaves, int seed)
        {
            double f = 1.0 / wavelengthKm, amp = 1, sum = 0, norm = 0;
            for (int i = 0; i < octaves; i++)
            {
                sum += amp * Noise.At(x * f, 3.7 + seed * 0.61, z * f, Seed + seed * 1000 + i);
                norm += amp; amp *= 0.5; f *= 2.07;
            }
            return sum / norm;
        }

        // ---- mountain ranges: x, z, crest height (m), half width (km) ----
        public sealed class Ridge
        {
            public readonly string Name; public readonly double[] P;
            /// <summary>The box that holds the whole line (km).</summary>
            public readonly double MinX, MaxX, MinZ, MaxZ;
            public Ridge(string name, params double[] p)
            {
                Name = name;
                // A smooth curve through the drawn points (five steps to each stretch), laid on the map.
                const int Steps = 5;
                int points = p.Length / 4, dense = (points - 1) * Steps + 1;
                P = new double[dense * 4];
                MinX = MinZ = double.MaxValue; MaxX = MaxZ = double.MinValue;
                for (int d = 0; d < dense; d++)
                {
                    int k = Math.Min(points - 2, d / Steps); double t = (d - k * Steps) / (double)Steps;
                    int a = Math.Max(0, k - 1) * 4, b = k * 4, c = (k + 1) * 4, e = Math.Min(points - 1, k + 2) * 4;
                    double x = Curve(p[a], p[b], p[c], p[e], t), z = Curve(p[a + 1], p[b + 1], p[c + 1], p[e + 1], t);
                    Place(x, z, out x, out z);
                    P[d * 4] = x; P[d * 4 + 1] = z;
                    P[d * 4 + 2] = Field.Lerp(p[b + 2], p[c + 2], t); P[d * 4 + 3] = Field.Lerp(p[b + 3], p[c + 3], t);
                    MinX = Math.Min(MinX, x); MaxX = Math.Max(MaxX, x); MinZ = Math.Min(MinZ, z); MaxZ = Math.Max(MaxZ, z);
                }
            }
            private static double Curve(double p0, double p1, double p2, double p3, double t) =>
                0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);
        }

        public static readonly Ridge[] Ridges =
        {
            new Ridge("The Ironspine",
                52, 186, 1100, 10,  48, 150, 2200, 14,   45, 110, 2900, 16,   43, 72, 3250, 17,
                44, 40, 3050, 16,   44, 8, 2600, 15,     39, -14, 3450, 16,   33, -34, 3750, 17,
                35, -60, 3400, 16,  38, -95, 2600, 14,   37, -128, 1650, 12,  32, -158, 500, 8),
            new Ridge("The Skyreach Range",
                43, 72, 3100, 14,   17, 63, 2800, 12,    -8, 49, 3100, 12,    -25, 31, 3300, 13,
                -46, 23, 2700, 11,  -70, 20, 1800, 9,    -95, 28, 1000, 8,    -118, 40, 450, 6),
            new Ridge("The Halvern Heights",
                48, 150, 1700, 11,  0, 157, 1400, 10,    -30, 158, 1800, 9,   -62, 150, 1150, 8,  -120, 140, 650, 7),
            new Ridge("The Cinder Range",
                188, 112, 1600, 10, 198, 60, 2100, 12,   204, 5, 2400, 13,    198, -55, 2000, 12, 186, -108, 1250, 9),
            new Ridge("The Silverleaf Hills",
                -165, 105, 450, 7,  -125, 122, 650, 8,   -95, 118, 500, 7),
            new Ridge("The Tidemark Downs",
                -185, -128, 250, 5, -120, -136, 420, 6,  -65, -128, 300, 5),
            new Ridge("The Blackroot Hills",
                60, -150, 700, 7,   110, -140, 900, 8,   150, -120, 800, 8),
            new Ridge("Howling Crag",
                92, 96, 1500, 7,    122, 110, 1200, 7),
            new Ridge("The Westmarch Hills",
                -172, -8, 380, 6,   -150, 14, 300, 6),
        };

        // ---- broad regions: centre, radii (km), height added (m) ----
        private static readonly Blob[] Raised =
        {
            new Blob(105, 0, 50, 135, 0, 950),      // Ashmane Steppe: a high plateau behind the Ironspine
            new Blob(165, 0, 22, 140, 0, 380),      // the Scarred March
            new Blob(215, 0, 30, 140, 0, 420),      // the Ember Wastes
            new Blob(-40, 150, 110, 32, 0, 420),    // Halvern's cold hills
            new Blob(-130, 115, 55, 45, 0, 120),    // Silverleaf's old forest
            new Blob(-75, 100, 22, 16, 0, 330),     // the Gravemoor
        };

        private static readonly Blob[] Lowered =
        {
            new Blob(15, -160, 38, 22, 0, 0.88),    // the Reedlands marsh
            new Blob(105, -160, 55, 22, 0, 0.5),    // Blackroot Jungle basin
            new Blob(-110, 75, 60, 40, 0, 0.25),    // the Varen plain
        };

        // ---- the giant peaks and other single mountains: x, z, height added (m), radius (km), flat top? ----
        public sealed class Peak
        {
            public readonly string Name; public readonly double X, Z, Add, Radius, Summit; public readonly bool Flat;
            public Peak(string name, double x, double z, double add, double radius, double summit, bool flat = false)
            { Place(x, z, out x, out z); Name = name; X = x; Z = z; Add = add; Radius = radius; Summit = summit; Flat = flat; }
        }

        public static readonly Peak[] Peaks =
        {
            new Peak("Cloudspear", 21, -30, 3900, 20, 9600),
            new Peak("Skyreach Peak", -25, 31, 1600, 15, 8200),
            new Peak("Winterglass", -30, 158, 760, 9, 4100),
            new Peak("Cinderhold", 205, 2, 500, 14, 4300),
            new Peak("Ashfall Crater", 216, -96, 1900, 13, 3700),
            new Peak("Thunder Mesa", 112, 58, 650, 7, 0, true),
            new Peak("Goldscale Mesa", 100, -12, 320, 5, 0, true),
        };

        // ---- passes through the ranges: x, z, floor height (m), radius (km) ----
        public sealed class Pass
        {
            public readonly string Name; public readonly double X, Z, Floor, Radius;
            public Pass(string name, double x, double z, double floor, double radius) { Place(x, z, out x, out z); Name = name; X = x; Z = z; Floor = floor; Radius = radius; }
        }

        public static readonly Pass[] Passes =
        {
            new Pass("Accord Pass", 44, 8, 1450, 4.5),
            new Pass("Gatehold Pass", 44, 92, 2900, 3.0),
            new Pass("Greyfang Pass", 36, -78, 2400, 3.0),
            new Pass("Pinegate", -62, 21, 1500, 3.0),
        };

        /// <summary>Altitude of the water at Willowmere (the old valley river stood at game height -0.6, sea level being -60).</summary>
        public const double WillowmereWater = 59.4;

        /// <summary>
        /// The Silverrun through Willowmere, placed by hand so the village keeps its river: x, z (metres) and
        /// half-width (m). First the river above the falls and the lip it pours over, then the foot of the falls
        /// and the old course down to the village pond, then the new outflow that leaves the pond and passes
        /// east of the houses to the south.
        /// </summary>
        public static readonly double[] WillowmereCourse =
        {
            600, 1916, 3.2,   600, 1870, 3.4,
            600, 1862, 4.5,   590, 1760, 5.0,   610, 1640, 5.5,   650, 1450, 6.0,   735, 1290, 6.5,   795, 1080, 7.0,
            760, 805, 7.5,    745, 610, 7.5,    765, 420, 8.0,    660, 230, 8.0,    490, 120, 8.5,    310, 45, 8.5,
            175, 55, 9.0,     92, 60, 9.0,
            87, 43, 10,       118, -10, 10,     138, -80, 10,     142, -160, 10,    130, -240, 10,    112, -320, 10,   95, -400, 10,
        };
        /// <summary>The placed point where the water goes over the falls: it and the points before it stand above them.</summary>
        public const int WillowmereLip = 1;
        /// <summary>The placed point at the village pond: from the foot of the falls to here the water is level.</summary>
        public const int WillowmerePond = 15;
        /// <summary>Height of the falls at the head of the home valley (m). The land above them is a step higher.</summary>
        public const double WillowmereFalls = 15.0;
        /// <summary>Altitude of the village green (game height 0).</summary>
        public const double WillowmereGreen = 60.0;

        // ---- great rivers drawn by hand: x, z, height of the valley floor (m). The rest find their own way. ----
        public sealed class Corridor
        {
            public readonly string Name; public readonly double[] P;
            public Corridor(string name, params double[] p)
            {
                Name = name; P = p;
                for (int k = 0; k + 2 < p.Length; k += 3) Place(p[k], p[k + 1], out p[k], out p[k + 1]);
            }
        }

        public static readonly Corridor[] Corridors =
        {
            new Corridor("The Silverrun",
                -9, 30, 1500,  -5, 21, 420,   -1, 11, 160,    0.6, 2.0, 75,   0.07, 0.06, 58,
                -2, -5, 52,    -5, -11, 46,   -12, -19, 36,   -22, -30, 20,   -33, -45, 4,    -39, -50, 0),
            new Corridor("The Greywater",
                31, 57, 1700,  22, 40, 620,   15, 22, 240,    11, 6, 120,     6, -5, 70,      -5, -11, 46),
            new Corridor("The Varen",
                -5, 70, 500,   -30, 75, 240,  -60, 70, 130,   -95, 62, 80,    -130, 50, 45,   -165, 38, 15,   -192, 32, 0),
            new Corridor("The Reedwater",
                16, -52, 1500, 8, -70, 300,   4, -95, 110,    8, -125, 40,    14, -150, 8,    18, -176, 0),
            new Corridor("The Fangwater",
                62, 20, 1500,  80, 25, 1150,  110, 28, 950,   150, 22, 520,   175, 30, 430,   200, 32, 300,   222, 28, 80,   240, 24, 0),
            new Corridor("The Coil",
                70, -50, 1300, 105, -70, 900, 140, -95, 500,  150, -130, 150, 140, -165, 20,  135, -181, 0),
        };

        // No range reaches farther from its line than this (km): twice its widest half-width at its broadest, plus the apron.
        private const double RidgeReach = 2 * 17 * 1.35 + 12 + 1;

        /// <summary>The drawn average height of the land (m) at a place, given its distance from the sea (km).</summary>
        public static double Macro(double x, double z, double coastKm)
        {
            double d = Math.Max(0, coastKm);
            double e = 8 + 150 * (1 - Math.Exp(-d / 60));

            for (int i = 0; i < Raised.Length; i++) e += Raised[i].At(x, z);
            for (int i = 0; i < Lowered.Length; i++) e *= 1 - Lowered[i].At(x, z);

            // Ranges: the highest range at this spot wins; its foothills reach out past the main slope.
            // The lines are bent and their width varies, so no range is an even wall.
            double bx = x + 7 * N2(x, z, 55, 3, 61), bz = z + 7 * N2(x, z, 55, 3, 62);
            double widthNoise = 0.8 + 0.55 * (0.5 + 0.5 * N2(x, z, 38, 2, 63));
            double crestNoise = 0.9 + 0.45 * N2(x, z, 26, 3, 21);
            double range = 0, crestHere = 0;
            for (int r = 0; r < Ridges.Length; r++)
            {
                Ridge ridge = Ridges[r];
                if (bx < ridge.MinX - RidgeReach || bx > ridge.MaxX + RidgeReach || bz < ridge.MinZ - RidgeReach || bz > ridge.MaxZ + RidgeReach) continue;
                double[] p = ridge.P;
                for (int k = 0; k + 7 < p.Length; k += 4)
                {
                    double t = SegmentT(bx, bz, p[k], p[k + 1], p[k + 4], p[k + 5], out double dist);
                    double crest = Field.Lerp(p[k + 2], p[k + 6], t), half = Field.Lerp(p[k + 3], p[k + 7], t) * widthNoise;
                    double u = dist / (2 * half);
                    double main = u < 1 ? (1 - u * u) * (1 - u * u) : 0;
                    double v = dist / (2 * half + 12);
                    double apron = v < 1 ? 0.12 * (1 - v * v) * (1 - v * v) : 0;
                    double here = crest * (main * crestNoise + apron);
                    if (here > range) { range = here; crestHere = crest * (main + apron); }
                }
            }
            // Side ranges and foothill ridges on the flanks.
            double spur = 1 - Math.Abs(N2(x, z, 22, 3, 64));
            range += 0.3 * crestHere * (spur * spur - 0.45) * Field.Smooth(0, 0.5, crestHere / 2500);
            if (range < 0) range = 0;
            e += range;

            for (int i = 0; i < Peaks.Length; i++)
            {
                Peak pk = Peaks[i];
                double r = Math.Sqrt((x - pk.X) * (x - pk.X) + (z - pk.Z) * (z - pk.Z)) / pk.Radius;
                if (r >= 1) continue;
                e += pk.Flat ? pk.Add * (1 - Field.Smooth(0.62, 1.0, r)) : pk.Add * (1 - r * r) * (1 - r * r);
            }

            for (int i = 0; i < Passes.Length; i++)
            {
                Pass ps = Passes[i];
                double r = Math.Sqrt((x - ps.X) * (x - ps.X) + (z - ps.Z) * (z - ps.Z)) / ps.Radius;
                if (r < 3) e = Math.Min(e, ps.Floor + 1200 * r * r);
            }

            // Drawn rivers: a valley along the line, fading out a few kilometres to each side.
            Wander(x, z, out double rx, out double rz);
            for (int c = 0; c < Corridors.Length; c++)
            {
                double[] p = Corridors[c].P;
                for (int k = 0; k + 5 < p.Length; k += 3)
                {
                    double t = SegmentT(rx, rz, p[k], p[k + 1], p[k + 3], p[k + 4], out double dist);
                    if (dist > 9) continue;
                    double floor = Field.Lerp(p[k + 2], p[k + 5], t);
                    double side = 40 + 0.05 * floor;                 // valley sides rise faster in the mountains
                    double valley = floor + side * Math.Max(0, dist - 0.4);
                    if (valley < e) e = Field.Lerp(valley, e, Field.Smooth(5, 9, dist));
                }
            }
            return Math.Max(1, e);
        }

        // Drawn rivers are straight lines between their points; this bends them into natural curves,
        // except within a few kilometres of Willowmere, where the river must meet the old valley exactly.
        private static void Wander(double x, double z, out double wx, out double wz)
        {
            double free = Field.Smooth(2.5, 10, Math.Sqrt(x * x + z * z));
            wx = x + free * (3.2 * N2(x, z, 19, 2, 71) + 1.1 * N2(x, z, 5, 2, 73));
            wz = z + free * (3.2 * N2(x, z, 19, 2, 72) + 1.1 * N2(x, z, 5, 2, 74));
        }

        /// <summary>How close a place is to a drawn river: 1 on the line, 0 beyond <paramref name="reachKm"/>.</summary>
        public static double RiverHint(double x, double z, double reachKm)
        {
            double best = 0;
            Wander(x, z, out x, out z);
            for (int c = 0; c < Corridors.Length; c++)
            {
                double[] p = Corridors[c].P;
                for (int k = 0; k + 5 < p.Length; k += 3)
                {
                    SegmentT(x, z, p[k], p[k + 1], p[k + 3], p[k + 4], out double dist);
                    if (dist < reachKm) best = Math.Max(best, 1 - dist / reachKm);
                }
            }
            return best;
        }

        /// <summary>How easily the rock wears away here (about 0.5 hard to 2 soft). Hard bands make ridges and gorges, soft ones wide valleys.</summary>
        public static double Softness(double x, double z)
        {
            return Math.Exp(0.55 * N2(x, z, 16, 4, 51)) * (1 + 0.22 * N2(x, z, 2.6, 2, 52));
        }

        /// <summary>Sea-floor depth (negative metres) from the distance to land (km).</summary>
        public static double SeaFloor(double x, double z, double seaKm)
        {
            double shelfWidth = 16 + 11 * N2(x, z, 90, 2, 31);                       // 5 to 27 km of shelf
            // Close inshore: wading depth off the beach, 5 m at 200 m out, 10 m at 600 m, then the wide shelf.
            double m = seaKm * 1000.0;
            double inshore = 1.2 * (1 - Math.Exp(-m / 60.0)) + 6.0 * (1 - Math.Exp(-m / 400.0)) + 10.0 * (1 - Math.Exp(-m / 2500.0));
            double shelf = -(0.3 + inshore + 132 * Field.Smooth(0, shelfWidth, seaKm));
            double slope = -2650 * Field.Smooth(shelfWidth, shelfWidth + 45, seaKm);
            double plain = -260 * N2(x, z, 45, 4, 32) * Field.Smooth(shelfWidth + 10, shelfWidth + 60, seaKm);
            return shelf + slope + plain;
        }

        /// <summary>Rain shadow and climate: how wet the wind from the western sea leaves each place (about 0.15 to 2.5).</summary>
        public static double BaseRain(double x, double z)
        {
            // Wetter in the warm south, drier and frozen in the far north.
            double south = Field.Smooth(-40, -170, z), north = Field.Smooth(120, 200, z);
            return 1.0 + 0.7 * south - 0.35 * north;
        }

        private static double SegmentT(double x, double z, double ax, double az, double bx, double bz, out double dist)
        {
            double vx = bx - ax, vz = bz - az, wx = x - ax, wz = z - az;
            double l2 = vx * vx + vz * vz;
            double t = l2 > 1e-12 ? Field.Clamp((wx * vx + wz * vz) / l2, 0, 1) : 0;
            double px = ax + vx * t - x, pz = az + vz * t - z;
            dist = Math.Sqrt(px * px + pz * pz);
            return t;
        }
    }
}
