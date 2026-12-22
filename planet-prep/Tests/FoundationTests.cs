using System;
using NUnit.Framework;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetCore.Tests
{
    public class FoundationTests
    {
        [Test]
        public void TangentsAreARightAngledFrame()
        {
            foreach (var (lat, lon) in new[] { (0.0, 0.0), (0.6, 1.1), (-1.2, -2.5), (1.4, 3.0) })
            {
                Vec3d d = Geo.Dir(lat, lon);
                Geo.Tangents(d, out Vec3d e, out Vec3d n);
                Assert.That(Vec3d.Dot(e, d), Is.EqualTo(0).Within(1e-12));
                Assert.That(Vec3d.Dot(n, d), Is.EqualTo(0).Within(1e-12));
                Assert.That(Vec3d.Dot(e, n), Is.EqualTo(0).Within(1e-12));
                // East is the way longitude grows, north the way latitude grows.
                Vec3d east = (Geo.Dir(lat, lon + 1e-6) - d).Normalized();
                Vec3d north = (Geo.Dir(lat + 1e-6, lon) - d).Normalized();
                Assert.That(Vec3d.Dot(e, east), Is.GreaterThan(0.999999));
                Assert.That(Vec3d.Dot(n, north), Is.GreaterThan(0.999999));
                // A proper rotation of Unity's x (east), y (up), z (north).
                Assert.That(Vec3d.Dot(Vec3d.Cross(e, d), n), Is.EqualTo(1).Within(1e-12));
            }
        }

        [Test]
        public void ChartRoundTripsAndKeepsDistancesFromItsCentre()
        {
            var chart = new TangentChart(Geo.Dir(0.61, -1.3));
            foreach (var (x, z) in new[] { (0.0, 0.0), (1200.5, -333.25), (-250000.0, 180000.0), (900000.0, 900000.0) })
            {
                Vec3d d = chart.ToDir(x, z);
                chart.FromDir(d, out double x2, out double z2);
                Assert.That(x2, Is.EqualTo(x).Within(1e-6));
                Assert.That(z2, Is.EqualTo(z).Within(1e-6));
                Assert.That(Geo.Distance(chart.Anchor, d), Is.EqualTo(Math.Sqrt(x * x + z * z)).Within(1e-6));
            }
        }

        [Test]
        public void ChartIsTheGroundToWithinMillimetresNearby()
        {
            // Two points 1 km apart, 4 km from the centre: map distance and ground distance agree.
            var chart = new TangentChart(Geo.Dir(0.61, -1.3));
            Vec3d a = chart.ToDir(4000, 0), b = chart.ToDir(4000, 1000);
            Assert.That(Geo.Distance(a, b), Is.EqualTo(1000).Within(0.002));
            // 300 km out the map is still right to about half a percent.
            a = chart.ToDir(300000, 0); b = chart.ToDir(300000, 1000);
            Assert.That(Geo.Distance(a, b), Is.EqualTo(1000).Within(6));
        }

        [Test]
        public void NorthPointsUpTheMapAtTheCentreAndTurnsAwayFromIt()
        {
            var chart = new TangentChart(Geo.Dir(0.7, 0.2));
            ChartMath.NorthAt(chart, 0, 0, out double nx, out double nz);
            Assert.That(nx, Is.EqualTo(0).Within(1e-6));
            Assert.That(nz, Is.EqualTo(1).Within(1e-6));
            // East of the centre, in the northern half, meridians lean toward the pole: north tilts west.
            ChartMath.NorthAt(chart, 300000, 0, out nx, out nz);
            Assert.That(nx, Is.LessThan(-0.05));
            Assert.That(nx * nx + nz * nz, Is.EqualTo(1).Within(1e-9));
        }

        [Test]
        public void YawedChartPutsItsZAxisClockwiseOfNorth()
        {
            Vec3d anchor = Geo.Dir(0.3, 0.3);
            var chart = new TangentChart(anchor, 90 * Geo.Deg);
            // Walking along +Z on this map is walking east.
            Vec3d d = chart.ToDir(0, 1000);
            Assert.That(Geo.Lon(d), Is.GreaterThan(Geo.Lon(anchor)));
            Assert.That(Geo.Lat(d), Is.EqualTo(Geo.Lat(anchor)).Within(1e-6));
        }

        [Test]
        public void RechartKeepsTheSamePointAndTheSameWayAhead()
        {
            var a = new TangentChart(Geo.Dir(0.5, 0.1));
            var b = new TangentChart(Geo.Dir(0.62, 0.45), 0.8);
            double x = 250000, z = 90000, heading = 1.1;
            ChartMath.Rechart(a, b, x, z, heading, out double x2, out double z2, out double h2);
            Vec3d before = a.ToDir(x, z), after = b.ToDir(x2, z2);
            Assert.That(Geo.Distance(before, after), Is.LessThan(1e-5));
            Vec3d aheadA = a.ToDir(x + Math.Sin(heading) * 500, z + Math.Cos(heading) * 500);
            Vec3d aheadB = b.ToDir(x2 + Math.Sin(h2) * 500, z2 + Math.Cos(h2) * 500);
            Assert.That(Geo.Distance(aheadA, aheadB), Is.LessThan(3.0));
        }

        [Test]
        public void AroundTheWorldThroughTheAtlasComesBackToTheStart()
        {
            Vec3d home = Geo.Dir(0.6, 0.4);
            var atlas = new Atlas(home);
            int map = 0; double x = 0, z = 0, heading = 75 * Geo.Deg;
            double travelled = 0; int changes = 0;
            const double step = 5000;
            // Follow one great circle: hold the heading on the current map, which is straight near its centre
            // only, so re-aim along the great circle each step.
            Vec3d start = home;
            Geo.Tangents(home, out Vec3d e0, out Vec3d n0);
            Vec3d axis = Vec3d.Cross(home, (e0 * Math.Sin(heading) + n0 * Math.Cos(heading))).Normalized();
            Vec3d pos = home;
            while (travelled < Geo.Circumference)
            {
                Vec3d forward = Vec3d.Cross(axis, pos).Normalized();
                Vec3d next = (pos + forward * (step / Geo.Radius)).Normalized();
                int chosen = atlas.Choose(map, next);
                if (chosen != map) { changes++; map = chosen; }
                atlas[map].FromDir(next, out x, out z);
                // The map in use is never asked to show ground more than about 760 km from its centre.
                Assert.That(Math.Sqrt(x * x + z * z), Is.LessThan(map == 0 ? 760000 : 760000));
                pos = next; travelled += step;
            }
            Assert.That(Geo.Distance(pos, start), Is.LessThan(2 * step));
            Assert.That(map, Is.EqualTo(0), "back on the home map");
            Assert.That(changes, Is.InRange(6, 40));
        }

        [Test]
        public void AtlasDoesNotFlickerOnABoundary()
        {
            var atlas = new Atlas(Geo.Dir(0.6, 0.4));
            // Wobble back and forth across the line between two far maps: at most one change.
            Vec3d a = atlas[5].Anchor, b = atlas[20].Anchor;
            int map = atlas.Choose(5, a), changes = 0;
            for (int i = 0; i < 200; i++)
            {
                double t = 0.5 + 0.004 * Math.Sin(i * 0.7);
                Vec3d p = (a * (1 - t) + b * t).Normalized();
                int c = atlas.Choose(map, p);
                if (c != map) { changes++; map = c; }
            }
            Assert.That(changes, Is.LessThanOrEqualTo(1));
        }

        [Test]
        public void OriginStaysPutAtHomeAndJumpsByWholeTilesFarAway()
        {
            var o = new FloatingOrigin();
            Assert.That(o.Update(8000, -3000, out _, out _), Is.False, "inside the home bubble nothing moves");
            Assert.That(o.OriginX, Is.EqualTo(0));

            // Walk east out of the bubble.
            double localX = 0, mapX = 0; int jumps = 0;
            for (int i = 0; i < 4000; i++)
            {
                localX += 25; mapX += 25;
                if (o.Update(localX, 0, out double mx, out _)) { localX += mx; jumps++; }
                Assert.That(o.OriginX + localX, Is.EqualTo(mapX).Within(1e-6), "the map position never changes in a jump");
                Assert.That(o.OriginX % o.Step, Is.EqualTo(0));
                if (!o.AtHome) Assert.That(Math.Abs(localX), Is.LessThanOrEqualTo(o.Threshold + 25));
            }
            Assert.That(jumps, Is.GreaterThan(5));
            Assert.That(mapX, Is.EqualTo(100000));

            // Come back: the origin returns to zero exactly.
            for (int i = 0; i < 4000; i++)
            {
                localX -= 25; mapX -= 25;
                if (o.Update(localX, 0, out double mx, out _)) localX += mx;
            }
            Assert.That(o.OriginX, Is.EqualTo(0));
            Assert.That(localX, Is.EqualTo(0).Within(1e-6));
        }

        [Test]
        public void OriginDoesNotPingPongAtTheEdgeOfHome()
        {
            var o = new FloatingOrigin();
            double local = o.HomeRadius, jumps = 0;
            for (int i = 0; i < 500; i++)
            {
                local += (i % 2 == 0 ? 200 : -200);
                if (o.Update(local, 0, out double mx, out _)) { local += mx; jumps++; }
            }
            Assert.That(jumps, Is.EqualTo(0));
        }

        [Test]
        public void RulesMatchTheSpec()
        {
            Assert.That(PlanetRules.Gravity(0), Is.EqualTo(9.81));
            Assert.That(PlanetRules.Gravity(100_000), Is.EqualTo(9.81 * Math.Pow(1737.0 / 1837.0, 2)).Within(1e-9));
            Assert.That(PlanetRules.Gravity(-Geo.Radius / 2), Is.EqualTo(9.81 / 2).Within(1e-9));
            // Horizon: 2.5 km at eye height, 59 km from a 1 km hill, 144 km from a 6 km peak.
            Assert.That(PlanetRules.Horizon(1.8) / 1000, Is.EqualTo(2.5).Within(0.05));
            Assert.That(PlanetRules.Horizon(1000) / 1000, Is.EqualTo(59).Within(0.5));
            Assert.That(PlanetRules.Horizon(6000) / 1000, Is.EqualTo(144).Within(0.6));
            // A 3 km mountain 100 km away still shows its top from the ground.
            Assert.That(PlanetRules.HiddenBelowHorizon(1.8, 100_000), Is.LessThan(3000));
            Assert.That(PlanetRules.WaterPressure(200), Is.EqualTo(21));
            Assert.That(PlanetRules.ZoneAt(150), Is.EqualTo(SeaZone.Sunlit));
            Assert.That(PlanetRules.ZoneAt(3000), Is.EqualTo(SeaZone.Abyss));
            Assert.That(PlanetRules.SafeDepth(35), Is.EqualTo(200));
            Assert.That(PlanetRules.BreathSeconds(5), Is.EqualTo(45));
            Assert.That(PlanetRules.CrushPerSecond(11, 1), Is.EqualTo(0.02).Within(1e-9));
            Assert.That(PlanetRules.CrushPerSecond(9, 1), Is.EqualTo(0));
            Assert.That(PlanetRules.UnderwaterSight(200), Is.EqualTo(15));
            // A relaxed body floats in the sea with a little of it above water, and higher than in fresh water.
            Assert.That(PlanetRules.SubmergedShare(PlanetRules.SeaWater, PlanetRules.BodyDensity), Is.LessThan(1));
            Assert.That(PlanetRules.SubmergedShare(PlanetRules.SeaWater, PlanetRules.BodyDensity),
                        Is.LessThan(PlanetRules.SubmergedShare(PlanetRules.FreshWater, PlanetRules.BodyDensity)));
            // 30 kg of iron armour on a 70 kg body sinks.
            Assert.That(PlanetRules.LoadedDensity(70, 30), Is.GreaterThan(PlanetRules.SeaWater));
            Assert.That(PlanetRules.BuoyantAcceleration(PlanetRules.SeaWater, PlanetRules.LoadedDensity(70, 30)), Is.LessThan(0));
            Assert.That(PlanetRules.StratumAt(0.2), Is.EqualTo(Stratum.Topsoil));
            Assert.That(PlanetRules.StratumAt(10), Is.EqualTo(Stratum.WeatheredRock));
            Assert.That(PlanetRules.StratumAt(25_000), Is.EqualTo(Stratum.Mantle));
            Assert.That(PlanetRules.StratumAt(25_000, PlanetRules.CrustThickness(6000)), Is.EqualTo(Stratum.Bedrock));
            Assert.That(PlanetRules.StratumAt(1_500_000), Is.EqualTo(Stratum.InnerCore));
            Assert.That(PlanetRules.RockTemperature(1000, 15), Is.EqualTo(45).Within(1e-9));
            Assert.That(PlanetRules.RockTemperature(20_000, 15), Is.GreaterThan(600));
            Assert.That(PlanetRules.RiverWidth(100), Is.EqualTo(12.5).Within(1e-9));
            Assert.That(PlanetRules.RiverDepth(100), Is.EqualTo(1.55).Within(1e-9));
            Assert.That(PlanetRules.RiverWidth(1e9), Is.EqualTo(300));
            Assert.That(PlanetRules.BandFor(50), Is.EqualTo(SlopeBand.Climb));
            Assert.That(PlanetRules.Fall(7), Is.EqualTo(FallResult.Hurt));
            Assert.That(PlanetRules.Fall(20), Is.EqualTo(FallResult.Crippled));
            Assert.That(PlanetRules.Fall(31), Is.EqualTo(FallResult.Dead));
            Assert.That(PlanetRules.Fall(31, 3), Is.Not.EqualTo(FallResult.Dead));
            Assert.That(PlanetRules.FallDamage(4.9), Is.EqualTo(0));
            Assert.That(PlanetRules.Air(0), Is.EqualTo(1));
            Assert.That(PlanetRules.Air(100_000), Is.EqualTo(0));
            Assert.That(PlanetRules.Air(3500), Is.InRange(0.6, 0.7));
        }

        [Test]
        public void NoiseSlopesAreExactAndValuesAreBounded()
        {
            var rng = new Random(7);
            double min = 1e9, max = -1e9, sum2 = 0; int n = 20000;
            for (int i = 0; i < n; i++)
            {
                double x = rng.NextDouble() * 4000 - 2000, y = rng.NextDouble() * 4000 - 2000, z = rng.NextDouble() * 4000 - 2000;
                double v = Noise.At(x, y, z, 3, out double dx, out double dy, out double dz);
                min = Math.Min(min, v); max = Math.Max(max, v); sum2 += v * v;
                if (i < 300)
                {
                    const double h = 1e-5;
                    Assert.That((Noise.At(x + h, y, z, 3) - Noise.At(x - h, y, z, 3)) / (2 * h), Is.EqualTo(dx).Within(1e-5));
                    Assert.That((Noise.At(x, y + h, z, 3) - Noise.At(x, y - h, z, 3)) / (2 * h), Is.EqualTo(dy).Within(1e-5));
                    Assert.That((Noise.At(x, y, z + h, 3) - Noise.At(x, y, z - h, 3)) / (2 * h), Is.EqualTo(dz).Within(1e-5));
                }
            }
            Assert.That(min, Is.InRange(-1.4, -0.7));
            Assert.That(max, Is.InRange(0.7, 1.4));
            Assert.That(Math.Sqrt(sum2 / n), Is.InRange(0.25, 0.55));
            // Smooth across cell borders, and the same far from zero as near it.
            Assert.That(Noise.At(5 - 1e-9, 0.3, 0.7, 1), Is.EqualTo(Noise.At(5 + 1e-9, 0.3, 0.7, 1)).Within(1e-6));
            Assert.That(Noise.At(1_737_000.25, -3.5, 12.75, 1), Is.Not.NaN);
            Assert.That(Noise.At(0.3, 0.4, 0.5, 1), Is.Not.EqualTo(Noise.At(0.3, 0.4, 0.5, 2)));
        }
    }
}
