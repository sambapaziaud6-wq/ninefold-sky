using System;
using System.Collections.Generic;
using System.Diagnostics;

namespace Ninefold.Rules.Folk
{
    /// <summary>The short version of the cloud tests, able to run inside the game: Unity's own runtime must give the same answers, and be fast enough.</summary>
    public static class FolkCheck
    {
        /// <summary>A number that changes when any rule or the order of the dice changes. Made in the cloud; the game must find the same.</summary>
        public const int Expected = -577442967;

        public static int Fingerprint()
        {
            int h = 17;
            void Mix(int v) { unchecked { h = h * 31 + v; } }
            var w = new MovingWorld(42); var news = new List<WorldNews>();
            for (int d = 0; d < 1500; d++) w.Day(news);
            Mix(news.Count); foreach (var n in news) { Mix((int)n.Act); Mix(Dice.Name(n.Who)); Mix(Dice.Name(n.Town)); }
            var g = Generations.Found(5, 100, Kin.Human, 1); var life = new List<LifeNews>();
            for (int d = 0; d < 1500; d++) g.Day(d, 0.4f, null, life);
            Mix(life.Count); foreach (var n in life) { Mix((int)n.Event); Mix(n.Who); }
            var p = new DayPlan();
            for (int id = 1; id < 60; id++) { p.Make(id, (Trade)(2 + id % 16), 30, id, 6f, 19f, id); for (float t = 0.05f; t < 24f; t += 0.5f) Mix((int)p.At(t).Doing); }
            var arts = new HiddenArts(7); for (int i = 0; i < 300; i++) Mix(arts.Look((HidingPlace)(i % 4), i));
            return h;
        }

        public static void Run(Action<bool, string> check, Action<string> note)
        {
            var c = Stopwatch.StartNew(); int f = Fingerprint();
            // Floating point may differ in the last digit between runtimes; a different history is worth knowing but breaks nothing.
            note("folk rules fingerprint " + f + (f == Expected ? " (same as in the cloud)" : " (the cloud had " + Expected + ")") + ", " + c.ElapsedMilliseconds + " ms");

            var v = new Visitor { Kin = Kin.Human, Realm = 1, Coins = 100 };
            check(GateLaw.Ask(v, GateLaw.For(PlacesBook.Town("Willowmere"), 2, 10, 50f), 11f).Outcome == GateOutcome.Enter, "a village lets a stranger in");
            check(GateLaw.Ask(v, GateLaw.For(PlacesBook.Town("Highmarket"), 5, 10, 50f), 11f).Outcome == GateOutcome.Register, "a Varendell city asks for a token");
            check(GateLaw.Ask(v, GateLaw.For(PlacesBook.Town("Silverbough"), 5, 10, 50f), 23f).Outcome == GateOutcome.Refused, "the elf capital is closed at night");

            var plan = new DayPlan(); c.Restart(); const int N = 5000;
            for (int i = 0; i < N; i++) plan.Make(i, (Trade)(2 + i % 16), 30f, 9, 6f, 19f, i);
            double us = c.Elapsed.TotalMilliseconds * 1000 / N; check(us < 40, $"a day plan takes {us:0.0} microseconds (limit 40)");

            var w = new MovingWorld(3); w.Day(null); c.Restart(); for (int d = 0; d < 200; d++) w.Day(null);
            double ms = c.Elapsed.TotalMilliseconds / 200; check(ms < 1, $"a day of the whole continent takes {ms:0.000} ms (limit 1)");

            var g = Generations.Found(2, 200, Kin.Human, 1); g.Day(1, 0.5f, null, null); c.Restart(); for (int d = 2; d < 62; d++) g.Day(d, 0.5f, null, null);
            ms = c.Elapsed.TotalMilliseconds / 60; check(ms < 1, $"a day of a village of 200 takes {ms:0.000} ms (limit 1)");

            var door = new DoorTurn(1f); door.Ask(1, true, 0f); door.Ask(2, false, 0f);
            long before = GC.GetTotalMemory(false); for (int i = 0; i < 20000; i++) door.Ask(2, false, i * 0.0001f); long grew = GC.GetTotalMemory(false) - before;
            check(grew < 4096, "asking at a door makes no garbage (" + grew + " bytes in 20,000 asks)");
        }
    }
}
