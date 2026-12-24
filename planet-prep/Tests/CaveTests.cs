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
        // The land as the game's tiles draw it: squares counted from (ox, oz), two triangles each.
        private static double LandMesh(Continent w, double x, double z, double ox = 0.0, double oz = 0.0)
        {
            double fx = (x - ox) / Square, fz = (z - oz) / Square;
            int i = (int)Math.Floor(fx + 1e-9), k = (int)Math.Floor(fz + 1e-9);
            double u = Math.Min(1.0, Math.Max(0.0, fx - i)), v = Math.Min(1.0, Math.Max(0.0, fz - k));
            double h00 = w.Sample(ox + i * Square, oz + k * Square, Square).Ground, h10 = w.Sample(ox + (i + 1) * Square, oz + k * Square, Square).Ground;
            double h01 = w.Sample(ox + i * Square, oz + (k + 1) * Square, Square).Ground, h11 = w.Sample(ox + (i + 1) * Square, oz + (k + 1) * Square, Square).Ground;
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
                    double need = a.Chamber && a.Way == CaveStretch.Walk && a.Along > 40 ? 0 : Math.Min(8.0, 0.3 * a.Along - 3.5);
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
            Assert.That(checkedPoints, Is.GreaterThan(1500));
            TestContext.Out.WriteLine($"{checkedPoints} places along passages, {steps} with a step down beside them");
            Assert.That(steps, Is.LessThan(checkedPoints / 25), "steps in the floor are the exception");
        }

        [TestCase(0.0, 0.0)]
        [TestCase(0.0, 3.125)]
        public void AMouthIsOneSkinWithTheLandAroundIt(double ox, double oz)
        {
            Continent w = World();
            var net = new CaveNet(w) { LandX0 = ox, LandZ0 = oz };                  // the game's tiles start 3.125 m off in z
            List<CaveSystem> caves = Around(net, -4, 4);
            Assert.That(caves.Count, Is.GreaterThan(3));
            int blocks = 0;
            foreach (CaveSystem s in caves.GetRange(0, Math.Min(6, caves.Count)))
            {
                // A block of 4 x 4 land squares round the mouth, 12 cubes to the square.
                double cube = Square / 12.0;
                int q = (int)Math.Floor((s.Mouth.X - ox) / Square) - 2, r = (int)Math.Floor((s.Mouth.Z - oz) / Square) - 2;
                double x0 = ox + q * Square, z0 = oz + r * Square, y0 = Math.Floor(s.Mouth.Y) - 14.0;
                int nx = 48, ny = 56, nz = 48;
                Assert.That(net.OpensLand(q + 2, r + 2), Is.True, "the land square at the mouth is left out");
                var squares = new List<int>();
                net.OpenSquares(s, squares);
                Assert.That(squares.Count, Is.GreaterThanOrEqualTo(2));
                bool mouthListed = false;
                for (int k = 0; k < squares.Count; k += 2)
                {
                    Assert.That(net.OpensLand(squares[k], squares[k + 1]), Is.True);
                    if (squares[k] == q + 2 && squares[k + 1] == r + 2) mouthListed = true;
                }
                Assert.That(mouthListed, Is.True, "the mouth's square is among the cave's open squares");
                Assert.That(net.OpensLand(q + 40, r - 40), Is.False);
                var sw = System.Diagnostics.Stopwatch.StartNew();
                CaveMesh mesh = CaveMesher.Build(net, x0, y0, z0, nx, ny, nz, cube, (x, z) => LandMesh(w, x, z, ox, oz));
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
                    double land = LandMesh(w, x, z, ox, oz);
                    bool open = net.OpensLand((int)Math.Floor((x - ox) / Square + 1e-6), (int)Math.Floor((z - oz) / Square + 1e-6));
                    if (net.Distance(s, new Vec3d(x, y, z)) > 3.0)
                    {
                        Assert.That(y, Is.EqualTo(land).Within(0.03), "ground drawn off the land mesh");
                        Assert.That(mesh.Normals[v + 1], Is.GreaterThan(0.2), "the ground faces the sky");
                        onLand++;
                    }
                    else if (!open && x > x0 + 0.01 && x < x0 + nx * cube - 0.01 && z > z0 + 0.01 && z < z0 + nz * cube - 0.01
                             && Math.Abs((x - ox) / Square - Math.Round((x - ox) / Square)) > 0.01 && Math.Abs((z - oz) / Square - Math.Round((z - oz) / Square)) > 0.01)
                        Assert.That(y, Is.LessThan(land - 0.8), "a cave wall within 0.8 m of the surface under a land square that is kept");
                }
                Assert.That(onLand, Is.GreaterThan(50), "the block draws the ground of its open squares");
            }
            Assert.That(blocks, Is.GreaterThan(3));
        }

        [TestCase(0.0, 0.0)]
        [TestCase(0.0, 3.125)]
        public void BlocksMeetWithoutASeamAndEmptyOnesAreKnownBeforehand(double ox, double oz)
        {
            Continent w = World();
            var net = new CaveNet(w) { LandX0 = ox, LandZ0 = oz };
            List<CaveSystem> caves = Around(net, -4, 4);
            double cube = Square / 10.0, side = 3 * Square;                          // blocks of three land squares, as the game streams them
            int n = 30, shared = 0, built = 0, skipped = 0, openings = 0;
            foreach (CaveSystem s in caves.GetRange(0, Math.Min(4, caves.Count)))
            {
                int bx = (int)Math.Floor((s.Mouth.X - ox) / side), bz = (int)Math.Floor((s.Mouth.Z - oz) / side), by = (int)Math.Floor(s.Mouth.Y / side);
                var meshes = new Dictionary<(int, int, int), CaveMesh>();
                for (int i = -1; i <= 1; i++)
                    for (int j = -1; j <= 1; j++)
                        for (int k = -1; k <= 1; k++)
                        {
                            double x0 = ox + (bx + i) * side, y0 = (by + j) * side, z0 = oz + (bz + k) * side;
                            CaveMesh m = CaveMesher.Build(net, x0, y0, z0, n, n, n, cube, (x, z) => LandMesh(w, x, z, ox, oz));
                            bool touches = net.Touches(x0, y0, z0, x0 + side, y0 + side, z0 + side);
                            if (!m.Empty) Assert.That(touches, Is.True, $"a block with cave in it was called empty, cave {s.Id} block {i} {j} {k}");
                            if (touches) built++; else skipped++;
                            meshes[(i, j, k)] = m;
                        }
                // Corners on the face two blocks share are the same points with the same normals.
                foreach (KeyValuePair<(int, int, int), CaveMesh> e in meshes)
                {
                    (int i, int j, int k) = e.Key;
                    for (int axis = 0; axis < 3; axis++)
                    {
                        var next = (i + (axis == 0 ? 1 : 0), j + (axis == 1 ? 1 : 0), k + (axis == 2 ? 1 : 0));
                        if (!meshes.TryGetValue(next, out CaveMesh other) || e.Value.Empty || other.Empty) continue;
                        double face = ((axis == 0 ? bx + i : axis == 1 ? by + j : bz + k) + 1) * side + (axis == 0 ? ox : axis == 2 ? oz : 0.0);
                        var mine = OnFace(e.Value, axis, face); var theirs = OnFace(other, axis, face);
                        // Where a passage runs on through the face, both blocks say so, and say the same place:
                        // that is where the game hangs darkness until the next block is drawn.
                        bool through = e.Value.Openings != null && !float.IsNaN(e.Value.Openings[(axis * 2 + 1) * 4]);
                        bool back = other.Openings != null && !float.IsNaN(other.Openings[(axis * 2) * 4]);
                        Assert.That(back, Is.EqualTo(through), $"one block sees the passage cross the face and the other does not: cave {s.Id} block {i} {j} {k} axis {axis}");
                        if (through)
                        {
                            openings++;
                            for (int c = 0; c < 4; c++)
                                Assert.That(other.Openings[(axis * 2) * 4 + c], Is.EqualTo(e.Value.Openings[(axis * 2 + 1) * 4 + c]).Within(1e-3));
                            float[] o = e.Value.Openings; int at = (axis * 2 + 1) * 4;
                            Assert.That(o[at + 2] - o[at], Is.InRange(cube - 1e-3, side + 1e-3)); Assert.That(o[at + 3] - o[at + 1], Is.InRange(cube - 1e-3, side + 1e-3));
                            // Every corner of the wall on that face, away from the daylight of a mouth, lies inside it.
                            int a = axis == 0 ? 1 : 0, b2 = axis == 2 ? 1 : 2;
                            foreach (KeyValuePair<(int, int, int), List<int>> v in mine)
                            {
                                int m = v.Value[0];
                                double x = e.Value.Positions[m * 3], y = e.Value.Positions[m * 3 + 1], z = e.Value.Positions[m * 3 + 2];
                                if (LandMesh(w, x, z, ox, oz) - y < 3.0) continue;
                                double pa = e.Value.Positions[m * 3 + a], pb = e.Value.Positions[m * 3 + b2];
                                Assert.That(pa, Is.InRange(o[at] - 1e-3, o[at + 2] + 1e-3), "a wall corner outside the darkness that closes the face");
                                Assert.That(pb, Is.InRange(o[at + 1] - 1e-3, o[at + 3] + 1e-3), "a wall corner outside the darkness that closes the face");
                            }
                        }
                        foreach (KeyValuePair<(int, int, int), List<int>> v in mine)
                        {
                            if (!theirs.TryGetValue(v.Key, out List<int> twins)) continue;
                            // Several corners can lie on one spot (ground and rock, or the ends of several
                            // edges at a grid point): each of mine has its twin among theirs.
                            foreach (int m in v.Value)
                            {
                                double best = -1;
                                foreach (int o in twins)
                                {
                                    double dot = 0;
                                    for (int c = 0; c < 3; c++) dot += e.Value.Normals[m * 3 + c] * other.Normals[o * 3 + c];
                                    if (dot > best) best = dot;
                                }
                                Assert.That(best, Is.GreaterThan(0.999), $"light would show where two blocks meet: cave {s.Id} block {i} {j} {k} axis {axis} at ({e.Value.Positions[m * 3]:F3},{e.Value.Positions[m * 3 + 1]:F3},{e.Value.Positions[m * 3 + 2]:F3}) normal ({e.Value.Normals[m * 3]:F2},{e.Value.Normals[m * 3 + 1]:F2},{e.Value.Normals[m * 3 + 2]:F2}), {twins.Count} twins, land {LandMesh(w, e.Value.Positions[m * 3], e.Value.Positions[m * 3 + 2]):F3}, open {net.OpensLand((int)Math.Floor(e.Value.Positions[m * 3] / Square), (int)Math.Floor(e.Value.Positions[m * 3 + 2] / Square))}");
                                shared++;
                            }
                        }
                    }
                }
            }
            Assert.That(shared, Is.GreaterThan(100));
            Assert.That(openings, Is.GreaterThan(3), "passages run on from block to block");
            Assert.That(skipped, Is.GreaterThan(built), "most blocks round a mouth hold nothing and are never built");
            TestContext.Out.WriteLine($"{shared} corners shared between blocks, {openings} faces a passage runs through, {built} blocks to build, {skipped} known empty");
        }

        // The corners of a mesh that lie on the plane axis = at, by their place in millimetres.
        [Test]
        public void DaylightStopsSomeWayIntoACave()
        {
            // The sun and the sky light the mouth and the cutting that leads to it, and nothing far inside:
            // a tunnel's far end is dark until a lamp comes (in the game it was a disc of the haze's colour).
            Continent w = World();
            var net = new CaveNet(w) { LandX0 = 0.0, LandZ0 = 3.125 };
            List<CaveSystem> caves = Around(net, -4, 4);
            double cube = Square / 10.0, side = 3 * Square;
            int n = 30, lit = 0, dark = 0, between = 0, shared = 0, deepCaves = 0;
            foreach (CaveSystem s in caves.GetRange(0, Math.Min(4, caves.Count)))
            {
                // The deepest place of the cave by straight distance from any roofless node, and the block it is in.
                var windows = new List<Vec3d>();
                foreach (CaveNode node in s.Nodes)
                    if (node.Mouth || LandMesh(w, node.Floor.X, node.Floor.Z, 0.0, 3.125) - (node.Floor.Y + node.Height) < 1.0) windows.Add(node.Floor);
                Assert.That(windows.Count, Is.GreaterThan(0), $"cave {s.Id} has no opening");
                Vec3d deepest = s.Mouth; double deepestBy = 0;
                foreach (CaveNode node in s.Nodes)
                {
                    double nearest = double.MaxValue;
                    foreach (Vec3d win in windows) nearest = Math.Min(nearest, Math.Sqrt((win.X - node.Floor.X) * (win.X - node.Floor.X) + (win.Y - node.Floor.Y) * (win.Y - node.Floor.Y) + (win.Z - node.Floor.Z) * (win.Z - node.Floor.Z)));
                    if (nearest > deepestBy) { deepestBy = nearest; deepest = node.Floor; }
                }
                foreach (Vec3d at in new[] { s.Mouth, deepest })
                {
                    bool mouth = at.Equals(s.Mouth);
                    if (!mouth && deepestBy < CaveMesher.DaylightReach + 12) continue;     // a short cave has daylight throughout
                    if (!mouth) deepCaves++;
                    int bx = (int)Math.Floor(at.X / side), bz = (int)Math.Floor((at.Z - 3.125) / side), by = (int)Math.Floor(at.Y / side);
                    CaveMesh[] pair = new CaveMesh[2];
                    for (int i = 0; i < 2; i++)
                    {
                        double x0 = (bx + i) * side, y0 = by * side, z0 = 3.125 + bz * side;
                        CaveMesh m = pair[i] = CaveMesher.Build(net, x0, y0, z0, n, n, n, cube, (x, z) => LandMesh(w, x, z, 0.0, 3.125));
                        if (m.Empty) continue;
                        Assert.That(m.Daylight, Is.Not.Null);
                        Assert.That(m.Daylight.Length, Is.EqualTo(m.Positions.Length / 3));
                        for (int v = 0; v < m.Daylight.Length; v++)
                        {
                            double dx = m.Positions[v * 3] - at.X, dy = m.Positions[v * 3 + 1] - at.Y, dz = m.Positions[v * 3 + 2] - at.Z;
                            double d = Math.Sqrt(dx * dx + dy * dy + dz * dz);
                            Assert.That(m.Daylight[v], Is.InRange(0f, 1f));
                            if (mouth && d < 4.0) { Assert.That(m.Daylight[v], Is.GreaterThan(0.95f), $"the mouth of cave {s.Id} is not in daylight"); lit++; }
                            else if (!mouth && d < 8.0) { Assert.That(m.Daylight[v], Is.LessThan(0.02f), $"daylight {deepestBy:0} m inside cave {s.Id}"); dark++; }
                            else if (m.Daylight[v] > 0.05f && m.Daylight[v] < 0.95f) between++;
                        }
                    }
                    // Two blocks give the corners they share the same light, or a line would show on the wall.
                    if (pair[0].Empty || pair[1].Empty) continue;
                    double face = (bx + 1) * side;
                    var mine = OnFace(pair[0], 0, face); var theirs = OnFace(pair[1], 0, face);
                    foreach (KeyValuePair<(int, int, int), List<int>> e in mine)
                        if (theirs.TryGetValue(e.Key, out List<int> other))
                        {
                            Assert.That(pair[1].Daylight[other[0]], Is.EqualTo(pair[0].Daylight[e.Value[0]]).Within(0.01));
                            shared++;
                        }
                }
            }
            TestContext.WriteLine($"corners in daylight at mouths {lit}, dark in the depths {dark}, in the half light {between}, shared {shared}, deep caves {deepCaves}");
            Assert.That(lit, Is.GreaterThan(20));
            Assert.That(dark, Is.GreaterThan(20), "no cave here is deep enough to be dark: choose others");
            Assert.That(between, Is.GreaterThan(20));
        }

        private static Dictionary<(int, int, int), List<int>> OnFace(CaveMesh mesh, int axis, double at)
        {
            var found = new Dictionary<(int, int, int), List<int>>();
            for (int v = 0; v < mesh.Positions.Length / 3; v++)
                if (Math.Abs(mesh.Positions[v * 3 + axis] - at) < 2e-3)
                {
                    var key = ((int)Math.Round(mesh.Positions[v * 3] * 100.0), (int)Math.Round(mesh.Positions[v * 3 + 1] * 100.0), (int)Math.Round(mesh.Positions[v * 3 + 2] * 100.0));
                    if (!found.TryGetValue(key, out List<int> list)) found[key] = list = new List<int>();
                    list.Add(v);
                }
            return found;
        }

        private static bool OnALine(CaveMesh mesh, int a, int b, int axis, double from, double span)
        {
            double pa = mesh.Positions[a * 3 + axis], pb = mesh.Positions[b * 3 + axis];
            if (axis == 1) return (Math.Abs(pa - from) < 1e-3 && Math.Abs(pb - from) < 1e-3);
            // On a face of the block, or on a line between land squares.
            double ra = (pa - from) / Square, rb = (pb - from) / Square;      // from is a corner of the land's squares
            return Math.Abs(ra - Math.Round(ra)) < 1e-4 && Math.Abs(rb - Math.Round(rb)) < 1e-4 && Math.Abs(pa - pb) < 1e-3;
        }
    }
}
