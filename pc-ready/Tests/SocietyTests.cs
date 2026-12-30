using System;
using System.Collections.Generic;
using System.Linq;
using Ninefold.Rules.Folk;
using NUnit.Framework;

[TestFixture]
public class GateTests
{
    static Gate G(string town, int protector = 5) => GateLaw.For(PlacesBook.Town(town), protector, 10, 50f);
    static Visitor V(Kin k = Kin.Human) => new Visitor { Kin = k, Realm = 1, Coins = 100 };

    [Test] public void The_book_holds_the_whole_first_continent()
    {
        Assert.That(PlacesBook.Towns.Length, Is.EqualTo(58)); Assert.That(PlacesBook.Wilds.Length, Is.EqualTo(20)); Assert.That(PlacesBook.Sects.Length, Is.EqualTo(19));
        Assert.That(PlacesBook.Towns.Select(t => t.Name).Distinct().Count(), Is.EqualTo(58));
        Assert.That(PlacesBook.Town("Varenhold").DangerAtNight, Is.EqualTo(2)); Assert.That(PlacesBook.Town("Pearlhaven").DangerAtNight, Is.EqualTo(3));
        Assert.That(PlacesBook.Town("Pepperfield").Danger, Is.EqualTo(0)); Assert.That(PlacesBook.Town("Pepperfield").DangerForStrangers, Is.GreaterThanOrEqualTo(4));
    }
    [Test] public void Danger_does_not_follow_size()
    {
        Assert.That(PlacesBook.Towns.Any(t => t.Size <= TownSize.Village && t.Danger >= 3)); Assert.That(PlacesBook.Towns.Any(t => t.Size >= TownSize.City && t.Danger == 0));
        Assert.That(PlacesBook.Towns.Any(t => t.Size <= TownSize.Village && t.Danger == 0)); Assert.That(PlacesBook.Towns.Any(t => t.Size >= TownSize.City && t.Danger >= 2));
    }
    [Test] public void Silverbough_wants_an_elf_friend_and_daylight_whoever_you_are()
    {
        var v = V(); v.LocalFriend = true;
        Assert.That(GateLaw.Ask(v, G("Silverbough"), 11).Outcome, Is.EqualTo(GateOutcome.Enter));
        Assert.That(GateLaw.Ask(v, G("Silverbough"), 23).Outcome, Is.EqualTo(GateOutcome.Refused));
        var strong = V(); strong.Realm = 9;
        Assert.That(GateLaw.Ask(strong, G("Silverbough"), 11).Outcome, Is.EqualTo(GateOutcome.Refused));
    }
    [Test] public void A_Varendell_city_plays_three_different_scenes()
    {
        var token = V(); token.Tokens = Token.HomeTown; var none = V(); var fake = V(); fake.Tokens = Token.Sect; fake.TokenIsFake = true; fake.ForgerySkill = 10;
        Assert.That(GateLaw.Ask(token, G("Highmarket"), 11).Outcome, Is.EqualTo(GateOutcome.Enter));
        Assert.That(GateLaw.Ask(none, G("Highmarket"), 11).Outcome, Is.EqualTo(GateOutcome.Register));
        var c = GateLaw.Ask(fake, G("Highmarket"), 11); Assert.That(c.Outcome, Is.EqualTo(GateOutcome.Caught)); Assert.That(c.Fine, Is.GreaterThan(0));
    }
    [Test] public void A_port_charges_the_weak_more_for_goods_and_the_strong_nothing_unless_they_hide()
    {
        var weak = V(); var trader = V(); trader.GoodsValue = 400; var strong = V(); strong.Realm = 5; var hidden = strong; hidden.HidesStrength = true; var poor = V(); poor.Coins = 0;
        int a = GateLaw.Ask(weak, G("Pearlhaven"), 11).Coins, b = GateLaw.Ask(trader, G("Pearlhaven"), 11).Coins;
        Assert.That(a, Is.EqualTo(10)); Assert.That(b, Is.EqualTo(30));
        var s = GateLaw.Ask(strong, G("Pearlhaven"), 11); Assert.That(s.Outcome, Is.EqualTo(GateOutcome.Greeted)); Assert.That(s.Coins, Is.Zero); Assert.That(s.MayBeOfferedProtector);
        Assert.That(GateLaw.Ask(hidden, G("Pearlhaven"), 11).Outcome, Is.EqualTo(GateOutcome.Pay));
        Assert.That(GateLaw.Ask(poor, G("Pearlhaven"), 11).Outcome, Is.EqualTo(GateOutcome.Refused));
    }
    [Test] public void Strong_and_wanted_rings_the_bell()
    {
        var v = V(); v.Realm = 9; v.WantedHere = true; var r = GateLaw.Ask(v, G("Pearlhaven"), 11);
        Assert.That(r.Outcome, Is.EqualTo(GateOutcome.Alarm)); Assert.That(r.Says, Does.Contain("bell"));
    }
    [Test] public void A_village_asks_questions_only_after_a_raid()
    {
        var g = G("Willowmere", 2); Assert.That(GateLaw.Ask(V(), g, 11).Outcome, Is.EqualTo(GateOutcome.Enter));
        g.DaysSinceAttack = 2; Assert.That(GateLaw.Ask(V(), g, 11).Outcome, Is.EqualTo(GateOutcome.Questioned));
        g.DaysSinceAttack = 8; Assert.That(GateLaw.Ask(V(), g, 23).Outcome, Is.EqualTo(GateOutcome.Enter));
    }
    [Test] public void Demon_land_takes_a_friend_a_pass_or_a_good_disguise()
    {
        Assert.That(GateLaw.Ask(V(), G("Cinderhold"), 11).Outcome, Is.EqualTo(GateOutcome.Alarm));
        var f = V(); f.LocalFriend = true; Assert.That(GateLaw.Ask(f, G("Cinderhold"), 11).Outcome, Is.EqualTo(GateOutcome.Enter));
        var d = V(); d.DisguiseSkill = 60; Assert.That(GateLaw.Ask(d, G("Pepperfield"), 11).Outcome, Is.EqualTo(GateOutcome.Enter));
        Assert.That(GateLaw.Ask(d, G("Cinderhold"), 11).Outcome, Is.EqualTo(GateOutcome.Alarm), "stricter guards in the capital");
        Assert.That(GateLaw.Ask(V(), G("Steamvale"), 11).Outcome, Is.EqualTo(GateOutcome.Enter), "the one town that welcomes quiet visitors");
        Assert.That(GateLaw.Ask(V(Kin.Demon), G("Cinderhold"), 3).Outcome, Is.EqualTo(GateOutcome.Enter));
    }
    [Test] public void Lands_keep_their_own_customs()
    {
        Assert.That(GateLaw.Ask(V(), G("Accord"), 2).Outcome, Is.EqualTo(GateOutcome.Enter));
        Assert.That(GateLaw.Ask(V(), G("Halvern Keep"), 11).Outcome, Is.EqualTo(GateOutcome.WallNight));
        Assert.That(GateLaw.Ask(V(), G("Goldscale"), 11).Outcome, Is.EqualTo(GateOutcome.Duel));
        Assert.That(GateLaw.DuelLetsIn(false, 1, false, false)); Assert.That(GateLaw.DuelLetsIn(false, 0, false, false), Is.False); Assert.That(GateLaw.DuelLetsIn(true, 0, false, true), Is.False);
        var wanted = V(); wanted.WantedHere = true; Assert.That(GateLaw.Ask(wanted, G("Sinkwater"), 11).Outcome, Is.EqualTo(GateOutcome.Enter), "nobody asks your name there");
    }
    [Test] public void Everybody_gets_home()
    {
        foreach (var t in PlacesBook.Towns) for (int h = 0; h < 24; h++) { var v = V(GateLaw.PeopleOf(t.Land)); v.LivesHere = true; v.Coins = 0; Assert.That(GateLaw.Ask(v, G(t.Name), h).Outcome, Is.EqualTo(GateOutcome.Enter), t.Name + " at " + h); }
    }
}

[TestFixture]
public class SectTests
{
    static Applicant A(Talent t, params Way[] w) => new Applicant { Id = 7, Kin = Kin.Human, Talent = t, Leanings = w, Realm = 1, Age = 15, Character = 0.7f };
    static int OpenDay(SectBook s) { for (int d = 0; d < 400; d++) if (s.OpenOn(d)) return d; return -1; }

    [Test] public void Every_sect_of_the_book_has_rules_and_every_quarrel_is_real()
    {
        Assert.That(SectBook.All.Select(s => s.Name), Is.EquivalentTo(PlacesBook.Sects.Select(s => s.Name)));
        foreach (var s in SectBook.All) foreach (var q in s.Quarrels) Assert.That(SectBook.Find(q), Is.Not.Null, s.Name + " against " + q);
    }
    [Test] public void Great_sects_choose_you_local_ones_take_you_any_day()
    {
        Assert.That(SectJoin.Try(SectBook.Find("Azure Pine Sect"), A(Talent.Top, Way.Sword), 3, 1f).Verdict, Is.EqualTo(Verdict.NeedsInvitation));
        var i = A(Talent.Top, Way.Sword); i.Invited = true; Assert.That(SectJoin.Try(SectBook.Find("Azure Pine Sect"), i, 3, 0.8f).Accepted);
        for (int d = 0; d < 30; d++) Assert.That(SectJoin.Try(SectBook.Find("Willow Fist School"), A(Talent.Weak), d, 0.5f).Accepted);
    }
    [Test] public void A_peak_genius_of_the_right_way_is_taken_on_any_day()
    {
        var s = SectBook.Find("Winterglass Palace"); int closed = OpenDay(s) + 10; Assert.That(s.OpenOn(closed), Is.False);
        Assert.That(SectJoin.Try(s, A(Talent.Peak, Way.Ice), closed, 0f).Starts, Is.EqualTo(SectRank.Inner));
        Assert.That(SectJoin.Try(s, A(Talent.Peak, Way.Fire), OpenDay(s), 1f).Verdict, Is.EqualTo(Verdict.WrongWay));
        Assert.That(SectJoin.Try(s, A(Talent.Top, Way.Ice), closed, 1f).Verdict, Is.EqualTo(Verdict.NoOpenTrial));
    }
    [Test] public void A_no_always_says_why_and_what_next()
    {
        var d = new Dice(5);
        for (int i = 0; i < 5000; i++)
        {
            var s = SectBook.All[d.Whole(0, 19)];
            var a = A((Talent)d.Whole(1, 6), (Way)d.Whole(1, 19)); a.Kin = (Kin)d.Whole(0, 5); a.Character = (float)d.Next(); a.Name = d.Whole(-100, 100); a.Invited = d.Chance(0.3);
            var r = SectJoin.Try(s, a, d.Whole(0, 1000), (float)d.Next());
            Assert.That(r.Why, Is.Not.Empty); if (!r.Accepted) { Assert.That(r.WhatNow.Length, Is.GreaterThan(1)); Assert.That(r.Starts, Is.EqualTo(SectRank.None)); }
        }
    }
    [Test] public void Three_years_without_a_breakthrough_costs_the_place_but_never_without_a_warning()
    {
        var m = new Membership(); m.Join("Willow Fist School", SectRank.Outer, 100); int warned = -1, out_ = -1;
        for (int d = 101; d < 2000 && out_ < 0; d++) { var e = m.Day(d); if (e == SectEvent.LastWarning) warned = d; if (e == SectEvent.Expelled) out_ = d; }
        Assert.That(warned, Is.InRange(1000, 1020)); Assert.That(out_ - 100, Is.InRange(1095, 1100));
        m.Join("Willow Fist School", SectRank.Outer, 0); m.BrokeThrough(1000); for (int d = 1; d < 1800; d++) Assert.That(m.Day(Math.Max(1000, d)), Is.EqualTo(SectEvent.None));
    }
    [Test] public void Ranks_need_a_realm_merit_and_a_seat()
    {
        var m = new Membership(); m.Join("Azure Pine Sect", SectRank.Outer, 0);
        Assert.That(m.AskPromotion(2, 0, 100), Is.EqualTo(SectEvent.CannotYet)); m.Earn(100); Assert.That(m.Spend(90)); Assert.That(m.Spend(90), Is.False);
        Assert.That(m.AskPromotion(2, 0, 100), Is.EqualTo(SectEvent.Promoted), "spending merit does not undo it"); m.Earn(600);
        Assert.That(m.AskPromotion(3, 25, 100), Is.EqualTo(SectEvent.CannotYet)); Assert.That(m.Missing(SectRank.Inner, 3, 25, 100), Does.Contain("seat")); Assert.That(m.AskPromotion(3, 24, 100), Is.EqualTo(SectEvent.Promoted));
    }
    [Test] public void A_wanderer_finds_a_place_or_an_ending()
    {
        int joined = 0, home = 0, dark = 0, alone = 0;
        for (int id = 1; id <= 3000; id++)
        {
            var d = new Dice(id, 9); var a = A(Birth.NewcomerTalent(d.Next()), (Way)d.Whole(1, 13)); a.Id = id; a.Character = (float)d.Next();
            var will = d.Chance(0.6) ? FightingWill.Moderate : FightingWill.High; int noes = 0; string end = null;
            var order = SectBook.All.Where(s => s.Tier != SectTier.Hidden && s.TrialEvery >= 0).OrderBy(s => Dice.Fixed(id, Dice.Name(s.Name))).ToArray();
            foreach (var s in order) { int day = s.TrialEvery == 0 ? 0 : OpenDay(s); if (SectJoin.Try(s, a, day, SectJoin.NpcPractice(a, day)).Accepted) { end = "in"; break; } var n = SectJoin.AfterRejection(a, ++noes, will); if (n != "tries another sect") { end = n; break; } }
            if (end == "in") joined++; else if (end == "goes home") home++; else if (end == "dark sect") dark++; else alone++;
        }
        TestContext.WriteLine($"joined {joined}, home {home}, dark {dark}, alone {alone}");
        Assert.That(joined, Is.GreaterThan(600)); Assert.That(home, Is.GreaterThan(100)); Assert.That(dark, Is.GreaterThan(100)); Assert.That(alone, Is.GreaterThan(50));
    }
    [Test] public void Roots_and_wills_come_out_as_ordered()
    {
        int n = 3000000, any = 0, strong = 0; var will = new int[5]; var d = new Dice(3);
        for (int i = 0; i < n; i++) { var t = Birth.Root(d.Next()); if (t != Talent.None) any++; if (t >= Talent.Top) strong++; will[(int)Birth.Will(d.Next())]++; }
        Assert.That(any / (double)n, Is.EqualTo(0.001).Within(0.0001)); Assert.That(strong / (double)n, Is.EqualTo(9.1e-6).Within(6e-6));
        Assert.That(will[0] / (double)n, Is.InRange(0.60, 0.70)); Assert.That(will[1] / (double)n, Is.InRange(0.2, 0.3)); Assert.That(will[2] / (double)n, Is.InRange(0.05, 0.1)); Assert.That(will[3] / (double)n, Is.InRange(0.01, 0.03)); Assert.That(will[4] / (double)n, Is.InRange(0.001, 0.005));
    }
}

[TestFixture]
public class WorldTests
{
    [Test] public void Twenty_years_pass_and_the_continent_is_alive()
    {
        var clock = System.Diagnostics.Stopwatch.StartNew();
        foreach (int seed in new[] { 1, 2, 3, 4, 5, 6 })
        {
            var w = new MovingWorld(seed); var news = new List<WorldNews>(); for (int d = 0; d < 7300; d++) w.Day(news);
            var acts = news.GroupBy(n => n.Act).ToDictionary(g => g.Key, g => g.Count());
            TestContext.WriteLine(seed + ": " + string.Join(", ", acts.Select(a => a.Key + " " + a.Value)) + " danger " + w.Towns.Average(t => t.Danger).ToString("0.00") + " host " + w.HostFrom);
            TestContext.WriteLine("   weakest now: " + string.Join(", ", w.Powers.OrderBy(p => p.Strength / p.Full).Take(6).Select(p => $"{p.Name} {p.Strength / p.Full:0.00}")) + "; realms " + string.Join(" ", w.Powers.Where(p => p.Kind == PowerKind.Realm).Select(p => $"{p.Strength / p.Full:0.00}")));
            foreach (var t in w.Towns) { Assert.That(t.Danger, Is.InRange(0f, 5f)); Assert.That(float.IsNaN(t.Wealth), Is.False); }
            Assert.That(acts.Count, Is.GreaterThanOrEqualTo(10)); Assert.That(acts.GetValueOrDefault(WorldAct.DemonHost), Is.EqualTo(1));
            Assert.That(w.Powers.Count(p => !p.Broken), Is.GreaterThan(w.Powers.Count * 0.6), "no slow death of everyone");
            Assert.That(news.Count / 7300.0, Is.InRange(0.3, 3.0));
            Assert.That(news.All(n => MovingWorld.Say(n).EndsWith(".") && !MovingWorld.Say(n).Contains("  ")));
            Assert.That(w.Town("Willowmere").Danger, Is.LessThan(w.Town("Frostgate").Danger));
        }
        Assert.That(clock.ElapsedMilliseconds, Is.LessThan(8000));
    }
    [Test] public void Nobody_is_doomed_from_the_start()
    {
        // Over 20 histories: how often is each power broken? A kingdom that falls every time would be a script, not a world.
        var down = new Dictionary<string, int>(); int looks = 0;
        for (int seed = 100; seed < 120; seed++) { var w = new MovingWorld(seed); for (int d = 0; d < 3650; d++) { w.Day(null); if (d % 100 == 99) { looks++; foreach (var p in w.Powers) if (p.Broken) down[p.Name] = down.GetValueOrDefault(p.Name) + 1; } } }
        TestContext.WriteLine(string.Join(", ", down.OrderByDescending(k => k.Value).Select(k => $"{k.Key} {100.0 * k.Value / looks:0}%")));
        foreach (var p in new MovingWorld(1).Powers) { double share = down.GetValueOrDefault(p.Name) / (double)looks; Assert.That(share, Is.LessThan(p.Kind == PowerKind.Realm ? 0.10 : 0.45), p.Name); }
    }
    [Test] public void Breaking_the_Three_Coins_makes_Blackharrow_safer_within_weeks()
    {
        var w = new MovingWorld(4); var calm = new MovingWorld(4); for (int d = 0; d < 100; d++) { w.Day(null); calm.Day(null); }
        var news = new List<WorldNews>(); for (int i = 0; i < 3; i++) w.PlayerSides("Azure Pine Sect", "Three Coins Sect", 0.8f, news);
        Assert.That(w.Find("Three Coins Sect").Ended); Assert.That(news.Any(n => n.Act == WorldAct.Broken));
        for (int d = 0; d < 42; d++) { w.Day(null); calm.Day(null); }
        foreach (var t in new[] { "Blackharrow", "Lowmeadow", "Stonebridge" }) Assert.That(w.Town(t).Danger, Is.LessThan(calm.Town(t).Danger - 0.4f), t);
    }
    [Test] public void Same_seed_same_history_and_a_save_goes_on_as_if_nothing_happened()
    {
        var a = new MovingWorld(9); var b = new MovingWorld(9); var na = new List<WorldNews>(); var nb = new List<WorldNews>();
        for (int d = 0; d < 500; d++) { a.Day(na); b.Day(nb); }
        var c = new MovingWorld(1234); c.Load(Copy(b.Save()));
        for (int d = 0; d < 500; d++) { a.Day(na); c.Day(nb); }
        Assert.That(nb.Select(n => n.Day + MovingWorld.Say(n)), Is.EqualTo(na.Select(n => n.Day + MovingWorld.Say(n))));
    }
    static MovingWorld.Saved Copy(MovingWorld.Saved s)
    {
        var o = new System.Text.Json.JsonSerializerOptions { IncludeFields = true, IgnoreReadOnlyProperties = true };
        return System.Text.Json.JsonSerializer.Deserialize<MovingWorld.Saved>(System.Text.Json.JsonSerializer.Serialize(s, o), o);
    }
    [Test] public void The_demons_wait_until_there_was_time_to_grow_and_can_be_held_back()
    {
        for (int s = 0; s < 50; s++) { var w = new MovingWorld(s); Assert.That(w.SignsFrom, Is.GreaterThanOrEqualTo(3 * 365)); Assert.That(w.HostFrom, Is.InRange(10 * 365, 14 * 365)); int h = w.HostFrom; w.PlayerHoldsBackDemons(1f); Assert.That(w.HostFrom, Is.GreaterThan(h)); }
    }
}

[TestFixture]
public class HiddenArtTests
{
    [Test] public void Fewer_arts_at_every_step_up() { for (int b = 2; b <= 6; b++) Assert.That(HiddenArts.ArtsInBand[b], Is.LessThan(HiddenArts.ArtsInBand[b - 1])); Assert.That(HiddenArts.ArtsInBand.Sum(), Is.EqualTo(134)); }
    [Test] public void Places_hold_what_the_table_says_and_the_greatest_have_one_source()
    {
        var counts = new int[7]; int n = 40000; for (int i = 0; i < n; i++) { var h = i % 400 == 0 ? _h = new HiddenArts(i) : _h; int a = h.Look(HidingPlace.Inheritance, i); counts[a == 0 ? 0 : HiddenArts.BandOf(a)]++; }
        Assert.That(counts[0] / (double)n, Is.EqualTo(0.10).Within(0.01)); Assert.That(counts[4] / (double)n, Is.EqualTo(0.45).Within(0.01)); Assert.That(counts[6] / (double)n, Is.EqualTo(0.05).Within(0.005));
        for (int age = 0; age < 100; age++) { var h = new HiddenArts(age); for (int i = 0; i < 6; i++) { int id = HiddenArts.Id(6, i); Assert.That(h.CopiesLeft(id), Is.EqualTo(1)); Assert.That(h.Take(id)); Assert.That(h.Take(id), Is.False); } for (int p = 0; p < 200; p++) Assert.That(HiddenArts.BandOf(h.Look(HidingPlace.Inheritance, p)), Is.Not.EqualTo(6)); }
    }
    HiddenArts _h;
    [Test] public void Taken_arts_survive_a_save() { var h = new HiddenArts(3); h.Take(HiddenArts.Id(5, 2)); h.Take(HiddenArts.Id(6, 0)); var g = new HiddenArts(3); g.SetTaken(h.Taken()); Assert.That(g.CopiesLeft(HiddenArts.Id(6, 0)), Is.Zero); Assert.That(g.CopiesLeft(HiddenArts.Id(5, 2)), Is.EqualTo(h.CopiesLeft(HiddenArts.Id(5, 2)))); }
    [Test] public void A_great_art_is_a_little_better_at_first_and_much_better_later()
    {
        double early = HiddenArts.Power(9, 2, 6) / HiddenArts.Power(9, 2, 1), late = HiddenArts.Power(9, 9, 6) / HiddenArts.Power(9, 9, 1);
        Assert.That(early, Is.InRange(1.0, 1.1501)); Assert.That(late, Is.GreaterThan(1.8)); Assert.That(HiddenArts.Power(3, 1, 1), Is.Zero, "no Qi, no art");
    }
    [Test] public void Limitless_manuals_are_as_rare_as_agreed_and_every_life_can_go_on_without()
    {
        int ten = 0, sixty = 0; for (int i = 0; i < 20000; i++) { int l = Methods.LimitlessAt(i); if (l > 0 && l < 10) ten++; if (l > 0) { sixty++; Assert.That(l, Is.InRange(1, 60)); } }
        Assert.That(ten / 200.0, Is.EqualTo(2).Within(0.5)); Assert.That(sixty / 200.0, Is.EqualTo(30).Within(1.5));
        Assert.That(Methods.Growth(MethodKind.Common, 2, 25, 100, true, 0.5), Is.GreaterThan(0)); Assert.That(Methods.Growth(MethodKind.Common, 2, 25, 100, false, 1), Is.Zero);
    }
}

[TestFixture]
public class FolkCheckTests
{
    [Test] public void The_check_that_runs_in_the_game_passes_here_too()
    {
        var bad = new List<string>(); FolkCheck.Run((ok, s) => { TestContext.WriteLine((ok ? "PASS " : "FAIL ") + s); if (!ok) bad.Add(s); }, TestContext.WriteLine);
        Assert.That(bad, Is.Empty); Assert.That(FolkCheck.Fingerprint(), Is.EqualTo(FolkCheck.Expected), "a rule changed: put the new number in FolkCheck.Expected");
    }
}
