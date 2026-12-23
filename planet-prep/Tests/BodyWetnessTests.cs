using System;
using NUnit.Framework;

namespace Ninefold.PlanetCore.Tests
{
    public class BodyWetnessTests
    {
        private const double Tall = 1.75;
        private static WetAir Dry(double temperature = 20, double sun = 0, double wind = 0, double fire = 0)
            => new WetAir { FeetUnder = -1, HeadUnder = -1 - Tall, Temperature = temperature, Sun = sun, Wind = wind, Fire = fire };
        private static WetAir Standing(double depth, double temperature = 20)
            => new WetAir { FeetUnder = depth, HeadUnder = depth - Tall, Temperature = temperature };

        // A minute of game time passes every real second.
        private static void Run(BodyWetness w, double seconds, WetAir air, double step = 0.05)
        {
            for (double t = 0; t < seconds - 1e-9; t += step) w.Step(step, step / 60.0, air);
        }

        private static BodyWetness OutOfTheRiver()
        {
            var w = new BodyWetness();
            Run(w, 6, Standing(2.2));                                    // right under, long enough to soak through
            return w;
        }

        [Test]
        public void DrippingIsALotAtFirstThenLessAndLessThenNone()
        {
            BodyWetness w = OutOfTheRiver();
            Assert.That(w.DripsPerSecond, Is.EqualTo(0), "no drops fall from a body that is under water");
            double last = double.MaxValue, total = 0;
            double at5 = 0, at20 = 0, at60 = 0, stopped = -1, soakThen = 0, darkThen = 0;
            for (int tick = 0; tick < 20 * 240; tick++)
            {
                w.Step(0.05, 0.05 / 60.0, Dry());
                double now = w.DripsPerSecond, t = (tick + 1) * 0.05;
                Assert.That(now, Is.LessThanOrEqualTo(last + 1e-9), $"dripping grew again at {t:F2} s");
                last = now; total += now * 0.05;
                if (Math.Abs(t - 5) < 0.026) at5 = now;
                if (Math.Abs(t - 20) < 0.026) at20 = now;
                if (Math.Abs(t - 60) < 0.026) at60 = now;
                if (now == 0 && stopped < 0) { stopped = t; soakThen = w.SoakAt(0.5); darkThen = w.Darkness(0.5); }
            }
            TestContext.Out.WriteLine($"drops a second: at 5 s {at5:F1}, 20 s {at20:F1}, 60 s {at60:F2}; last drop at {stopped:F0} s; {total:F0} drops in all");
            Assert.That(at5, Is.InRange(12, 40));
            Assert.That(at20, Is.InRange(1.5, 6).And.LessThan(at5 / 4));
            Assert.That(at60, Is.InRange(0.2, 1.2));
            Assert.That(stopped, Is.InRange(70, 130), "the last drop falls after a minute or two, not never");
            Assert.That(total, Is.InRange(250, 700));
            // And the cloth is still wet long after the last drop.
            Assert.That(soakThen, Is.GreaterThan(0.6));
            Assert.That(darkThen, Is.GreaterThan(0.75));
            Assert.That(w.Sheen(0.5), Is.LessThan(0.02), "damp cloth does not shine like running water");
            Assert.That(w.Word, Is.EqualTo("Wet").Or.EqualTo("Damp"), "four game hours later in the shade it is drying but not dry");
        }

        [Test]
        public void OnlyWhatWentUnderIsWet()
        {
            var w = new BodyWetness();
            Run(w, 8, Standing(0.5));                                    // to the knees
            Assert.That(w.SoakAt(0.1), Is.GreaterThan(0.95));
            Assert.That(w.SoakAt(0.6), Is.EqualTo(0));
            Assert.That(w.SoakAt(0.95), Is.EqualTo(0), "wading does not wet the hair");
            Assert.That(w.Line, Is.InRange(0.2, 0.4));
            Assert.That(w.DripsPerSecond, Is.EqualTo(0), "what is wet is still under water");
            w.Step(0.05, 0, Dry());
            double knees = w.DripsPerSecond;
            for (int k = 0; k < 40; k++) Assert.That(w.DripHeight(k / 40.0), Is.LessThan(0.4), "drops leave from the wet legs only");
            BodyWetness all = OutOfTheRiver();
            all.Step(0.05, 0, Dry());
            Assert.That(knees, Is.LessThan(all.DripsPerSecond * 0.4).And.GreaterThan(5));

            // A swimmer lying flat with the head out: wet to the neck, the top of the head dry.
            var swim = new BodyWetness();
            Run(swim, 8, new WetAir { FeetUnder = 0.35, HeadUnder = -0.12, Temperature = 20 });
            Assert.That(swim.SoakAt(0.4), Is.GreaterThan(0.95));
            Assert.That(swim.SoakAt(0.97), Is.EqualTo(0));

            // A quick step through a brook wets less than standing in it.
            var quick = new BodyWetness();
            Run(quick, 0.3, Standing(0.5));
            Assert.That(quick.SoakAt(0.1), Is.InRange(0.1, 0.4));
        }

        // Game hours until the cloth at the chest is dry, after the dripping.
        private static double HoursToDry(WetAir air)
        {
            BodyWetness w = OutOfTheRiver();
            double hours = 0;
            while (w.SoakAt(0.5) > 0 && hours < 200) { w.Step(1, 1 / 60.0, air); hours += 1 / 60.0; }
            return hours;
        }

        [Test]
        public void ClothDriesSlowlyAndTheWeatherDecidesHowSlowly()
        {
            double shade = HoursToDry(Dry()), sun = HoursToDry(Dry(22, 1, 3)), fire = HoursToDry(Dry(15, 0, 0, 1));
            double cold = HoursToDry(Dry(2)), frost = HoursToDry(Dry(-5)), hot = HoursToDry(Dry(34, 1, 2));
            TestContext.Out.WriteLine($"game hours to dry: shade 20 degrees {shade:F1}, sun and breeze {sun:F1}, by a fire {fire:F1}, 2 degrees {cold:F1}, frost {frost:F1}, hot sun {hot:F1}");
            Assert.That(shade, Is.InRange(4.5, 8.0));                       // a game hour is a real minute: dark clothes for some minutes
            Assert.That(sun, Is.InRange(1.5, 3.0).And.LessThan(shade / 2.5));
            Assert.That(fire, Is.InRange(1.0, 2.0).And.LessThan(sun));
            Assert.That(hot, Is.LessThan(sun));
            Assert.That(cold, Is.GreaterThan(shade * 2));
            Assert.That(frost, Is.GreaterThan(cold * 2));

            // Halfway through drying the cloth is still plainly dark.
            BodyWetness w = OutOfTheRiver();
            Run(w, shade * 30, Dry(), 1.0);
            Assert.That(w.Darkness(0.5), Is.GreaterThan(0.45));
            Assert.That(w.DripsPerSecond, Is.EqualTo(0));

            // While it drips it does not dry, even in hot sun: the game's hour is a real minute.
            BodyWetness d = OutOfTheRiver();
            Run(d, 15, Dry(34, 1, 6));
            Assert.That(d.SoakAt(0.5), Is.GreaterThan(0.97));

            // In rain nothing dries; a month away dries everything in one step.
            BodyWetness r = OutOfTheRiver();
            WetAir rain = Dry(); rain.Rain = 2.5;
            r.Step(600, 10, rain);
            Assert.That(r.SoakAt(0.5), Is.GreaterThan(0.99));
            r.Step(30 * 86400.0, 30 * 24, Dry());
            Assert.That(r.Mean, Is.EqualTo(0));
            Assert.That(r.Line, Is.EqualTo(0));
            Assert.That(r.Word, Is.EqualTo("Dry"));
        }

        [Test]
        public void RainSoaksFromTheShouldersAndASoakedBodyDripsWhileItRains()
        {
            WetAir heavy = Dry(12); heavy.Rain = 9;
            WetAir drizzle = Dry(12); drizzle.Rain = 1;
            var a = new BodyWetness(); var b = new BodyWetness();
            a.Step(180, 3.0 / 60, heavy); b.Step(180, 3.0 / 60, drizzle);      // three game minutes
            Assert.That(a.SoakAt(0.9), Is.GreaterThan(a.SoakAt(0.1)), "the shoulders catch more than the shins");
            Assert.That(a.SoakAt(0.9), Is.GreaterThan(b.SoakAt(0.9) * 5));
            Assert.That(b.SoakAt(0.9), Is.InRange(0.01, 0.1));
            Assert.That(a.DripsPerSecond, Is.EqualTo(0), "not soaked through yet");
            Run(a, 20 * 60, heavy, 1.0);                                       // twenty game minutes more
            Assert.That(a.Mean, Is.GreaterThan(0.99));
            double inRain = a.DripsPerSecond;
            Assert.That(inRain, Is.InRange(3, 8), "soaked cloth drips steadily in rain, far less than out of a river");
            Run(a, 300, heavy, 1.0);
            Assert.That(a.DripsPerSecond, Is.EqualTo(inRain).Within(0.2));
            // Under a roof the dripping dies away.
            Run(a, 150, Dry(12));
            Assert.That(a.DripsPerSecond, Is.EqualTo(0));
            Assert.That(a.Mean, Is.GreaterThan(0.6));
        }

        [Test]
        public void MovingShakesWaterOutAndADousingRunsOffLikeARiver()
        {
            BodyWetness still = OutOfTheRiver(), running = OutOfTheRiver();
            WetAir run = Dry(); run.Effort = 1;
            Run(still, 10, Dry()); Run(running, 10, run);
            Assert.That(running.DripsPerSecond, Is.LessThan(still.DripsPerSecond * 0.5));

            var hit = new BodyWetness();
            hit.Douse(0.8, 0.4, 1.0);                                          // a wave of water magic across the chest
            Assert.That(hit.SoakAt(0.75), Is.EqualTo(0.8).Within(0.01));
            Assert.That(hit.SoakAt(0.1), Is.EqualTo(0));
            hit.Step(0.05, 0, Dry());
            Assert.That(hit.DripsPerSecond, Is.GreaterThan(20));
            Run(hit, 150, Dry());
            Assert.That(hit.DripsPerSecond, Is.EqualTo(0));
        }

        [Test]
        public void TheStateSurvivesTheSave()
        {
            BodyWetness w = OutOfTheRiver();
            Run(w, 12, Dry());
            byte[] bytes = w.Save();
            Assert.That(bytes.Length, Is.EqualTo(25));
            var back = new BodyWetness();
            back.Load(bytes);
            back.Step(0, 0, Dry()); w.Step(0, 0, Dry());
            Assert.That(back.DripsPerSecond, Is.EqualTo(w.DripsPerSecond).Within(0.5));
            Assert.That(back.SoakAt(0.5), Is.EqualTo(w.SoakAt(0.5)).Within(0.01));
            back.Load(new byte[] { 9, 9 });
            Assert.That(back.Mean, Is.EqualTo(0), "a save this version cannot read leaves the body dry");
            back.Load(null);
            Assert.That(back.Mean, Is.EqualTo(0));
        }
    }
}
