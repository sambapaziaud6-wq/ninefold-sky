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
        public static readonly double[] SiltBody = { 0.150, 0.115, 0.050 }, MilkBody = { 0.110, 0.180, 0.170 }, PeatBody = { 0.060, 0.030, 0.008 };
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
            // What comes back out of deep water is each part's colour counted by how much of the light that part
            // stops: clear water stops little, so a little silt already turns a river green-brown, never pale blue.
            double body = (Clear[c] * ClearBody[c] + silt * SiltDims[c] * SiltBody[c] + milk * MilkDims[c] * MilkBody[c] + peat * PeatDims[c] * PeatBody[c]) / dims;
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
            // Bare means what the cover rule calls desert and dry grass (rain under about 0.56): where meadow
            // and woods hold the soil, brooks run clear.
            double dry = 1 - Smooth(0.22, 0.56, rain);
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
                Joins(kids);
                _toned = true;
            }
        }

        // (Samba 23 Dec: "when it joins into the bigger one, it takes the color of the bigger river") Where a stream
        // joins, the river's stored tone at the joining point is already the mix. Read straight, the river turned to
        // that mix over the stretch ABOVE the joint, where nothing had joined yet. ToneOf keeps the river's own water
        // down to the joint and lets the mix complete over a few river widths below it. Per reach: its distance along
        // its points (m), and per joint: the point, the tone above less the stored mix, and how far below it completes.
        private double[][] _along;
        private Join[][] _joins;
        private struct Join { public int At; public double S, M, P, Over; }
        /// <summary>The mix below a joint completes over this many widths of the river there (at least <see cref="MixLeast"/> m).</summary>
        public const double MixWidths = 3.0, MixLeast = 60.0;
        /// <summary>
        /// A joining stream keeps its own water until this many of its own widths (at least <see cref="EndLeast"/> m)
        /// above the joint, then turns to the river's water: no stream changes colour hundreds of metres before it arrives.
        /// </summary>
        public const double EndWidths = 3.0, EndLeast = 30.0;
        /// <summary>A joining stream is all the river's water this far outside the river's nominal edge (the drawn edge can lie that much further out).</summary>
        public const double EndEdge = 8.0;

        private void Joins(List<int>[] kids)
        {
            List<Reach> reaches = Rivers.Reaches;
            int n = reaches.Count;
            _along = new double[n][];
            _joins = new Join[n][];
            for (int ri = 0; ri < n; ri++)
            {
                Reach r = reaches[ri];
                var a = new double[r.Count];
                for (int i = 1; i < r.Count; i++) a[i] = a[i - 1] + Math.Sqrt((r.X[i] - r.X[i - 1]) * (double)(r.X[i] - r.X[i - 1]) + (r.Z[i] - r.Z[i - 1]) * (double)(r.Z[i] - r.Z[i - 1]));
                _along[ri] = a;
                if (kids[ri] == null) continue;
                var at = new List<int>();
                foreach (int kid in kids[ri])
                {
                    int j = reaches[kid].ParentIndex;
                    if (j >= 1 && j < r.Count && r.Lake[j] == 0 && r.Lake[j - 1] == 0 && !at.Contains(j)) at.Add(j);
                }
                if (at.Count == 0) continue;
                at.Sort();
                var js = new Join[at.Count];
                for (int q = 0; q < at.Count; q++)
                {
                    int j = at[q];
                    float[] t = r.Tone;
                    js[q] = new Join
                    {
                        At = j,
                        S = t[j * 3 - 3] - t[j * 3], M = t[j * 3 - 2] - t[j * 3 + 1], P = t[j * 3 - 1] - t[j * 3 + 2],
                        Over = Math.Max(MixLeast, MixWidths * RiverNet.Width(r.AreaKm2[j])),
                    };
                }
                _joins[ri] = js;
            }
        }

        // The tone along a reach between stored points i and i+1 (u along that stretch): the straight reading plus,
        // for each joint, the part of the mix that has not happened yet there.
        private void JoinShift(int reach, int i, double u, ref double silt, ref double milk, ref double peat)
        {
            Join[] js = _joins != null ? _joins[reach] : null;
            if (js == null) return;
            double[] a = _along[reach];
            int last = a.Length - 1;
            double d = a[i] + (a[Math.Min(last, i + 1)] - a[i]) * u;
            foreach (Join j in js)
            {
                double w;
                if (j.At == i + 1) w = u;                           // the stretch above: none of the mix yet
                else if (j.At <= i) { double below = d - a[j.At]; if (below >= j.Over) continue; double x = below / j.Over; w = 1.0 - x * x * (3.0 - 2.0 * x); }
                else continue;
                silt += j.S * w; milk += j.M * w; peat += j.P * w;
            }
            if (silt < 0) silt = 0; if (milk < 0) milk = 0; if (peat < 0) peat = 0;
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
        /// <paramref name="u"/> from 0 to 1). It changes evenly along the river. A river keeps its own water down
        /// to where a stream joins and takes the mix over a few of its widths below; the stream comes to the
        /// river's water over its last few widths; a river that ends in the sea turns to sea water along its
        /// estuary. So there is no edge of colour at a junction or at a mouth, and nothing changes before it meets.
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
            if (r.Parent >= 0 && r.ParentIndex >= 0 && r.Parent != reach && _along != null)
            {
                // A stream that joins comes to the river's water before it reaches the river's edge.
                Reach parent = Rivers.Reaches[r.Parent];
                int pj = Math.Min(parent.Count - 1, r.ParentIndex);
                double[] al = _along[reach];
                double toJoint = al[last] - (al[i] + (al[Math.Min(last, i + 1)] - al[i]) * u);
                // The river's edge lies about its half width above the joint (the joint is on its middle line).
                double edge = (parent.Count >= 2 ? RiverNet.HalfAt(parent, Math.Min(parent.Count - 2, pj), pj >= parent.Count - 1 ? 1.0 : 0.0) : 0.0) + EndEdge;
                // The stream stays its own water (its stored tones) until a few of its widths above that.
                double turn = Math.Max(EndLeast, EndWidths * RiverNet.Width(r.AreaKm2[last]));
                if (toJoint < edge + turn)
                {
                    int j = pj * 3;
                    double rs = parent.Tone[j], rm = parent.Tone[j + 1], rp = parent.Tone[j + 2];
                    // the river shows its own water down to the joint (JoinShift): the stream ends as exactly what the
                    // river reads there, whatever other joints are still mixing in it
                    if (j >= 3) { WaterTone river = ToneOf(r.Parent, j / 3 - 1, 1.0); rs = river.Silt; rm = river.Milk; rp = river.Peat; }
                    double x = (edge + turn - toJoint) / turn;
                    double w = x >= 1 ? 1.0 : x <= 0 ? 0.0 : x * x * (3.0 - 2.0 * x);
                    double os = t[a] + (t[b] - t[a]) * u, om = t[a + 1] + (t[b + 1] - t[a + 1]) * u, op = t[a + 2] + (t[b + 2] - t[a + 2]) * u;
                    JoinShift(reach, i, u, ref os, ref om, ref op);     // its own joints first, then the turn to the river's water
                    at.Silt = os + (rs - os) * w; at.Milk = om + (rm - om) * w; at.Peat = op + (rp - op) * w;
                    if (i + 1 == last) sea1 = SeaShare(parent, pj);
                    at.Sea = sea0 + (sea1 - sea0) * u;
                    return at;
                }
            }
            at.Silt = t[a] + (s1 - t[a]) * u; at.Milk = t[a + 1] + (m1 - t[a + 1]) * u; at.Peat = t[a + 2] + (p1 - t[a + 2]) * u;
            at.Sea = sea0 + (sea1 - sea0) * u;
            JoinShift(reach, i, u, ref at.Silt, ref at.Milk, ref at.Peat);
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
