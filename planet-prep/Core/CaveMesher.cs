using System;
using System.Collections.Generic;

namespace Ninefold.PlanetCore
{
    /// <summary>A piece of cave as triangles: three numbers per corner, three corners per triangle, normals pointing into the air.</summary>
    public sealed class CaveMesh
    {
        public float[] Positions;
        public float[] Normals;
        public int[] Triangles;
        /// <summary>True when the block holds no surface at all (solid rock, or open air).</summary>
        public bool Empty => Triangles == null || Triangles.Length == 0;
        /// <summary>
        /// Where the cave's air crosses the block's six faces (-x, +x, -y, +y, -z, +z): four numbers a face,
        /// the least and greatest of the two other coordinates in x, y, z order (for an x face: y least,
        /// z least, y greatest, z greatest), in the same frame as <see cref="Positions"/>; NaN where the cave
        /// does not cross that face. Null when it crosses none. The passage goes on through such a face into
        /// the next block: until that block is drawn, whoever draws this one closes the face with darkness,
        /// or the eye looks out of the tunnel's open end into the sky.
        /// </summary>
        public float[] Openings;
        /// <summary>
        /// For every corner of <see cref="Positions"/>, how much daylight reaches it: 1 under the open sky
        /// (the ground of a mouth, the cutting that leads down to it), falling to 0 some 30 m beyond the
        /// last place where the passage has no roof. Whoever draws the rock gives the sun and the sky's
        /// light only this share (and lamps all of theirs): deep walls are then black until a lamp comes,
        /// and a tunnel's far end is dark instead of the colour of the weather's haze.
        /// </summary>
        public float[] Daylight;
    }

    /// <summary>
    /// Turns the caves into meshes, a block at a time.
    ///
    /// A block is a box of small cubes (the land square's side divided by a whole number, so that land squares
    /// are whole numbers of cubes). At every corner of every cube the rock is measured: how deep inside rock
    /// the point is (<see cref="CaveNet.Distance(Vec3d)"/>), and, over a land square the cave breaks through
    /// (<see cref="CaveNet.OpensLand"/>), how deep under the ground. The surface between rock and air is cut
    /// through each cube as flat triangles (each cube split into six tetrahedra, which needs no tables and
    /// keeps a flat surface exactly flat).
    ///
    /// Why the ground is in it: where a cave opens, the land mesh leaves its square out and this mesh draws
    /// the ground of that square together with the mouth, as one skin with no gap. Because the ground is
    /// measured against the land MESH (pass the same height the land tile draws, straight between its
    /// corners), this skin meets the land mesh's cut edge exactly. Everywhere else the cave lies under at
    /// least a metre of rock and only its own walls are drawn.
    /// </summary>
    public static class CaveMesher
    {
        // The six tetrahedra of a cube, by corner number (bit 0: +x, bit 1: +y, bit 2: +z), all sharing the
        // diagonal from corner 0 to corner 7. The same split in every cube, so neighbours agree on every face.
        private static readonly int[] Tets = { 0, 1, 3, 7, 0, 3, 2, 7, 0, 2, 6, 7, 0, 6, 4, 7, 0, 4, 5, 7, 0, 5, 1, 7 };

        /// <summary>The least rock, in metres, that stays over a cave as a roof; anything thinner is open to the sky.</summary>
        public const double Lintel = 1.6;
        private const int Scan = 26; private const double ScanStep = 0.25;   // how far under the ground a thin roof is looked for
        private const double Rim = 1.5;                                 // metres over which ground and cave wall round into each other

        // True when every land square that meets at corner column (i, k) is an open one. Asked of the world, not
        // of the block, so that two blocks give the same answer along the face they share.
        private static bool AllOpen(CaveNet caves, int q0, int r0, int i, int k, int per)
        {
            int a0 = q0 + (int)Math.Floor((i - 1) / (double)per), a1 = q0 + (int)Math.Floor(i / (double)per);
            int b0 = r0 + (int)Math.Floor((k - 1) / (double)per), b1 = r0 + (int)Math.Floor(k / (double)per);
            if (i % per != 0) a0 = a1;
            if (k % per != 0) b0 = b1;
            return caves.OpensLand(a0, b0) && caves.OpensLand(a1, b0) && caves.OpensLand(a0, b1) && caves.OpensLand(a1, b1);
        }

        /// <summary>
        /// The mesh of one block: its corner (x0, y0, z0), <paramref name="nx"/> by <paramref name="ny"/> by
        /// <paramref name="nz"/> cubes of <paramref name="cube"/> metres. x0 and z0 must be whole multiples of
        /// the land square and the square a whole number of cubes. <paramref name="landHeight"/>: altitude of
        /// the land mesh at (x, z). <paramref name="relative"/>: give the corners from the block's corner
        /// (x0, y0, z0) instead of in world metres.
        /// </summary>
        public static CaveMesh Build(CaveNet caves, double x0, double y0, double z0, int nx, int ny, int nz, double cube, Func<double, double, double> landHeight, bool relative = false)
        {
            var near = new List<CaveSystem>();
            double midX = x0 + nx * cube * 0.5, midZ = z0 + nz * cube * 0.5, reach = Math.Max(nx, nz) * cube * 0.75 + 4.0;
            caves.Near(midX, midZ, reach, near);
            var mesh = new CaveMesh();
            if (near.Count == 0) return mesh;

            double square = caves.LandSquare;
            int per = (int)Math.Round(square / cube);
            if (per < 1 || Math.Abs(per * cube - square) > 1e-6) throw new ArgumentException("the land square must be a whole number of cubes");

            // The block is measured one cube wider on every side than it is drawn: the cubes of that apron give
            // the corners on the block's faces the same normals the next block gives them, so that light does
            // not show where one block ends. Index 0 of the arrays is the apron; block corner i is index i + 1.
            double ex = x0 - cube, ey = y0 - cube, ez = z0 - cube;
            int px = nx + 3, py = ny + 3, pz = nz + 3;

            // Which land squares are open, with one square of apron.
            int sx = (nx + per - 1) / per + 2, sz = (nz + per - 1) / per + 2;
            int q0 = (int)Math.Round((x0 - caves.LandX0) / square), r0 = (int)Math.Round((z0 - caves.LandZ0) / square);
            if (Math.Abs(caves.LandX0 + q0 * square - x0) > 1e-6 || Math.Abs(caves.LandZ0 + r0 * square - z0) > 1e-6) throw new ArgumentException("a block must start on a corner of the land's squares");
            var open = new bool[sx * sz];
            bool anyOpen = false;
            for (int j = 0; j < sz; j++)
                for (int i = 0; i < sx; i++)
                    if (caves.OpensLand(q0 + i - 1, r0 + j - 1)) { open[j * sx + i] = true; anyOpen = true; }

            // The rock at every corner: how far inside rock (cave walls), and how far under the ground.
            var rock = new float[px * py * pz];
            float[] soil = anyOpen ? new float[px * py * pz] : null;
            bool[] round = anyOpen ? new bool[px * pz] : null;
            bool air = false;
            var under = new double[Scan];
            for (int k = 0; k < pz; k++)
                for (int i = 0; i < px; i++)
                {
                    double x = ex + i * cube, z = ez + k * cube;
                    double land = anyOpen ? landHeight(x, z) : 0.0;
                    // A roof thinner than a lintel does not stand: where the cave comes that close under the
                    // ground the rock over it is gone and the passage lies open to the sky as a cutting with
                    // upright walls (the cave's own width carried straight up), ending at a rock face with the
                    // arch in it, instead of a skin of turf thinning to nothing. Measured down from the ground,
                    // so every block finds the same. Never on the edge of a land square that is kept: there the
                    // ground must end on the land mesh.
                    double top = double.NaN, spare = 0.0;
                    if (anyOpen && AllOpen(caves, q0, r0, i - 1, k - 1, per))
                    {
                        round[k * px + i] = true;
                        double last = 1.0;
                        for (int step = 0; step < Scan; step++)
                        {
                            double depth = step * ScanStep, d = 50.0;
                            var p = new Vec3d(x, land - depth, z);
                            for (int s = 0; s < near.Count; s++) d = Math.Min(d, caves.Distance(near[s], p));
                            under[step] = d;
                            if (d < 0 && double.IsNaN(top) && step > 0) { double cover = depth - ScanStep * (-d) / (last - d); top = land - cover; spare = Math.Max(0.0, cover - Lintel) * 4.0; }
                            last = d;
                        }
                        for (int step = Scan - 2; step >= 0; step--) if (under[step + 1] < under[step]) under[step] = under[step + 1];
                        if (land - top > Lintel + 1.0) top = double.NaN;
                    }
                    for (int j = 0; j < py; j++)
                    {
                        double y = ey + j * cube;
                        var p = new Vec3d(x, y, z);
                        double d = 50.0;
                        for (int s = 0; s < near.Count; s++) d = Math.Min(d, caves.Distance(near[s], p));
                        int o = (k * py + j) * px + i;
                        rock[o] = (float)d;
                        if (d < 0) air = true;
                        if (soil != null)
                        {
                            double g = land - y;
                            if (y > top && g > -ScanStep)
                            {
                                // The deepest air under this point, as the cutting's wall; kept shut by the lintel.
                                double cut = under[Math.Min(Scan - 1, Math.Max(0, (int)(g / ScanStep)))] + spare;
                                if (cut < g) g = cut;
                            }
                            soil[o] = (float)g;
                        }
                    }
                }
            if (!air && !anyOpen) return mesh;
            mesh.Openings = OpeningsOf(rock, soil, px, py, nx, ny, nz, cube, relative ? 0.0 : x0, relative ? 0.0 : y0, relative ? 0.0 : z0);

            // Corners are given in world metres, or (relative) from the block's own corner, which keeps them exact
            // in single precision however far from the middle of the world the block lies.
            double ox = relative ? -cube : ex, oy = relative ? -cube : ey, oz = relative ? -cube : ez;
            var positions = new List<float>(4096); var triangles = new List<int>(8192); var apron = new List<int>(2048);
            var seen = new Dictionary<long, int>(4096);
            var f = new double[8]; var cx = new double[8]; var cy = new double[8]; var cz = new double[8]; var id = new int[8]; var moved = new bool[8];
            for (int k = 0; k < nz + 2; k++)
                for (int j = 0; j < ny + 2; j++)
                    for (int i = 0; i < nx + 2; i++)
                    {
                        // Cube (i, j, k) of the widened grid is block cube (i - 1, j - 1, k - 1).
                        bool ground = anyOpen && open[((k - 1 + per) / per) * sx + (i - 1 + per) / per];
                        int below = 0;
                        for (int c = 0; c < 8; c++)
                        {
                            int ii = i + (c & 1), jj = j + ((c >> 1) & 1), kk = k + (c >> 2);
                            int o = (kk * py + jj) * px + ii;
                            double v = rock[o];
                            if (ground)
                            {
                                // Ground and cave wall meet in a rounded, weathered rim (a sharp one comes out
                                // of the cubes as saw teeth); on the edge of a kept land square the ground is
                                // left exactly as the land mesh has it.
                                double g = soil[o];
                                if (round[kk * px + ii])
                                {
                                    double h = Math.Max(Rim - Math.Abs(v - g), 0.0) / Rim;
                                    v = Math.Min(v, g) - h * h * Rim * 0.25;
                                }
                                else if (g < v) v = g;
                            }
                            // Where the ground changes nothing (deep inside the hill) a corner is the same
                            // for cubes that draw the ground and cubes that do not, and they share its points.
                            moved[c] = v != rock[o];
                            if (v == 0) v = 1e-7;
                            f[c] = v; id[c] = o;
                            cx[c] = ox + ii * cube; cy[c] = oy + jj * cube; cz[c] = oz + kk * cube;
                            if (v < 0) below++;
                        }
                        if (below == 0 || below == 8) continue;
                        bool drawn = i >= 1 && i <= nx && j >= 1 && j <= ny && k >= 1 && k <= nz;
                        for (int t = 0; t < 24; t += 4)
                            Cut(Tets[t], Tets[t + 1], Tets[t + 2], Tets[t + 3], f, cx, cy, cz, id, moved, positions, drawn ? triangles : apron, seen);
                    }
            if (triangles.Count == 0) return mesh;

            // Normals from the block's triangles and the apron's together; then only what the block draws is kept.
            float[] all = positions.ToArray();
            float[] normals = NormalsOf(all, triangles, apron);
            var slot = new int[all.Length / 3];
            for (int v = 0; v < slot.Length; v++) slot[v] = -1;
            var keptPositions = new List<float>(triangles.Count); var keptNormals = new List<float>(triangles.Count);
            var result = new int[triangles.Count];
            for (int t = 0; t < triangles.Count; t++)
            {
                int v = triangles[t];
                if (slot[v] < 0)
                {
                    slot[v] = keptPositions.Count / 3;
                    keptPositions.Add(all[v * 3]); keptPositions.Add(all[v * 3 + 1]); keptPositions.Add(all[v * 3 + 2]);
                    keptNormals.Add(normals[v * 3]); keptNormals.Add(normals[v * 3 + 1]); keptNormals.Add(normals[v * 3 + 2]);
                }
                result[t] = slot[v];
            }
            mesh.Positions = keptPositions.ToArray();
            mesh.Normals = keptNormals.ToArray();
            mesh.Triangles = result;
            mesh.Daylight = DaylightOf(mesh.Positions, near, landHeight, relative ? x0 : 0.0, relative ? y0 : 0.0, relative ? z0 : 0.0,
                x0, y0, z0, x0 + nx * cube, y0 + ny * cube, z0 + nz * cube, anyOpen);
            return mesh;
        }

        /// <summary>Daylight is gone this many metres beyond the last roofless stretch of a passage.</summary>
        public const double DaylightReach = 30.0;

        // Daylight comes in where a passage has no roof (the cutting of a mouth): every node there is a
        // window, and a corner's light falls off with its distance from the nearest one. A function of the
        // place alone, so two blocks agree where they meet.
        private static float[] DaylightOf(float[] positions, List<CaveSystem> near, Func<double, double, double> landHeight,
            double ox, double oy, double oz, double x0, double y0, double z0, double x1, double y1, double z1, bool anyOpen)
        {
            var windows = new List<Vec3d>();
            double far = DaylightReach;
            for (int s = 0; s < near.Count; s++)
            {
                CaveNode[] nodes = near[s].Nodes;
                for (int k = 0; k < nodes.Length; k++)
                {
                    Vec3d f = nodes[k].Floor;
                    if (f.X < x0 - far || f.X > x1 + far || f.Z < z0 - far || f.Z > z1 + far || f.Y < y0 - far || f.Y > y1 + far) continue;
                    double top = f.Y + nodes[k].Height;
                    if (nodes[k].Mouth || landHeight(f.X, f.Z) - top < Lintel) windows.Add(new Vec3d(f.X, f.Y + 0.5 * nodes[k].Height, f.Z));
                }
            }
            int count = positions.Length / 3;
            var light = new float[count];
            if (windows.Count == 0) return light;
            for (int v = 0; v < count; v++)
            {
                double x = positions[v * 3] + ox, y = positions[v * 3 + 1] + oy, z = positions[v * 3 + 2] + oz;
                double best = double.MaxValue;
                for (int k = 0; k < windows.Count; k++)
                {
                    Vec3d w = windows[k];
                    double d = (w.X - x) * (w.X - x) + (w.Y - y) * (w.Y - y) + (w.Z - z) * (w.Z - z);
                    if (d < best) best = d;
                }
                double t = (Math.Sqrt(best) - 5.0) / (DaylightReach - 5.0);
                t = t < 0 ? 0 : t > 1 ? 1 : t;
                double day = 1 - t * t * (3 - 2 * t);
                // The ground's own skin is in full daylight, whatever the passage under it: it joins the land beside it.
                if (anyOpen && day < 1 && landHeight(x, z) - y < 0.4) day = 1;
                light[v] = (float)day;
            }
            return light;
        }

        // Where air (well inside the cave, and not the open cutting of a mouth) lies on each face of the block.
        private static float[] OpeningsOf(float[] rock, float[] soil, int px, int py, int nx, int ny, int nz, double cube, double bx, double by, double bz)
        {
            float[] found = null;
            int[] n = { nx, ny, nz };
            double[] from = { bx, by, bz };
            for (int face = 0; face < 6; face++)
            {
                int axis = face / 2, a = axis == 0 ? 1 : 0, b = axis == 2 ? 1 : 2;      // the two other axes, in x, y, z order
                int at = (face & 1) == 0 ? 0 : n[axis];
                double a0 = double.MaxValue, b0 = double.MaxValue, a1 = double.MinValue, b1 = double.MinValue;
                var c = new int[3];
                for (int v = 0; v <= n[b]; v++)
                    for (int u = 0; u <= n[a]; u++)
                    {
                        c[axis] = at; c[a] = u; c[b] = v;
                        int o = ((c[2] + 1) * py + c[1] + 1) * px + c[0] + 1;             // block corner i is index i + 1
                        if (rock[o] >= 0f) continue;
                        if (soil != null && soil[o] < 1.0f) continue;                    // daylight: the mouth's own cutting
                        if (u < a0) a0 = u; if (u > a1) a1 = u; if (v < b0) b0 = v; if (v > b1) b1 = v;
                    }
                if (a1 < a0) continue;
                if (found == null) { found = new float[24]; for (int k = 0; k < 24; k++) found[k] = float.NaN; }
                // One cube wider all round: the wall lies between an air corner and the rock corner beside it.
                found[face * 4] = (float)(from[a] + Math.Max(0.0, a0 - 1) * cube);
                found[face * 4 + 1] = (float)(from[b] + Math.Max(0.0, b0 - 1) * cube);
                found[face * 4 + 2] = (float)(from[a] + Math.Min(n[a], a1 + 1) * cube);
                found[face * 4 + 3] = (float)(from[b] + Math.Min(n[b], b1 + 1) * cube);
            }
            return found;
        }

        // The surface through one tetrahedron: a triangle when one corner is on the other side from the
        // rest, a four-sided piece (two triangles) when they are two and two.
        private static void Cut(int a, int b, int c, int d, double[] f, double[] x, double[] y, double[] z, int[] id, bool[] moved,
                                List<float> positions, List<int> triangles, Dictionary<long, int> seen)
        {
            int inAir = (f[a] < 0 ? 1 : 0) | (f[b] < 0 ? 2 : 0) | (f[c] < 0 ? 4 : 0) | (f[d] < 0 ? 8 : 0);
            if (inAir == 0 || inAir == 15) return;
            int[] v = _corner ?? (_corner = new int[4]); v[0] = a; v[1] = b; v[2] = c; v[3] = d;
            int[] airs = _airs ?? (_airs = new int[4]); int[] rocks = _rocks ?? (_rocks = new int[4]);
            int na = 0, nr = 0;
            for (int k = 0; k < 4; k++) { if (f[v[k]] < 0) airs[na++] = v[k]; else rocks[nr++] = v[k]; }
            int probe = airs[0];
            if (na == 1)
            {
                int p0 = Vertex(airs[0], rocks[0], f, x, y, z, id, moved, positions, seen), p1 = Vertex(airs[0], rocks[1], f, x, y, z, id, moved, positions, seen), p2 = Vertex(airs[0], rocks[2], f, x, y, z, id, moved, positions, seen);
                Emit(p0, p1, p2, x[probe], y[probe], z[probe], positions, triangles);
            }
            else if (na == 3)
            {
                int p0 = Vertex(airs[0], rocks[0], f, x, y, z, id, moved, positions, seen), p1 = Vertex(airs[1], rocks[0], f, x, y, z, id, moved, positions, seen), p2 = Vertex(airs[2], rocks[0], f, x, y, z, id, moved, positions, seen);
                Emit(p0, p1, p2, x[probe], y[probe], z[probe], positions, triangles);
            }
            else
            {
                int p0 = Vertex(airs[0], rocks[0], f, x, y, z, id, moved, positions, seen), p1 = Vertex(airs[0], rocks[1], f, x, y, z, id, moved, positions, seen);
                int p2 = Vertex(airs[1], rocks[1], f, x, y, z, id, moved, positions, seen), p3 = Vertex(airs[1], rocks[0], f, x, y, z, id, moved, positions, seen);
                Emit(p0, p1, p2, x[probe], y[probe], z[probe], positions, triangles);
                Emit(p0, p2, p3, x[probe], y[probe], z[probe], positions, triangles);
            }
        }

        [ThreadStatic] private static int[] _corner, _airs, _rocks;

        // The point where the surface crosses the edge between an air corner and a rock corner. One point per
        // edge, shared by all the triangles round it (kept apart for cubes that draw the ground and cubes
        // that do not, where the ground changes the measure at either end).
        private static int Vertex(int a, int r, double[] f, double[] x, double[] y, double[] z, int[] id, bool[] moved, List<float> positions, Dictionary<long, int> seen)
        {
            int lo = Math.Min(id[a], id[r]), hi = Math.Max(id[a], id[r]);
            long key = (((long)lo << 31) | (uint)hi) << 1 | (moved[a] || moved[r] ? 1L : 0L);
            if (seen.TryGetValue(key, out int have)) return have;
            double t = f[a] / (f[a] - f[r]);
            int index = positions.Count / 3;
            positions.Add((float)(x[a] + (x[r] - x[a]) * t));
            positions.Add((float)(y[a] + (y[r] - y[a]) * t));
            positions.Add((float)(z[a] + (z[r] - z[a]) * t));
            seen[key] = index;
            return index;
        }

        // Adds a triangle wound so that its front faces the air (Unity's winding: clockwise seen from the front).
        private static void Emit(int p0, int p1, int p2, double ax, double ay, double az, List<float> positions, List<int> triangles)
        {
            if (p0 == p1 || p1 == p2 || p0 == p2) return;
            double x0 = positions[p0 * 3], y0 = positions[p0 * 3 + 1], z0 = positions[p0 * 3 + 2];
            double ux = positions[p1 * 3] - x0, uy = positions[p1 * 3 + 1] - y0, uz = positions[p1 * 3 + 2] - z0;
            double vx = positions[p2 * 3] - x0, vy = positions[p2 * 3 + 1] - y0, vz = positions[p2 * 3 + 2] - z0;
            // Unity's front face has its normal along (p1 - p0) x (p2 - p0) for clockwise corners in its left-handed space.
            double nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
            double toAir = nx * (ax - x0) + ny * (ay - y0) + nz * (az - z0);
            triangles.Add(p0);
            if (toAir >= 0) { triangles.Add(p1); triangles.Add(p2); } else { triangles.Add(p2); triangles.Add(p1); }
        }

        private static float[] NormalsOf(float[] positions, List<int> drawn, List<int> apron)
        {
            var n = new double[positions.Length];
            for (int pass = 0; pass < 2; pass++)
            {
                List<int> triangles = pass == 0 ? drawn : apron;
                for (int t = 0; t < triangles.Count; t += 3)
                {
                    int a = triangles[t] * 3, b = triangles[t + 1] * 3, c = triangles[t + 2] * 3;
                    double ux = positions[b] - positions[a], uy = positions[b + 1] - positions[a + 1], uz = positions[b + 2] - positions[a + 2];
                    double vx = positions[c] - positions[a], vy = positions[c + 1] - positions[a + 1], vz = positions[c + 2] - positions[a + 2];
                    double nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
                    n[a] += nx; n[a + 1] += ny; n[a + 2] += nz; n[b] += nx; n[b + 1] += ny; n[b + 2] += nz; n[c] += nx; n[c + 1] += ny; n[c + 2] += nz;
                }
            }
            var result = new float[positions.Length];
            for (int k = 0; k < n.Length; k += 3)
            {
                double len = Math.Sqrt(n[k] * n[k] + n[k + 1] * n[k + 1] + n[k + 2] * n[k + 2]);
                if (len < 1e-12) { result[k + 1] = 1; continue; }
                result[k] = (float)(n[k] / len); result[k + 1] = (float)(n[k + 1] / len); result[k + 2] = (float)(n[k + 2] / len);
            }
            return result;
        }
    }
}
