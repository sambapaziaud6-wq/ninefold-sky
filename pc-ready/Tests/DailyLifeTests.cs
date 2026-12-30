using System;
using System.Collections.Generic;
using System.Linq;
using Ninefold.Rules.Folk;
using NUnit.Framework;

[TestFixture]
public class RoomTests
{
    static RoomSlot R(int id, int house, float area, bool two = false) => new RoomSlot { Id = id, House = house, Area = area, Double = two, Bed = true, Table = true, Storage = true };

    [Test] public void Nobody_shares_with_a_stranger_and_what_is_missing_is_named()
    {
        var people = new List<Sleeper> { new Sleeper { Id = 1, Household = 9, Spouse = 2, Age = 40, Status = Status.Common }, new Sleeper { Id = 2, Household = 9, Spouse = 1, Age = 38, Status = Status.Common },
            new Sleeper { Id = 3, Household = 9, Age = 14, Status = Status.Common }, new Sleeper { Id = 4, Household = 9, Parent = 2, Age = 1, Status = Status.Common }, new Sleeper { Id = 5, Household = 9, Age = 70, Status = Status.Common } };
        var rooms = new List<RoomSlot> { R(10, 1, 15, true), R(11, 1, 10), R(12, 2, 30) };
        var p = OwnRooms.Assign(people, rooms, new Dictionary<int, int> { [9] = 1 });
        Assert.That(p.RoomOf[1], Is.EqualTo(10)); Assert.That(p.RoomOf[2], Is.EqualTo(10)); Assert.That(p.RoomOf[4], Is.EqualTo(10), "the cradle stands with the mother");
        Assert.That(p.RoomOf[5], Is.EqualTo(11)); Assert.That(p.RoomOf.ContainsKey(3), Is.False); Assert.That(p.Missing.Single().For, Is.EqualTo(3)); Assert.That(p.Missing.Single().Area, Is.EqualTo(10f));
    }
    [Test] public void Nobody_moves_without_a_reason()
    {
        var d = new Dice(1); var people = new List<Sleeper>(); var rooms = new List<RoomSlot>(); var house = new Dictionary<int, int>();
        for (int h = 1; h <= 60; h++) { house[h] = h; for (int i = 0; i < 4; i++) { people.Add(new Sleeper { Id = h * 10 + i, Household = h, Age = 20 + i, Status = (Status)d.Whole(0, 5) }); rooms.Add(R(h * 10 + i, h, (float)d.Between(6, 30))); } }
        var first = OwnRooms.Assign(people, rooms, house); Assert.That(first.Missing, Is.Empty); Assert.That(first.RoomOf.Values.Distinct().Count(), Is.EqualTo(240));
        people.RemoveAt(5); var next = OwnRooms.Assign(people, rooms, house, first.RoomOf);
        foreach (var p in people) Assert.That(next.RoomOf[p.Id], Is.EqualTo(first.RoomOf[p.Id]));
    }
    [Test] public void Widths_catch_the_doors_of_the_screenshot()
    {
        Assert.That(Widths.Check(WayThrough.HouseDoor, 0.8f), Is.Not.Null); Assert.That(Widths.Check(WayThrough.HouseDoor, 1f), Is.Null); Assert.That(Widths.CheckStair(20, true, 1f), Is.Not.Null); Assert.That(Widths.CheckStair(12, true, 0.3f), Is.Null);
    }
}

[TestFixture]
public class DoorTests
{
    /// <summary>A crowd on both sides of one door, each walking through in about a second.</summary>
    static float Clear(float width, int each, out float longestWait, float walk = 1f)
    {
        var door = new DoorTurn(width, true, each * 2); var inside = new Dictionary<int, (bool, float)>(); var waiting = Enumerable.Range(1, each * 2).ToList(); float t = 0; longestWait = 0;
        for (; t < 600 && (waiting.Count > 0 || inside.Count > 0); t += 0.25f)
        {
            foreach (var id in inside.Keys.ToArray()) if (t - inside[id].Item2 >= walk) { door.Through(id); inside.Remove(id); }
            foreach (var id in waiting.ToArray())
            {
                if (door.Ask(id, id % 2 == 0, t).Say != DoorSay.Go) continue;
                waiting.Remove(id); inside[id] = (id % 2 == 0, t); longestWait = Math.Max(longestWait, t);
                if (width < 1.5f) Assert.That(inside.Values.Select(v => v.Item1).Distinct().Count(), Is.EqualTo(1), "never head to head in a narrow door");
                Assert.That(inside.Count, Is.LessThanOrEqualTo(Widths.Lanes(width)));
            }
        }
        return t;
    }
    [Test] public void Twelve_people_and_one_house_door_never_jam()
    {
        float t = Clear(1f, 6, out _); TestContext.WriteLine("house door, 12 people: " + t + " s"); Assert.That(t, Is.LessThan(20f));
        float s = Clear(2.4f, 20, out _); TestContext.WriteLine("public door, 40 people: " + s + " s"); Assert.That(s, Is.LessThan(25f));
    }
    [Test] public void Whoever_stops_in_the_way_loses_it()
    {
        var d = new DoorTurn(1f); Assert.That(d.Ask(1, true, 0).Say, Is.EqualTo(DoorSay.Go)); Assert.That(d.Ask(2, false, 1).Say, Is.EqualTo(DoorSay.Wait));
        d.Ask(2, false, 3); Assert.That(d.Ask(2, false, 5.1f).Say, Is.EqualTo(DoorSay.Go));
    }
    [Test] public void Someone_who_walks_off_does_not_hold_the_line()
    {
        var d = new DoorTurn(1f); d.Ask(1, true, 0); d.Ask(2, true, 0); d.Ask(3, true, 0); d.Through(1);
        Assert.That(d.Ask(3, true, 2).Say, Is.EqualTo(DoorSay.Wait)); Assert.That(d.Ask(3, true, 3.5f).Say, Is.EqualTo(DoorSay.Go));
    }
    [Test] public void Wolves_stay_outside() => Assert.That(new DoorTurn(1f).Ask(1, false, 0, false).Say, Is.EqualTo(DoorSay.NotAllowed));
}

[TestFixture]
public class DayTests
{
    [Test] public void Every_hour_of_every_day_is_filled_for_everyone()
    {
        var p = new DayPlan();
        for (int id = 1; id <= 400; id++) foreach (Trade t in Enum.GetValues(typeof(Trade)))
        {
            int day = id * 3; float age = t == Trade.Child ? 3 + id % 9 : 14 + id % 70, rise = 4.5f + id % 4, set = 16.5f + id % 5;
            p.Make(id, t, age, day, rise, set, id, day % 3 == 0);
            Assert.That(p.Count, Is.LessThanOrEqualTo(DayPlan.Max));
            for (int i = 1; i < p.Count; i++) Assert.That(p.Blocks[i].From, Is.EqualTo(p.Blocks[i - 1].To).Within(0.02f), $"{t} {id} block {i}: {string.Join(" ", p.Blocks.Take(p.Count).Select(b => $"{b.Doing} {b.From:0.0}-{b.To:0.0}"))}");
            Assert.That(p.Blocks[p.Count - 1].To - p.Blocks[0].From, Is.EqualTo(24f).Within(0.02f));
            float sleep = p.Blocks.Take(p.Count).Where(b => b.Doing == Doing.Sleep).Sum(b => b.To - b.From); Assert.That(sleep, Is.InRange(6.5f, 11f), t + " sleeps");
            Assert.That(p.Blocks.Take(p.Count).Count(b => b.Doing == Doing.Eat), Is.GreaterThanOrEqualTo(2), t + " eats");
        }
    }
    [Test] public void The_doors_never_fill_all_at_once()
    {
        // 200 villagers: how many leave home within the same five minutes?
        var trades = new[] { Trade.Farmer, Trade.Farmer, Trade.Farmer, Trade.Farmer, Trade.Baker, Trade.Merchant, Trade.Smith, Trade.Guard, Trade.Hunter, Trade.Miner, Trade.Weaver, Trade.Porter, Trade.Child, Trade.Child, Trade.TavernKeeper, Trade.Healer };
        var leave = new int[288]; var p = new DayPlan();
        for (int id = 1; id <= 200; id++) { p.Make(id, trades[id % trades.Length], id % trades.Length >= 12 && id % trades.Length <= 13 ? 9 : 30, 50, 6f, 19f, id); for (int i = 0; i < p.Count; i++) if (p.Blocks[i].Doing == Doing.Walk || i > 0 && p.Blocks[i - 1].Where <= Where.HomeTable && p.Blocks[i].Where > Where.HomeTable) leave[(int)(DayPlan.Clock(p.Blocks[i].From) * 12) % 288]++; }
        TestContext.WriteLine("busiest five minutes: " + leave.Max() + " of 200"); Assert.That(leave.Max(), Is.LessThan(20));
    }
    [Test] public void A_guard_stands_at_the_gate_at_every_hour()
    {
        var plans = Enumerable.Range(0, 8).Select(i => { var p = new DayPlan(); p.Make(100 + i, Trade.Guard, 30, 77, 6, 19, i); return p; }).ToArray();
        for (float h = 0.01f; h < 24; h += 0.1f) Assert.That(plans.Count(p => p.At(h).Doing == Doing.Work), Is.GreaterThanOrEqualTo(2), "at " + h);
    }
    [Test] public void Bakers_start_before_dawn_and_taverns_end_late()
    {
        var p = new DayPlan(); p.Make(5, Trade.Baker, 40, 1, 6, 19); Assert.That(p.At(5.5f).Doing, Is.EqualTo(Doing.Work)); Assert.That(p.At(22f).Doing, Is.EqualTo(Doing.Sleep));
        p.Make(6, Trade.TavernKeeper, 40, 1, 6, 19); Assert.That(p.At(22.5f).Doing, Is.EqualTo(Doing.Work)); Assert.That(p.At(5f).Doing, Is.EqualTo(Doing.Sleep));
    }
    [Test] public void Same_person_same_day_same_plan() { var a = new DayPlan(); var b = new DayPlan(); a.Make(9, Trade.Smith, 30, 4, 6, 19); b.Make(8, Trade.Child, 6, 4, 6, 19); b.Make(9, Trade.Smith, 30, 4, 6, 19); for (float h = 0; h < 24; h += 0.25f) Assert.That(b.At(h).Doing, Is.EqualTo(a.At(h).Doing)); }
}

[TestFixture]
public class NeedTests
{
    [Test] public void Three_meals_keep_a_worker_well_and_none_kills_in_about_three_weeks()
    {
        var n = BodyNeeds.Fresh; for (int d = 0; d < 100; d++) { n.Pass(8, true, false, 10, true); n.Eat(30); n.Drink(); n.Pass(5, false, true, 10, false); n.Eat(30); n.Drink(); n.Pass(5, false, true, 10, false); n.Eat(35); n.Drink(); n.Pass(6, false, false, 10, true); Assert.That(n.TooWeakToWork, Is.False, "day " + d + " " + n.Food + " " + n.Energy); }
        var s = BodyNeeds.Fresh; int days = 0; while (!s.Dies && days < 60) { s.Pass(24, false, false, 15, true); s.Drink(); days++; } Assert.That(days, Is.InRange(20, 25));
        var t = BodyNeeds.Fresh; days = 0; while (!t.Dies && days < 60) { t.Pass(24, false, false, 15, true); t.Eat(100); days++; } Assert.That(days, Is.InRange(3, 5));
    }
    [Test] public void Hunger_picks_the_right_door()
    {
        var n = BodyNeeds.Fresh; Assert.That(n.NextMeal(3, 9, 2, true, true, true, 1), Is.EqualTo(FoodFrom.None)); n.Food = 45; Assert.That(n.NextMeal(3, 9, 2, true, true, true, 1), Is.EqualTo(FoodFrom.Pantry));
        Assert.That(n.NextMeal(0, 0, 2, true, true, false, 0), Is.EqualTo(FoodFrom.None), "not desperate yet"); n.Food = 20; Assert.That(n.NextMeal(0, 0, 2, true, true, false, 0.9f), Is.EqualTo(FoodFrom.Beg)); Assert.That(n.NextMeal(0, 0, 2, true, true, false, 0.1f), Is.EqualTo(FoodFrom.Steal));
    }
    [Test] public void Every_trade_feeds_its_family()
    {
        foreach (Trade t in Enum.GetValues(typeof(Trade)))
        {
            if (t == Trade.None || t == Trade.Child) continue;
            var h = new Household { Coins = 30, PantryMeals = 6 }; int hungry = 0;
            // One earner at middling skill, six days in seven, with a spouse who earns half as much and two children.
            for (int d = 0; d < 730; d++) hungry += h.Day(d % 7 == 0 ? 0 : Household.Wage(t, 40) + Household.Wage(t, 20) / 2, 4, 1, 1, 0.1, d % 3 == 0);
            TestContext.WriteLine($"{t}: {h.Coins} coins after two years, {h.Status}, rent owed {h.RentOwed}"); Assert.That(hungry, Is.Zero, t.ToString()); Assert.That(h.Coins, Is.InRange(40, 9000)); Assert.That(h.RentOwed, Is.LessThan(30));
        }
    }
}

[TestFixture]
public class GenerationTests
{
    [TestCase(Kin.Human)] [TestCase(Kin.Elf)] [TestCase(Kin.Dwarf)] [TestCase(Kin.Beastkin)] [TestCase(Kin.Demon)]
    public void Sixty_years_and_the_village_still_stands(Kin kin)
    {
        var pops = new List<int>();
        for (int seed = 1; seed <= 3; seed++)
        {
            var g = Generations.Found(seed, 120, kin, 1); var news = new List<LifeNews>(); int births = 0, deaths = 0; var causes = new Dictionary<string, int>(); int low = 999, high = 0;
            for (int d = 0; d < 60 * 365; d++)
            {
                news.Clear(); g.Day(d, (float)(0.5 + 0.5 * Math.Cos(d * 2 * Math.PI / 365)), null, news);
                foreach (var n in news) { if (n.Event == LifeEvent.Born) births++; if (n.Event == LifeEvent.Died) { deaths++; causes[n.Cause] = causes.GetValueOrDefault(n.Cause) + 1; } }
                low = Math.Min(low, g.People.Count); high = Math.Max(high, g.People.Count);
                if (d % 365 != 0) continue;
                foreach (var p in g.People)
                {
                    if (p.Spouse != 0) { var s = g.Get(p.Spouse); Assert.That(s, Is.Not.Null, "married to nobody"); Assert.That(s.Spouse, Is.EqualTo(p.Id)); Assert.That(s.Female, Is.Not.EqualTo(p.Female)); }
                    if (p.Age < 12f) Assert.That(g.People.Any(q => q.Household == p.Household && q.Age >= 16f), "a child alone");
                    if (p.Age >= 13f) Assert.That(p.Trade, Is.GreaterThan(Trade.Child));
                    Assert.That(p.Age, Is.LessThan(Generations.LifeSpan(p.Kin) * 1.5f));
                }
            }
            pops.Add(g.People.Count); var trades = g.People.Where(p => p.Trade > Trade.Child).Select(p => p.Trade).Distinct().Count();
            TestContext.WriteLine($"{kin} seed {seed}: {g.People.Count} people ({low} to {high}), {births} births, {deaths} deaths ({string.Join(", ", causes.Select(c => c.Key + " " + c.Value))}), {trades} trades, oldest {g.People.Max(p => p.Age):0}, children {g.People.Count(p => p.Age < 14)}");
            Assert.That(low, Is.GreaterThan(80)); Assert.That(high, Is.LessThan(170)); Assert.That(trades, Is.GreaterThanOrEqualTo(13)); Assert.That(births, Is.GreaterThan(0));
        }
    }
    [Test] public void Nobody_marries_close_family_and_a_smith_has_an_heir()
    {
        var g = Generations.Found(8, 150, Kin.Human, 1); var news = new List<LifeNews>(); int heirs = 0;
        for (int d = 0; d < 40 * 365; d++) { news.Clear(); g.Day(d, 0.3f, null, news); foreach (var n in news) { if (n.Event == LifeEvent.TookOver) heirs++; if (n.Event == LifeEvent.Married) { var a = g.Get(n.Who); var b = g.Get(n.Other); Assert.That(a.Mother != 0 && a.Mother == b.Mother, Is.False); Assert.That(a.Mother == b.Id || b.Mother == a.Id, Is.False); } } }
        Assert.That(heirs, Is.GreaterThan(3));
    }
    [Test] public void A_whole_continent_day_is_cheap()
    {
        var all = Enumerable.Range(0, 100).Select(i => Generations.Found(i, 150, Kin.Human, 1)).ToArray(); var c = System.Diagnostics.Stopwatch.StartNew(); for (int d = 1; d <= 30; d++) foreach (var g in all) g.Day(d, 0.5f, null, null);
        double ms = c.Elapsed.TotalMilliseconds / 30; TestContext.WriteLine($"15,000 people: {ms:0.00} ms a game day"); Assert.That(ms, Is.LessThan(60));
    }
}
