using System;
using System.Diagnostics;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetBake
{
    /// <summary>Measures the finished world against what the design asks for, and says so in plain numbers.</summary>
    public static class Check
    {
        public static void Run(Continent world, Action<string> log)
        {
            Dem dem = world.Dem; RiverNet net = world.Rivers;
            int n = dem.W; double cell = dem.Cell;

            // ---- water only ever goes down, and every river ends in a bigger one, a lake or the sea ----
            int uphill = 0, loose = 0, toSea = 0, toLake = 0, dry = 0; double longest = 0; string longestName = null;
            for (int ri = 0; ri < net.Reaches.Count; ri++)
            {
                Reach r = net.Reaches[ri]; double km = 0;
                for (int i = 0; i + 1 < r.Count; i++)
                {
                    if (r.Surface[i + 1] > r.Surface[i] + 1e-4) uphill++;
                    km += Math.Sqrt((r.X[i + 1] - r.X[i]) * (double)(r.X[i + 1] - r.X[i]) + (r.Z[i + 1] - r.Z[i]) * (double)(r.Z[i + 1] - r.Z[i])) / 1000.0;
                }
                if (r.Dry) dry++;
                if (r.Parent < 0)
                {
                    int last = r.Count - 1;
                    if (r.Lake[last] != 0) toLake++;
                    else if (dem.At(r.X[last], r.Z[last]) < 0.5) toSea++;
                    else { loose++; if (loose <= 5) log($"   loose end at ({r.X[last] / 1000:F1}, {r.Z[last] / 1000:F1}) km, ground {dem.At(r.X[last], r.Z[last]):F1} m, drains {r.AreaKm2[last]:F1} km2, {r.Count} points"); }
                }
                if (r.Name != null && km > longest) { longest = km; longestName = r.Name; }
            }
            log($"check: {uphill} places where water would run uphill; {toSea} rivers reach the sea, {toLake} end in a lake with no outlet, {loose} end on dry land; {dry} dry washes");
            log($"check: longest named reach is {longestName} at {longest:F0} km");

            // ---- how far is water from anywhere on land (grid distance from stream cells) ----
            var dStream = new float[n * n]; var dRiver = new float[n * n];
            for (int k = 0; k < dStream.Length; k++) { dStream[k] = 1e9f; dRiver[k] = 1e9f; }
            foreach (Reach r in net.Reaches)
                for (int i = 0; i + 1 < r.Count; i++)
                {
                    int steps = Math.Max(1, (int)(Math.Sqrt((r.X[i + 1] - r.X[i]) * (double)(r.X[i + 1] - r.X[i]) + (r.Z[i + 1] - r.Z[i]) * (double)(r.Z[i + 1] - r.Z[i])) / (cell * 0.5)));
                    for (int s = 0; s <= steps; s++)
                    {
                        double t = (double)s / steps;
                        int ci = (int)((r.X[i] + (r.X[i + 1] - r.X[i]) * t - dem.X0) / cell), cj = (int)((r.Z[i] + (r.Z[i + 1] - r.Z[i]) * t - dem.Z0) / cell);
                        if (ci < 0 || cj < 0 || ci >= n || cj >= n) continue;
                        dStream[cj * n + ci] = 0;
                        if (!r.Dry && r.AreaKm2[i] >= 50) dRiver[cj * n + ci] = 0;
                    }
                }
            Spread(dStream, n); Spread(dRiver, n);
            long land = 0, nearStream = 0, nearRiver = 0; double worstStream = 0, worstRiver = 0;
            for (int k = 0; k < n * n; k++)
            {
                if (dem.CentreHeight(k % n, k / n) <= 0) continue;
                land++;
                double ds = dStream[k] * cell, dr = dRiver[k] * cell;
                if (ds <= 1500) nearStream++; if (dr <= 8000) nearRiver++;
                if (ds > worstStream) worstStream = ds; if (dr > worstRiver) worstRiver = dr;
            }
            log($"check: land is {land * cell * cell / 1e6:F0} km2; {100.0 * nearStream / land:F1}% of it lies within 1.5 km of a stream or dry wash (farthest {worstStream / 1000:F1} km), {100.0 * nearRiver / land:F1}% within 8 km of a river (farthest {worstRiver / 1000:F1} km)");

            // ---- no flat land: slope of the finished ground over ten metres, at dry places chosen at random ----
            int tried = 0, dryLand = 0, flat = 0, gentle = 0; double steepest = 0;
            var clock = Stopwatch.StartNew(); long calls = 0;
            for (int s = 0; s < 60000; s++)
            {
                double x = dem.X0 + Noise.Random01(s, 1, 0, 7) * n * cell, z = dem.Z0 + Noise.Random01(s, 2, 0, 7) * n * cell;
                GroundSample g = world.Sample(x, z); calls++;
                tried++;
                if (g.Wet || g.Ground <= 0.3) continue;
                double hx = world.Height(x + 10, z), hz = world.Height(x, z + 10); calls += 2;
                double slope = Math.Sqrt((hx - g.Ground) * (hx - g.Ground) + (hz - g.Ground) * (hz - g.Ground)) / 10.0;
                dryLand++;
                if (slope < 0.003) flat++;
                if (slope < 0.02) gentle++;
                if (slope > steepest) steepest = slope;
            }
            double micro = clock.Elapsed.TotalMilliseconds * 1000.0 / calls;
            log($"check: of {dryLand} dry places, {100.0 * flat / dryLand:F2}% are dead flat (under 0.3% slope), {100.0 * gentle / dryLand:F1}% are gentle (under 2%); steepest found {Math.Atan(steepest) * 180 / Math.PI:F0} degrees; one ground reading takes {micro:F1} millionths of a second");

            // ---- rivers hold their water: wet in mid-channel, dry ground above the water on both banks ----
            int mid = 0, midWet = 0, bankOk = 0, bank = 0;
            for (int ri = 0; ri < net.Reaches.Count; ri += 7)
            {
                Reach r = net.Reaches[ri]; if (r.Dry) continue;
                for (int i = 1; i + 1 < r.Count; i += 3)
                {
                    if (r.Lake[i] != 0 || r.Lake[i + 1] != 0 || r.Lake[i - 1] != 0) continue;
                    // A point on the true winding channel: walk a little way off the control point and take the nearest channel.
                    RiverSample rs = net.Sample(r.X[i], r.Z[i]);
                    if (!rs.Near) continue;
                    // Step toward the channel middle along the gradient of distance.
                    double x = r.X[i], z = r.Z[i];
                    for (int it = 0; it < 12 && rs.Distance > 0.3; it++)
                    {
                        RiverSample a = net.Sample(x + 1, z), b = net.Sample(x, z + 1);
                        double gx = a.Distance - rs.Distance, gz = b.Distance - rs.Distance, gl = Math.Sqrt(gx * gx + gz * gz);
                        if (gl < 1e-6) break;
                        x -= gx / gl * rs.Distance; z -= gz / gl * rs.Distance;
                        rs = net.Sample(x, z);
                    }
                    if (rs.Distance > 0.6 * rs.HalfWidth) continue;
                    world.ToWorld(x, z, out double wx, out double wz);
                    GroundSample g = world.Sample(wx, wz);
                    mid++; if (g.Wet && g.Kind != WaterKind.None) midWet++;
                    // Both banks, just beyond the bank top.
                    double off = rs.HalfWidth + 1.6 * Continent.Freeboard(rs.Depth) + 2.0;
                    double nx = -rs.FlowZ, nz = rs.FlowX;
                    for (int side = -1; side <= 1; side += 2)
                    {
                        world.ToWorld(x + nx * off * side, z + nz * off * side, out double ex, out double ez);
                        GroundSample e = world.Sample(ex, ez);
                        bank++;
                        if (e.Wet || e.Ground >= rs.Surface - 0.05) bankOk++;
                    }
                }
            }
            log($"check: of {mid} mid-channel spots {100.0 * midWet / Math.Max(1, mid):F1}% are under water; of {bank} bank spots {100.0 * bankOk / Math.Max(1, bank):F1}% stand above the water or are water of a joining river");

            // ---- lakes ----
            int lakeCells = 0, lakeWet = 0;
            for (int k = 0; k < n * n; k += 3)
            {
                if (world.Lakes.Id[k] == 0) continue;
                lakeCells++;
                world.ToWorld(dem.X0 + (k % n + 0.5) * cell, dem.Z0 + (k / n + 0.5) * cell, out double lx, out double lz);
                GroundSample g = world.Sample(lx, lz);
                if (g.Wet) lakeWet++;
            }
            log($"check: {world.Lakes.Lakes.Count} lakes; {100.0 * lakeWet / Math.Max(1, lakeCells):F1}% of sampled lake cells are under water");
        }

        // Two-pass chamfer distance in cells.
        private static void Spread(float[] d, int n)
        {
            const float a = 1f, b = 1.41421356f;
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                {
                    int k = j * n + i; float v = d[k];
                    if (i > 0) v = Math.Min(v, d[k - 1] + a);
                    if (j > 0) { v = Math.Min(v, d[k - n] + a); if (i > 0) v = Math.Min(v, d[k - n - 1] + b); if (i < n - 1) v = Math.Min(v, d[k - n + 1] + b); }
                    d[k] = v;
                }
            for (int j = n - 1; j >= 0; j--)
                for (int i = n - 1; i >= 0; i--)
                {
                    int k = j * n + i; float v = d[k];
                    if (i < n - 1) v = Math.Min(v, d[k + 1] + a);
                    if (j < n - 1) { v = Math.Min(v, d[k + n] + a); if (i < n - 1) v = Math.Min(v, d[k + n + 1] + b); if (i > 0) v = Math.Min(v, d[k + n - 1] + b); }
                    d[k] = v;
                }
        }
    }
}
