using System;
using System.Collections.Generic;
using System.IO;
using NUnit.Framework;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetCore.Tests
{
    public class ContinentTests
    {
        // ---- a small made-up land: a plain tilting down to the south-west, sea in the south-west corner ----
        private const int N = 48; private const double Cell = 250.0;

        private static double Tilt(int i, int j) => -6.0 + 0.35 * i + 0.3 * j + 2.0 * Math.Sin(i * 0.7) * Math.Cos(j * 0.5);

        private static Dem MakeDem()
        {
            var h = new double[N * N];
            for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) h[j * N + i] = Tilt(i, j);
            return Dem.FromHeights(h, N, N, 0, 0, Cell);
        }

        private static RiverNet MakeRivers(Dem dem)
        {
            var net = new RiverNet();
            // A river running south-west down the tilt, and a brook joining it half way.
            var main = new Reach { X = new float[9], Z = new float[9], Surface = new float[9], AreaKm2 = new float[9], Lake = new ushort[9] };
            for (int k = 0; k < 9; k++)
            {
                main.X[k] = 10000 - k * 700; main.Z[k] = 10400 - k * 650;
                main.AreaKm2[k] = 120 + 20 * k;
                main.Surface[k] = (float)Math.Max(0, dem.At(main.X[k], main.Z[k]) - 1.2);
            }
            for (int k = 7; k >= 0; k--) if (main.Surface[k] < main.Surface[k + 1]) main.Surface[k] = main.Surface[k + 1];
            net.Reaches.Add(main);
            var brook = new Reach { Parent = 0, ParentIndex = 4, X = new float[4], Z = new float[4], Surface = new float[4], AreaKm2 = new float[4], Lake = new ushort[4] };
            for (int k = 0; k < 4; k++)
            {
                brook.X[k] = main.X[4] + (3 - k) * 500; brook.Z[k] = main.Z[4] - (3 - k) * 120 + (3 - k) * (3 - k) * 40;
                brook.AreaKm2[k] = 2 + k;
                brook.Surface[k] = main.Surface[4] + (3 - k) * 1.5f;
            }
            net.Reaches.Add(brook);
            net.Index();
            return net;
        }

        private static LakeMap NoLakes() => new LakeMap(N, N, 0, 0, Cell, new ushort[N * N], new List<LakeInfo>());

        [Test]
        public void HeightMapPassesThroughEveryBakedHeightAndSurvivesSaving()
        {
            Dem dem = MakeDem();
            for (int j = 2; j < N - 2; j += 3)
                for (int i = 2; i < N - 2; i += 3)
                    Assert.That(dem.CentreHeight(i, j), Is.EqualTo(Tilt(i, j)).Within(0.3), "cell " + i + "," + j);

            var ms = new MemoryStream();
            dem.Save(ms); ms.Position = 0;
            Dem back = Dem.Load(ms);
            Assert.That(back.W, Is.EqualTo(dem.W)); Assert.That(back.Cell, Is.EqualTo(dem.Cell));
            CollectionAssert.AreEqual(dem.Data, back.Data);

            // The slope it reports is the slope of the surface it returns.
            double x = 5123.0, z = 4777.0, e = 0.5;
            double h = dem.At(x, z, out double dx, out double dz);
            Assert.That(dx, Is.EqualTo((dem.At(x + e, z) - dem.At(x - e, z)) / (2 * e)).Within(1e-4));
            Assert.That(dz, Is.EqualTo((dem.At(x, z + e) - dem.At(x, z - e)) / (2 * e)).Within(1e-4));
            Assert.That(h, Is.EqualTo(dem.At(x, z)));
        }

        [Test]
        public void RiversSurviveSavingAndABrookMeetsItsRiver()
        {
            Dem dem = MakeDem();
            RiverNet net = MakeRivers(dem);
            var ms = new MemoryStream();
            net.Save(ms); ms.Position = 0;
            RiverNet back = RiverNet.Load(ms);
            Assert.That(back.Reaches.Count, Is.EqualTo(2));
            Assert.That(back.Reaches[1].Parent, Is.EqualTo(0));
            Assert.That(back.Reaches[1].ParentIndex, Is.EqualTo(4));
            for (int k = 0; k < 9; k++) Assert.That(back.Reaches[0].Surface[k], Is.EqualTo(net.Reaches[0].Surface[k]));

            // The last point of the brook's smooth channel lies in the river's channel.
            float[] last = back.Channel(1, back.Reaches[1].Count - 2);
            double ex = last[last.Length - 2], ez = last[last.Length - 1];
            RiverSample s = back.Sample(ex, ez);
            Assert.That(s.Near, Is.True);
            Assert.That(s.Distance, Is.LessThan(s.HalfWidth + 0.5), "the brook ends inside the river");
        }

        [Test]
        public void RiverSampleKnowsWidthDepthAndWhichWayTheWaterRuns()
        {
            Dem dem = MakeDem();
            RiverNet net = MakeRivers(dem);
            float[] mid = net.Channel(0, 3);
            int q = (mid.Length / 2 - 1) / 2;
            RiverSample s = net.Sample(mid[q * 2], mid[q * 2 + 1]);
            Assert.That(s.Near, Is.True);
            Assert.That(s.Reach, Is.EqualTo(0));
            Assert.That(s.Distance, Is.LessThan(0.5));
            Assert.That(s.HalfWidth * 2, Is.EqualTo(RiverNet.Width(s.AreaKm2)).Within(1e-6));
            Assert.That(s.Depth, Is.EqualTo(RiverNet.DepthOf(s.AreaKm2)).Within(1e-6));
            Assert.That(s.FlowX + s.FlowZ, Is.LessThan(0), "this river runs south-west");
            Assert.That(s.Speed, Is.InRange(0.3, 4.0));
            Assert.That(s.Surface, Is.InRange(net.Reaches[0].Surface[4], net.Reaches[0].Surface[3]));
            Assert.That(net.Sample(2000, 11000).Near, Is.False, "no river far from any channel");
        }

        [Test]
        public void TheGroundHoldsTheRiver()
        {
            Dem dem = MakeDem();
            var world = new Continent(dem, MakeRivers(dem), NoLakes());
            float[] mid = world.Rivers.Channel(0, 2);
            for (int q = 1; q < mid.Length / 2 - 1; q += 3)
            {
                double x = mid[q * 2], z = mid[q * 2 + 1];
                RiverSample rs = world.Rivers.Sample(x, z);
                GroundSample centre = world.Sample(x, z);
                Assert.That(centre.Kind, Is.EqualTo(WaterKind.River));
                Assert.That(centre.Depth, Is.GreaterThan(0.5 * rs.Depth), "deep in mid-channel");
                Assert.That(centre.Speed, Is.GreaterThan(0));
                // Walk straight out across one bank: the ground never jumps, and it comes up out of the water.
                double nx = -rs.FlowZ, nz = rs.FlowX, prev = centre.Ground; bool dry = false;
                for (double d = 0.5; d < rs.HalfWidth + 60; d += 0.5)
                {
                    GroundSample g = world.Sample(x + nx * d, z + nz * d);
                    Assert.That(Math.Abs(g.Ground - prev), Is.LessThan(1.6), "a step in the ground " + d + " m from mid-channel");
                    prev = g.Ground;
                    if (!g.Wet && d > rs.HalfWidth) dry = true;
                    if (dry && d > rs.HalfWidth + 2 * Continent.Freeboard(rs.Depth)) Assert.That(g.Wet, Is.False, "water beyond the bank at " + d + " m");
                }
                Assert.That(dry, Is.True);
            }
        }

        [Test]
        public void TheSeaIsOnlyWhereTheSeaIs()
        {
            Dem dem = MakeDem();
            var world = new Continent(dem, new RiverNet(), NoLakes());
            world.Rivers.Index();
            GroundSample sea = world.Sample(300, 300);
            Assert.That(sea.Kind, Is.EqualTo(WaterKind.Sea));
            Assert.That(sea.Water, Is.EqualTo(0));
            Assert.That(sea.Depth, Is.GreaterThan(1));
            int wet = 0;
            for (int k = 0; k < 400; k++)
            {
                double x = 6000 + Noise.Random01(k, 1, 0, 3) * 5000, z = 6000 + Noise.Random01(k, 2, 0, 3) * 5000;
                GroundSample g = world.Sample(x, z);
                if (g.Wet) wet++;
                Assert.That(g.Ground, Is.GreaterThan(0), "inland ground below the sea");
            }
            Assert.That(wet, Is.EqualTo(0));
        }

        [Test]
        public void ABeachSlopesUpFromTheWaterToABermAndADune()
        {
            Assert.That(Continent.BeachProfile(0, 3), Is.EqualTo(0).Within(1e-9));
            Assert.That(Continent.BeachProfile(-30, 3), Is.InRange(-2.4, -1.5), "wading depth 30 m out");
            Assert.That(Continent.BeachProfile(20, 3), Is.InRange(1.0, 1.6), "the berm");
            Assert.That(Continent.BeachProfile(88, 3), Is.GreaterThan(3.5), "the dune crest");
            double prev = Continent.BeachProfile(-150, 3);
            for (double d = -149; d <= 20; d += 1)
            {
                double v = Continent.BeachProfile(d, 3);
                Assert.That(v, Is.GreaterThanOrEqualTo(prev - 1e-9), "the beach never dips on the way up to the berm");
                prev = v;
            }
        }

        [Test]
        public void ALakeFillsItsBasinAndStopsAtItsShore()
        {
            // A bowl in a plateau.
            var h = new double[N * N]; var id = new ushort[N * N];
            for (int j = 0; j < N; j++)
                for (int i = 0; i < N; i++)
                {
                    double r = Math.Sqrt((i - 24) * (i - 24) + (j - 24) * (j - 24));
                    h[j * N + i] = r < 5.5 ? 100 - 0.4 - (5.5 - r) * 3 : 101.5 + (r - 5.5) * 2;
                    if (r < 5.5) id[j * N + i] = 1;
                }
            Dem dem = Dem.FromHeights(h, N, N, 0, 0, Cell);
            var lakes = new LakeMap(N, N, 0, 0, Cell, id, new List<LakeInfo> { new LakeInfo { Name = "Test Tarn", Level = 100, MaxDepth = 17, AreaKm2 = 5.9 } });
            var ms = new MemoryStream(); lakes.Save(ms); ms.Position = 0;
            lakes = LakeMap.Load(ms);
            Assert.That(lakes.Lakes[0].Name, Is.EqualTo("Test Tarn"));
            var net = new RiverNet(); net.Index();
            var world = new Continent(dem, net, lakes);
            GroundSample middle = world.Sample(24.5 * Cell, 24.5 * Cell);
            Assert.That(middle.Kind, Is.EqualTo(WaterKind.Lake));
            Assert.That(middle.Water, Is.EqualTo(100));
            Assert.That(middle.Depth, Is.GreaterThan(10));
            // Walking out from the middle the water ends once, at the shore, with no wall of water further out.
            bool left = false;
            for (double d = 0; d < 4000; d += 5)
            {
                GroundSample g = world.Sample(24.5 * Cell + d, 24.5 * Cell + d * 0.3);
                if (!g.Wet) left = true;
                else Assert.That(left, Is.False, "water again " + d + " m out, beyond the shore");
                if (g.Wet) Assert.That(g.Depth, Is.LessThan(20));
            }
            Assert.That(left, Is.True);
        }

        [Test]
        public void AVillageGreenIsLevelAndItsRiverStillRuns()
        {
            Dem dem = MakeDem();
            var world = new Continent(dem, MakeRivers(dem), NoLakes());
            // A green beside the river, 60 m from the channel middle.
            float[] mid = world.Rivers.Channel(0, 4);
            double rx = mid[10], rz = mid[11];
            RiverSample rs = world.Rivers.Sample(rx, rz);
            double cx = rx - rs.FlowZ * 60, cz = rz + rs.FlowX * 60;
            double alt = rs.Surface + 0.8;
            world.AddPad(new Pad { X = cx, Z = cz, Altitude = alt, Inner = 80, Outer = 150 });
            // Level on the far side from the river...
            for (int k = 0; k < 40; k++)
            {
                double a = k * 0.157, r = 20 + k;
                double x = cx - rs.FlowZ * Math.Abs(Math.Cos(a)) * r * 0.9 + rs.FlowX * Math.Sin(a) * r * 0.3, z = cz + rs.FlowX * Math.Abs(Math.Cos(a)) * r * 0.9 + rs.FlowZ * Math.Sin(a) * r * 0.3;
                if ((x - cx) * (x - cx) + (z - cz) * (z - cz) > 78 * 78) continue;
                Assert.That(world.Sample(x, z).Ground, Is.EqualTo(alt).Within(0.05), "the green is level");
            }
            // ...and the river keeps its channel through the edge of the green.
            GroundSample g = world.Sample(rx, rz);
            Assert.That(g.Kind, Is.EqualTo(WaterKind.River));
            Assert.That(g.Depth, Is.GreaterThan(1.0));
        }

        [Test]
        public void StretchesInARectangleFindTheRiver()
        {
            Dem dem = MakeDem();
            RiverNet net = MakeRivers(dem);
            var found = new List<KeyValuePair<int, int>>();
            net.Stretches(net.Reaches[0].X[4] - 100, net.Reaches[0].Z[4] - 100, net.Reaches[0].X[4] + 100, net.Reaches[0].Z[4] + 100, found);
            Assert.That(found.Exists(p => p.Key == 0 && (p.Value == 3 || p.Value == 4)), Is.True);
            Assert.That(found.Exists(p => p.Key == 1), Is.True, "the brook that joins there");
            found.Clear();
            net.Stretches(1000, 11000, 1500, 11500, found);
            Assert.That(found.Count, Is.EqualTo(0));
        }

        // ---- the real baked world, when its files are there ----

        [Test]
        public void AMeshDrawsTheSeasEdgeAtARiverMouthWhereItIs()
        {
            Continent w = World();
            // The greatest river that reaches the sea.
            Reach great = null; int end = 0;
            foreach (Reach r in w.Rivers.Reaches)
            {
                if (r.Parent >= 0 || r.Dry) continue;
                int e = r.Count - 1;
                if (r.Lake[e] != 0 || r.Surface[e] > 0.5f) continue;
                if (great == null || r.AreaKm2[e] > great.AreaKm2[end]) { great = r; end = e; }
            }
            Assert.That(great, Is.Not.Null);
            w.ToWorld(great.X[end - 3], great.Z[end - 3], out double cx, out double cz);

            // The land's mesh as the game builds it: squares of 9.375 m, each cut in two triangles.
            const double S = 9.375; const int N = 44;
            int q0 = (int)Math.Floor(cx / S) - N / 2, r0 = (int)Math.Floor(cz / S) - N / 2;
            var h = new double[(N + 1) * (N + 1)];
            for (int r = 0; r <= N; r++) for (int q = 0; q <= N; q++) h[r * (N + 1) + q] = w.Sample((q0 + q) * S, (r0 + r) * S, S).Ground;
            // Where the mesh and the ground itself disagree about what is under the sea: square metres, and
            // the metres of shore they lie along (points of the ground that have the other kind 1.5 m away).
            double wrong = 0, shore = 0, worst = 0; const double step = 0.75;
            for (double z = r0 * S + step / 2; z < (r0 + N) * S; z += step)
                for (double x = q0 * S + step / 2; x < (q0 + N) * S; x += step)
                {
                    double fq = (x - q0 * S) / S, fr = (z - r0 * S) / S; int q = (int)fq, r = (int)fr; double u = fq - q, v = fr - r;
                    double a = h[r * (N + 1) + q], b = h[r * (N + 1) + q + 1], c = h[(r + 1) * (N + 1) + q], d = h[(r + 1) * (N + 1) + q + 1];
                    double mesh = u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
                    double ground = w.Sample(x, z, S).Ground;
                    if ((mesh < 0) != (ground < 0)) { wrong += step * step; worst = Math.Max(worst, Math.Abs(mesh)); }
                    if ((ground < 0) != (w.Sample(x + 2 * step, z, S).Ground < 0) || (ground < 0) != (w.Sample(x, z + 2 * step, S).Ground < 0)) shore += step;
                }
            TestContext.WriteLine($"{great.Name} mouth at ({cx:F0}, {cz:F0}): {shore:F0} m of shore, the mesh has {wrong:F0} m2 on the wrong side of it ({wrong / shore:F2} m), worst {worst:F2} m high");
            Assert.That(shore, Is.GreaterThan(300), "a shore in the picture");
            // Saw teeth along the banks: 0.21 m on average over all this shore and 0.75 m out of the water here, 3 m at the Greywater.
            Assert.That(wrong / shore, Is.LessThan(0.12), "the drawn edge lies within a hand of the true one");
            Assert.That(worst, Is.LessThan(0.4), "nothing that the mesh draws on the wrong side stands high or lies deep");

            // And the ground itself has no step along the water's edge beside the mouth (a levee stood at its
            // full height on the last dry metre: 3.6 m at this river).
            double jump = 0;
            for (double z = r0 * S; z < (r0 + N) * S; z += 1.0)
            {
                double last = double.NaN;
                for (double x = q0 * S; x < (q0 + N) * S; x += 1.0)
                {
                    GroundSample at = w.Sample(x, z);
                    // Not across the river's own bank, which is as steep as banks are.
                    double g = at.Reach >= 0 && at.RiverDistance < at.RiverHalfWidth + 3 ? double.NaN : at.Ground;
                    if (!double.IsNaN(last) && !double.IsNaN(g) && Math.Abs(g) < 1.0 && Math.Abs(last) < 1.0) jump = Math.Max(jump, Math.Abs(g - last));
                    last = g;
                }
            }
            Assert.That(jump, Is.LessThan(0.3), "no step in the ground along the water's edge");
        }

        private static Continent _world;

        private static string _folder;
        private static string Folder() { World(); return _folder; }

        private static Continent World()
        {
            if (_world != null) return _world;
            string dir = TestContext.CurrentContext.TestDirectory;
            for (int up = 0; up < 8 && dir != null; up++)
            {
                foreach (string name in new[] { "data", "out" })
                {
                    string candidate = Path.Combine(dir, name);
                    if (File.Exists(Path.Combine(candidate, "hearthland.dem"))) { _world = Continent.Load(candidate); _folder = candidate; return _world; }
                }
                dir = Path.GetDirectoryName(dir);
            }
            Assert.Ignore("the baked world files are not here (run the bake first)");
            return null;
        }

        private static double HighestWithin(Continent w, double xKm, double zKm, double radiusKm)
        {
            Dem d = w.Dem; double best = double.MinValue;
            int ci = (int)((xKm * 1000 - d.X0) / d.Cell), cj = (int)((zKm * 1000 - d.Z0) / d.Cell), rad = (int)(radiusKm * 1000 / d.Cell);
            for (int j = cj - rad; j <= cj + rad; j++)
                for (int i = ci - rad; i <= ci + rad; i++)
                    best = Math.Max(best, d.CentreHeight(i, j));
            return best;
        }

        [Test]
        public void TheGiantPeaksStandAtTheirHeights()
        {
            Continent w = World();
            // Where each peak stands is written in the list of places, in world positions (never assume them:
            // they move whenever the continent is redrawn).
            var wanted = new System.Collections.Generic.Dictionary<string, double> { { "Cloudspear", 9600 }, { "Skyreach Peak", 8200 }, { "Winterglass", 4100 } };
            int checkedPeaks = 0;
            foreach (string line in File.ReadAllLines(Path.Combine(Folder(), "hearthland.places.tsv")))
            {
                string[] f = line.Split('\t');
                if (f.Length < 5 || f[0] != "peak" || !wanted.TryGetValue(f[1], out double summit)) continue;
                var inv = System.Globalization.CultureInfo.InvariantCulture;
                double px = double.Parse(f[2], inv), pz = double.Parse(f[3], inv);
                Assert.That(double.Parse(f[4], inv), Is.EqualTo(summit).Within(2), f[1] + " in the list of places");
                w.ToBaked(px, pz, out double u, out double v);
                Assert.That(HighestWithin(w, u / 1000, v / 1000, 1.5), Is.EqualTo(summit).Within(2), f[1]);
                // And it is a summit for whoever climbs it: the ground there is within a few metres of the top.
                Assert.That(w.Height(px, pz), Is.GreaterThan(summit - 60), f[1] + " where the list says it stands");
                checkedPeaks++;
            }
            Assert.That(checkedPeaks, Is.EqualTo(3));
            // Nothing on the continent stands higher than the Cloudspear.
            double top = 0; for (int j = 0; j < w.Dem.H; j += 2) for (int i = 0; i < w.Dem.W; i += 2) top = Math.Max(top, w.Dem.CentreHeight(i, j));
            Assert.That(top, Is.LessThanOrEqualTo(9602));
        }

        [Test]
        public void PlacesWrittenAgainstTheDrawingAreFoundWhereTheMapPutThem()
        {
            Continent w = World();
            Assert.That(w.Drawing, Is.Not.Null, "the baked world should come with the map of how its drawing was laid out");
            // Nothing moved at Willowmere.
            w.FromDrawing(0, 0, out double hx, out double hz);
            Assert.That(Math.Sqrt(hx * hx + hz * hz), Is.LessThan(1.0));
            w.Drawing.Shift(1000, 500, out double sx, out double sz);
            Assert.That(Math.Abs(sx) + Math.Abs(sz), Is.EqualTo(0));
            w.Drawing.Shift(3000, -5000, out sx, out sz);
            Assert.That(Math.Sqrt(sx * sx + sz * sz), Is.LessThan(10.0), "the drawing should not have moved this near Willowmere");
            // The passes were drawn at these places (km); the list of places says where they are now.
            var drawn = new System.Collections.Generic.Dictionary<string, double[]>
            {
                { "Accord Pass", new[] { 44.0, 8.0 } }, { "Gatehold Pass", new[] { 44.0, 92.0 } }, { "Greyfang Pass", new[] { 36.0, -78.0 } }, { "Pinegate", new[] { -62.0, 21.0 } },
            };
            int found = 0; double farthest = 0;
            var inv = System.Globalization.CultureInfo.InvariantCulture;
            foreach (string line in File.ReadAllLines(Path.Combine(Folder(), "hearthland.places.tsv")))
            {
                string[] f = line.Split('\t');
                if (f.Length < 5 || f[0] != "pass" || !drawn.TryGetValue(f[1], out double[] at)) continue;
                w.FromDrawing(at[0] * 1000, at[1] * 1000, out double px, out double pz);
                double off = Math.Sqrt(Math.Pow(px - double.Parse(f[2], inv), 2) + Math.Pow(pz - double.Parse(f[3], inv), 2));
                Assert.That(off, Is.LessThan(150), f[1] + " is not where the drawing map says");
                farthest = Math.Max(farthest, Math.Sqrt(Math.Pow(px - at[0] * 1000, 2) + Math.Pow(pz - at[1] * 1000, 2)));
                found++;
            }
            Assert.That(found, Is.EqualTo(4));
            Assert.That(farthest, Is.GreaterThan(2000), "the drawing was meant to be bent: no pass moved");
            // And back: a place of the world is found again on the drawing, anywhere on the continent.
            double worst = 0;
            for (int k = 0; k < 4000; k++)
            {
                double x = -220000 + Noise.Random01(k, 1, 0, 77) * 480000, z = -240000 + Noise.Random01(k, 2, 0, 77) * 480000;
                w.FromDrawing(x, z, out double wx, out double wz);
                w.ToDrawing(wx, wz, out double bx2, out double bz2);
                worst = Math.Max(worst, Math.Sqrt((bx2 - x) * (bx2 - x) + (bz2 - z) * (bz2 - z)));
            }
            Assert.That(worst, Is.LessThan(1.0), "ToDrawing should undo FromDrawing");
            // The map survives saving.
            using (var m = new MemoryStream())
            {
                w.Drawing.Save(m); m.Position = 0;
                DrawingMap back = DrawingMap.Load(m);
                back.Shift(120000, 150000, out double ax, out double az); w.Drawing.Shift(120000, 150000, out double bx, out double bz);
                Assert.That(ax, Is.EqualTo(bx)); Assert.That(az, Is.EqualTo(bz));
            }
        }

        private static void CheckWay(Continent w, Trail t, TrailRules rules, double ax, double az, double bx, double bz, string what)
        {
            Assert.That(t.Found, Is.True, what + ": no way found");
            var p = t.Points;
            Assert.That(Math.Abs(p[0].X - ax) + Math.Abs(p[0].Z - az), Is.LessThan(0.01), what + " does not start where asked");
            Assert.That(Math.Abs(p[p.Count - 1].X - bx) + Math.Abs(p[p.Count - 1].Z - bz), Is.LessThan(0.01), what + " does not end where asked");
            for (int i = 0; i < p.Count; i++)
            {
                GroundSample g = w.Sample(p[i].X, p[i].Z);
                Assert.That(g.Kind != WaterKind.Sea && g.Kind != WaterKind.Lake && g.Kind != WaterKind.Lava || !g.Wet, what + $" goes through standing water at ({p[i].X:F0}, {p[i].Z:F0})");
                Assert.That(p[i].Altitude, Is.GreaterThanOrEqualTo(p[i].Ground - 1e-6), what + " is dug below the ground");
                if (g.Wet && p[i].Kind == TrailKind.Bridge) Assert.That(p[i].Altitude, Is.GreaterThan(g.Water + 0.5), what + ": a bridge deck in the water");
                if (g.Wet) Assert.That(p[i].Kind == TrailKind.Bridge || p[i].Kind == TrailKind.Ford, what + ": water crossed without a bridge or a ford");
                if (i == 0) continue;
                double run = Math.Sqrt(Math.Pow(p[i].X - p[i - 1].X, 2) + Math.Pow(p[i].Z - p[i - 1].Z, 2));
                Assert.That(run, Is.LessThan(6.0), what + " has a gap");
                Assert.That(Math.Abs(p[i].Altitude - p[i - 1].Altitude), Is.LessThanOrEqualTo(rules.MaxGrade * run + 1e-6), what + $" is too steep at ({p[i].X:F0}, {p[i].Z:F0})");
            }
        }

        [Test]
        public void AWayIsFoundAcrossTheHomeValleyAndOverItsRiver()
        {
            Continent w = World();
            TrailRules rules = TrailRules.Path;
            // From the green to the head of the valley: an easy walk, hardly longer than the straight line.
            Trail walk = TrailFinder.Find(w, 0, 0, 1500, 2600, rules);
            CheckWay(w, walk, rules, 0, 0, 1500, 2600, "the walk up the valley");
            Assert.That(walk.Length, Is.InRange(3000.0, 3900.0));
            // From one bank of the Silverrun to the other: it must cross once, by a bridge or a ford.
            GroundSample west = w.Sample(300, 800), east = w.Sample(1300, 800);
            Assert.That(west.Wet || east.Wet, Is.False, "the test's two banks should be dry land");
            Trail across = TrailFinder.Find(w, 300, 800, 1300, 800, rules);
            CheckWay(w, across, rules, 300, 800, 1300, 800, "the way over the Silverrun");
            Assert.That(across.Bridges + across.Fords, Is.InRange(1, 3));
            // A cart road is gentler than a footpath, whatever the land.
            Trail road = TrailFinder.Find(w, 0, 0, 1500, 2600, TrailRules.Road);
            CheckWay(w, road, TrailRules.Road, 0, 0, 1500, 2600, "the cart road up the valley");
            Assert.That(road.Steepest, Is.LessThanOrEqualTo(0.13 + 1e-6));
            // No way leads into the sea.
            double sx = double.NaN, sz = 0;
            for (double x = -60000; x > -230000 && double.IsNaN(sx); x -= 2000) { GroundSample g = w.Sample(x, -62000); if (g.Kind == WaterKind.Sea && g.Depth > 20) { sx = x; sz = -62000; } }
            Assert.That(double.IsNaN(sx), Is.False, "no sea found to the west");
            Assert.That(TrailFinder.Find(w, sx + 9000, sz, sx, sz, rules).Found, Is.False, "a way was found into the sea");
        }

        [Test]
        public void AMountainPathZigzagsAndAStairwayGoesStraighter()
        {
            Continent w = World();
            // A gentle shoulder about 3,000 m up near Skyreach Peak, and the lowest gentle ground within 9 km of it.
            double px = 0, pz = 0;
            foreach (string line in File.ReadAllLines(Path.Combine(Folder(), "hearthland.places.tsv")))
            {
                string[] f = line.Split('\t');
                var inv = System.Globalization.CultureInfo.InvariantCulture;
                if (f.Length >= 5 && f[1] == "Skyreach Peak") { px = double.Parse(f[2], inv); pz = double.Parse(f[3], inv); }
            }
            double bx = 0, bz = 0, best = 1e9;
            for (double x = px - 9000; x <= px + 9000; x += 150)
                for (double z = pz - 9000; z <= pz + 9000; z += 150)
                {
                    GroundSample g = w.Sample(x, z);
                    if (g.Wet || g.BroadSlope > 0.25) continue;
                    double off = Math.Abs(g.Ground - 3000);
                    if (off < best) { best = off; bx = x; bz = z; }
                }
            double ax = 0, az = 0, low = 1e9;
            for (double x = bx - 12000; x <= bx + 12000; x += 150)
                for (double z = bz - 12000; z <= bz + 12000; z += 150)
                {
                    GroundSample g = w.Sample(x, z);
                    if (g.Wet || g.BroadSlope > 0.15) continue;
                    if (g.Ground < low) { low = g.Ground; ax = x; az = z; }
                }
            double rise = w.Height(bx, bz) - low, straight = Math.Sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
            Assert.That(rise, Is.GreaterThan(1500), "the test wants a real climb");

            TrailRules path = TrailRules.Path, stairs = TrailRules.Stairway;
            Trail way = TrailFinder.Find(w, ax, az, bx, bz, path);
            CheckWay(w, way, path, ax, az, bx, bz, "the mountain path");
            Assert.That(way.Climb, Is.GreaterThanOrEqualTo(rise - 1));
            Assert.That(way.Climb - way.Descent, Is.EqualTo(rise).Within(2.0));
            Assert.That(way.Length, Is.GreaterThan(1.2 * straight), "a path up a mountain should wind");
            Assert.That(way.Length, Is.GreaterThan(rise / path.MaxGrade));
            // Bridges counts every span, the small ones over side gullies too: a mountain path meets a side
            // stream or a gully every kilometre or so, but it must not weave over the stream it follows.
            Assert.That(way.Bridges + way.Fords, Is.LessThan(2.0 * way.Length / 1000.0), "a path should not keep crossing the streams it follows");
            Assert.That(way.HighestFill, Is.LessThan(25.0), "a path should not stride over a deep cleft as if it were level ground");

            Trail flight = TrailFinder.Find(w, ax, az, bx, bz, stairs);
            CheckWay(w, flight, stairs, ax, az, bx, bz, "the stairway");
            Assert.That(flight.Length, Is.LessThan(way.Length), "a stairway should be the shorter way up");
            Assert.That(flight.StepsLength, Is.GreaterThan(1000));

            // A second way from nearby to the same place joins the first instead of running beside it.
            var used = new System.Collections.Generic.HashSet<long>();
            way.Mark(used);
            Trail second = TrailFinder.Find(w, ax + 900, az - 500, bx, bz, path, used);
            Assert.That(second.Found, Is.True);
            var near = new System.Collections.Generic.HashSet<long>();
            foreach (TrailPoint p in way.Points) for (int dx = -1; dx <= 1; dx++) for (int dz = -1; dz <= 1; dz++) near.Add(TrailFinder.Key(p.X + dx * 20, p.Z + dz * 20, 20));
            int shared = 0;
            foreach (TrailPoint p in second.Points) if (near.Contains(TrailFinder.Key(p.X, p.Z, 20))) shared++;
            Assert.That(shared, Is.GreaterThan(second.Points.Count * 0.6), "the second way should join the first for most of its length");
        }

        [Test]
        public void AWideRiverIsCrossedOnAGreatBridgeOrOnTheRoadsBridge()
        {
            Continent w = World();
            // East of Willowmere a river too wide for an ordinary bridge lies across the way to the hills.
            double bx = 15121, bz = -5290;
            double widest = 0;
            for (double x = 5000; x <= 11000; x += 10) { GroundSample g = w.Sample(x, -1110); if (g.Wet && g.Kind == WaterKind.River) widest = Math.Max(widest, 2 * g.RiverHalfWidth); }
            Assert.That(widest, Is.GreaterThan(PlanetRules.BridgeMaxWidth), "the test wants a wide river in the way");

            // A path alone crosses it on a great bridge rather than walking tens of kilometres round.
            TrailRules path = TrailRules.Path;
            Trail alone = TrailFinder.Find(w, 0, 0, bx, bz, path);
            CheckWay(w, alone, path, 0, 0, bx, bz, "the path over the wide river");
            Assert.That(alone.LongestBridge, Is.GreaterThan(PlanetRules.BridgeMaxWidth).And.LessThanOrEqualTo(path.GreatBridgeMax * 1.5));

            // A path that may build no great bridge still arrives, the long way round by narrow crossings.
            var modest = TrailRules.Path; modest.GreatBridgeMax = 0;
            Trail round = TrailFinder.Find(w, 0, 0, bx, bz, modest);
            Assert.That(round.Found, Is.True, "with no great bridge the way should go round");
            Assert.That(round.LongestBridge, Is.LessThanOrEqualTo(PlanetRules.BridgeMaxWidth * 1.5));
            Assert.That(round.Length, Is.GreaterThan(1.5 * alone.Length));

            // Once a road stands, that same modest path walks along it and over its bridge, though the two were
            // searched with different spacings.
            var used = new System.Collections.Generic.HashSet<long>();
            TrailRules roadRules = TrailRules.Road;
            Trail road = TrailFinder.Find(w, 0, 0, 12000, -1500, roadRules, used);
            CheckWay(w, road, roadRules, 0, 0, 12000, -1500, "the road east");
            road.Mark(used);
            Trail after = TrailFinder.Find(w, 300, -400, bx, bz, modest, used);
            Assert.That(after.Found, Is.True);
            Assert.That(after.Length, Is.LessThan(0.6 * round.Length), "the road's bridge should spare the long way round");
            int onRoad = 0;
            foreach (TrailPoint p in after.Points) if (TrailFinder.Near(used, p.X, p.Z, 15)) onRoad++;
            Assert.That(onRoad, Is.GreaterThan(after.Points.Count * 0.3), "the path should follow the road where the road goes its way");
            Assert.That(TrailFinder.Near(used, 500000, 500000, 50), Is.False);
        }

        [Test]
        public void SnowLiesByTheDayAndNotOnSteepRock()
        {
            Continent w = World();
            // Midwinter at Willowmere is about one degree at the valley floor, midsummer about twenty.
            double winter = 1.5, summer = 20.5, frost = -6.0;
            Assert.That(Continent.LyingSnow(0, 60, 5, summer), Is.EqualTo(0));
            Assert.That(Continent.LyingSnow(0, 60, 5, frost), Is.EqualTo(1).Within(1e-9), "in a hard frost snow lies in the valley");
            Assert.That(Continent.LyingSnow(0, 60, 5, winter), Is.EqualTo(0), "an ordinary midwinter leaves the home valley bare");
            Assert.That(Continent.LyingSnow(250000, 0, 5, winter), Is.EqualTo(1).Within(1e-9), "the far north is white to the shore");
            Assert.That(Continent.LyingSnow(-250000, 2000, 5, winter), Is.EqualTo(0), "the far south has snow only on high mountains");
            Assert.That(Continent.LyingSnow(-250000, 3500, 5, winter), Is.EqualTo(1).Within(1e-9));
            Assert.That(Continent.LyingSnow(0, 1500, 5, winter), Is.EqualTo(1).Within(1e-9));
            Assert.That(Continent.LyingSnow(0, 1500, 60, winter), Is.EqualTo(0), "snow does not hold on a rock face");
            Assert.That(Continent.LyingSnow(0, 2500, 5, summer), Is.EqualTo(0));
            Assert.That(Continent.LyingSnow(0, 4500, 5, summer), Is.EqualTo(1).Within(1e-9), "the high tops keep their snow in summer");
            Assert.That(Continent.LyingSnow(100000, 60, 5, winter), Is.GreaterThan(Continent.LyingSnow(-100000, 60, 5, winter)), "the north is whiter");
            Assert.That(Continent.LyingSnow(0, 600, 20, winter, -1), Is.GreaterThan(Continent.LyingSnow(0, 600, 20, winter, 1)), "a north face keeps snow where a south face has lost it");
            Assert.That(Continent.Sunward(0, 0.6), Is.GreaterThan(0.9)); Assert.That(Continent.Sunward(0, -0.6), Is.LessThan(-0.9)); Assert.That(Continent.Sunward(0, 0), Is.EqualTo(0));
            Assert.That(Continent.TreeStature(0, 1000), Is.EqualTo(1)); Assert.That(Continent.TreeStature(0, Continent.TreeLine(0)), Is.EqualTo(0.35).Within(1e-9));
            Assert.That(Continent.ConiferShare(0, 300), Is.EqualTo(0)); Assert.That(Continent.ConiferShare(0, 2300), Is.EqualTo(1)); Assert.That(Continent.ConiferShare(250000, 100), Is.GreaterThan(0.3), "the north is needle forest low down");
            double last = -1;
            for (double a = 0; a <= 3000; a += 25) { double v = Continent.LyingSnow(0, a, 5, winter); Assert.That(v, Is.GreaterThanOrEqualTo(last)); last = v; }

            int woods = 0, darkWoods = 0, meadows = 0, whiteMeadows = 0, faces = 0, darkFaces = 0;
            for (int s = 0; s < 60000; s++)
            {
                double x = -60000 + Noise.Random01(s, 1, 0, 83) * 120000, z = -60000 + Noise.Random01(s, 2, 0, 83) * 120000;
                GroundSample g = w.Sample(x, z);
                if (g.Wet || g.Ground < 1400 || g.Ground > 2300) continue;
                Cover bare = w.CoverAt(x, z, g), day = w.CoverOn(x, z, g, winter), warm = w.CoverOn(x, z, g, summer);
                Assert.That(day.Sum, Is.EqualTo(1f).Within(1e-4f));
                Assert.That(day.Snow, Is.GreaterThanOrEqualTo(bare.Snow - 1e-5f));
                for (int k = 0; k < Cover.Kinds; k++) Assert.That(warm[(CoverKind)k], Is.EqualTo(bare[(CoverKind)k]).Within(1e-5f), "a summer day below the snow line changes nothing");
                double fine = Math.Atan(Math.Sqrt(g.SlopeEast * g.SlopeEast + g.SlopeNorth * g.SlopeNorth)) * 180 / Math.PI;
                if (bare.Forest > 0.8f && fine < 30)
                {
                    woods++;
                    Cover floor = w.CoverOn(x, z, g, winter, 0.75);
                    if (day.Forest > 0.5f && day.Snow > 0.2f && floor.Snow > day.Snow + 0.25f) darkWoods++;
                }
                if (bare.Grass > 0.8f && fine < 30) { meadows++; if (day.Snow > 0.99f - 0.65f * bare.Forest) whiteMeadows++; }
                if (fine > 56) { faces++; if (day.Snow < 0.02f + bare.Snow) darkFaces++; }
            }
            Assert.That(woods, Is.GreaterThan(200)); Assert.That(meadows, Is.GreaterThan(5)); Assert.That(faces, Is.GreaterThan(20));
            Assert.That(darkWoods, Is.EqualTo(woods), "winter woods stay dark from far, with more snow on the forest floor itself");
            Assert.That(whiteMeadows, Is.EqualTo(meadows), "winter meadows on the heights are white");
            Assert.That(darkFaces, Is.EqualTo(faces), "rock faces stay bare");
        }

        [Test]
        public void AMountainSectFindsALedgeAndAStairwayReachesIt()
        {
            Continent w = World();
            double px = 0, pz = 0;
            foreach (string line in File.ReadAllLines(Path.Combine(Folder(), "hearthland.places.tsv")))
            {
                string[] f = line.Split('\t');
                var inv = System.Globalization.CultureInfo.InvariantCulture;
                if (f.Length >= 5 && f[1] == "Cloudspear") { px = double.Parse(f[2], inv); pz = double.Parse(f[3], inv); }
            }
            // A shoulder for a hall of 60 m radius on the Cloudspear, above the forest and below the snow.
            Continent.Site ledge = w.FindSiteBetween(px, pz, 60, 2400, 3300);
            Assert.That(ledge.Found, Is.True, "no ledge on the Cloudspear");
            Assert.That(ledge.Altitude, Is.InRange(2400.0, 3300.0));
            Assert.That(ledge.SlopeDegrees, Is.LessThanOrEqualTo(20.0));
            Assert.That(Math.Sqrt(Math.Pow(ledge.X - px, 2) + Math.Pow(ledge.Z - pz, 2)), Is.LessThan(12000));
            Assert.That(w.Sample(ledge.X, ledge.Z).Wet, Is.False);
            // A true shoulder: no stream through the hall's ground, and room beside it for the stream's valley.
            Assert.That(w.StreamWithin(ledge.X, ledge.Z, 200), Is.GreaterThanOrEqualTo(60 + Continent.StreamClear), "a stream runs too near the ledge");
            // Built on as it lies: registered as natural ground, no valley is cut into it, and beyond it the
            // ground still comes down to the stream without a wall.
            Continent built = Continent.Load(Folder());
            Pad kept = built.KeepNatural(ledge.X, ledge.Z, 60);
            Assert.That(kept.Outer, Is.InRange(68.0, 100.0));
            double steepest = 0;
            for (double dx = -120; dx <= 120; dx += 4)
                for (double dz = -120; dz <= 120; dz += 4)
                {
                    double d = Math.Sqrt(dx * dx + dz * dz);
                    GroundSample g = built.Sample(ledge.X + dx, ledge.Z + dz);
                    if (d <= 60)
                    {
                        Assert.That(g.Wet, Is.False, "water on the ledge");
                        Assert.That(g.Cut, Is.LessThan(0.01), "a stream's valley cuts into the ledge");
                    }
                    else if (!g.Wet) steepest = Math.Max(steepest, Math.Abs(built.Sample(ledge.X + dx + 2, ledge.Z + dz).Ground - g.Ground) / 2);
                }
            Assert.That(steepest, Is.LessThan(4.0), "a wall stands beside the ledge");
            // And a stairway climbs to it from the green country below: here, from the first sound village
            // site on the way down toward Willowmere.
            double t = 0.35; Continent.Site below = default;
            for (; t < 0.95 && !below.Found; t += 0.05) below = w.FindSite(ledge.X * (1 - t), ledge.Z * (1 - t), 60, 1500);
            Assert.That(below.Found, Is.True, "no village site below the Cloudspear");
            Assert.That(below.Altitude, Is.LessThan(ledge.Altitude - 800));
            TrailRules stairs = TrailRules.Stairway;
            Trail flight = TrailFinder.Find(w, below.X, below.Z, ledge.X, ledge.Z, stairs);
            CheckWay(w, flight, stairs, below.X, below.Z, ledge.X, ledge.Z, "the stairway to the sect");
            Assert.That(flight.Climb, Is.GreaterThan(800));
            TestContext.WriteLine($"ledge at ({ledge.X:F0}, {ledge.Z:F0}) {ledge.Altitude:F0} m, slope {ledge.SlopeDegrees:F1} deg, water {ledge.WaterDistance:F0} m; stairway {flight.Length / 1000:F1} km from {below.Altitude:F0} m, steps {flight.StepsLength / 1000:F1} km, bridges {flight.Bridges}, searched {flight.Searched} at {flight.Cell:F0} m");
        }

        [Test]
        public void AWayFoundForAMeshFollowsTheMeshGround()
        {
            // A mesh of 9.4 m widens every brook and its banks to hold them, so beside a brook the mesh's ground
            // lies below the exact ground. A way found with the mesh's spacing must stand on what the mesh
            // shows; and away from the widened banks the two grounds must agree, whatever the spacing.
            Continent w = World();
            TrailRules rules = TrailRules.Stairway; rules.Grid = 9.4;
            Trail way = TrailFinder.Find(w, -12000, 8000, -17869, 19197, rules);
            Assert.That(way.Found, Is.True);
            int high = 0;
            foreach (TrailPoint p in way.Points)
            {
                double mesh = w.Sample(p.X, p.Z, 9.4).Ground;
                Assert.That(p.Altitude, Is.GreaterThanOrEqualTo(mesh - 0.01), "the way is dug into the mesh's ground");
                if (p.Kind != TrailKind.Bridge && p.Altitude - mesh > 4.0) high++;
            }
            Assert.That(high, Is.EqualTo(0), "the way stands high above the mesh's ground");

            var rnd = new Random(3); int far = 0, apart = 0;
            for (int k = 0; k < 400000; k++)
            {
                double x = -30000 + rnd.NextDouble() * 60000, z = -45000 + rnd.NextDouble() * 85000;
                GroundSample exact = w.Sample(x, z);
                if (exact.Reach < 0 || exact.Wet || exact.RiverDistance - exact.RiverHalfWidth < 45) continue;
                far++;
                if (Math.Abs(exact.Ground - w.Sample(x, z, 9.4).Ground) > 3.0) apart++;
            }
            Assert.That(far, Is.GreaterThan(20000));
            Assert.That(apart, Is.LessThan(far / 100), "the mesh's ground and the exact ground differ away from the banks");
        }

        [Test]
        public void AWalkingSurfaceIsNeverDugAndNeverTooSteep()
        {
            double[] deck = { 0, 0, 10, 0, 0, 3, 3.5 }, run = { 0, 5, 5, 5, 5, 5, 5 };
            TrailFinder.Deck(deck, run, 0.5);
            Assert.That(deck, Is.EqualTo(new[] { 5, 7.5, 10, 7.5, 5, 3, 3.5 }).Within(1e-9));
        }

        [Test]
        public void AStreamRunsInAValleyNotInASlot()
        {
            // The height map is too coarse to hold a brook's valley, and a brook winds off the line the map was
            // cut along. Before the valleys were opened, a brook three metres wide could lie in a cleft forty
            // metres deep and twenty-five across. Walk many straight lines over the continent and look at the
            // ground beside every stream they pass.
            Continent w = World();
            var rnd = new Random(7);
            int near = 0, steep = 0; double worst = 0, worstJump = 0;
            for (int line = 0; line < 2500; line++)
            {
                double x = -200000 + rnd.NextDouble() * 440000, z = -220000 + rnd.NextDouble() * 440000, a = rnd.NextDouble() * 2 * Math.PI;
                double last = double.NaN;
                for (int i = 0; i < 200; i++)
                {
                    double px = x + Math.Cos(a) * i * 5, pz = z + Math.Sin(a) * i * 5;
                    if (!w.Covers(px, pz, 500)) break;
                    GroundSample g = w.Sample(px, pz);
                    if (g.Wet || g.Ground <= 0.5) { last = double.NaN; continue; }
                    if (!double.IsNaN(last) && g.Reach >= 0 && g.RiverDistance < 150)
                    {
                        double grade = Math.Abs(g.Ground - last) / 5;
                        near++;
                        if (grade > 2.5) steep++;
                        if (grade > worst) worst = grade;
                    }
                    last = g.Ground;
                }
            }
            Assert.That(near, Is.GreaterThan(50000), "the walk should pass plenty of streams");
            Assert.That(worst, Is.LessThan(4.0), "no wall beside a stream should stand steeper than a cliff of seventy-five degrees");
            Assert.That(steep, Is.LessThan(near / 2000), "walls beside streams should be rare");

            // One valley meets the next without a seam. A seam is a step in one metre of ground that stands out
            // from the metre before and the metre after: a hillside, however steep, is not one. The few that
            // remain are real: the side of a channel at the lip of a waterfall, or two brooks meeting at
            // different heights. Before every stream near a place was weighed there were about seventy per
            // thousand lines, up to thirty metres high, wherever the nearest stream changed.
            int seams = 0; var ground = new double[600];
            for (int line = 0; line < 1000; line++)
            {
                double x = -30000 + rnd.NextDouble() * 60000, z = -45000 + rnd.NextDouble() * 85000, a = rnd.NextDouble() * 2 * Math.PI;
                for (int i = 0; i < 600; i++) ground[i] = w.Sample(x + Math.Cos(a) * i, z + Math.Sin(a) * i).Ground;
                for (int i = 2; i < 598; i++)
                {
                    double d = Math.Abs(ground[i] - ground[i - 1]);
                    double around = Math.Max(Math.Abs(ground[i - 1] - ground[i - 2]), Math.Abs(ground[i + 1] - ground[i]));
                    if (d > 2.5 && d > 2 * around + 1) { seams++; worstJump = Math.Max(worstJump, d); }
                }
            }
            Assert.That(seams, Is.LessThan(8), "the ground has seams (worst " + worstJump.ToString("F1") + " m)");

            // A stream's own banks are never cut away by its neighbour's valley, and nothing is raised.
            int beside = 0, checkedBanks = 0;
            for (int k = 0; k < 150000; k++)
            {
                double x = -30000 + rnd.NextDouble() * 60000, z = -45000 + rnd.NextDouble() * 85000;
                GroundSample g = w.Sample(x, z);
                if (g.Reach < 0 || g.Wet || g.DryWash || g.RiverDistance > g.RiverHalfWidth + 3.0 || g.RiverDistance < g.RiverHalfWidth + 1.5) continue;
                GroundSample mid = w.Sample(x, z);
                beside++;
                // Step straight across to the water (of the steps around, the one that lands nearest the stream's
                // middle: on a steep brook a step upstream finds higher water). It must lie lower than this bank.
                double water = double.NaN, middle = double.MaxValue, lowest = double.MaxValue, highest = double.MinValue;
                for (int q = 0; q < 32; q++)
                {
                    double ang = q * Math.PI / 16, r = g.RiverDistance;
                    GroundSample c = w.Sample(x + Math.Cos(ang) * r, z + Math.Sin(ang) * r);
                    if (!c.Wet || c.Kind != WaterKind.River || c.Reach != g.Reach) continue;
                    lowest = Math.Min(lowest, c.Water); highest = Math.Max(highest, c.Water);
                    if (c.RiverDistance < middle) { middle = c.RiverDistance; water = c.Water; }
                }
                if (highest - lowest > 0.5) continue;                                     // a cascade: its water stands at many heights within a step
                checkedBanks++;
                // Beyond the bank top the ground may fall away (towards a lower stream beside it), but no faster
                // than a steep shoulder, so the bank itself always stands.
                double fall = 1.2 * (g.RiverDistance - g.RiverHalfWidth);
                if (!double.IsNaN(water)) Assert.That(mid.Ground, Is.GreaterThan(water - fall), $"the bank at {x:F0}, {z:F0} is cut away under its own stream");
            }
            Assert.That(beside, Is.GreaterThan(100));
            Assert.That(checkedBanks, Is.GreaterThan(beside / 2), "most banks should be checked");
        }

        [Test]
        public void NoRiverRunsUphillAndEveryRiverEndsInWater()
        {
            Continent w = World();
            foreach (Reach r in w.Rivers.Reaches)
            {
                for (int i = 0; i + 1 < r.Count; i++)
                    Assert.That(r.Surface[i + 1], Is.LessThanOrEqualTo(r.Surface[i] + 1e-4f), "water climbing in " + (r.Name ?? "a stream"));
                if (r.Parent >= 0)
                {
                    Reach p = w.Rivers.Reaches[r.Parent];
                    Assert.That(r.ParentIndex, Is.InRange(0, p.Count - 1));
                    Assert.That(r.Surface[r.Count - 1], Is.EqualTo(p.Surface[r.ParentIndex]).Within(1e-3), "a stream meets its river at the river's level");
                }
                else if (r.Lake[r.Count - 1] == 0)
                    Assert.That(w.Dem.At(r.X[r.Count - 1], r.Z[r.Count - 1]), Is.LessThan(0.5), "a river that ends on dry land");
            }
        }

        [Test]
        public void WillowmereKeepsItsRiverAndItsGreen()
        {
            Continent w = World();
            // The village pond's outlet and the old river bed: water at 59.4 m (game height -0.6).
            foreach (var spot in new[] { new[] { 87.0, 43.0 }, new[] { 175.0, 55.0 }, new[] { 765.0, 420.0 }, new[] { 600.0, 1862.0 } })
            {
                GroundSample g = w.Sample(spot[0], spot[1]);
                Assert.That(g.Kind, Is.EqualTo(WaterKind.River), "river at " + spot[0] + ", " + spot[1]);
                Assert.That(g.Water, Is.EqualTo(59.4).Within(0.05));
                Assert.That(g.Depth, Is.InRange(0.8, 3.5));
            }
            // Above the falls at the head of the valley the river stands a full step higher, between dry banks.
            GroundSample above = w.Sample(600, 1900);
            Assert.That(above.Kind, Is.EqualTo(WaterKind.River));
            Assert.That(above.Water, Is.EqualTo(74.4).Within(0.05));
            Assert.That(above.Depth, Is.InRange(0.5, 3.5));
            Assert.That(w.Sample(600 + 40, 1900).Wet, Is.False, "the bank above the falls is under water");
            Assert.That(w.Sample(600 - 40, 1900).Wet, Is.False, "the bank above the falls is under water");
            // The outflow leaves the valley to the south, a little lower.
            GroundSample south = w.Sample(95, -400);
            Assert.That(south.Kind, Is.EqualTo(WaterKind.River));
            Assert.That(south.Water, Is.InRange(59.0, 59.4));
            // The village green is dry, near 60 m, and no house stands in the water.
            GroundSample green = w.Sample(0, 0);
            Assert.That(green.Wet, Is.False);
            Assert.That(green.Ground, Is.InRange(58.5, 63.5));
            foreach (var house in new[] { new[] { 73.0, 20.0 }, new[] { 59.0, 30.0 }, new[] { 59.0, 15.0 }, new[] { -10.0, -8.0 }, new[] { 37.0, -4.0 } })
                Assert.That(w.Sample(house[0], house[1]).Wet, Is.False, "house at " + house[0] + ", " + house[1] + " is in the water");
        }

        [Test]
        public void TheBendMovesPlacesButKeepsEveryHeightAndLeavesTheHomeValleyAlone()
        {
            Continent w = World();
            // In the home valley the world is exactly the baked map.
            w.ToBaked(600, 1870, out double hu, out double hv);
            Assert.That(hu, Is.EqualTo(600).Within(1e-9)); Assert.That(hv, Is.EqualTo(1870).Within(1e-9));
            double moved = 0;
            for (int s = 0; s < 400; s++)
            {
                double x = -200000 + Noise.Random01(s, 1, 0, 31) * 430000, z = -220000 + Noise.Random01(s, 2, 0, 31) * 440000;
                w.ToBaked(x, z, out double u, out double v);
                double d = Math.Sqrt((u - x) * (u - x) + (v - z) * (v - z));
                Assert.That(d, Is.LessThanOrEqualTo(Continent.BendReach * 1.42), "a place was moved farther than the bend allows");
                moved += d;
                // There and back again lands on the same spot, and the broad ground there is the baked ground.
                w.ToWorld(u, v, out double bx, out double bz);
                Assert.That(bx, Is.EqualTo(x).Within(0.02)); Assert.That(bz, Is.EqualTo(z).Within(0.02));
                Assert.That(w.HeightBroad(x, z), Is.EqualTo(w.Dem.At(u, v)).Within(1e-9));
            }
            Assert.That(moved / 400, Is.InRange(25, 200), "the bend should move places by tens of metres on average");
            // A river drawn in world positions lies in its own water.
            int wet = 0, tried = 0;
            for (int ri = 0; ri < w.Rivers.Reaches.Count && tried < 300; ri += 97)
            {
                Reach r = w.Rivers.Reaches[ri];
                if (r.Dry || r.Count < 4 || r.Lake[1] != 0 || r.Lake[2] != 0) continue;
                float[] mid = w.Channel(ri, 1);
                int k = (mid.Length / 4) * 2;
                GroundSample g = w.Sample(mid[k], mid[k + 1]);
                tried++; if (g.Wet) wet++;
            }
            Assert.That(tried, Is.GreaterThan(100));
            Assert.That(wet / (double)tried, Is.GreaterThan(0.97), "river lines drawn in world positions miss their water");
        }

        [Test]
        public void RiverFilesKeepNamesOfAnyLengthAndHandPlacedPoints()
        {
            Dem dem = MakeDem();
            RiverNet net = MakeRivers(dem);
            net.Reaches[0].Name = "Rivière de l'Étang 河 " + new string('n', 300);          // longer than 127 bytes, with accents
            net.Reaches[1].Name = "Brook";
            net.Reaches[1].Dry = true;
            net.Reaches[0].Fixed = new bool[net.Reaches[0].Count]; net.Reaches[0].Fixed[3] = true;
            net.Reaches[0].Lake[5] = 7;
            var ms = new MemoryStream();
            net.Save(ms); ms.Position = 0;
            RiverNet back = RiverNet.Load(ms);
            Assert.That(back.Reaches[0].Name, Is.EqualTo(net.Reaches[0].Name));
            Assert.That(back.Reaches[1].Name, Is.EqualTo("Brook"));
            Assert.That(back.Reaches[1].Dry, Is.True);
            Assert.That(back.Reaches[0].Dry, Is.False);
            Assert.That(back.Reaches[0].Fixed[3], Is.True);
            Assert.That(back.Reaches[0].Fixed[2], Is.False);
            Assert.That(back.Reaches[1].Fixed, Is.Null);
            Assert.That(back.Reaches[0].Lake[5], Is.EqualTo(7));
            for (int k = 0; k < 9; k++)
            {
                Assert.That(back.Reaches[0].X[k], Is.EqualTo(Math.Round(net.Reaches[0].X[k] * 4) / 4).Within(1e-3));
                Assert.That(back.Reaches[0].AreaKm2[k], Is.EqualTo(net.Reaches[0].AreaKm2[k]));
            }
            // A file cut short is refused, not half read.
            byte[] whole = ms.ToArray();
            Assert.That(() => RiverNet.Load(new MemoryStream(whole, 0, whole.Length / 2)), Throws.Exception);
        }

        [Test]
        public void AStreamsSheetOfWaterNeverShowsAnEdgeAboveTheDrawnGround()
        {
            // Samba, 24 Dec, below Redfern at (5788, 4322): the water's straight outer edge stood in the air over the
            // low bank. On ground drawn every 9.4 m the old strip's edge lay above the ground on half its length.
            Continent w = World();
            const int N = Continent.SheetRow;
            double edge = 0, above = 0, worst = 0, oldEdge = 0, oldAbove = 0; int joints = 0, stretches = 0;
            foreach (double[] place in new[] { new[] { 5788.0, 4322.0, 2500.0 }, new[] { 0.0, 600.0, 3000.0 } })
                for (int ri = 0; ri < w.Rivers.Reaches.Count; ri++)
                {
                    Reach r = w.Rivers.Reaches[ri];
                    if (r.Dry || r.Count < 2) continue;
                    double far = place[2] + 20000; if ((r.X[0] - place[0]) * (r.X[0] - place[0]) + (r.Z[0] - place[1]) * (r.Z[0] - place[1]) > far * far) continue;
                    var drawn = new Continent.DrawnGround(w, 9.375, -1200, -400);
                    float[] before = null;
                    for (int i = 0; i + 1 < r.Count; i++)
                    {
                        double dx = r.X[i] - place[0], dz = r.Z[i] - place[1];
                        if ((r.Lake[i] != 0 && r.Lake[i + 1] != 0) || dx * dx + dz * dz > place[2] * place[2]) { before = null; continue; }
                        float[] s = w.Sheet(ri, i, drawn);
                        int n = s.Length / N; stretches++;
                        // One river is one sheet: a stretch starts on the very corners the one before ended on.
                        if (before != null) { joints++; for (int c = 0; c < 13; c++) Assert.That(s[c], Is.EqualTo(before[before.Length - N + c]), "two stretches of one river do not share their row"); }
                        before = s;
                        for (int k = 0; k + 1 < n; k++)
                        {
                            double level = s[k * N + 12]; if (level < 0.3) continue;
                            // The water still covers its channel: left and right lie at or beyond the true banks, at the water's level.
                            for (int side = 0; side < 2; side++)
                            {
                                int o = k * N + (side == 0 ? 0 : 9), q = o + N;
                                double len = Math.Sqrt((s[q] - s[o]) * (s[q] - s[o]) + (s[q + 1] - s[o + 1]) * (s[q + 1] - s[o + 1]));
                                int m = Math.Max(1, (int)Math.Ceiling(len));
                                for (int j = 0; j < m; j++)
                                {
                                    double t = (j + 0.5) / m, y = s[o + 2] + (s[q + 2] - s[o + 2]) * t;
                                    double over = y - drawn.Low(s[o] + (s[q] - s[o]) * t, s[o + 1] + (s[q + 1] - s[o + 1]) * t);
                                    edge += len / m; if (over > 0.02) above += len / m; if (over > worst) worst = over;
                                }
                            }
                        }
                        float[] old = w.Ribbon(ri, i, 9.375, 1.5);
                        for (int k = 0; k + 1 < old.Length / 5; k++)
                            for (int side = 0; side < 2; side++)
                            {
                                int o = k * 5 + side * 2, q = o + 5; double level = 0.5 * (old[k * 5 + 4] + old[k * 5 + 9]); if (level < 0.3) continue;
                                double len = Math.Sqrt((old[q] - old[o]) * (old[q] - old[o]) + (old[q + 1] - old[o + 1]) * (old[q + 1] - old[o + 1]));
                                oldEdge += len; if (level - drawn.Low(0.5 * (old[o] + old[q]), 0.5 * (old[o + 1] + old[q + 1])) > 0.02) oldAbove += len;
                            }
                    }
                }
            TestContext.Out.WriteLine($"{stretches} stretches, {joints} joints, {edge / 1000:F1} km of edge: {above:F0} m above the drawn ground (worst {worst:F2} m); the old strip: {100 * oldAbove / oldEdge:F0}% of {oldEdge / 1000:F1} km");
            Assert.That(stretches, Is.GreaterThan(100));
            Assert.That(oldAbove / oldEdge, Is.GreaterThan(0.2), "the old strip no longer shows the fault this test is for");
            Assert.That(above / edge, Is.LessThan(0.001), "the water's outer edge shows above the drawn ground");
            Assert.That(worst, Is.LessThan(0.2));
        }

        [Test]
        public void ARiversRibbonCoversItsWaterAndStopsAtItsBanks()
        {
            Continent w = World();
            int inside = 0, insideWet = 0, outside = 0, outsideDry = 0, joints = 0;
            double widest = 0, narrowest = 9;
            for (int s = 0; s < 4000; s++)
            {
                int ri = (int)(Noise.Random01(s, 1, 0, 91) * w.Rivers.Reaches.Count);
                Reach r = w.Rivers.Reaches[ri];
                if (r.Dry || r.Count < 4) continue;
                int i = 1 + (int)(Noise.Random01(s, 2, 0, 91) * (r.Count - 3));
                if (r.Lake[i] != 0 || r.Lake[i + 1] != 0 || r.Lake[i + 2] != 0 || r.Surface[i + 2] < 0.5) continue;      // lakes and tidal mouths have no banks
                double grid = s % 2 == 0 ? 0 : 9.375;
                float[] a = w.Ribbon(ri, i, grid, 0), b = w.Ribbon(ri, i + 1, grid, 0);
                // The next stretch starts exactly where this one ends.
                for (int k = 0; k < 5; k++) Assert.That(b[k], Is.EqualTo(a[a.Length - 5 + k]).Within(0.05), "two stretches of one river do not meet");
                joints++;
                int q = (a.Length / 5) / 2 * 5;
                double lx = a[q], lz = a[q + 1], rx = a[q + 2], rz = a[q + 3], level = a[q + 4];
                double mx = 0.5 * (lx + rx), mz = 0.5 * (lz + rz), wide = Math.Sqrt((lx - rx) * (lx - rx) + (lz - rz) * (lz - rz));
                w.ToBaked(lx, lz, out double lu, out double lv); w.ToBaked(rx, rz, out double ru, out double rv);
                double nominal = Math.Sqrt((lu - ru) * (lu - ru) + (lv - rv) * (lv - rv));
                widest = Math.Max(widest, wide / nominal); narrowest = Math.Min(narrowest, wide / nominal);
                // Water from the middle out to nine tenths of the way to each edge, at the ribbon's own level.
                foreach (double f in new[] { 0.0, 0.9, -0.9 })
                {
                    GroundSample g = w.Sample(mx + (lx - mx) * f, mz + (lz - mz) * f, grid);
                    inside++;
                    if (g.Wet && Math.Abs(g.Water - level) < 0.6) insideWet++;
                }
                // And none a little beyond each edge, unless another water lies there.
                foreach (double f in new[] { 1.0, -1.0 })
                {
                    double ex = mx + (lx - mx) * f, ez = mz + (lz - mz) * f, el = Math.Max(1e-6, 0.5 * wide);
                    GroundSample g = w.Sample(ex + (ex - mx) / el * (1.0 + 0.4 * grid), ez + (ez - mz) / el * (1.0 + 0.4 * grid), grid);
                    outside++;
                    if (!g.Wet || g.Reach != ri) outsideDry++;
                }
            }
            Assert.That(joints, Is.GreaterThan(800));
            Assert.That(insideWet, Is.GreaterThan(inside * 0.985), "a ribbon lies where there is no water");
            Assert.That(outsideDry, Is.GreaterThan(outside * 0.97), "water runs on beyond the ribbon's edge");
            // The bend really does change widths, which is why the ribbon follows the real edges.
            Assert.That(widest, Is.GreaterThan(1.15)); Assert.That(narrowest, Is.LessThan(0.87));
        }

        [Test]
        public void TheQuickDryTestNeverCallsWetGroundDry()
        {
            Continent w = World();
            int land = 0, sure = 0, checkedNear = 0;
            for (int s = 0; s < 60000; s++)
            {
                double x, z;
                if (s % 3 == 0) { x = -200000 + Noise.Random01(s, 1, 0, 67) * 440000; z = -230000 + Noise.Random01(s, 2, 0, 67) * 460000; }
                else
                {
                    // Close to some stream, where it matters most.
                    Reach r = w.Rivers.Reaches[(int)(Noise.Random01(s, 3, 0, 67) * w.Rivers.Reaches.Count)];
                    int k = (int)(Noise.Random01(s, 4, 0, 67) * r.Count);
                    double reach = s % 3 == 1 ? 60 : 400;
                    w.ToWorld(r.X[k], r.Z[k], out x, out z);
                    x += (Noise.Random01(s, 5, 0, 67) * 2 - 1) * reach; z += (Noise.Random01(s, 6, 0, 67) * 2 - 1) * reach;
                }
                double clear = w.DryWithin(x, z);
                GroundSample here = w.Sample(x, z);
                if (!here.Wet) land++;
                if (clear <= 0) continue;
                sure++;
                Assert.That(here.Wet, Is.False, $"called dry, but there is water at ({x:F0}, {z:F0})");
                Assert.That(w.Sample(x, z, 9.375).Wet, Is.False, $"called dry, but a coarse mesh has water at ({x:F0}, {z:F0})");
                Assert.That(w.DryWithin(x, z), Is.EqualTo(clear), "the remembered answer differs from the first");
                // Nor anywhere within the distance it promised.
                for (int t = 0; t < 4; t++)
                {
                    double angle = Noise.Random01(s, 7, t, 67) * 2 * Math.PI, far = clear * Math.Sqrt(Noise.Random01(s, 8, t, 67));
                    double px = x + Math.Cos(angle) * far, pz = z + Math.Sin(angle) * far;
                    Assert.That(w.Sample(px, pz, t % 2 == 0 ? 0 : 12.0).Wet, Is.False, $"promised {clear:F0} m dry around ({x:F0}, {z:F0}) but ({px:F0}, {pz:F0}) is wet");
                    checkedNear++;
                }
            }
            Assert.That(checkedNear, Is.GreaterThan(20000));
            // It has to be of use: most dry places should get a quick answer, even with two thirds of them chosen beside streams.
            Assert.That(sure, Is.GreaterThan(land * 0.55), "the quick test gives up too often");
            // Out at sea and beside a lake it must not claim anything.
            Assert.That(w.DryWithin(-230000, -250000), Is.EqualTo(0));
            LakeInfo lake = w.Lakes.Lakes[0];
            w.ToWorld(lake.X, lake.Z, out double kx, out double kz);
            Assert.That(w.DryWithin(kx, kz), Is.EqualTo(0));
        }

        [Test]
        public void TheClimateMapSurvivesSavingAndBlendsBetweenItsCells()
        {
            int n = 16;
            var rain = new double[n * n]; var ash = new double[n * n]; var land = new bool[n * n];
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                {
                    land[j * n + i] = i >= 4;                         // sea along the western edge
                    rain[j * n + i] = i >= 4 ? 0.3 + 0.1 * i : 0;
                    ash[j * n + i] = (i >= 12 && j >= 12) ? 1 : 0;
                }
            ClimateMap map = ClimateMap.FromFine(rain, ash, land, n, 0, 0, 250, 4);
            Assert.That(map.W, Is.EqualTo(4)); Assert.That(map.Cell, Is.EqualTo(1000));
            var ms = new MemoryStream(); map.Save(ms); ms.Position = 0;
            ClimateMap back = ClimateMap.Load(ms);
            Assert.That(back.Rain, Is.EqualTo(map.Rain)); Assert.That(back.Ash, Is.EqualTo(map.Ash));
            // The middle of a coarse cell holds the mean of its land.
            Assert.That(back.RainAt(1500, 500), Is.EqualTo(0.3 + 0.1 * 5.5).Within(0.02));
            // Out at sea the rain is the coast's, not a desert's.
            Assert.That(back.RainAt(500, 500), Is.GreaterThan(0.6));
            // Between two cells it lies between them.
            double between = back.RainAt(2000, 500);
            Assert.That(between, Is.GreaterThan(back.RainAt(1500, 500)).And.LessThan(back.RainAt(2500, 500)));
            Assert.That(back.AshAt(3500, 3500), Is.EqualTo(1).Within(0.01));
            Assert.That(back.AshAt(500, 500), Is.EqualTo(0));
        }

        [Test]
        public void TheGroundIsCoveredAsItsClimateAndShapeDecide()
        {
            Continent w = World();
            Assert.That(w.Climate, Is.Not.Null, "the baked world should come with its climate map");

            // Every share is sound everywhere: none negative, and they add up to one.
            var seen = new int[Cover.Kinds];
            int highSnow = 0, high = 0, lowSnow = 0, low = 0, steep = 0, steepBare = 0, dry = 0, dryBare = 0, wetLow = 0, wetGreen = 0, beach = 0, beachSand = 0;
            for (int s = 0; s < 60000; s++)
            {
                double x = -210000 + Noise.Random01(s, 1, 0, 59) * 460000, z = -240000 + Noise.Random01(s, 2, 0, 59) * 480000;
                GroundSample g = w.Sample(x, z);
                Cover c = w.CoverAt(x, z, g);
                Assert.That(c.Sum, Is.EqualTo(1f).Within(1e-4f), $"shares do not add up at ({x:F0}, {z:F0})");
                for (int k = 0; k < Cover.Kinds; k++) Assert.That(c[(CoverKind)k], Is.GreaterThanOrEqualTo(0f));
                if (g.Wet) continue;
                seen[(int)c.Main]++;
                double degrees = Math.Atan(g.BroadSlope) * 180 / Math.PI;
                double line = Continent.SnowLine(z);
                if (g.Ground > line + 600 && degrees < 40) { high++; if (c.Snow > 0.7f) highSnow++; }
                if (g.Ground < line - 700) { low++; if (c.Snow > 0.05f) lowSnow++; }
                if (degrees > 52) { steep++; if (c.Rock + c.Snow > 0.75f) steepBare++; }
                double rain = w.RainAt(x, z);
                w.ToBaked(x, z, out double bu, out double bv);
                double ashHere = w.Climate.AshAt(bu, bv);
                if (rain < 0.2 && degrees < 15 && g.Ground < Continent.TreeLine(z) - 400 && g.Beach < 0.05 && g.Reach < 0 && ashHere < 0.01) { dry++; if (c.Desert + c.Steppe > 0.85f && c.Forest < 0.01f) dryBare++; }
                if (rain > 1.1 && degrees < 15 && g.Ground < Continent.TreeLine(z) - 400 && g.Beach < 0.05 && g.Reach < 0 && ashHere < 0.01) { wetLow++; if (c.Grass + c.Forest > 0.85f) wetGreen++; }
                if (g.Beach > 0.9) { beach++; if (c.Sand > 0.6f) beachSand++; }
            }
            Assert.That(high, Is.GreaterThan(30), "no high ground was tried");
            Assert.That(highSnow, Is.GreaterThan(high * 0.97), "high gentle ground should lie under snow");
            Assert.That(lowSnow, Is.EqualTo(0), "snow far below the snow line");
            Assert.That(steep, Is.GreaterThan(30)); Assert.That(steepBare, Is.GreaterThan(steep * 0.97), "cliffs should be bare rock");
            Assert.That(dry, Is.GreaterThan(30), "no dry land was tried"); Assert.That(dryBare, Is.GreaterThan(dry * 0.97), "the driest lands should be desert and dry grass");
            Assert.That(wetLow, Is.GreaterThan(300)); Assert.That(wetGreen, Is.GreaterThan(wetLow * 0.97), "well-watered lowlands should be meadow and forest");
            Assert.That(beach, Is.GreaterThan(5)); Assert.That(beachSand, Is.EqualTo(beach), "a beach should be sand");
            // The continent has all its kinds of land.
            foreach (CoverKind kind in new[] { CoverKind.Grass, CoverKind.Forest, CoverKind.Steppe, CoverKind.Desert, CoverKind.Tundra, CoverKind.Rock, CoverKind.Snow })
                Assert.That(seen[(int)kind], Is.GreaterThan(40), $"hardly any {kind} on the whole continent");

            // Willowmere's green is green.
            GroundSample green = w.Sample(40, -30);
            Cover home = w.CoverAt(40, -30, green);
            Assert.That(home.Grass + home.Forest, Is.GreaterThan(0.9f));
            // The bed of the Silverrun is stones and silt, not grass.
            GroundSample bed = w.Sample(600, 1500);
            if (bed.Wet) { Cover b = w.CoverAt(600, 1500, bed); Assert.That(b.Gravel + b.Mud + b.Rock, Is.EqualTo(1f).Within(1e-4f)); }

            // A river that crosses dry country keeps a green strip along its banks.
            int banks = 0, greenBanks = 0;
            foreach (Reach r in w.Rivers.Reaches)
            {
                if (r.Dry || r.Count < 8) continue;
                for (int part = 1; part <= 3; part++)
                {
                int i = r.Count * part / 4;
                if (RiverNet.Width(r.AreaKm2[i]) < 6) continue;
                w.ToWorld(r.X[i], r.Z[i], out double mx, out double mz);
                if (w.RainAt(mx, mz) > 0.24) continue;
                GroundSample mid = w.Sample(mx, mz);
                if (mid.Reach < 0 || mid.DryWash) continue;
                // Step off the water to the bank, across the current.
                for (int side = -1; side <= 1; side += 2)
                {
                    double bx = mx - mid.FlowZ * side * (mid.RiverHalfWidth + 6), bz = mz + mid.FlowX * side * (mid.RiverHalfWidth + 6);
                    GroundSample bank = w.Sample(bx, bz);
                    if (bank.Wet || bank.Reach < 0 || bank.DryWash || bank.Ground > Continent.TreeLine(bz) - 400 || Math.Atan(bank.BroadSlope) * 180 / Math.PI > 20) continue;
                    if (bank.RiverDistance < bank.RiverHalfWidth + 3) continue;                     // still on the gravel
                    Cover c = w.CoverAt(bx, bz, bank);
                    w.ToBaked(bx, bz, out double cu, out double cv);
                    if (w.Climate.AshAt(cu, cv) > 0.01 || bank.Beach > 0.05) continue;
                    banks++; if (c.Grass + c.Forest > c.Desert + c.Steppe) greenBanks++;
                }
                }
            }
            Assert.That(banks, Is.GreaterThan(20), "no river banks in dry country were tried");
            Assert.That(greenBanks, Is.GreaterThan(banks * 0.9), "the banks of a running river should be green even in dry country");

            // The lines themselves: 3,500 m and 2,600 m at home, lower in the north, higher in the south.
            Assert.That(Continent.SnowLine(0), Is.EqualTo(3500).Within(1));
            Assert.That(Continent.TreeLine(0), Is.EqualTo(2600).Within(1));
            Assert.That(Continent.SnowLine(200000), Is.LessThan(2100));
            Assert.That(Continent.Temperature(0, 70), Is.EqualTo(10.5).Within(0.2), "Willowmere's yearly mean should be the game weather's");
            Assert.That(Continent.SnowLine(-200000), Is.GreaterThan(4900));
            // A summer day of 22 degrees at the shore leaves snow only above 3,300 m; a frosty day brings it to the shore.
            Assert.That(PlanetRules.SnowLineToday(22.0), Is.EqualTo(3307.7).Within(1));
            Assert.That(PlanetRules.SnowLineToday(-3.0), Is.EqualTo(0));
        }

        [Test]
        public void DunesStandBehindSeaBeachesOnlyAndOnlyTheSeaIsSalt()
        {
            Continent w = World();
            int coast = 0, dunes = 0, deep = 0, lakeShore = 0, riverBank = 0, sea = 0, lakeWater = 0, riverWater = 0, tidal = 0;
            double highest = 0;
            for (double x = -250000; x <= 250000; x += 700)
                for (double z = -250000; z <= 250000; z += 700)
                {
                    GroundSample g = w.Sample(x, z);
                    Assert.That(g.Salt, Is.InRange(0.0, 1.0));
                    if (g.Wet)
                    {
                        if (g.Kind == WaterKind.Sea) { sea++; Assert.That(g.Salt, Is.EqualTo(1.0), "the sea is salt"); }
                        else if (g.Kind == WaterKind.Lake) { lakeWater++; Assert.That(g.Salt, Is.EqualTo(0.0), "a lake is fresh"); }
                        else if (g.Kind == WaterKind.River)
                        {
                            riverWater++;
                            if (g.Water > 1.0) Assert.That(g.Salt, Is.EqualTo(0.0), $"a river above the tide is fresh, at ({x},{z})");
                            if (g.Salt > 0) { tidal++; Assert.That(g.Salt, Is.LessThan(1.0)); }
                        }
                        Assert.That(g.Dune, Is.EqualTo(0.0), "no dune stands in water");
                        continue;
                    }
                    Assert.That(g.Salt, Is.EqualTo(0.0), "dry ground has no salt water");
                    if (g.Lake != null) { lakeShore++; Assert.That(g.Dune, Is.EqualTo(0.0), $"a dune by a lake at ({x},{z})"); }
                    if (g.Dune > 0)
                    {
                        dunes++;
                        double edge = w.SeaEdgeDistance(x, z, 460);
                        Assert.That(edge, Is.LessThan(460), $"a dune with no sea within 460 m at ({x},{z})");
                        Assert.That(g.Ground, Is.LessThan(16.0), $"a dune {g.Ground:F1} m above the sea at ({x},{z})");
                        if (g.Dune > 0.3 && g.Ground > highest) highest = g.Ground;
                        if (edge > 200 && g.Dune > 0.3) deep++;
                    }
                    if (g.Beach > 0.5) coast++;
                    // A river's banks and bars are gravel and mud; sand lies there only in a desert wash, or where
                    // the river runs out across a sea beach.
                    if (g.Reach >= 0 && g.RiverDistance < g.RiverHalfWidth + 3 && !g.DryWash && g.Beach < 0.01)
                    {
                        riverBank++;
                        Assert.That(w.CoverAt(x, z, g).Sand, Is.EqualTo(0f), $"sand on a river bank at ({x},{z})");
                    }
                }
            Assert.That(sea, Is.GreaterThan(1000));
            Assert.That(lakeWater, Is.GreaterThan(20));
            Assert.That(coast, Is.GreaterThan(100), "sandy sea beaches");
            Assert.That(dunes, Is.GreaterThan(100), "beaches with dunes");
            Assert.That(deep, Is.GreaterThan(5), "some coasts have a field of dunes more than 200 m deep");
            Assert.That(highest, Is.InRange(4.0, 16.0), "the highest dune crest above the sea");
            TestContext.WriteLine($"beach {coast}, dune {dunes}, deep {deep}, highest {highest:F1} m, river banks {riverBank}, tidal river water {tidal} of {riverWater}, lake shore {lakeShore}");

            // The ground has no step across a shore: a hundred lines from the water up through beach and dunes.
            var rnd = new Random(11);
            int lines = 0; double worst = 0;
            for (int tries = 0; tries < 400000 && lines < 150; tries++)
            {
                double x = -250000 + 500000 * rnd.NextDouble(), z = -250000 + 500000 * rnd.NextDouble();
                GroundSample g = w.Sample(x, z);
                if (g.Wet || g.Beach < 0.3 || g.Lake != null || g.BroadSlope < 1e-4) continue;
                lines++;
                double dx = g.SlopeEast / g.BroadSlope, dz = g.SlopeNorth / g.BroadSlope, prev = double.NaN;
                for (double t = -200; t <= 500; t += 0.5)
                {
                    GroundSample q = w.Sample(x + dx * t, z + dz * t);
                    if (q.Reach >= 0) { prev = double.NaN; continue; }                // a stream's own banks are another rule
                    if (!double.IsNaN(prev)) worst = Math.Max(worst, Math.Abs(q.Ground - prev));
                    prev = q.Ground;
                }
            }
            Assert.That(lines, Is.GreaterThan(100));
            Assert.That(worst, Is.LessThan(0.6), "the ground steps by more than 0.6 m in half a metre on a shore");
        }

        [Test]
        public void ARiverEndsAtTheShoreAndWidensIntoTheSea()
        {
            Continent w = World();
            int mouths = 0, flared = 0, lines = 0, sunkEnds = 0; double widest = 0;
            foreach (Reach r in w.Rivers.Reaches)
            {
                if (r.Parent >= 0 || r.Dry) continue;
                int e = r.Count - 1;
                if (e < 2 || r.Lake[e] != 0 || r.Surface[e] > 0.5f) continue;
                mouths++;
                // An estuary: wider at the mouth than the same river a few kilometres up, and never narrower downstream.
                if (r.Flare != null)
                {
                    flared++;
                    Assert.That(r.Flare[e], Is.GreaterThanOrEqualTo(1.2f).And.LessThanOrEqualTo(2.7f));
                    for (int i = 1; i <= e; i++) Assert.That(r.Flare[i], Is.GreaterThanOrEqualTo(r.Flare[i - 1]), "an estuary narrows towards the sea");
                    widest = Math.Max(widest, 2 * RiverNet.HalfAt(r, e - 1, 1.0));
                }
                // Its water strip goes under the sea's sheet at the end, and lies at or above the sea inland.
                float[] end = w.Ribbon(w.Rivers.Reaches.IndexOf(r), e - 1, 0);
                if (w.Sample(end[end.Length - 5] * 0.5 + end[end.Length - 3] * 0.5, end[end.Length - 4] * 0.5 + end[end.Length - 2] * 0.5).Kind == WaterKind.Sea)
                { sunkEnds++; Assert.That(end[end.Length - 1], Is.EqualTo((float)Continent.SunkRibbon)); }
                float[] up = w.Ribbon(w.Rivers.Reaches.IndexOf(r), 0, 0);
                Assert.That(up[4], Is.GreaterThanOrEqualTo(0f));
                // Out where the sea lies on both sides of it, a stream is the sea: no banks, no strip of land.
                for (int back = 0; back < Math.Min(6, e); back++)
                {
                    int i = e - back;
                    double tx = r.X[i] - r.X[i - 1], tz = r.Z[i] - r.Z[i - 1], tl = Math.Sqrt(tx * tx + tz * tz);
                    if (tl < 1) continue;
                    w.ToWorld(r.X[i], r.Z[i], out double cx, out double cz);
                    double nx = -tz / tl, nz = tx / tl, side = RiverNet.HalfAt(r, i - 1, 1.0) + 40;
                    GroundSample left = w.Sample(cx + nx * side, cz + nz * side), right = w.Sample(cx - nx * side, cz - nz * side);
                    if (left.Kind != WaterKind.Sea || right.Kind != WaterKind.Sea || left.Ground > -1 || right.Ground > -1) continue;
                    lines++;
                    for (double t = -side; t <= side; t += 1.0)
                    {
                        GroundSample g = w.Sample(cx + nx * t, cz + nz * t);
                        Assert.That(g.Ground, Is.LessThan(0.0), $"land stands in the sea along a stream at ({cx + nx * t:F0}, {cz + nz * t:F0})");
                        Assert.That(g.Kind, Is.EqualTo(WaterKind.Sea));
                        Assert.That(g.Salt, Is.EqualTo(1.0));
                    }
                }
            }
            // On a coast that falls to the sea within one step of the map, a stream comes down with the land.
            int falls = 0;
            foreach (Reach r in w.Rivers.Reaches)
            {
                if (r.Fall == null) continue;
                for (int i = 0; i + 1 < r.Count; i++)
                {
                    float[] fall = r.Fall[i];
                    if (fall == null) continue;
                    falls++;
                    Assert.That(fall[0], Is.EqualTo(r.Surface[i]));
                    Assert.That(fall[fall.Length - 1], Is.EqualTo(r.Surface[i + 1]));
                    for (int k = 1; k < fall.Length; k++)
                    {
                        Assert.That(fall[k], Is.LessThanOrEqualTo(fall[k - 1]), "a stream runs uphill on its way down a coast");
                        Assert.That(fall[k], Is.LessThanOrEqualTo(r.Surface[i] + (r.Surface[i + 1] - r.Surface[i]) * ((double)k / (fall.Length - 1)) + 1e-3));
                    }
                    Assert.That(RiverNet.SurfaceAt(r, i, 0.5), Is.InRange(r.Surface[i + 1], r.Surface[i]));
                }
            }
            Assert.That(falls, Is.GreaterThan(50));
            TestContext.WriteLine($"{falls} stretches come down a coast with the land");
            Assert.That(mouths, Is.GreaterThan(500));
            Assert.That(flared, Is.GreaterThan(mouths * 9 / 10));
            Assert.That(lines, Is.GreaterThan(300), "too few places looked at");
            Assert.That(widest, Is.GreaterThan(250).And.LessThan(820));
            Assert.That(sunkEnds, Is.GreaterThan(mouths / 2), "few rivers' water strips end under the sea");
            TestContext.WriteLine($"{mouths} mouths, {flared} with an estuary, widest {widest:F0} m, {lines} lines across streams out at sea, {sunkEnds} water strips ending under the sea");
        }

        [Test]
        public void WaterHasOneColourRuleAndRiversMixWhereTheyJoin()
        {
            // One rule: no depth shows the bed, deeper is darker, and it does not matter what the water is called.
            WaterTone clear = default, sea = default; sea.Sea = 1;
            WaterColour.Of(0, clear, 0.5, 0.45, 0.35, out double r0, out double g0, out double b0);
            Assert.That(new[] { r0, g0, b0 }, Is.EqualTo(new[] { 0.5, 0.45, 0.35 }).Within(1e-9));
            double before = double.MaxValue;
            foreach (double depth in new[] { 0.2, 1.0, 3.0, 8.0, 30.0, 300.0 })
            {
                WaterColour.Of(depth, clear, 0.5, 0.45, 0.35, out double r, out double g, out double b);
                WaterColour.Of(depth, sea, 0.5, 0.45, 0.35, out double sr, out double sg, out double sb);
                Assert.That(new[] { sr, sg, sb }, Is.EqualTo(new[] { r, g, b }).Within(1e-9), "the sea and a lake of the same depth differ");
                double light = 0.2 * r + 0.7 * g + 0.1 * b;
                Assert.That(light, Is.LessThan(before), "deeper water is not darker");
                if (depth >= 3) Assert.That(b, Is.GreaterThan(r), "deep water is not blue");
                before = light;
            }
            WaterTone muddy = default; muddy.Silt = 1;
            // What comes back out of water is counted by what stops the light: a third of the full silt load already
            // makes a knee-deep brook green-brown over any bed, not pale blue, and a trace of silt turns deep water green.
            WaterTone third = default; third.Silt = 0.33;
            WaterColour.Of(0.4, third, 0.5, 0.45, 0.35, out double tr, out double tg, out double tb);
            Assert.That(tb, Is.LessThan(tr), "silty shallow water is blue");
            Assert.That(tb, Is.LessThan(tg), "silty shallow water is blue");
            WaterTone trace = default; trace.Silt = 0.05;
            WaterColour.Of(30, trace, 0.5, 0.45, 0.35, out tr, out tg, out tb);
            Assert.That(tg, Is.GreaterThan(tb).And.GreaterThan(tr), "a slightly silty deep river is not green");
            Assert.That(WaterColour.Sight(muddy), Is.LessThan(0.6));
            Assert.That(WaterColour.Sight(clear), Is.GreaterThan(15));

            Continent w = World();
            w.EnsureTones();
            int joins = 0, big = 0, milky = 0, muddyRivers = 0, mouths = 0;
            for (int ri = 0; ri < w.Rivers.Reaches.Count; ri++)
            {
                Reach r = w.Rivers.Reaches[ri];
                int e = r.Count - 1;
                for (int i = 0; i <= e; i++)
                {
                    for (int c = 0; c < 3; c++) Assert.That(r.Tone[i * 3 + c], Is.InRange(0f, 1f));
                    if (r.Tone[i * 3 + 1] > 0.3f) { milky++; Assert.That(r.Surface[i], Is.GreaterThan(800f), "glacier milk in a lowland stream with no glacier above it"); break; }
                }
                if (r.Tone[e * 3] > 0.4f) muddyRivers++;
                if (e < 1) continue;
                if (r.Flare != null)
                {
                    // A river is sea water at its mouth and none of it above the tide.
                    mouths++;
                    Assert.That(w.ToneOf(ri, e - 1, 1.0).Sea, Is.EqualTo(1.0).Within(1e-6));
                    Assert.That(w.ToneOf(ri, 0, 0.0).Sea, Is.EqualTo(0.0).Within(1e-6));
                }
                if (r.Parent < 0 || r.ParentIndex < 1) continue;
                Reach p = w.Rivers.Reaches[r.Parent];
                int j = r.ParentIndex;
                if (j >= p.Count) continue;
                // A stream ends as the water the river shows at the junction: no edge of colour there. Outside a lake
                // that is the river's own water from above (the mix comes below, see TheMixComesBelowAJunction).
                WaterTone end = w.ToneOf(ri, e - 1, 1.0);
                WaterTone river = w.ToneOf(r.Parent, j - 1, 1.0);
                Assert.That(Math.Abs(end.Silt - river.Silt) + Math.Abs(end.Milk - river.Milk) + Math.Abs(end.Peat - river.Peat), Is.LessThan(1e-5), "stream and river differ where they meet");
                if (p.Lake[j] != 0 || p.Lake[j - 1] != 0) continue;
                joins++;
                // Below the junction the river is between the two, and when it is much the bigger, nearly its own.
                if (p.AreaKm2[j - 1] < 6 * r.AreaKm2[e]) continue;
                if (p.AreaKm2[j] - p.AreaKm2[j - 1] - r.AreaKm2[e] > 0.1 * p.AreaKm2[j - 1]) continue;      // more than this one stream comes in here
                big++;
                for (int c = 0; c < 3; c++)
                {
                    double up = p.Tone[(j - 1) * 3 + c], kid = r.Tone[e * 3 + c], down = p.Tone[j * 3 + c];
                    Assert.That(Math.Abs(down - up), Is.LessThanOrEqualTo(0.3 * Math.Abs(kid - up) + 0.06), $"a small stream changed a big river's water: reach {ri} into {r.Parent} at {j}, channel {c}: up {up:F3} kid {kid:F3} down {down:F3}; areas up {p.AreaKm2[j - 1]:F2} kid {r.AreaKm2[e]:F2} down {p.AreaKm2[j]:F2}; surface {p.Surface[j]:F1}");
                }
            }
            // Where meadow and woods hold the soil (rain of 0.62 and more, no ash, above the soft lowland), a brook
            // starts clear: mud comes only from desert and dry grass country.
            int green = 0, greenMuddy = 0;
            for (int ri = 0; ri < w.Rivers.Reaches.Count; ri++)
            {
                Reach r = w.Rivers.Reaches[ri];
                if (r.Count < 2 || r.Lake[0] != 0 || r.Surface[0] < 520f || r.AreaKm2[0] > 3f) continue;
                if (w.Climate == null || w.Climate.RainAt(r.X[0], r.Z[0]) < 0.62 || w.Climate.AshAt(r.X[0], r.Z[0]) > 0.02) continue;
                if (w.Climate.RainAt(r.X[1], r.Z[1]) < 0.62 || w.Climate.AshAt(r.X[1], r.Z[1]) > 0.02) continue;
                green++;
                if (r.Tone[0] > 0.06f) greenMuddy++;
            }
            Assert.That(green, Is.GreaterThan(2000));
            Assert.That(greenMuddy, Is.LessThanOrEqualTo(green / 100), "brooks of green country start muddy");
            Assert.That(joins, Is.GreaterThan(5000));
            Assert.That(big, Is.GreaterThan(1000));
            Assert.That(milky, Is.GreaterThan(20), "no river runs milky from the glaciers");
            Assert.That(muddyRivers, Is.GreaterThan(20), "no river of the dry lands runs muddy");
            Assert.That(mouths, Is.GreaterThan(500));
            TestContext.WriteLine($"{joins} junctions ({big} of a small stream into a big river), {milky} milky streams, {muddyRivers} muddy at their end, {mouths} mouths");
        }

        [Test]
        public void AStreamMeetsItsRiverAtTheRiversLevelAndEndsAtItsEdge()
        {
            // Bug thread and my own pictures, 25 Dec: where a stream joins a river its water stood in the river as a
            // straight-edged patch, up to a metre above the river's (a pale block midstream), in its own colour.
            // The stream's level fell to the river's only on the river's MIDDLE line. It must come down to the
            // river's level by the river's EDGE, be the river's water by then, and show nothing inside the river.
            Continent w = World();
            w.EnsureTones();
            const double grid = 9.375;
            var drawn = new Continent.DrawnGround(w, grid, -1200, -400);
            var rs = w.Rivers.Reaches;
            var rnd = new Random(11);
            var order = new List<int>();
            for (int i = 0; i < rs.Count; i++) order.Add(i);
            for (int i = order.Count - 1; i > 0; i--) { int k = rnd.Next(i + 1); (order[i], order[k]) = (order[k], order[i]); }
            int joints = 0, inside = 0, hidden = 0, shared = 0, toned = 0, far = 0;
            double steepest = 0;
            foreach (int ri in order)
            {
                Reach r = rs[ri];
                int last = r.Count - 1;
                if (r.Dry || r.Parent < 0 || r.ParentIndex < 1 || r.Count < 3 || r.Lake[last] != 0 || r.Surface[last] < 1.0) continue;
                Reach p = rs[r.Parent];
                int pj = Math.Min(p.Count - 1, r.ParentIndex);
                if (p.Dry || p.Lake[pj] != 0) continue;
                // The river's middle line around the joint, worked out here again on its own.
                var px = new List<double>(); var pz = new List<double>(); var ph = new List<double>(); var ps = new List<double>();
                for (int q = Math.Max(0, pj - 4); q <= Math.Min(p.Count - 2, pj + 3); q++)
                {
                    float[] rib = w.Ribbon(r.Parent, q, grid, 0);
                    for (int k = px.Count > 0 ? 1 : 0; k < rib.Length / 5; k++)
                    {
                        px.Add((rib[k * 5] + rib[k * 5 + 2]) * 0.5); pz.Add((rib[k * 5 + 1] + rib[k * 5 + 3]) * 0.5);
                        ph.Add(0.5 * Math.Sqrt(Math.Pow(rib[k * 5] - rib[k * 5 + 2], 2) + Math.Pow(rib[k * 5 + 1] - rib[k * 5 + 3], 2))); ps.Add(rib[k * 5 + 4]);
                    }
                }
                double Near(double x, double z, out double half, out double level)
                {
                    double best = double.MaxValue; half = 0; level = 0;
                    for (int k = 0; k + 1 < px.Count; k++)
                    {
                        double bx = px[k + 1] - px[k], bz = pz[k + 1] - pz[k], l2 = bx * bx + bz * bz;
                        double t = l2 > 1e-9 ? Math.Max(0.0, Math.Min(1.0, ((x - px[k]) * bx + (z - pz[k]) * bz) / l2)) : 0.0;
                        double dx = px[k] + bx * t - x, dz = pz[k] + bz * t - z;
                        if (dx * dx + dz * dz < best) { best = dx * dx + dz * dz; half = ph[k] + (ph[k + 1] - ph[k]) * t; level = ps[k] + (ps[k + 1] - ps[k]) * t; }
                    }
                    return Math.Sqrt(best);
                }
                joints++;
                float[] rows = w.Sheet(ri, last - 1, drawn);
                int n = rows.Length / Continent.SheetRow;
                float[] fades = w.JoinFades(ri, last - 1, rows, grid);
                Assert.That(fades, Is.Not.Null, $"reach {ri}: the last stretch of a joining stream has nothing to fade");
                Assert.That(fades.Length, Is.EqualTo(n * 5));
                for (int k = 0; k < n; k++)
                {
                    int o = k * Continent.SheetRow;
                    double level = rows[o + 12];
                    double d = Near(rows[o + 5], rows[o + 6], out double half, out double river);
                    if (d < half - 2.0)
                    {
                        inside++;
                        Assert.That(level, Is.LessThanOrEqualTo(river + 0.012), $"reach {ri} row {k}: the stream stands {level - river:F2} m above the river, inside the river");
                    }
                    for (int c = 0; c < 5; c++)
                    {
                        int at = c == 0 ? o : c == 1 ? o + 3 : c == 2 ? o + 5 : c == 3 ? o + 7 : o + 9;
                        double dc = Near(rows[at], rows[at + 1], out double hc, out double lc);
                        Assert.That(fades[k * 5 + c], Is.InRange(0f, 1f));
                        if (dc < hc - 1.01 && level - lc <= 0.5) { hidden++; Assert.That(fades[k * 5 + c], Is.EqualTo(0f), $"reach {ri} row {k} corner {c}: the stream's sheet shows inside the river"); }
                        if (dc > hc + 2.01) Assert.That(fades[k * 5 + c], Is.EqualTo(1f), $"reach {ri} row {k} corner {c}: the stream is faded outside the river");
                    }
                    if (k > 0)
                    {
                        int b = o - Continent.SheetRow;
                        double run = Math.Sqrt(Math.Pow(rows[o + 5] - rows[b + 5], 2) + Math.Pow(rows[o + 6] - rows[b + 6], 2));
                        if (run > 1.0 && d > half - 2.0) steepest = Math.Max(steepest, (rows[b + 12] - level) / run);
                    }
                }
                // The stream ends on the river's middle line, just under the river's sheet.
                Assert.That(rows[(n - 1) * Continent.SheetRow + 12], Is.EqualTo(r.Surface[last] - Continent.JoinUnder).Within(0.10), $"reach {ri}: the stream does not end at the river's level");
                // The row two stretches share is the same with the joint's rule or without (levels to a hundredth of a millimetre:
                // a fall's last step and the next point's level can differ in the last digit).
                if (last >= 2)
                {
                    float[] before = w.Sheet(ri, last - 2, drawn);
                    int m = before.Length / Continent.SheetRow;
                    for (int c = 0; c < 13; c++) Assert.That(before[(m - 1) * Continent.SheetRow + c], Is.EqualTo(rows[c]).Within(c == 2 || c >= 11 ? 2e-5f : 0f), $"reach {ri}: the stretches before the joint do not meet (number {c})");
                    shared++;
                }
                // By the river's edge the stream is the river's water.
                double length = 0;
                for (int k = last - 1; k < last; k++) length += Math.Sqrt(Math.Pow(r.X[k + 1] - r.X[k], 2) + Math.Pow(r.Z[k + 1] - r.Z[k], 2));
                double edge = RiverNet.HalfAt(p, Math.Min(p.Count - 2, pj), pj >= p.Count - 1 ? 1.0 : 0.0) + Continent.EndEdge;
                WaterTone riverTone = w.ToneOf(r.Parent, pj - 1, 1.0);
                if (length > 1)
                {
                    double u = Math.Max(0.0, 1.0 - 0.98 * edge / length);
                    WaterTone here = w.ToneOf(ri, last - 1, u);
                    Assert.That(Math.Abs(here.Silt - riverTone.Silt) + Math.Abs(here.Milk - riverTone.Milk) + Math.Abs(here.Peat - riverTone.Peat), Is.LessThan(1e-5), $"reach {ri}: the stream is not yet the river's water at the river's edge");
                    toned++;
                }
                // Far above the joint nothing is touched.
                if (last >= 12 && w.JoinFades(ri, 0, w.Sheet(ri, 0, drawn), grid) == null) far++;
                if (joints >= 1200) break;
            }
            TestContext.WriteLine($"joints {joints}, rows inside a river {inside}, corners hidden {hidden}, shared rows {shared}, toned {toned}, far stretches untouched {far}, steepest riffle {steepest:F2}");
            Assert.That(joints, Is.GreaterThanOrEqualTo(1000));
            Assert.That(inside, Is.GreaterThan(1500));
            Assert.That(hidden, Is.GreaterThan(5000));
            Assert.That(shared, Is.GreaterThan(900));
            Assert.That(toned, Is.GreaterThan(900));
            Assert.That(far, Is.GreaterThan(100));
        }

        [Test]
        public void TheMixComesBelowAJunction()
        {
            // Samba, 23 Dec: where two rivers link, the colour is between the two, and a river that takes a small one
            // keeps its own. The river must not change above the junction (nothing has joined yet), must reach the
            // stored flow-weighted mix a few widths below, and move steadily in between; the stream keeps its own
            // water until a few of its own widths above the junction.
            Continent w = World();
            w.EnsureTones();
            var rs = w.Rivers.Reaches;
            var at = new Dictionary<int, List<int>>();
            for (int i = 0; i < rs.Count; i++)
            {
                if (rs[i].Parent < 0) continue;
                if (!at.TryGetValue(rs[i].Parent, out List<int> l)) at[rs[i].Parent] = l = new List<int>();
                l.Add(rs[i].ParentIndex);
            }
            int joints = 0, brooks = 0, equals = 0, steady = 0, crowded = 0, kept = 0;
            for (int ki = 0; ki < rs.Count; ki++)
            {
                Reach k = rs[ki];
                if (k.Parent < 0 || k.ParentIndex < 1 || k.Dry) continue;
                Reach p = rs[k.Parent];
                int j = k.ParentIndex;
                if (j >= p.Count - 2 || p.Lake[j] != 0 || p.Lake[j - 1] != 0 || p.Lake[j + 1] != 0) continue;
                // joints within 3 points of another on the same river overlap their blends: counted, not checked
                int near = 0;
                foreach (int o in at[k.Parent]) if (Math.Abs(o - j) <= 3) near++;
                if (near > 1) { crowded++; continue; }
                joints++;
                string where = $"reach {k.Parent} point {j}";
                double Off(WaterTone t, int q, double u) =>
                    Math.Abs(t.Silt - (p.Tone[q * 3] + (p.Tone[q * 3 + 3] - p.Tone[q * 3]) * u)) + Math.Abs(t.Milk - (p.Tone[q * 3 + 1] + (p.Tone[q * 3 + 4] - p.Tone[q * 3 + 1]) * u))
                    + Math.Abs(t.Peat - (p.Tone[q * 3 + 2] + (p.Tone[q * 3 + 5] - p.Tone[q * 3 + 2]) * u));
                // 1. all along the stretch above, the river is its own water: the tone stored at j - 1
                foreach (double u in new[] { 0.0, 0.5, 1.0 })
                    Assert.That(Off(w.ToneOf(k.Parent, j - 1, u), j - 1, 0.0), Is.LessThan(1e-5), "the river changed above the junction: " + where);
                // 2. where the blend has ended (if within the next stretch) the reading is the stored mix
                double over = Math.Max(Continent.MixLeast, Continent.MixWidths * RiverNet.Width(p.AreaKm2[j]));
                double seg = Math.Sqrt(Math.Pow(p.X[j + 1] - p.X[j], 2) + Math.Pow(p.Z[j + 1] - p.Z[j], 2));
                if (over < seg) Assert.That(Off(w.ToneOf(k.Parent, j, over / seg), j, over / seg), Is.LessThan(1e-5), $"not the mix {over:F0} m below: " + where);
                // 3. in between it moves steadily away from its own water (checked where the stored tone is nearly
                //    level over the next stretch, so nothing else pulls it)
                double step = 0, next = 0;
                for (int c = 0; c < 3; c++) { step += Math.Abs(p.Tone[j * 3 + c] - p.Tone[j * 3 - 3 + c]); next += Math.Abs(p.Tone[j * 3 + 3 + c] - p.Tone[j * 3 + c]); }
                if (step > 1e-3 && next < 0.1 * step)
                {
                    double before = -1;
                    for (int q = 0; q <= 20; q++)
                    {
                        double d = over * q / 20.0;
                        if (d > seg) break;
                        double v = Off(w.ToneOf(k.Parent, j, d / seg), j - 1, 0.0);
                        Assert.That(v, Is.GreaterThanOrEqualTo(before - 1e-6), "the mix runs backwards below the junction: " + where);
                        before = v;
                    }
                    steady++;
                }
                double share = Math.Max(1e-6, k.AreaKm2[k.Count - 1]) / Math.Max(1e-6, p.AreaKm2[j]);
                if (share < 0.01) brooks++; else if (share > 0.35) equals++;
                // 4. the stream is still its own water a few of its widths above the junction
                int e = k.Count - 1;
                // (above the river's EDGE: the stream is the river's water by the time it reaches the river's side)
                double turn = Math.Max(Continent.EndLeast, Continent.EndWidths * RiverNet.Width(k.AreaKm2[e]))
                            + RiverNet.HalfAt(p, Math.Min(p.Count - 2, j), j >= p.Count - 1 ? 1.0 : 0.0) + Continent.EndEdge;
                double need = turn * 1.05, gone = 0, len = 0;
                int sg = e - 1;
                for (; sg >= 0; sg--)
                {
                    len = Math.Sqrt(Math.Pow(k.X[sg + 1] - k.X[sg], 2) + Math.Pow(k.Z[sg + 1] - k.Z[sg], 2));
                    if (gone + len >= need) break;
                    gone += len;
                }
                bool ownJoint = false;
                if (sg >= 0 && at.TryGetValue(ki, out List<int> mine)) foreach (int q in mine) if (q >= sg - 1) ownJoint = true;
                if (sg >= 0 && len > 1 && !ownJoint)
                {
                    double u = 1.0 - (need - gone) / len;
                    WaterTone t = w.ToneOf(ki, sg, u);
                    int o = sg * 3;
                    double off = Math.Abs(t.Silt - (k.Tone[o] + (k.Tone[o + 3] - k.Tone[o]) * u)) + Math.Abs(t.Milk - (k.Tone[o + 1] + (k.Tone[o + 4] - k.Tone[o + 1]) * u))
                        + Math.Abs(t.Peat - (k.Tone[o + 2] + (k.Tone[o + 5] - k.Tone[o + 2]) * u));
                    Assert.That(off, Is.LessThan(1e-5), $"a stream changed colour long before it arrived: reach {ki}");
                    kept++;
                }
            }
            Assert.That(joints, Is.GreaterThan(5000));
            Assert.That(brooks, Is.GreaterThan(100));
            Assert.That(equals, Is.GreaterThan(1000));
            Assert.That(steady, Is.GreaterThan(500));
            Assert.That(kept, Is.GreaterThan(800));
            TestContext.WriteLine($"{joints} junctions ({brooks} brooks under 1 %, {equals} near-equals over 35 %), {steady} checked for steadiness, {kept} streams still their own water before the end, {crowded} skipped beside another junction");
        }

        [Test]
        public void AVillageSiteIsDryGentleAndNearFreshWater()
        {
            Continent w = World();
            // Willowmere's own green is a sound site: the search should not wander far from it.
            Continent.Site home = w.FindSite(0, 0, 90);
            Assert.That(home.Found, Is.True, "no site at Willowmere");
            Assert.That(Math.Sqrt(home.X * home.X + home.Z * home.Z), Is.LessThan(400));
            int asked = 0, found = 0, wells = 0;
            for (int s = 0; s < 4000 && asked < 60; s++)
            {
                double x = -180000 + Noise.Random01(s, 1, 0, 53) * 400000, z = -200000 + Noise.Random01(s, 2, 0, 53) * 400000;
                GroundSample g = w.Sample(x, z);
                if (g.Wet || g.Ground < 5 || g.Ground > 1500 || g.BroadSlope > 0.25) continue;      // lowlands and hills, where people live
                asked++;
                Continent.Site site = w.FindSite(x, z, 80);
                if (!site.Found) continue;
                found++;
                Assert.That(Math.Sqrt((site.X - x) * (site.X - x) + (site.Z - z) * (site.Z - z)), Is.LessThanOrEqualTo(1500.5));
                Assert.That(site.SlopeDegrees, Is.LessThanOrEqualTo(8.01));
                Assert.That(site.WaterDistance, Is.LessThanOrEqualTo(400.0));
                for (int k = 0; k < 24; k++)
                {
                    double a = k * Math.PI / 12, r = k % 2 == 0 ? 80 : 40;
                    Assert.That(w.Sample(site.X + Math.Cos(a) * r, site.Z + Math.Sin(a) * r).Wet, Is.False, "part of a village site is under water");
                }
                if (site.NeedsWell) { wells++; Assert.That(w.WashNear(site.X, site.Z, 400, out _, out _, out _), Is.True); continue; }
                Assert.That(w.FreshWaterNear(site.X, site.Z, 400, out double wx, out double wz, out double far), Is.True);
                Assert.That(far, Is.LessThanOrEqualTo(400.0));
                // The spot it names really is water, and really is about that far.
                GroundSample water = w.Sample(wx, wz);
                Assert.That(water.Wet && (water.Kind == WaterKind.River || water.Kind == WaterKind.Lake), Is.True, $"the fresh water named for a site is not water: site ({site.X:F0},{site.Z:F0}) water ({wx:F0},{wz:F0}) wet {water.Wet} kind {water.Kind} ground {water.Ground:F2} surface {water.Water:F2} reach {water.Reach} dist {water.RiverDistance:F1} half {water.RiverHalfWidth:F1} salt {water.Salt:F2}");
                Assert.That(Math.Sqrt((wx - site.X) * (wx - site.X) + (wz - site.Z) * (wz - site.Z)), Is.LessThanOrEqualTo(400.0 + 160.0));
            }
            Assert.That(asked, Is.EqualTo(60));
            Assert.That(wells, Is.LessThan(found / 2), "most sites should have running water or a lake");
            Assert.That(found, Is.GreaterThanOrEqualTo(51), "a sound village site should exist within 1.5 km of most lowland places");
        }

        [Test]
        public void NoLandIsFlatAndWaterIsNeverFar()
        {
            Continent w = World();
            Dem d = w.Dem; int dry = 0, flat = 0;
            for (int s = 0; s < 20000; s++)
            {
                double x = d.X0 + Noise.Random01(s, 1, 0, 7) * d.W * d.Cell, z = d.Z0 + Noise.Random01(s, 2, 0, 7) * d.H * d.Cell;
                GroundSample g = w.Sample(x, z);
                if (g.Wet || g.Ground <= 0.3) continue;
                double hx = w.Height(x + 10, z), hz = w.Height(x, z + 10);
                double slope = Math.Sqrt((hx - g.Ground) * (hx - g.Ground) + (hz - g.Ground) * (hz - g.Ground)) / 10.0;
                dry++; if (slope < 0.003) flat++;
            }
            Assert.That(dry, Is.GreaterThan(5000));
            Assert.That(flat / (double)dry, Is.LessThan(0.01), "more than 1% of dry land is dead flat");
        }
    }
}
