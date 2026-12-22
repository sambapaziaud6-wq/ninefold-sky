using System;
using System.Collections.Generic;
using System.IO;

namespace Ninefold.PlanetCore
{
    public enum WaterKind : byte { None, Sea, Lake, River, Lava }

    /// <summary>Everything about one spot of the continent: the ground, and the water over it if any.</summary>
    public struct GroundSample
    {
        /// <summary>Altitude of the solid ground, metres above the sea.</summary>
        public double Ground;
        /// <summary>Altitude of the water surface here, or NaN where the ground is dry.</summary>
        public double Water;
        public WaterKind Kind;
        /// <summary>Unit direction and speed (m/s) of the current; zero in still water.</summary>
        public double FlowX, FlowZ, Speed;
        /// <summary>The river or stream whose channel or banks this is (index into the river list), or -1.</summary>
        public int Reach;
        /// <summary>Metres from the middle of that river, and its half width.</summary>
        public double RiverDistance, RiverHalfWidth;
        public bool DryWash;
        public LakeInfo Lake;
        /// <summary>0..1: how much this is beach sand shaped by waves.</summary>
        public double Beach;
        /// <summary>Slope of the broad land here (rise over run), before fine detail.</summary>
        public double BroadSlope;

        public double Depth => double.IsNaN(Water) ? 0.0 : Math.Max(0.0, Water - Ground);
        public bool Wet => !double.IsNaN(Water) && Water > Ground;
    }

    /// <summary>
    /// A levelled building site: a village green, a town, a sect's terrace. The ground is flat at
    /// <see cref="Altitude"/> out to <see cref="Inner"/> metres from the middle and eases back into the
    /// natural land by <see cref="Outer"/>. Rivers still cut their channel through it.
    /// </summary>
    public sealed class Pad
    {
        public double X, Z, Altitude, Inner, Outer;
    }

    /// <summary>
    /// The finished ground of the home continent. One function answers for everything that needs the land:
    /// the tiles under the player's feet, the far hills, the map, where water lies and how deep.
    /// Built from the baked height map (broad shape, 250 m cells) plus fine relief, river channels with
    /// banks, lake basins and wave-built beaches. Safe to call from several threads at once.
    /// </summary>
    public sealed class Continent
    {
        public readonly Dem Dem;
        public readonly RiverNet Rivers;
        public readonly LakeMap Lakes;
        public readonly int Seed;

        public Continent(Dem dem, RiverNet rivers, LakeMap lakes, int seed = 9137)
        {
            Dem = dem; Rivers = rivers; Lakes = lakes; Seed = seed;
        }

        /// <summary>Loads hearthland.dem, hearthland.rivers and hearthland.lakes from a folder.</summary>
        public static Continent Load(string folder)
        {
            using (FileStream d = File.OpenRead(Path.Combine(folder, "hearthland.dem")))
            using (FileStream r = File.OpenRead(Path.Combine(folder, "hearthland.rivers")))
            using (FileStream l = File.OpenRead(Path.Combine(folder, "hearthland.lakes")))
                return new Continent(Dem.Load(d), RiverNet.Load(r), LakeMap.Load(l));
        }

        public static Continent Load(Stream dem, Stream rivers, Stream lakes)
        {
            return new Continent(Dem.Load(dem), RiverNet.Load(rivers), LakeMap.Load(lakes));
        }

        public bool Covers(double x, double z, double margin = 0) => Dem.Covers(x, z, margin);

        // ---- building sites ----
        private const double PadBlock = 2000.0;
        private readonly Dictionary<long, List<Pad>> _pads = new Dictionary<long, List<Pad>>();

        private static long PadKey(int bx, int bz) => ((long)bx << 32) ^ (uint)bz;

        /// <summary>Registers a levelled site. Do this while loading, before any thread reads the ground.</summary>
        public void AddPad(Pad pad)
        {
            int bx0 = (int)Math.Floor((pad.X - pad.Outer) / PadBlock), bx1 = (int)Math.Floor((pad.X + pad.Outer) / PadBlock);
            int bz0 = (int)Math.Floor((pad.Z - pad.Outer) / PadBlock), bz1 = (int)Math.Floor((pad.Z + pad.Outer) / PadBlock);
            for (int bz = bz0; bz <= bz1; bz++)
                for (int bx = bx0; bx <= bx1; bx++)
                {
                    long key = PadKey(bx, bz);
                    if (!_pads.TryGetValue(key, out List<Pad> list)) { list = new List<Pad>(); _pads[key] = list; }
                    list.Add(pad);
                }
        }

        /// <summary>The natural ground this site would stand on: the average of the broad land over its inner circle.</summary>
        public double SiteAltitude(double x, double z, double radius)
        {
            double sum = Dem.At(x, z); int count = 1;
            for (int k = 0; k < 8; k++)
            {
                double a = k * Math.PI / 4;
                sum += Dem.At(x + Math.Cos(a) * radius * 0.7, z + Math.Sin(a) * radius * 0.7); count++;
            }
            return sum / count;
        }

        private double ApplyPads(double x, double z, double natural, ref double calm)
        {
            if (_pads.Count == 0) return natural;
            if (!_pads.TryGetValue(PadKey((int)Math.Floor(x / PadBlock), (int)Math.Floor(z / PadBlock)), out List<Pad> list)) return natural;
            for (int k = 0; k < list.Count; k++)
            {
                Pad pad = list[k];
                double dx = x - pad.X, dz = z - pad.Z, d2 = dx * dx + dz * dz;
                if (d2 >= pad.Outer * pad.Outer) continue;
                double t = Smooth(pad.Inner, pad.Outer, Math.Sqrt(d2));
                natural = pad.Altitude + (natural - pad.Altitude) * t;
                calm *= t;
            }
            return natural;
        }

        /// <summary>Altitude of the ground. <paramref name="grid"/> is the spacing of the mesh that will use it
        /// (0 for exact): narrow brooks are widened to two mesh cells so the mesh can hold them.</summary>
        public double Height(double x, double z, double grid = 0) => Sample(x, z, grid).Ground;

        /// <summary>The broad shape only (no fine relief, no channels): for far views and maps.</summary>
        public double HeightBroad(double x, double z) => Dem.At(x, z);

        private static double Smooth(double a, double b, double v)
        {
            double t = (v - a) / (b - a);
            if (t <= 0) return 0; if (t >= 1) return 1;
            return t * t * (3 - 2 * t);
        }

        /// <summary>How far below the valley floor the water runs (the same rule the bake used).</summary>
        public static double Freeboard(double depth) => 0.25 + 0.3 * depth;

        /// <summary>Fine relief the height map is too coarse to hold: swells and hollows on the plains,
        /// knolls on the hills, spurs and gullies on the mountain sides.</summary>
        public double Detail(double x, double z, double slope)
        {
            var p = new Vec3d(x, 0, z);
            double s = Math.Min(slope, 0.6);
            double soft = Noise.Fbm(p, 420.0, 3, 0.5, Seed + 11);
            double mix = Smooth(0.15, 0.45, slope);
            double big = soft;
            if (mix > 0) big += mix * ((Noise.Ridged(p, 300.0, 3, 0.5, Seed + 23) - 0.45) * 1.2 - soft);
            double fine = Noise.Fbm(p, 26.0, 2, 0.5, Seed + 37);
            return (2.5 + 55.0 * s) * big + (0.15 + 1.2 * s) * fine;
        }

        /// <summary>A sandy shore in cross-section: height above still water at d metres inland (negative: out in the water).</summary>
        public static double BeachProfile(double d, double dune)
        {
            if (d < 0) { double off = -d; return -(0.9 * (1 - Math.Exp(-off / 9.0)) + off / 28.0); }
            double face = 1.5 * (1 - Math.Exp(-d / 9.0));                                // the wave-washed slope up to the berm
            double trough = 0.25 * Smooth(25, 55, d) * (1 - Smooth(60, 90, d));          // the dry flat behind it dips a little
            double u = (d - 88.0) / 38.0;
            return face - trough + dune * Math.Exp(-u * u) * Smooth(15, 50, d);          // then the dune ridge
        }

        public GroundSample Sample(double x, double z, double grid = 0)
        {
            var g = new GroundSample { Water = double.NaN, Reach = -1 };
            double h = Dem.At(x, z, out double gx, out double gz, out double low);
            double slope = Math.Sqrt(gx * gx + gz * gz);
            g.BroadSlope = slope;
            var p = new Vec3d(x, 0, z);
            bool seaNear = low < 0;

            RiverSample rs = Rivers.Sample(x, z);
            bool river = rs.Near && rs.Lake == 0;

            // ---- still water nearby: a lake, or the sea ----
            LakeInfo lake = Lakes.Near(x, z, out double hold);
            double level = lake != null ? lake.Level : 0.0;
            double rel = h - level;
            bool shoreZone = Math.Abs(rel) < 9.0 && (lake != null || seaNear);
            double shoreHold = lake != null ? hold : 1.0;

            // ---- how much fine relief is allowed here ----
            double calm = 1.0;
            double half = 0, bankRun = 0, reach = 0, free = 0, beyond = 0;
            if (river)
            {
                half = Math.Max(rs.HalfWidth, 0.75 * grid);
                free = Freeboard(rs.Depth);
                bankRun = Math.Max(1.6 * free, 0.8 * grid);
                reach = Math.Min(120.0, Math.Max(14.0, 10.0 + 4.0 * rs.HalfWidth)) + grid;
                beyond = rs.Distance - half - bankRun;
                calm = Smooth(0.0, 2.5 * reach, beyond);
            }
            double rocky = Smooth(0.09, 0.20, slope);
            if (shoreZone)
            {
                double still = Smooth(0.4, 6.0, Math.Abs(rel)) * (1 - rocky) + rocky * Smooth(-1.0, 3.0, Math.Abs(rel));
                if (lake != null && rel < 0) still = 0;                                   // lake beds are smooth silt
                calm *= 1 - shoreHold * (1 - still);
            }
            else if (lake != null && rel < 0) calm *= 1 - hold;
            double padCalm = 1.0;
            double site = ApplyPads(x, z, h, ref padCalm);
            calm *= padCalm;
            double natural = site + (calm > 0 ? calm * Detail(x, z, slope) : 0.0);

            // ---- the shore: wave-built beach on gentle coasts ----
            if (shoreZone && rocky < 1)
            {
                double wiggle = 1.4 * Noise.Fbm(p, 230.0, 3, 0.5, Seed + 51) * (1 - Smooth(4.0, 9.0, Math.Abs(rel)));
                double d = (rel + wiggle) / Math.Max(slope, 0.004);
                double inland = lake != null ? 0.4 : 1.0;                                 // lake beaches are narrow and have no dunes
                if (d > -160 && d < 200 * inland)
                {
                    double sandy = Smooth(-0.25, 0.10, Noise.Fbm(p, 2600.0, 2, 0.5, Seed + 53)) * (1 - rocky) * shoreHold;
                    if (lake != null && lake.Lava) sandy = 0;
                    double w = (d >= 0 ? 1 - Smooth(110 * inland, 200 * inland, d) : 1 - Smooth(60, 160, -d)) * sandy;
                    if (w > 0)
                    {
                        double duneHeight = lake != null ? 0.0 : 2.2 + 2.6 * (0.5 + 0.5 * Noise.Fbm(p, 310.0, 2, 0.5, Seed + 57));
                        double shore = level + BeachProfile(d, duneHeight);
                        natural += (shore - natural) * w;
                        g.Beach = w * (1 - Smooth(95 * inland, 150 * inland, d));
                    }
                }
            }

            double ground = natural;

            // ---- the river: channel, banks, and the eased ground beside them ----
            if (river)
            {
                g.Reach = rs.Reach; g.RiverDistance = rs.Distance; g.RiverHalfWidth = rs.HalfWidth; g.DryWash = rs.Dry;
                double surf = rs.Surface;
                if (surf < level && lake == null) surf = level;                          // tidal reach: never below the sea
                double depth = rs.Dry ? Math.Min(rs.Depth, 0.8) : rs.Depth;
                double top = surf + free;
                if (rs.Distance <= half)
                {
                    double u = rs.Distance / half;
                    double bed = surf - depth * (1 - u * u * u);
                    // Gravel bars and pools along the bed.
                    bed += 0.18 * depth * Noise.Fbm(p, 6.0 * (2 * half) + 20.0, 2, 0.5, Seed + 61) * (1 - u * u);
                    ground = Math.Min(bed, natural);
                }
                else if (beyond <= 0)
                {
                    double t = (rs.Distance - half) / bankRun;
                    ground = Math.Min(surf + free * t * t * (3 - 2 * t), Math.Max(natural, surf));
                }
                else if (beyond < reach)
                {
                    double t = Smooth(0, 1, beyond / reach);
                    ground = top + (natural - top) * t;
                }
                bool channel = rs.Distance <= half + 0.35 * bankRun;
                if (channel && !rs.Dry && ground < surf)
                {
                    g.Water = surf; g.Kind = WaterKind.River;
                    g.FlowX = rs.FlowX; g.FlowZ = rs.FlowZ; g.Speed = rs.Speed;
                }
            }

            g.Ground = ground;
            if (g.Kind == WaterKind.None)
            {
                if (lake != null && ground < lake.Level) { g.Water = lake.Level; g.Kind = lake.Lava ? WaterKind.Lava : WaterKind.Lake; g.Lake = lake; }
                else if (ground < 0)
                {
                    if (seaNear) { g.Water = 0; g.Kind = WaterKind.Sea; }
                    else g.Ground = 0.3;                                                  // dry land never lies below the sea
                }
            }
            return g;
        }
    }
}
