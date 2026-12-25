using System;
using NUnit.Framework;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetCore.Tests
{
    public class GroundWeatherTests
    {
        [Test]
        public void SnowFallsAndPilesUpHourByHour()
        {
            var w = new GroundWeather();
            double before = 0, cover = 0;
            for (int hour = 1; hour <= 12; hour++)
            {
                w.Step(1, -3.0, 1.0, 0.0);                                   // steady light snow in frost
                GroundState s = w.At(0, 1);
                Assert.That(s.SnowDepth, Is.GreaterThan(before), "the snow keeps piling up");
                Assert.That(s.SnowDepth - before, Is.LessThan(0.012), "about a centimetre an hour, never a jump");
                double now = GroundWeather.SnowCover(s.SnowDepth);
                Assert.That(now, Is.GreaterThanOrEqualTo(cover));
                if (hour == 1) Assert.That(now, Is.InRange(0.05, 0.40), "the first hour only dusts the ground");
                before = s.SnowDepth; cover = now;
            }
            Assert.That(before, Is.InRange(0.08, 0.12), "twelve hours of light snow lie about 10 cm deep");
            Assert.That(cover, Is.EqualTo(1.0), "and the ground is white");
            Assert.That(w.At(0, 4).SnowDepth, Is.GreaterThan(3 * before), "a wet land gets more of it");
            Assert.That(w.At(0, 0.25).SnowDepth, Is.LessThan(0.5 * before), "a dry land less");
        }

        [Test]
        public void SleetOnWarmGroundLaysLittleAndFrostLosesNothing()
        {
            // Two hours of heavy sleet (9 mm an hour) with the air at +1.15, as the puddle test met it in midwinter:
            // it laid 6.5 cm and hid the puddles. Warm bare ground melts much of it as it lands.
            var sleet = new GroundWeather();
            sleet.Step(2, 1.15, 9.0, 0.0);
            double lying = sleet.At(0, 1).SnowDepth;
            TestContext.Out.WriteLine($"two hours of heavy sleet at +1.15: {lying * 100:F1} cm lying");
            Assert.That(lying, Is.InRange(0.02, 0.05), "wet snow on warm ground lies a few centimetres, not seven");
            // In frost every flake lies, as before.
            var frost = new GroundWeather();
            frost.Step(2, -3.0, 9.0, 0.0);
            Assert.That(frost.At(0, 1).SnowDepth, Is.InRange(0.17, 0.19));
            // And what melted on landing is water on the ground, not lost.
            var dryCold = new GroundWeather(); dryCold.Step(2, 1.9, 0.0, 0.0);
            var warmSleet = new GroundWeather(); warmSleet.Step(2, 1.9, 9.0, 0.0);
            Assert.That(warmSleet.At(0, 1).SnowDepth, Is.LessThan(0.002), "at nearly two degrees nothing lies");
            Assert.That(warmSleet.At(0, 1).Damp, Is.GreaterThan(dryCold.At(0, 1).Damp + 0.3), "the melted sleet wets the ground");
        }

        [Test]
        public void TheSameStormIsRainInTheValleyAndSnowOnTheHill()
        {
            var w = new GroundWeather();
            for (int hour = 0; hour < 10; hour++) w.Step(1, 4.0, 2.0, 0.0);
            double valley = GroundWeather.Warmth(0, 60), hill = GroundWeather.Warmth(0, 1200), north = GroundWeather.Warmth(200000, 60);
            Assert.That(w.At(valley, 1).SnowDepth, Is.EqualTo(0), "rain at Willowmere at four degrees");
            Assert.That(w.At(valley, 1).Standing, Is.GreaterThan(3.0), "and it stands on the ground");
            Assert.That(w.At(hill, 1).SnowDepth, Is.GreaterThan(0.12), "snow 1,100 m higher");
            Assert.That(w.At(north, 1).SnowDepth, Is.GreaterThan(0.12), "and 200 km north");
            Assert.That(w.At(hill, 1).Frozen, Is.True);
            Assert.That(w.At(valley, 1).Frozen, Is.False);
        }

        [Test]
        public void SnowMeltsOverDaysAndLeavesWetGround()
        {
            var w = new GroundWeather();
            for (int hour = 0; hour < 30; hour++) w.Step(1, -4.0, 1.0, 0.0);
            double deep = w.At(0, 1).SnowDepth;
            Assert.That(deep, Is.InRange(0.18, 0.32));
            int days = 0; double last = deep; bool wet = false;
            while (w.At(0, 1).SnowDepth > 0 && days < 30)
            {
                for (int hour = 0; hour < 24; hour++)
                {
                    double sun = Math.Max(0, Math.Sin((hour - 6) / 12.0 * Math.PI));
                    w.Step(1, 2.0 + 4.0 * sun, 0, sun);                     // a thaw: two degrees by night, six at noon
                    if (w.At(0, 1).StandingTight > 1.0) wet = true;
                }
                double now = w.At(0, 1).SnowDepth;
                Assert.That(now, Is.LessThan(last), "it shrinks every day of the thaw");
                last = now; days++;
            }
            Assert.That(days, Is.InRange(2, 8), "30 cm of snow is gone in some days, not at once and not never");
            Assert.That(wet, Is.True, "melt water stands in the hollows");
        }

        [Test]
        public void PuddlesComeWithRainThenSinkInAndDry()
        {
            var w = new GroundWeather();
            w.SettleTo(12.0);
            Assert.That(w.At(0, 1).Standing, Is.EqualTo(0));
            for (int hour = 0; hour < 3; hour++) w.Step(1, 12.0, 6.0, 0.0);  // three hours of heavy rain
            GroundState after = w.At(0, 1);
            Assert.That(after.Standing, Is.GreaterThan(8.0));
            Assert.That(after.StandingTight, Is.GreaterThanOrEqualTo(after.Standing));
            Assert.That(after.Damp, Is.GreaterThan(0.6));
            int open = 0, tight = 0;
            for (int hour = 1; hour <= 24 * 12; hour++)
            {
                double sun = Math.Max(0, Math.Sin((hour % 24 - 6) / 12.0 * Math.PI));
                w.Step(1, 10.0 + 6.0 * sun, 0, sun);
                GroundState s = w.At(0, 1);
                if (open == 0 && s.Standing < 0.05) open = hour;
                if (tight == 0 && s.StandingTight < 0.05) tight = hour;
            }
            Assert.That(open, Is.InRange(4, 30), "open soil drinks its puddles within a day");
            Assert.That(tight, Is.InRange(36, 24 * 8), "mud and paths hold theirs for days");
            Assert.That(w.At(0, 1).Damp, Is.LessThan(0.35), "and the ground dries out in the end");
        }

        [Test]
        public void StepsOfAnyLengthAgreeAndTheStateSurvivesSaving()
        {
            var a = new GroundWeather(); var b = new GroundWeather();
            for (int hour = 0; hour < 48; hour++)
            {
                double t = -2.0 + 5.0 * Math.Sin(hour / 24.0 * 2 * Math.PI), rain = hour % 7 < 3 ? 1.5 : 0.0;
                a.Step(1, t, rain, 0.3);
                for (int q = 0; q < 4; q++) b.Step(0.25, t, rain, 0.3);
            }
            foreach (double warmth in new[] { 6.0, 0.0, -3.0, -9.0, -30.0 })
            {
                Assert.That(b.At(warmth, 1).SnowWater, Is.EqualTo(a.At(warmth, 1).SnowWater).Within(0.02 * a.At(warmth, 1).SnowWater + 0.3));
                Assert.That(b.At(warmth, 1).StandingTight, Is.EqualTo(a.At(warmth, 1).StandingTight).Within(0.1 * a.At(warmth, 1).StandingTight + 1.0));
            }
            GroundWeather back = GroundWeather.Load(a.Save());
            Assert.That(back, Is.Not.Null);
            Assert.That(back.Hours, Is.EqualTo(a.Hours));
            foreach (double warmth in new[] { 6.0, -3.0, -30.0 })
            {
                Assert.That(back.At(warmth, 2).SnowDepth, Is.EqualTo(a.At(warmth, 2).SnowDepth));
                Assert.That(back.At(warmth, 2).Damp, Is.EqualTo(a.At(warmth, 2).Damp));
            }
            Assert.That(GroundWeather.Load(new byte[10]), Is.Null);
            // A month away from the game is caught up at once.
            var sw = System.Diagnostics.Stopwatch.StartNew();
            for (int hour = 0; hour < 24 * 30; hour++) a.Step(1, 3.0, 0.2, 0.5);
            Assert.That(sw.Elapsed.TotalSeconds, Is.LessThan(0.5));
        }

        [Test]
        public void AFreshWorldStartsWithTheSeasonsSnow()
        {
            var w = new GroundWeather();
            w.SettleTo(1.5);                                                 // midwinter at Willowmere
            Assert.That(w.At(GroundWeather.Warmth(0, 60), 1).SnowDepth, Is.EqualTo(0), "bare at Willowmere");
            Assert.That(w.At(GroundWeather.Warmth(0, 1500), 1).SnowDepth, Is.GreaterThan(0.15), "white on the hills");
            Assert.That(w.At(GroundWeather.Warmth(-200000, 60), 1).SnowDepth, Is.EqualTo(0), "bare in the south");
            w.SettleTo(20.0);
            Assert.That(w.At(GroundWeather.Warmth(0, 2500), 1).SnowDepth, Is.EqualTo(0), "summer: no snow at 2,500 m");
        }
        [Test]
        public void TheGroundIsRepaintedOnlyWhenItsSnowLooksDifferent()
        {
            var w = new GroundWeather();
            w.SettleTo(12.0);
            int start = w.Look;
            // A week of rain at 12 degrees: nothing to repaint at Willowmere, and nowhere else either
            // (the cold lands' deep packs grow deeper, which does not show).
            for (int h = 0; h < 7 * 24; h++) w.Step(1, 12.0, h % 24 < 8 ? 3.0 : 0.0, 0.3);
            Assert.That(w.LookOf(-2, 2), Is.EqualTo(start), "rain repaints nothing");
            int afterRain = w.Look;
            // Frost comes and it snows: the valley whitens over the first hours, then stops changing.
            int repaints = 0, last = w.LookOf(-2, 2), lastChangeHour = -1;
            for (int h = 0; h < 48; h++)
            {
                w.Step(1, -3.0, 2.0, 0.0);
                int now = w.LookOf(-2, 2);
                if (now != last) { repaints++; last = now; lastChangeHour = h; }
            }
            Assert.That(w.Look, Is.GreaterThan(afterRain));
            Assert.That(repaints, Is.InRange(3, 20), "the ground whitens in steps the eye can follow, not all at once");
            Assert.That(lastChangeHour, Is.LessThan(20), "once the ground is hidden (soonest where most falls), deeper snow changes nothing to paint");
            // Land far too warm for snow was never touched by it.
            Assert.That(w.LookOf(14, 16), Is.LessThanOrEqualTo(afterRain));
            // A thaw: it shows again while the snow thins and goes, then nothing more.
            int before = w.LookOf(-2, 2);
            for (int h = 0; h < 24 * 20; h++) w.Step(1, 8.0, 0.0, 0.6);
            Assert.That(w.LookOf(-2, 2), Is.GreaterThan(before));
            Assert.That(w.At(0, 1).SnowDepth, Is.EqualTo(0));
            int gone = w.Look;
            for (int h = 0; h < 24; h++) w.Step(1, 8.0, 0.0, 0.6);
            Assert.That(w.LookOf(-2, 2), Is.LessThanOrEqualTo(gone));
            // A saved world loads without asking for a repaint.
            GroundWeather back = GroundWeather.Load(w.Save());
            Assert.That(back.Look, Is.EqualTo(0));
            back.Step(1, 8.0, 0.0, 0.6);
            Assert.That(back.LookOf(-2, 2), Is.EqualTo(0));
        }

        [Test]
        public void TheGroundIsToldHowMuchOfItIsUnderWater()
        {
            // The ground's own shader draws the puddles; it asks only how much of open and of trodden level
            // ground is under water. The answers are the same shares the puddle rules give.
            Continent w = null;
            foreach (string candidate in new[] { "../../../../data", "../../../data", "data", "../data" })
                if (System.IO.File.Exists(System.IO.Path.Combine(candidate, "hearthland.dem"))) { w = Continent.Load(candidate); break; }
            Assert.That(w, Is.Not.Null, "the baked world");
            GroundSample green = w.Sample(190, 290);
            var wx = new GroundWeather(); wx.SettleTo(12.0);
            w.PuddleShares(w.WeatherAt(190, 290, green, wx), out double open, out double trodden);
            Assert.That(open, Is.EqualTo(0)); Assert.That(trodden, Is.EqualTo(0));
            for (int h = 0; h < 5; h++) wx.Step(1, 12.0, 4.0, 0.0);
            w.PuddleShares(w.WeatherAt(190, 290, green, wx), out open, out trodden);
            Assert.That(open, Is.InRange(0.004, 0.06), "a meadow after five hours of rain");
            Assert.That(trodden, Is.InRange(0.10, 0.30), "a lane after five hours of rain");
            for (int h = 0; h < 6; h++) wx.Step(1, 14.0, 0.0, 0.6);
            w.PuddleShares(w.WeatherAt(190, 290, green, wx), out double later, out double laneLater);
            Assert.That(later, Is.LessThan(open), "the meadow's puddles sink in first");
            Assert.That(laneLater, Is.GreaterThan(0.03), "the lane's stay for the afternoon");
            Assert.That(laneLater, Is.LessThan(trodden));
            TestContext.WriteLine($"under water after 5 h of rain: meadow {open:P1}, lane {trodden:P1}; six dry hours later: meadow {later:P1}, lane {laneLater:P1}");
        }

        [Test]
        public void PuddlesStandInTheHollowsOfLevelGroundThatHoldsWater()
        {
            Continent w = null;
            foreach (string candidate in new[] { "../../../../data", "../../../data", "data", "../data" })
                if (System.IO.File.Exists(System.IO.Path.Combine(candidate, "hearthland.dem"))) { w = Continent.Load(candidate); break; }
            Assert.That(w, Is.Not.Null, "the baked world");
            var weather = new GroundWeather();
            weather.SettleTo(12.0);
            // Around Willowmere's green, on meadow: count how much ground is under water as the rain goes on.
            double shareAfter(int hours, out double deepest, double trodden)
            {
                var wx = new GroundWeather(); wx.SettleTo(12.0);
                for (int h = 0; h < hours; h++) wx.Step(1, 12.0, 4.0, 0.0);
                int n = 0, under = 0; deepest = 0;
                for (double x = 150; x < 230; x += 0.5)
                    for (double z = 250; z < 330; z += 0.5)
                    {
                        GroundSample g = w.Sample(x, z);
                        if (g.Wet || (g.Reach >= 0 && g.RiverDistance < g.RiverHalfWidth + 6)) continue;
                        Cover c = w.CoverAt(x, z, g);
                        double depth = w.PuddleAt(x, z, g, c, w.WeatherAt(x, z, g, wx), trodden);
                        n++; if (depth > 0) { under++; deepest = Math.Max(deepest, depth); }
                    }
                Assert.That(n, Is.GreaterThan(5000));
                return under / (double)n;
            }
            double dry = shareAfter(0, out double d0, 0), shower = shareAfter(1, out double d1, 0), storm = shareAfter(5, out double d5, 0), path = shareAfter(1, out double dp, 1);
            Assert.That(dry, Is.EqualTo(0), "no puddles on dry ground");
            Assert.That(shower, Is.LessThan(0.03), "a meadow drinks a shower: next to no puddles");
            Assert.That(path, Is.InRange(0.003, 0.15), "the same shower leaves small puddles on a path");
            Assert.That(storm, Is.GreaterThan(0.004), "hours of rain leave puddles on the meadow too");
            Assert.That(storm, Is.LessThan(0.06), "but small ones: a meadow is never a sheet of water");
            Assert.That(d5, Is.InRange(0.001, 0.02), "a centimetre deep at most on grass");
            double lane = shareAfter(5, out double dl, 1);
            Assert.That(lane, Is.InRange(0.10, 0.30), "a lane after hours of rain is a row of puddles");
            Assert.That(dl, Is.InRange(0.02, 0.06), "a few centimetres deep in its ruts");
            TestContext.WriteLine($"under water: meadow after a shower {shower:P1}, after five hours of rain {storm:P1} (deepest {d5 * 100:F1} cm), path after a shower {path:P1}, after five hours {lane:P1} (deepest {dl * 100:F1} cm)");

            // No puddles on sand or scree, on steep ground, or under snow.
            var soaked = new GroundWeather(); soaked.SettleTo(12.0);
            for (int h = 0; h < 6; h++) soaked.Step(1, 12.0, 6.0, 0.0);
            var flat = new GroundSample { Water = double.NaN, Reach = -1, Ground = 60, SlopeEast = 0.01 };
            GroundState st = soaked.At(0, 1);
            var sand = new Cover { Sand = 1 }; var mud = new Cover { Mud = 1 };
            int sandy = 0, muddy = 0, steepWet = 0;
            GroundSample steep = flat; steep.SlopeEast = 0.3; steep.SlopeNorth = 0.0;
            for (double x = 0; x < 60; x += 0.5)
            {
                if (w.PuddleAt(190 + x, 290, flat, sand, st) > 0) sandy++;
                if (w.PuddleAt(190 + x, 290, flat, mud, st) > 0) muddy++;
                if (w.PuddleAt(190 + x, 290, steep, mud, st) > 0) steepWet++;
            }
            Assert.That(sandy, Is.EqualTo(0), "sand drinks the rain");
            Assert.That(muddy, Is.GreaterThan(10), "mud holds it");
            Assert.That(steepWet, Is.EqualTo(0), "water runs off a slope");
            st.SnowDepth = 0.2;
            Assert.That(w.PuddleAt(195, 290, flat, mud, st), Is.EqualTo(0), "no puddle shows under snow");
        }
    }
}
