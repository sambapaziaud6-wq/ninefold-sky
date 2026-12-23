using System;
using System.Collections.Generic;
using System.IO;
using NUnit.Framework;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetCore.Tests
{
    public class CaveTests
    {
        private static Continent _world;
        private static Continent World()
        {
            if (_world != null) return _world;
            foreach (string candidate in new[] { "../../../../data", "../../../data", "data", "../data" })
                if (File.Exists(Path.Combine(candidate, "hearthland.dem"))) { _world = Continent.Load(candidate); return _world; }
            Assert.Fail("the baked world was not found");
            return null;
        }

        private const double Square = 9.375;

        // The land mesh as a tile draws it: straight between the corners of its squares.
        private static double LandMesh(Continent w, double x, double z)
        {
            double fx = x / Square, fz = z / Square;
            int i = (int)Math.Floor(fx + 1e-9), k = (int)Math.Floor(fz + 1e-9);
            double u = Math.Min(1.0, Math.Max(0.0, fx - i)), v = Math.Min(1.0, Math.Max(0.0, fz - k));
            double h00 = w.Sample(i * Square, k * Square, Square).Ground, h10 = w.Sample((i + 1) * Square, k * Square, Square).Ground;
            double h01 = w.Sample(i * Square, (k + 1) * Square, Square).Ground, h11 = w.Sample((i + 1) * Square, (k + 1) * Square, Square).Ground;
            return u >= v ? h00 + (h10 - h00) * u + (h11 - h10) * v : h00 + (h01 - h00) * v + (h11 - h01) * u;
        }

        private static List<CaveSystem> Around(CaveNet net, int from, int to)
        {
            var all = new List<CaveSystem>();
            for (int cx = from; cx <= to; cx++)
                for (int cz = from; cz <= to; cz++) all.AddRange(net.InCell(cx, cz));
            return all;
        }

        [Test]
        public void CavesOpenOnHillsidesAndKeepRockOverThem()
        {
            Continent w = World();
            var net = new CaveNet(w);
            List<CaveSystem> caves = Around(net, -10, 10);
            Assert.That(caves.Count, Is.GreaterThan(60), "caves within 16 km of Willowmere");
            int walk = 0, crawl = 0, pitch = 0, shaft = 0, halls = 0, longOnes = 0, deepOnes = 0, twoMouths = 0;
            foreach (CaveSystem s in caves)
            {
                CaveNode[] n = s.Nodes;
                Assert.That(n[0].Mouth && n[0].Parent == -1, "a cave starts at a mouth");
                GroundSample m = w.Sample(n[0].Floor.X, n[0].Floor.Z, Square);
                Assert.That(m.Wet, Is.False);
                Assert.That(n[0].Floor.Y, Is.EqualTo(m.Ground).Within(0.01), "the mouth's floor is the ground");
                Assert.That(s.Length, Is.GreaterThanOrEqualTo(30.0));
                if (s.Length > 1000) longOnes++;
                if (s.Depth > 100) deepOnes++;
                if (s.Mouths > 1) twoMouths++;
                for (int k = 1; k < n.Length; k++)
                {
                    CaveNode a = n[k], b = n[a.Parent];
                    Assert.That(a.Parent, Is.InRange(0, k - 1));
                    Assert.That(a.Floor.Y, Is.GreaterThanOrEqualTo(2.5), "no passage below the sea");
                    bool inHome = a.Floor.X > -1400 && a.Floor.X < 1400 && a.Floor.Z > -700 && a.Floor.Z < 2200;
                    Assert.That(inHome, Is.False, "no cave under the home valley's own terrain");
                    double far = Math.Sqrt(Math.Pow(a.Floor.X - n[0].Floor.X, 2) + Math.Pow(a.Floor.Z - n[0].Floor.Z, 2));
                    Assert.That(far, Is.LessThan(CaveNet.Reach));
                    double level = Math.Sqrt(Math.Pow(a.Floor.X - b.Floor.X, 2) + Math.Pow(a.Floor.Z - b.Floor.Z, 2));
                    double grade = level > 1e-6 ? Math.Abs(a.Floor.Y - b.Floor.Y) / level : 99;
                    switch (a.Way)
                    {
                        case CaveStretch.Walk: walk++; if (!a.Mouth) Assert.That(grade, Is.LessThan(0.33), "a walking stretch is no steeper than 18 degrees"); Assert.That(a.Height, Is.GreaterThanOrEqualTo(2.2)); break;
                        case CaveStretch.Crawl: crawl++; Assert.That(a.Height, Is.InRange(1.0, 1.3)); break;
                        case CaveStretch.Pitch: pitch++; break;
                        default: shaft++; Assert.That(grade, Is.GreaterThan(3.0), "a shaft is near vertical"); break;
                    }
                    if (a.Chamber) halls++;
                    if (a.Mouth) continue;
                    GroundSample g = w.Sample(a.Floor.X, a.Floor.Z, Square);
                    double cover = g.Ground - (a.Floor.Y + a.Height);
                    double need = a.Chamber && a.Way == CaveStretch.Walk && a.Along > 40 ? 0 : Math.Min(8.0, 0.3 * a.Along - 2.0);
                    Assert.That(cover, Is.GreaterThanOrEqualTo(need - 0.01), $"rock over the passage {a.Along:F0} m into cave {s.Id}");
                    if (g.Wet) Assert.That(cover, Is.GreaterThanOrEqualTo(25.0 - 0.01), "25 m of rock under water");
                }
            }
            TestContext.WriteLine($"{caves.Count} caves: walk {walk}, crawl {crawl}, pitch {pitch}, shaft {shaft}, halls {halls}, over 1 km {longOnes}, deeper than 100 m {deepOnes}, two mouths {twoMouths}");
            Assert.That(crawl, Is.GreaterThan(20)); Assert.That(pitch, Is.GreaterThan(50)); Assert.That(shaft, Is.GreaterThan(5)); Assert.That(halls, Is.GreaterThan(60));
            Assert.That(longOnes, Is.GreaterThan(1), "a few long caves");
            Assert.That(deepOnes, Is.GreaterThan(1), "a few deep ones");
            Assert.That(walk, Is.GreaterThan(5 * (crawl + pitch + shaft)), "most of a cave is walked");

            // The same caves every time.
            var again = new CaveNet(w);
            foreach (CaveSystem s in caves.GetRange(0, 12))
            {
                CaveSystem t = again.InCell((int)(s.Id >> 32), (int)(uint)s.Id)[0];
                Assert.That(t.Nodes.Length, Is.EqualTo(s.Nodes.Length));
                Assert.That(t.Nodes[t.Nodes.Length - 1].Floor.X, Is.EqualTo(s.Nodes[s.Nodes.Length - 1].Floor.X));
            }

            // Willowmere has caves within an hour's walk.
            int near = 0;
            foreach (CaveSystem s in caves) if (Math.Sqrt(s.Mouth.X * s.Mouth.X + s.Mouth.Z * s.Mouth.Z) < 4500) near++;
            Assert.That(near, Is.GreaterThanOrEqualTo(2));
        }

        [Test]
        public void APersonCanGoAlongEveryPassage()
        {
            Continent w = World();
            var net = new CaveNet(w);
            List<CaveSystem> caves = Around(net, -4, 4);
            int checkedPoints = 0, steps = 0;
            foreach (CaveSystem s in caves)
            {
                CaveNode[] n = s.Nodes;
                // Where a drop leaves a node the floor there opens downward, as it should.
                var drops = new bool[n.Length];
                for (int k = 1; k < n.Length; k++) if (n[k].Way == CaveStretch.Shaft || n[k].Way == CaveStretch.Pitch) { drops[k] = true; drops[n[k].Parent] = true; }
                for (int k = 1; k < n.Length; k++)
                {
                    CaveNode a = n[k], b = n[a.Parent];
                    if (drops[k] || drops[a.Parent]) continue;
                    for (int i = 0; i <= 4; i++)
                    {
                        double t = i / 4.0;
                        var floor = new Vec3d(b.Floor.X + (a.Floor.X - b.Floor.X) * t, b.Floor.Y + (a.Floor.Y - b.Floor.Y) * t, b.Floor.Z + (a.Floor.Z - b.Floor.Z) * t);
                        double body = Math.Min(a.Height, b.Height) < 1.5 ? 0.55 : 1.0;                    // lying, or standing
                        Assert.That(net.Distance(s, new Vec3d(floor.X, floor.Y + body, floor.Z)), Is.LessThan(-0.2), $"blocked {a.Along:F0} m into cave {s.Id}");
                        // The ground one stands on is the passage's own floor, or, where a hall or another passage
                        // with a lower floor joins, a step down that a person can climb.
                        double step = 0;
                        while (step < 4.0 && net.Distance(s, new Vec3d(floor.X, floor.Y - 0.7 - step, floor.Z)) <= 0.0) step += 0.1;
                        Assert.That(step, Is.LessThan(2.0), $"no floor under node {k} of cave {s.Id} at {t}: {a.Way} from {b.Way}, floors {b.Floor.Y:F2} {a.Floor.Y:F2}");
                        if (step > 0) steps++;
                        checkedPoints++;
                    }
                }
                Assert.That(net.Inside(new Vec3d(s.Mouth.X + s.InX * 2, s.Mouth.Y + 1.2, s.Mouth.Z + s.InZ * 2)), Is.True, "just inside the mouth is cave");
                Assert.That(net.Inside(new Vec3d(s.Mouth.X - s.InX * 30, s.Mouth.Y + 1.2, s.Mouth.Z - s.InZ * 30)), Is.False, "30 m outside it is not");
            }
            Assert.That(checkedPoints, Is.GreaterThan(2000));
            TestContext.Out.WriteLine($"{checkedPoints} places along passages, {steps} with a step down beside them");
            Assert.That(steps, Is.LessThan(checkedPoints / 25), "steps in the floor are the exception");
        }

        [Test]
        public void AMouthIsOneSkinWithTheLandAroundIt()
        {
            Continent w = World();
            var net = new CaveNet(w);
            List<CaveSystem> caves = Around(net, -4, 4);
            Assert.That(caves.Count, Is.GreaterThan(3));
            int blocks = 0;
            foreach (CaveSystem s in caves.GetRange(0, Math.Min(6, caves.Count)))
            {
                // A block of 4 x 4 land squares round the mouth, 12 cubes to the square.
                double cube = Square / 12.0;
                int q = (int)Math.Floor(s.Mouth.X / Square) - 2, r = (int)Math.Floor(s.Mouth.Z / Square) - 2;
                double x0 = q * Square, z0 = r * Square, y0 = Math.Floor(s.Mouth.Y) - 14.0;
                int nx = 48, ny = 56, nz = 48;
                Assert.That(net.OpensLand(q + 2, r + 2), Is.True, "the land square at the mouth is left out");
                Assert.That(net.OpensLand(q + 40, r - 40), Is.False);
                var sw = System.Diagnostics.Stopwatch.StartNew();
                CaveMesh mesh = CaveMesher.Build(net, x0, y0, z0, nx, ny, nz, cube, (x, z) => LandMesh(w, x, z));
                Assert.That(sw.Elapsed.TotalSeconds, Is.LessThan(4.0));
                Assert.That(mesh.Empty, Is.False);
                Assert.That(mesh.Triangles.Length % 3, Is.EqualTo(0));
                blocks++;

                // Every edge has a triangle on each side, except along the block's own faces and along the
                // lines between land squares (where the land mesh, or the next block, carries on).
                var edges = new Dictionary<long, int>();
                for (int t = 0; t < mesh.Triangles.Length; t += 3)
                    for (int e = 0; e < 3; e++)
                    {
                        int a = mesh.Triangles[t + e], b = mesh.Triangles[t + (e + 1) % 3];
                        long key = ((long)Math.Min(a, b) << 32) | (uint)Math.Max(a, b);
                        edges.TryGetValue(key, out int count); edges[key] = count + 1;
                    }
                int loose = 0;
                foreach (KeyValuePair<long, int> e in edges)
                {
                    Assert.That(e.Value, Is.LessThanOrEqualTo(2), "three triangles on one edge");
                    if (e.Value == 2) continue;
                    int a = (int)(e.Key >> 32), b = (int)(uint)e.Key;
                    if (!(OnALine(mesh, a, b, 0, x0, nx * cube) || OnALine(mesh, a, b, 2, z0, nz * cube) || OnALine(mesh, a, b, 1, y0, ny * cube * 1e9))) loose++;
                }
                Assert.That(loose, Is.EqualTo(0), $"open edges inside the block at cave {s.Id}");

                // Away from the cave the skin IS the land mesh, facing up; and where the land keeps its square
                // the cave lies well under it.
                int onLand = 0;
                for (int v = 0; v < mesh.Positions.Length; v += 3)
                {
                    double x = mesh.Positions[v], y = mesh.Positions[v + 1], z = mesh.Positions[v + 2];
                    double land = LandMesh(w, x, z);
                    bool open = net.OpensLand((int)Math.Floor(x / Square + 1e-6), (int)Math.Floor(z / Square + 1e-6));
                    if (net.Distance(s, new Vec3d(x, y, z)) > 3.0)
                    {
                        Assert.That(y, Is.EqualTo(land).Within(0.03), "ground drawn off the land mesh");
                        Assert.That(mesh.Normals[v + 1], Is.GreaterThan(0.2), "the ground faces the sky");
                        onLand++;
                    }
                    else if (!open && x > x0 + 0.01 && x < x0 + nx * cube - 0.01 && z > z0 + 0.01 && z < z0 + nz * cube - 0.01
                             && Math.Abs(x / Square - Math.Round(x / Square)) > 0.01 && Math.Abs(z / Square - Math.Round(z / Square)) > 0.01)
                        Assert.That(y, Is.LessThan(land - 0.8), "a cave wall within 0.8 m of the surface under a land square that is kept");
                }
                Assert.That(onLand, Is.GreaterThan(50), "the block draws the ground of its open squares");
            }
            Assert.That(blocks, Is.GreaterThan(3));
        }

        private static bool OnALine(CaveMesh mesh, int a, int b, int axis, double from, double span)
        {
            double pa = mesh.Positions[a * 3 + axis], pb = mesh.Positions[b * 3 + axis];
            if (axis == 1) return (Math.Abs(pa - from) < 1e-3 && Math.Abs(pb - from) < 1e-3);
            // On a face of the block, or on a line between land squares.
            double ra = pa / Square, rb = pb / Square;
            return Math.Abs(ra - Math.Round(ra)) < 1e-4 && Math.Abs(rb - Math.Round(rb)) < 1e-4 && Math.Abs(pa - pb) < 1e-3;
        }
    }
}
