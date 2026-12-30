using System;
using System.Collections.Generic;
using System.Linq;
using Ninefold.Rules.Folk;
using NUnit.Framework;

[TestFixture]
public class FrameQueueTests
{
    double _now;
    sealed class Job : ISteps { public int Left; public double Cost; public string Name; public FrameQueueTests T; public List<string> Log; public Action OnStep; public bool Step() { T._now += Cost; Log?.Add(Name); OnStep?.Invoke(); return --Left > 0; } }
    Job J(string n, int steps, double cost, List<string> log = null) => new Job { Name = n, Left = steps, Cost = cost, T = this, Log = log };
    FrameQueue Q(int room = 8) => new FrameQueue(room, () => _now);

    [Test] public void A_city_of_two_seconds_never_costs_a_frame_more_than_its_budget()
    {
        var q = Q(); for (int i = 0; i < 300; i++) q.Add(J("house", 14, 0.5), i, 0); int frames = 0; double worst = 0;
        while (q.Count > 0) { double t = _now; q.Run(4); worst = Math.Max(worst, _now - t); frames++; }
        TestContext.WriteLine($"2.1 s of work in {frames} frames, worst {worst} ms"); Assert.That(worst, Is.LessThanOrEqualTo(4.01)); Assert.That(frames, Is.LessThan(560));
    }
    [Test] public void Nearest_first_and_ground_before_houses()
    {
        var log = new List<string>(); var q = Q(); q.Add(J("far", 1, 1, log), 900, 0); q.Add(J("near", 1, 1, log), 10, 0); q.Add(J("ground", 1, 1, log), 2000, 0, 0); q.Run(100); Assert.That(log, Is.EqualTo(new[] { "ground", "near", "far" }));
    }
    [Test] public void Walking_turns_the_order_round()
    {
        var log = new List<string>(); var q = Q(); for (int i = 0; i < 50; i++) q.Add(J("h" + i, 1, 1, log), i * 100, 0); q.Around(4900, 0); q.Run(1000); Assert.That(log, Is.EqualTo(Enumerable.Range(0, 50).Reverse().Select(i => "h" + i)));
    }
    [Test] public void Cancelled_work_never_runs_and_an_old_ticket_does_no_harm()
    {
        var log = new List<string>(); var q = Q(); var a = q.Add(J("a", 1, 1, log), 0, 0); Assert.That(q.Cancel(a)); Assert.That(q.Cancel(a), Is.False);
        var b = q.Add(J("b", 1, 1, log), 0, 0); Assert.That(q.Cancel(a), Is.False, "same place in the table, other job"); Assert.That(q.IsLive(b)); q.Run(9); Assert.That(log, Is.EqualTo(new[] { "b" })); Assert.That(q.Cancel(default), Is.False);
    }
    [Test] public void One_broken_house_does_not_stop_the_town()
    {
        var log = new List<string>(); var q = Q(); string said = null; q.Failed = (w, e) => said = e.Message; var bad = J("bad", 5, 1); bad.OnStep = () => throw new InvalidOperationException("no wall"); q.Add(bad, 0, 0); q.Add(J("good", 1, 1, log), 5, 0); q.Run(100);
        Assert.That(said, Is.EqualTo("no wall")); Assert.That(log, Is.EqualTo(new[] { "good" })); Assert.That(q.Count, Is.Zero);
    }
    [Test] public void A_step_may_cancel_itself_or_add_more()
    {
        var log = new List<string>(); var q = Q(4); JobTicket me = default; var j = J("j", 9, 1, log); j.OnStep = () => { q.Cancel(me); for (int i = 0; i < 20; i++) q.Add(J("k", 1, 1, log), i, 0); }; me = q.Add(j, 0, 0); q.Run(1000); Assert.That(log.Count(x => x == "j"), Is.EqualTo(1)); Assert.That(log.Count, Is.EqualTo(21));
    }
    [Test] public void A_slow_step_is_named() { var q = Q(); q.Add(J("fine", 3, 0.2), 0, 0); var s = J("slow", 1, 30); q.Add(s, 1, 0); q.Run(100); Assert.That(q.WorstJob, Is.SameAs(s)); Assert.That(q.WorstStep, Is.EqualTo(30).Within(0.01)); }
    [Test] public void Random_use_against_a_plain_list()
    {
        var d = new Dice(12); var q = Q(4); var live = new Dictionary<int, (JobTicket t, double x)>(); var done = new List<string>(); int n = 0;
        for (int i = 0; i < 4000; i++)
        {
            if (d.Chance(0.5)) { double x = d.Between(0, 5000); live[n] = (q.Add(J(n.ToString(), 1, 1, done), x, 0), x); n++; }
            else if (d.Chance(0.3) && live.Count > 0) { var k = live.Keys.ElementAt(d.Whole(0, live.Count)); Assert.That(q.Cancel(live[k].t)); live.Remove(k); }
            else if (live.Count > 0) { done.Clear(); q.Run(0); int k = int.Parse(done.Single()); Assert.That(live[k].x, Is.EqualTo(live.Values.Min(v => v.x))); live.Remove(k); }
            Assert.That(q.Count, Is.EqualTo(live.Count));
        }
    }
    sealed class Count : ISteps { public int Left; public bool Step() => --Left > 0; }
    [Test] public void Makes_no_garbage_once_grown()
    {
        var q = new FrameQueue(256); var jobs = Enumerable.Range(0, 200).Select(_ => new Count()).ToArray();
        for (int round = 0; round < 3; round++) Round(q, jobs);
        long before = GC.GetAllocatedBytesForCurrentThread(); for (int round = 0; round < 20; round++) Round(q, jobs); long after = GC.GetAllocatedBytesForCurrentThread(); Assert.That(after - before, Is.LessThan(200));
    }
    static void Round(FrameQueue q, Count[] jobs) { for (int i = 0; i < jobs.Length; i++) { jobs[i].Left = 5; q.Add(jobs[i], i * 37 % 500, i, (byte)(i % 3)); } while (q.Count > 0) { q.Around(q.Count * 9, 0); q.Run(0.05); } }
}

[TestFixture]
public class SkyTests
{
    [Test] public void The_sun_goes_where_it_goes_at_46_degrees()
    {
        SkyLight.SunAt(12, 172, 46, out float e, out float a); Assert.That(e, Is.EqualTo(67.4f).Within(0.3f)); Assert.That(a, Is.EqualTo(180f).Within(0.5f)); SkyLight.SunAt(12, 355, 46, out e, out _); Assert.That(e, Is.EqualTo(20.6f).Within(0.3f));
        SkyLight.SunAt(7, 80, 46, out _, out a); Assert.That(a, Is.InRange(90, 120), "the morning sun is in the east");
        double up = 0; for (double h = 0; h < 24; h += 0.01) { SkyLight.SunAt(h, 172, 46, out e, out _); if (e > 0) up += 0.01; } Assert.That(up, Is.EqualTo(15.6).Within(0.2), "same day length as the game's calendar");
    }
    [Test] public void Low_sun_is_golden_noon_is_white_and_it_never_jumps()
    {
        LightNow Low = default, noon = SkyLight.At(12, 172, 46, 0, 0.2f), prev = SkyLight.At(0, 172, 46, 0, 0.2f);
        for (double h = 0; h < 24; h += 1 / 60.0)
        {
            var l = SkyLight.At(h, 172, 46, 0, 0.2f); if (Low.Sun == 0 && l.Elevation > 5) Low = l;
            Assert.That(Math.Abs(l.Sun - prev.Sun), Is.LessThan(0.03f), "at " + h); Assert.That(Math.Abs(l.SkyHorizon.B - prev.SkyHorizon.B) + Math.Abs(l.SkyTop.B - prev.SkyTop.B), Is.LessThan(0.04f), "at " + h);
            foreach (var v in new[] { l.SunColour.R, l.SunColour.G, l.SunColour.B, l.SkyTop.B, l.SkyHorizon.R }) Assert.That(v, Is.InRange(0f, 1f)); prev = l;
        }
        TestContext.WriteLine($"5 degrees: {Low.SunColour.R:0.00} {Low.SunColour.G:0.00} {Low.SunColour.B:0.00} sun {Low.Sun:0.00}; noon {noon.SunColour.R:0.00} {noon.SunColour.G:0.00} {noon.SunColour.B:0.00} sun {noon.Sun:0.00}");
        Assert.That(Low.SunColour.R, Is.EqualTo(1f)); Assert.That(Low.SunColour.B, Is.InRange(0.25f, 0.65f)); Assert.That(Low.SunColour.G, Is.InRange(0.6f, 0.9f)); Assert.That(noon.SunColour.B, Is.GreaterThan(0.75f)); Assert.That(Low.Sun, Is.InRange(0.3f, 0.8f)); Assert.That(SkyLight.At(0, 172, 46, 0, 0).Sun, Is.Zero);
    }
    [Test] public void Mist_lies_in_the_valley_on_a_still_clear_morning_and_nowhere_else()
    {
        float m = SkyLight.ValleyMist(0.2f, 11, 0.85f, 0.5f, 0.1f, true); Assert.That(m, Is.GreaterThan(0.85f)); Assert.That(SkyLight.ValleyMist(0.2f, 11, 0.85f, 6f, 0.1f, true), Is.Zero, "wind"); Assert.That(SkyLight.ValleyMist(4f, 11, 0.85f, 0.5f, 0.1f, true), Is.Zero, "late morning"); Assert.That(SkyLight.ValleyMist(0.2f, 11, 0.85f, 0.5f, 1f, true), Is.LessThan(0.35f), "cloudy night");
        float floor = SkyLight.MistDensity(1, 60, m), hill = SkyLight.MistDensity(55, 60, m), plain = SkyLight.MistDensity(1, 4, m); Assert.That(floor, Is.GreaterThan(0.015f)); Assert.That(hill, Is.LessThan(floor * 0.1f), "you stand above a lake of it"); Assert.That(plain, Is.LessThan(floor * 0.35f));
    }
}
