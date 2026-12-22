using System;
using System.Linq;
using Ninefold.Rules;
using NUnit.Framework;

public class InputGateTests
{
    [Test]
    public void Closing_the_map_twenty_times_always_gives_movement_back()
    {
        var gate = new InputGate();
        for (int i = 0; i < 20; i++)
        {
            var map = gate.Push("map");
            Assert.That(gate.PlayerHasControl, Is.False);
            map.Dispose();
            map.Dispose(); // Esc and OnDisable both close it
            Assert.That(gate.PlayerHasControl, Is.True);
        }
    }

    [Test]
    public void Closing_twice_does_not_release_another_panel()
    {
        var gate = new InputGate();
        var bag = gate.Push("bag");
        var map = gate.Push("map");
        map.Dispose();
        map.Dispose();
        Assert.That(gate.Top, Is.EqualTo("bag"));
        bag.Dispose();
        Assert.That(gate.PlayerHasControl, Is.True);
    }
}

public class EnergyTests
{
    private static readonly BodyState Healthy = new BodyState { Health = 1, Food = 1, Rest = Rest.Standing };

    private static float SecondsToFull(EnergyPool pool, BodyState body)
    {
        float t = 0;
        while (pool.Current < pool.Max && t < 200) { pool.Tick(0.02f, body); t += 0.02f; }
        return t;
    }

    private static EnergyPool Empty(int level = 1)
    {
        var pool = new EnergyPool(level);
        while (pool.Drain(2, 0.02f, Healthy)) { }
        return pool;
    }

    [Test]
    public void Standing_and_basic_punches_cost_nothing()
    {
        var pool = new EnergyPool(1);
        for (int i = 0; i < 100; i++) Assert.That(pool.TrySpend(0, Healthy), Is.True);
        for (int i = 0; i < 3000; i++) pool.Tick(0.02f, Healthy);
        Assert.That(pool.Current, Is.EqualTo(pool.Max));
    }

    [Test]
    public void Sprint_lasts_about_fifty_seconds_then_refills_in_about_five()
    {
        var pool = new EnergyPool(1);
        float t = 0;
        while (pool.Drain(2, 0.02f, Healthy)) t += 0.02f;
        Assert.That(t, Is.EqualTo(52).Within(1));
        Assert.That(SecondsToFull(pool, Healthy), Is.EqualTo(4.8).Within(0.1)); // 0.8 s pause + 4 s
    }

    [Test]
    public void Low_health_recovers_slower_but_always_recovers()
    {
        var hurt = new BodyState { Health = 0.3f, Food = 1, Rest = Rest.Standing };
        var dying = new BodyState { Health = 0, Food = 0, Rest = Rest.Standing };
        Assert.That(SecondsToFull(Empty(), hurt), Is.EqualTo(8.1).Within(0.3));
        Assert.That(SecondsToFull(Empty(), dying), Is.InRange(25f, 35f));
    }

    [Test]
    public void Empty_bar_blocks_effort_until_a_fifth_is_back()
    {
        var pool = Empty();
        Assert.That(pool.Winded, Is.True);
        Assert.That(pool.TrySpend(1, Healthy), Is.False);
        Assert.That(pool.CanStartClimb, Is.False);
        while (pool.Winded) pool.Tick(0.02f, Healthy);
        Assert.That(pool.Current / pool.Max, Is.EqualTo(0.2f).Within(0.01f));
        Assert.That(pool.CanStartClimb, Is.True);
    }

    [Test]
    public void An_art_that_cannot_be_paid_takes_nothing()
    {
        var pool = new EnergyPool(1);
        Assert.That(pool.TrySpend(60, Healthy, true), Is.True);
        float left = pool.Current;
        Assert.That(pool.TrySpend(60, Healthy, true), Is.False);
        Assert.That(pool.Current, Is.EqualTo(left));
    }

    [Test]
    public void Frame_rate_does_not_change_recovery()
    {
        EnergyPool fast = Empty(), slow = Empty();
        for (int i = 0; i < 200; i++) fast.Tick(0.01f, Healthy);
        for (int i = 0; i < 4; i++) slow.Tick(0.5f, Healthy);
        Assert.That(slow.Current, Is.EqualTo(fast.Current).Within(0.1f));
    }
}

public class ExperienceTests
{
    [TestCase(3, 3, 312)]
    [TestCase(2, 30, 0)]
    public void Kill_pays_by_level_gap(int foe, int me, int xp) => Assert.That(Experience.ForKill(foe, me), Is.EqualTo(xp));

    [Test]
    public void Tiger_seven_levels_up_pays_double() =>
        Assert.That(Experience.ForKill(15, 8), Is.EqualTo(2 * 3 * Experience.Base(15)).Within(1));

    [TestCase(1, 5)]
    [TestCase(10, 10)]
    [TestCase(50, 16)]
    public void Equal_kills_per_level_before_the_triple_rate(int level, int kills) =>
        Assert.That(Experience.ToNext(level) / Experience.Base(level), Is.EqualTo(kills).Within(1));

    [Test]
    public void Tripled_rate_really_triples() =>
        Assert.That(Experience.ForKill(10, 10), Is.EqualTo(3 * Experience.ForKill(10, 10, globalRate: 1)).Within(2));
}

public class PerceptionTests
{
    private static Being Of(int level, float? soul = null, int realm = 3) =>
        new Being { Level = level, Realm = realm, Soul = soul ?? 10 * level };

    [Test]
    public void Weaker_wolf_shows_its_level()
    {
        var wolf = Of(12); wolf.IsBeast = true;
        var r = Perception.Read(Of(20), wolf);
        Assert.That(r.Level, Is.EqualTo(12));
        Assert.That(r.Colour, Is.EqualTo(BarColour.PaleBlue));
    }

    [Test]
    public void Equal_villager_shows_level_unless_the_soul_blocks()
    {
        Assert.That(Perception.Read(Of(20), Of(20)).Level, Is.EqualTo(20));
        var blocked = Perception.Read(Of(20), Of(20, 400));
        Assert.That(blocked.Level, Is.Null);
        Assert.That(blocked.Colour, Is.EqualTo(BarColour.WhiteGreen));
    }

    [TestCase(21, BarColour.Amber)]
    [TestCase(26, BarColour.Orange)]
    [TestCase(35, BarColour.Red)]
    [TestCase(45, BarColour.DarkRed)]
    public void Stronger_shows_only_a_colour(int level, BarColour colour)
    {
        var r = Perception.Read(Of(20), Of(level));
        Assert.That(r.Kind, Is.EqualTo(Reading.ColourOnly));
        Assert.That(r.Level, Is.Null);
        Assert.That(r.Colour, Is.EqualTo(colour));
    }

    [Test]
    public void Another_realm_is_never_milder_than_a_step_per_realm() =>
        Assert.That(Perception.Colour(20, 3, 22, 5), Is.EqualTo(BarColour.Orange));

    [Test]
    public void Hidden_elder_looks_weak_until_aura_is_released()
    {
        var elder = Of(60, realm: 7);
        elder.IsConcealing = true; elder.ShownLevel = 0; elder.ShownRealm = 0;
        var r = Perception.Read(Of(20), elder);
        Assert.That(r.Kind, Is.EqualTo(Reading.False));
        Assert.That(r.Colour, Is.EqualTo(BarColour.Grey));
        elder.AuraReleased = true;
        Assert.That(Perception.Read(Of(20), elder).Colour, Is.EqualTo(BarColour.DarkRed));
    }

    [Test]
    public void Soul_cultivator_reads_a_stronger_brute() =>
        Assert.That(Perception.Read(Of(45, 900, 6), Of(50, 500, 6), true).Level, Is.EqualTo(50));
}

public class CompassTests
{
    [TestCase(-1, 1, "NW 315°")]
    [TestCase(0, 1, "N 0°")]
    [TestCase(1, 0, "E 90°")]
    public void Label(float east, float north, string text) =>
        Assert.That(Compass.Label(Compass.Heading(east, north)), Is.EqualTo(text));

    [Test]
    public void Almost_full_turn_reads_as_north() => Assert.That(Compass.Label(359.7f), Is.EqualTo("N 0°"));

    [Test]
    public void The_way_you_face_is_at_the_top()
    {
        Assert.That(Compass.RingAngle(90, 90), Is.EqualTo(0));
        Assert.That(Compass.RingAngle(0, 90), Is.EqualTo(270)); // facing east, north is on the left
    }

    [Test]
    public void Npc_directions()
    {
        Assert.That(Compass.Describe(-530, 530), Is.EqualTo("north-west, about 1,000 paces"));
        Assert.That(Compass.Describe(0, -5200), Is.EqualTo("south, about 5 kilometres"));
        Assert.That(Compass.Describe(3, 3), Is.EqualTo("right here"));
    }
}

public class FarewellTests
{
    [TestCase("bye")]
    [TestCase("Okay, bye.")]
    [TestCase("Bye, Marta!")]
    [TestCase("Thanks for the help. See you later!")]
    [TestCase("I have to go now")]
    [TestCase("I've got to go")]
    [TestCase("I gotta go bro")]
    [TestCase("Alright then, goodbye my friend")]
    [TestCase("That's all, thank you")]
    [TestCase("Au revoir")]
    [TestCase("À bientôt !")]
    [TestCase("I'm leaving, bye bye")]
    [TestCase("bye, thanks")]
    public void Ends_the_talk(string said) => Assert.That(Farewell.EndsTalk(said), Is.True);

    [TestCase("Say goodbye to your brother for me")]
    [TestCase("I'm going to the shrine, where is it?")]
    [TestCase("I'm going to fight the tiger")]
    [TestCase("Bye, wait, one more question")]
    [TestCase("Tell me about it later than that")]
    [TestCase("Bye, wait")]
    [TestCase("Salut!")]
    [TestCase("Okay, thanks")]
    [TestCase("Do I have to go?")]
    [TestCase("Can I buy a sword")]
    [TestCase("")]
    public void Keeps_talking(string said) => Assert.That(Farewell.EndsTalk(said), Is.False);
}

public class VoiceRangeTests
{
    [Test]
    public void Two_villagers_nine_metres_away_are_silent() =>
        Assert.That(VoiceRange.Hear(Voice.Normal, 9, 1, 0).Volume, Is.EqualTo(0));

    [Test]
    public void Someone_beside_you_is_clear() =>
        Assert.That(VoiceRange.Hear(Voice.Normal, 1, 1, 0).Volume, Is.EqualTo(1));

    [Test]
    public void Tavern_wall_muffles_and_two_walls_silence()
    {
        var one = VoiceRange.Hear(Voice.Normal, 3, 1, 1);
        Assert.That(one.Muffled, Is.True);
        Assert.That(one.Volume, Is.InRange(0.01f, 0.13f));
        Assert.That(VoiceRange.Hear(Voice.Normal, 3, 1, 2).Volume, Is.EqualTo(0));
    }
}

public class InteractionResolverTests
{
    private static InteractCandidate C(int id, InteractKind kind, float distance, float angle = 0) =>
        new InteractCandidate { Id = id, Kind = kind, Distance = distance, Angle = angle };

    [Test]
    public void Carcass_beats_a_closer_meditation_spot()
    {
        var r = new InteractionResolver();
        var picked = r.Resolve(new[] { C(1, InteractKind.MeditationSpot, 0.5f), C(2, InteractKind.Carcass, 1.8f) });
        Assert.That(picked.Value.Id, Is.EqualTo(2));
    }

    [Test]
    public void Skinning_keeps_the_button_until_finished()
    {
        var r = new InteractionResolver();
        r.BeginHold(C(2, InteractKind.Carcass, 1));
        var others = new[] { C(1, InteractKind.MeditationSpot, 0.5f) };
        Assert.That(r.Resolve(others).Value.Id, Is.EqualTo(2));
        r.EndHold();
        Assert.That(r.Resolve(others).Value.Id, Is.EqualTo(1));
    }

    [Test]
    public void Out_of_reach_or_behind_you_gives_no_prompt() =>
        Assert.That(new InteractionResolver().Resolve(new[]
            { C(1, InteractKind.Npc, 2.5f), C(2, InteractKind.Npc, 1, 120) }), Is.Null);
}

public class NewsSpreadTests
{
    private static int Heard(int importance, double hours) =>
        Enumerable.Range(1, 2000).Count(npc => NewsSpread.Knows(npc, 77, importance, hours));

    [Test]
    public void A_birth_spreads_slowly_and_never_past_sixty_percent()
    {
        Assert.That(Heard(1, 1) / 2000.0, Is.LessThan(0.05));
        Assert.That(Heard(1, 72) / 2000.0, Is.EqualTo(0.6).Within(0.05));
        Assert.That(Heard(1, 5000) / 2000.0, Is.EqualTo(0.6).Within(0.05));
    }

    [Test]
    public void Nobody_knows_before_it_arrives_and_nobody_forgets_by_waiting()
    {
        Assert.That(Heard(5, -1), Is.EqualTo(0));
        for (int npc = 1; npc < 300; npc++)
            if (NewsSpread.Knows(npc, 9, 3, 6)) Assert.That(NewsSpread.Knows(npc, 9, 3, 12), Is.True);
    }

    [Test]
    public void The_neighbour_knows_at_once() =>
        Assert.That(NewsSpread.Knows(5, 77, 1, 0, directlyInvolved: true), Is.True);
}
