using System;
using System.Collections.Generic;

namespace Ninefold.PlanetCore
{
    /// <summary>
    /// What a water carries, each from 0 to 1: <see cref="Silt"/> (mud, brown), <see cref="Milk"/> (rock flour
    /// from under glaciers, pale grey-green), <see cref="Peat"/> (the tea brown of bog and forest water), and
    /// <see cref="Sea"/>, how much of it is sea water (0 in a river, 1 in the sea, between in a river's mouth).
    /// </summary>
    public struct WaterTone
    {
        public double Silt, Milk, Peat, Sea;

        public static WaterTone Mix(WaterTone a, WaterTone b, double t)
        {
            WaterTone m;
            m.Silt = a.Silt + (b.Silt - a.Silt) * t; m.Milk = a.Milk + (b.Milk - a.Milk) * t;
            m.Peat = a.Peat + (b.Peat - a.Peat) * t; m.Sea = a.Sea + (b.Sea - a.Sea) * t;
            return m;
        }
    }

    /// <summary>
    /// The colour of water seen from above, by ONE rule for a brook, a river, a lake and the sea: light goes
    /// down to the bed and comes back, and the water takes it away on the way, red first, then green, blue
    /// last. So shallow water shows its bed, a few metres are green-blue and deep water is dark blue, whatever
    /// the water is called. What the water carries (<see cref="WaterTone"/>) hides the bed sooner and gives
    /// the water its own colour. Colours are linear red, green, blue from 0 to 1.
    /// </summary>
    public static class WaterColour
    {
        /// <summary>How much of the light clear water takes away per metre travelled: red, green, blue.</summary>
        public static readonly double[] Clear = { 0.38, 0.060, 0.022 };
        /// <summary>The colour of deep clear water (what comes back out of it when no bed is seen).</summary>
        public static readonly double[] ClearBody = { 0.012, 0.130, 0.260 };
        /// <summary>The colours of water full of silt, of glacier milk and of peat, and how much light each takes away per metre when the water is full of it.</summary>
        public static readonly double[] SiltBody = { 0.300, 0.215, 0.110 }, MilkBody = { 0.330, 0.480, 0.470 }, PeatBody = { 0.060, 0.030, 0.008 };
        public static readonly double[] SiltDims = { 3.2, 3.4, 3.8 }, MilkDims = { 1.5, 1.4, 1.5 }, PeatDims = { 0.5, 1.1, 2.4 };

        /// <summary>
        /// The colour of water <paramref name="depth"/> metres deep carrying <paramref name="tone"/> over a bed
        /// of the given colour. Sea water thins what a river carries (<see cref="WaterTone.Sea"/>).
        /// </summary>
        public static void Of(double depth, WaterTone tone, double bedR, double bedG, double bedB, out double r, out double g, out double b)
        {
            double fresh = 1 - Math.Min(1.0, Math.Max(0.0, tone.Sea));
            double silt = tone.Silt * fresh, milk = tone.Milk * fresh, peat = tone.Peat * fresh;
            double path = 2.0 * Math.Max(0.0, depth);                                  // down to the bed and back
            double load = Math.Min(1.0, silt + milk + peat);
            double share = silt + milk + peat > 1e-9 ? load / (silt + milk + peat) : 0.0;
            r = One(0, path, silt, milk, peat, load, share, bedR);
            g = One(1, path, silt, milk, peat, load, share, bedG);
            b = One(2, path, silt, milk, peat, load, share, bedB);
        }

        private static double One(int c, double path, double silt, double milk, double peat, double load, double share, double bed)
        {
            double dims = Clear[c] + silt * SiltDims[c] + milk * MilkDims[c] + peat * PeatDims[c];
            double body = ClearBody[c] * (1 - load) + (silt * SiltBody[c] + milk * MilkBody[c] + peat * PeatBody[c]) * share;
            double through = Math.Exp(-dims * path);
            return bed * through + body * (1 - through);
        }

        /// <summary>How many metres down a bed can still be made out through water carrying this (about 1 part in 20 of the light comes back).</summary>
        public static double Sight(WaterTone tone)
        {
            double fresh = 1 - Math.Min(1.0, Math.Max(0.0, tone.Sea));
            double dims = Clear[1] + fresh * (tone.Silt * SiltDims[1] + tone.Milk * MilkDims[1] + tone.Peat * PeatDims[1]);
            return 3.0 / (2.0 * dims);
        }
    }

    public sealed partial class Continent
    {
        private volatile bool _toned;
        private readonly object _toneLock = new object();

        // What the land gives the water that runs off it at a place of the baked map.
        private void RunoffTone(double u, double v, double altitude, double slope, out double silt, out double milk, out double peat)
        {
            double rain = Climate != null ? Climate.RainAt(u, v) : 1.0, ash = Climate != null ? Climate.AshAt(u, v) : 0.0;
            double snowLine = SnowLine(v);
            // Melt water from under lasting snow and ice carries ground rock.
            milk = Smooth(snowLine - 500.0, snowLine + 200.0, altitude);
            // Bare dry country and ash wash away as mud whenever it rains; soft lowland banks give a little.
            double dry = 1 - Smooth(0.25, 0.70, rain);
            silt = Math.Max(Math.Max(0.80 * dry, 0.90 * ash), 0.30 * (1 - Smooth(150.0, 500.0, altitude)) * (1 - Smooth(0.001, 0.006, slope)));
            // Wet, cool, level ground under trees or bog steeps the water like tea.
            peat = 0.75 * Smooth(0.95, 1.6, rain) * (1 - Smooth(0.004, 0.03, slope)) * (1 - Smooth(PlanetRules.TreeLine - 300, PlanetRules.TreeLine + 300, altitude)) * (1 - milk);
        }

        /// <summary>
        /// Works out what every river and lake carries, once (a fraction of a second). The water of a river at
        /// a place is the mix of everything that has run into it above, each part counted by how much land it
        /// drains: where two rivers join, the water below is between the two and nearer the bigger one. Mud
        /// settles and milk clears slowly along the way and quickly in a lake, so a river leaves a lake clearer
        /// than it came in.
        /// </summary>
        public void EnsureTones()
        {
            if (_toned) return;
            lock (_toneLock)
            {
                if (_toned) return;
                List<Reach> reaches = Rivers.Reaches;
                int n = reaches.Count;
                var kids = new List<int>[n];
                for (int ri = 0; ri < n; ri++)
                {
                    Reach r = reaches[ri];
                    r.Tone = new float[r.Count * 3];
                    if (r.Parent >= 0 && r.ParentIndex >= 0 && r.Parent != ri)
                    {
                        if (kids[r.Parent] == null) kids[r.Parent] = new List<int>();
                        kids[r.Parent].Add(ri);
                    }
                }
                int lakes = Lakes.Lakes.Count;
                var lakeTone = new double[(lakes + 1) * 4];                              // silt, milk, peat, weight
                bool lakesKnown = false;
                var done = new int[n];
                for (int pass = 1; pass <= 3; pass++)
                {
                    for (int ri = 0; ri < n; ri++) ToneReach(ri, kids, done, pass, lakesKnown ? lakeTone : null);
                    // A lake holds the mix of all that runs into it, less what has settled.
                    var sum = new double[(lakes + 1) * 4];
                    for (int ri = 0; ri < n; ri++)
                    {
                        Reach r = reaches[ri];
                        for (int i = 1; i < r.Count; i++)
                        {
                            int id = r.Lake[i];
                            if (id == 0 || r.Lake[i - 1] == id || id > lakes) continue;
                            double w = Math.Max(0.01, r.AreaKm2[i - 1]);
                            int o = id * 4, t = (i - 1) * 3;
                            sum[o] += r.Tone[t] * w; sum[o + 1] += r.Tone[t + 1] * w; sum[o + 2] += r.Tone[t + 2] * w; sum[o + 3] += w;
                        }
                    }
                    for (int id = 1; id <= lakes; id++)
                    {
                        int o = id * 4;
                        double w = sum[o + 3];
                        lakeTone[o] = w > 0 ? sum[o] / w * LakeKeepsSilt : 0; lakeTone[o + 1] = w > 0 ? sum[o + 1] / w * LakeKeepsMilk : 0;
                        lakeTone[o + 2] = w > 0 ? sum[o + 2] / w * LakeKeepsPeat : 0; lakeTone[o + 3] = w;
                    }
                    lakesKnown = true;
                }
                for (int id = 1; id <= lakes; id++)
                {
                    LakeInfo lake = Lakes.Lakes[id - 1];
                    lake.Silt = lakeTone[id * 4]; lake.Milk = lakeTone[id * 4 + 1]; lake.Peat = lakeTone[id * 4 + 2];
                }
                _toned = true;
            }
        }

        private const double LakeKeepsSilt = 0.15, LakeKeepsMilk = 0.35, LakeKeepsPeat = 0.85;
        private const double SiltRuns = 500_000.0, MilkRuns = 90_000.0, PeatRuns = 250_000.0;       // metres over which each falls to a third

        private void ToneReach(int ri, List<int>[] kids, int[] done, int pass, double[] lakeTone)
        {
            if (done[ri] == pass) return;
            done[ri] = pass;
            List<Reach> reaches = Rivers.Reaches;
            List<int> mine = kids[ri];
            if (mine != null) foreach (int kid in mine) ToneReach(kid, kids, done, pass, lakeTone);
            Reach r = reaches[ri];
            float[] tone = r.Tone;
            int last = r.Count - 1;
            for (int i = 0; i <= last; i++)
            {
                int id = r.Lake[i];
                if (id != 0 && lakeTone != null && id * 4 + 3 < lakeTone.Length && lakeTone[id * 4 + 3] > 0)
                {
                    tone[i * 3] = (float)lakeTone[id * 4]; tone[i * 3 + 1] = (float)lakeTone[id * 4 + 1]; tone[i * 3 + 2] = (float)lakeTone[id * 4 + 2];
                    continue;
                }
                double before = i > 0 ? Math.Max(0.0, r.AreaKm2[i - 1]) : 0.0;
                double silt = 0, milk = 0, peat = 0, weight = 0;
                if (i > 0)
                {
                    double dx = r.X[i] - r.X[i - 1], dz = r.Z[i] - r.Z[i - 1], d = Math.Sqrt(dx * dx + dz * dz);
                    silt = tone[i * 3 - 3] * Math.Exp(-d / SiltRuns) * before; milk = tone[i * 3 - 2] * Math.Exp(-d / MilkRuns) * before; peat = tone[i * 3 - 1] * Math.Exp(-d / PeatRuns) * before;
                    weight = before;
                }
                double joined = 0;
                if (mine != null)
                    foreach (int kid in mine)
                    {
                        Reach k = reaches[kid];
                        if (k.ParentIndex != i) continue;
                        int e = k.Count - 1;
                        double w = Math.Max(0.0, k.AreaKm2[e]);
                        silt += k.Tone[e * 3] * w; milk += k.Tone[e * 3 + 1] * w; peat += k.Tone[e * 3 + 2] * w;
                        joined += w;
                    }
                weight += joined;
                double own = Math.Max(i == 0 ? 0.01 : 0.0, r.AreaKm2[i] - before - joined);
                if (own > 0 || weight <= 0)
                {
                    if (own <= 0) own = 0.01;
                    int a = Math.Max(0, i - 1), c = Math.Min(last, i + 1);
                    double run = Math.Sqrt((r.X[c] - r.X[a]) * (double)(r.X[c] - r.X[a]) + (r.Z[c] - r.Z[a]) * (double)(r.Z[c] - r.Z[a]));
                    double slope = run > 1 ? Math.Max(0.0, r.Surface[a] - r.Surface[c]) / run : 0.0;
                    RunoffTone(r.X[i], r.Z[i], r.Surface[i], slope, out double s, out double m, out double p);
                    silt += s * own; milk += m * own; peat += p * own; weight += own;
                }
                silt /= weight; milk /= weight; peat /= weight;
                if (id != 0 && (i == 0 || r.Lake[i - 1] == 0)) { silt *= LakeKeepsSilt; milk *= LakeKeepsMilk; peat *= LakeKeepsPeat; }   // first pass: the lake is not known yet
                tone[i * 3] = (float)silt; tone[i * 3 + 1] = (float)milk; tone[i * 3 + 2] = (float)peat;
            }
        }

        /// <summary>
        /// What the water of a river carries along a stretch (point <paramref name="i"/> to the next,
        /// <paramref name="u"/> from 0 to 1). It changes evenly along the river; a stream that joins a river
        /// comes to the river's own water over its last stretch, and a river that ends in the sea turns to sea
        /// water along its estuary, so there is no edge of colour at a junction or at a mouth.
        /// </summary>
        public WaterTone ToneOf(int reach, int i, double u)
        {
            EnsureTones();
            Reach r = Rivers.Reaches[reach];
            int last = r.Count - 1;
            if (i < 0) i = 0; else if (i > last - 1) i = Math.Max(0, last - 1);
            if (u < 0) u = 0; else if (u > 1) u = 1;
            float[] t = r.Tone;
            int a = i * 3, b = Math.Min(last, i + 1) * 3;
            WaterTone at;
            double s1 = t[b], m1 = t[b + 1], p1 = t[b + 2], sea0 = SeaShare(r, i), sea1 = SeaShare(r, Math.Min(last, i + 1));
            if (i + 1 == last && r.Parent >= 0 && r.ParentIndex >= 0)
            {
                // The last stretch of a stream that joins: it ends as the river's water at the junction.
                Reach parent = Rivers.Reaches[r.Parent];
                int j = Math.Min(parent.Count - 1, r.ParentIndex) * 3;
                s1 = parent.Tone[j]; m1 = parent.Tone[j + 1]; p1 = parent.Tone[j + 2];
                sea1 = SeaShare(parent, Math.Min(parent.Count - 1, r.ParentIndex));
            }
            at.Silt = t[a] + (s1 - t[a]) * u; at.Milk = t[a + 1] + (m1 - t[a + 1]) * u; at.Peat = t[a + 2] + (p1 - t[a + 2]) * u;
            at.Sea = sea0 + (sea1 - sea0) * u;
            return at;
        }

        /// <summary>
        /// What the water carries at each point of <see cref="Ribbon"/> for the same stretch: four numbers a
        /// point (silt, milk, peat, share of sea water), ready to be the strip's vertex colours.
        /// </summary>
        public float[] RibbonTone(int reach, int i)
        {
            int n = Rivers.Channel(reach, i).Length / 2;
            var tones = new float[n * 4];
            for (int k = 0; k < n; k++)
            {
                WaterTone t = ToneOf(reach, i, n > 1 ? (double)k / (n - 1) : 0.0);
                tones[k * 4] = (float)t.Silt; tones[k * 4 + 1] = (float)t.Milk; tones[k * 4 + 2] = (float)t.Peat; tones[k * 4 + 3] = (float)t.Sea;
            }
            return tones;
        }

        // How much of an estuary's water is the sea's: none above the reach of the tide, all at the mouth.
        private static double SeaShare(Reach r, int i)
        {
            float[] flare = r.Flare;
            if (flare == null) return 0.0;
            double most = flare[flare.Length - 1] - 1.0;
            return most > 1e-6 ? Math.Min(1.0, Math.Max(0.0, (flare[i] - 1.0) / most)) : 0.0;
        }

        /// <summary>What the water at a wet place carries (pass the place's <see cref="Sample"/>); nothing on dry ground.</summary>
        public WaterTone ToneAt(GroundSample g)
        {
            WaterTone tone = default;
            if (!g.Wet) return tone;
            if (g.Kind == WaterKind.Sea) { tone.Sea = 1; return tone; }
            EnsureTones();
            if (g.Kind == WaterKind.Lake && g.Lake != null) { tone.Silt = g.Lake.Silt; tone.Milk = g.Lake.Milk; tone.Peat = g.Lake.Peat; return tone; }
            if (g.Kind == WaterKind.River && g.Reach >= 0) return ToneOf(g.Reach, g.Stretch, g.Along);
            return tone;
        }
    }
}
