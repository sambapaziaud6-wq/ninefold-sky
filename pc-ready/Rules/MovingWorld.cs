using System;
using System.Collections.Generic;

namespace Ninefold.Rules.Folk
{
    public enum PowerKind { Realm, Sect, Outlaws }
    public enum Aim { Grow, Guard, Seize, Avenge, Hide, Recover }
    public enum WorldAct { Raid, Skirmish, Seized, Broken, Returned, Truce, BorderTested, NewLord, Trained, HelpedTown, DemonSign, DemonRaid, DemonHost }

    public struct WorldNews
    {
        public int Day; public WorldAct Act;
        /// <summary>Names, ready for a sentence. Town may be null.</summary>
        public string Who, Against, Town;
        /// <summary>1 to 5 as in the news rules: how far it travels. Never shown on screen by itself.</summary>
        public int Importance;
    }

    [Serializable]
    public sealed class Power
    {
        public string Name; public PowerKind Kind; public Land Land;
        /// <summary>The settlements that feel what this power does.</summary>
        public string[] Towns;
        public float Strength, Full;
        public Aim Aim; public string Against; public int NextStep, Setbacks, LastTested = -1000;
        public bool Dark;
        /// <summary>A house or lord that shields it: an attack on it costs the attacker more.</summary>
        public float Shield;
        /// <summary>Broken by the player's own hand: does not come back by itself.</summary>
        public bool Ended;
        public bool Broken => Strength < 10f;
    }

    [Serializable]
    public sealed class TownState { public string Name; public float Danger, Usual, Wealth = 50f; public int ProtectorRealm; public string Holder; public int LastAttack = -1000; }

    /// <summary>
    /// The world goes on without the player: each power has an aim, a strength and a next step. One call per game day, for the whole continent,
    /// and the same seed gives the same history until the player changes it. Nothing here is a script and nothing waits for the player.
    /// </summary>
    public sealed class MovingWorld
    {
        public readonly List<Power> Powers = new List<Power>();
        public readonly List<TownState> Towns = new List<TownState>();
        readonly Dictionary<string, Power> _power = new Dictionary<string, Power>();
        readonly Dictionary<string, TownState> _town = new Dictionary<string, TownState>();
        readonly Dictionary<string, float> _grudge = new Dictionary<string, float>();
        readonly Dice _dice;
        public int Today;
        /// <summary>0 to 1: how far the demon host is held back by what people, the player above all, have done.</summary>
        public float HeldBack;
        public bool HostHasCome;
        public const int YearDays = 365;
        /// <summary>Each age has its own invasion: signs first, then raids, and the host only after enough years to grow. Claude's numbers, to tune.</summary>
        public int SignsFrom, RaidsFrom, HostFrom;

        public MovingWorld(int seed)
        {
            _dice = new Dice(seed, 9091);
            SignsFrom = (int)(YearDays * _dice.Between(3.0, 4.0)); RaidsFrom = SignsFrom + (int)(YearDays * _dice.Between(2.0, 3.0)); HostFrom = RaidsFrom + (int)(YearDays * _dice.Between(5.0, 7.0));
            foreach (var t in PlacesBook.Towns)
                AddTown(new TownState { Name = t.Name, Danger = t.Danger, Usual = t.Danger, Wealth = 35f + 12f * (int)t.Size, ProtectorRealm = 1 + (int)t.Size + (t.Size == TownSize.Capital ? 1 : 0), Holder = null });
            Realm("Kingdom of Varendell", Land.Varendell, 90f); Realm("Kingdom of Halvern", Land.Halvern, 45f); Realm("Tidemark League", Land.Tidemark, 55f);
            Realm("Silverleaf Concord", Land.Silverleaf, 60f); Realm("Ironhold Deeps", Land.Ironhold, 65f); Realm("Ashmane clans", Land.Ashmane, 75f); Realm("Ember Wastes", Land.EmberWastes, 85f, true);
            foreach (var s in SectBook.All)
                Add(new Power { Name = s.Name, Kind = PowerKind.Sect, Dark = s.Dark, Land = LandOf(s.Name), Towns = TownsOf(s.Name), Full = s.Tier == SectTier.Great ? 80f : s.Tier == SectTier.FirstClass ? 55f : s.Tier == SectTier.Hidden ? 40f : 25f, Shield = s.Name == "Three Coins Sect" ? 0.5f : 0f });
            Add(new Power { Name = "the river clans", Kind = PowerKind.Outlaws, Dark = true, Land = Land.Reedlands, Towns = new[] { "Sinkwater", "Eelstand" }, Full = 30f });
            Add(new Power { Name = "the Greyfang bandits", Kind = PowerKind.Outlaws, Dark = true, Land = Land.Varendell, Towns = new[] { "Greywall", "Last Acre", "Redbarrow" }, Full = 28f });
            Add(new Power { Name = "the Gravemoor hordes", Kind = PowerKind.Outlaws, Dark = true, Land = Land.WildReaches, Towns = new[] { "Frostgate", "Last Acre", "Wolfsgap" }, Full = 45f });
            foreach (var s in SectBook.All) foreach (var q in s.Quarrels) _grudge[Pair(s.Name, q)] = 45f;
            _grudge[Pair("Winterglass Palace", "Thunder Step Hall")] = 35f;
            foreach (var p in Powers) { p.Strength = p.Full; p.NextStep = 5 + _dice.Whole(0, 40); Choose(p); }
        }

        public Power Find(string name) => name != null && _power.TryGetValue(name, out var p) ? p : null;
        public TownState Town(string name) => name != null && _town.TryGetValue(name, out var t) ? t : null;
        public float Grudge(string a, string b) => _grudge.TryGetValue(Pair(a, b), out var g) ? g : 0f;
        /// <summary>For a settlement the book does not name: the game adds its own, with the danger it has there.</summary>
        public TownState AddTown(TownState t) { Towns.Add(t); _town[t.Name] = t; return t; }

        /// <summary>One game day. Coming back after a long time away: call it once for each day missed, at most 400.</summary>
        public void Day(List<WorldNews> news)
        {
            Today++;
            foreach (var p in Powers)
            {
                if (p.Ended) continue;
                float back = p.Broken ? 0.02f : 0.06f;
                p.Strength = Math.Min(p.Full, p.Strength + back * (0.5f + p.Full / 100f));
                if (Today < p.NextStep) continue;
                p.NextStep = Today + 12 + _dice.Whole(0, 30);
                Step(p, news);
                Choose(p);
            }
            foreach (var t in Towns)
            {
                t.Danger += (Pressure(t) - t.Danger) * 0.03f;
                t.Wealth = Clamp(t.Wealth + (t.Danger < 2f ? 0.03f : -0.02f * t.Danger), 5f, 100f);
            }
            Demons(news);
        }

        /// <summary>Where a town's danger drifts to: what it usually is, less the outlaws and corrupt sects around it that have been broken.</summary>
        float Pressure(TownState t)
        {
            float d = t.Usual;
            foreach (var p in Powers)
            {
                if (Array.IndexOf(p.Towns, t.Name) < 0) continue;
                float weak = 1f - p.Strength / p.Full;
                d += p.Dark && p.Kind != PowerKind.Realm ? -1.4f * weak : !p.Dark ? 0.9f * weak : 0f;     // a fallen protector leaves a hole
            }
            if (Today > RaidsFrom && !HostHasCome) d += 0.4f * (1f - HeldBack);
            if (HostHasCome) d += 1.2f * (1f - HeldBack);
            return Clamp(d, 0f, 5f);
        }

        void Choose(Power p)
        {
            if (p.Broken) { p.Aim = p.Setbacks > 2 ? Aim.Hide : Aim.Recover; p.Against = null; return; }
            Power worst = null; float g = 25f;
            foreach (var q in Powers) { if (q == p || q.Ended || q.Broken) continue; float x = Grudge(p.Name, q.Name) - (q.Strength > p.Strength * 1.8f ? 25f : 0f); if (x > g) { g = x; worst = q; } }
            if (p.Strength < p.Full * 0.55f) { p.Aim = Aim.Recover; p.Against = null; }
            else if (worst != null && _dice.Chance(0.45)) { p.Aim = g > 60f ? Aim.Avenge : Aim.Seize; p.Against = worst.Name; }
            else if (p.Kind == PowerKind.Realm && !p.Dark) { p.Aim = Aim.Guard; p.Against = null; }
            else { p.Aim = Aim.Grow; p.Against = null; }
        }

        void Step(Power p, List<WorldNews> news)
        {
            string town = p.Towns.Length > 0 ? p.Towns[_dice.Whole(0, p.Towns.Length)] : null; var t = Town(town);
            switch (p.Aim)
            {
                case Aim.Recover: case Aim.Hide:
                    if (p.Broken) return;
                    p.Setbacks = Math.Max(0, p.Setbacks - 1);
                    if (_dice.Chance(0.3)) Tell(news, WorldAct.Returned, p.Name, null, town, 3);
                    return;
                case Aim.Guard:
                {
                    // A weakened neighbour is tested at its edge, mines and farms first.
                    foreach (var q in Powers)
                        if (q.Kind == PowerKind.Realm && q != p && Touch(p.Land, q.Land) && q.Strength < q.Full * 0.6f && p.Strength > q.Strength && Today - q.LastTested > 120 && _dice.Chance(0.4))
                        { q.LastTested = Today; Grow(p.Name, q.Name, 15f); Hurt(Town(q.Towns[_dice.Whole(0, q.Towns.Length)]), 0.5f); Tell(news, WorldAct.BorderTested, p.Name, q.Name, null, 4); return; }
                    if (_dice.Chance(0.015)) { p.Strength *= 0.6f; Tell(news, WorldAct.NewLord, p.Name, null, town, 5); }
                    return;
                }
                case Aim.Grow:
                    if (p.Dark)
                    {
                        if (t == null) return;
                        Hurt(t, 0.35f); t.Wealth = Math.Max(5f, t.Wealth - 2f); t.LastAttack = Today;
                        Tell(news, WorldAct.Raid, p.Name, null, town, 3);
                        foreach (var q in Powers) if (!q.Dark && Array.IndexOf(q.Towns, town) >= 0) Grow(p.Name, q.Name, 6f);
                    }
                    else if (t != null && _dice.Chance(0.5)) { t.Danger = Math.Max(0f, t.Danger - 0.3f); Tell(news, WorldAct.HelpedTown, p.Name, null, town, 2); }
                    else { p.Strength = Math.Min(p.Full, p.Strength + 2f); if (_dice.Chance(0.3)) Tell(news, WorldAct.Trained, p.Name, null, town, 2); }
                    return;
                default:
                {
                    var q = Find(p.Against); if (q == null || q.Broken || q.Ended) return;
                    Clash(p, q, 1f, news); return;
                }
            }
        }

        void Clash(Power a, Power b, float weight, List<WorldNews> news)
        {
            float def = b.Strength * (1f + b.Shield) * 1.1f;
            double win = a.Strength / (double)Math.Max(1f, a.Strength + def);
            bool won = _dice.Chance(win);
            var lose = won ? b : a; var gain = won ? a : b;
            // What you lose depends on who hits you: bandits cannot bleed a kingdom dry.
            lose.Strength = Math.Max(1f, lose.Strength - Math.Min(lose.Full, gain.Strength) * (float)_dice.Between(0.08, 0.2) * weight); gain.Strength = Math.Max(1f, gain.Strength - Math.Min(gain.Full, lose.Strength) * 0.05f * weight);
            var t = b.Towns.Length > 0 ? Town(b.Towns[_dice.Whole(0, b.Towns.Length)]) : null; Hurt(t, 0.3f);
            Tell(news, won && a.Aim == Aim.Seize ? WorldAct.Seized : WorldAct.Skirmish, a.Name, b.Name, t?.Name, 3);
            if (lose.Broken) { lose.Setbacks++; Cool(a.Name, b.Name, 30f); Tell(news, WorldAct.Broken, gain.Name, lose.Name, t?.Name, 4); }
            else if (Grudge(a.Name, b.Name) > 90f && _dice.Chance(0.3)) { Cool(a.Name, b.Name, 50f); Tell(news, WorldAct.Truce, a.Name, b.Name, null, 4); }
            else Grow(a.Name, b.Name, won ? 10f : 4f);
        }

        // ---- what the player does ----

        /// <summary>The player fights on one side. Weight 0.1 for a small errand to 1 for a deed people sing about.</summary>
        public void PlayerSides(string with, string against, float weight, List<WorldNews> news)
        {
            var a = Find(with); var b = Find(against); if (b == null) return;
            weight = Clamp(weight, 0f, 1f);
            b.Shield = Math.Max(0f, b.Shield - weight); b.Strength = Math.Max(1f, b.Strength - b.Full * 0.5f * weight);
            if (a != null) { a.Strength = Math.Min(a.Full, a.Strength + a.Full * 0.1f * weight); Grow(with, against, 20f * weight); }
            if (b.Broken) { b.Ended = b.Kind != PowerKind.Realm; b.Setbacks++; Tell(news, WorldAct.Broken, with ?? "a stranger", against, b.Towns.Length > 0 ? b.Towns[0] : null, 4); }
        }
        public void PlayerMakesTruce(string a, string b, List<WorldNews> news) { _grudge[Pair(a, b)] = 0f; Tell(news, WorldAct.Truce, a, b, null, 4); }
        public void PlayerGuards(string town, float weight) { var t = Town(town); if (t != null) { t.Danger = Math.Max(0f, t.Danger - weight); t.Usual = Math.Max(0f, t.Usual - weight * 0.15f); } }
        /// <summary>Closing a rift, winning a fort in the March, uniting two peoples. Buys everyone years.</summary>
        public void PlayerHoldsBackDemons(float weight) { HeldBack = Clamp(HeldBack + weight * 0.25f, 0f, 1f); if (!HostHasCome) HostFrom += (int)(YearDays * 0.5f * weight); }

        void Demons(List<WorldNews> news)
        {
            if (Today < SignsFrom || HostHasCome) return;
            string[] near = { "Greywall", "Threeflags", "Gravetend", "Redfern Steppe", "Nobody's Rest" };
            if (Today >= HostFrom)
            {
                HostHasCome = true;
                foreach (var n in near) Hurt(Town(n), 1.5f * (1f - HeldBack));
                Tell(news, WorldAct.DemonHost, "the demon host", null, "Greywall", 5); return;
            }
            bool raids = Today >= RaidsFrom;
            if (!_dice.Chance(raids ? 1.0 / 40 : 1.0 / 90)) return;
            var t = Town(near[_dice.Whole(0, near.Length)]);
            if (raids) { Hurt(t, 0.8f * (1f - HeldBack)); t.LastAttack = Today; }
            Tell(news, raids ? WorldAct.DemonRaid : WorldAct.DemonSign, "demons", null, t.Name, raids ? 5 : 3);
        }

        // ---- save ----

        [Serializable] public sealed class Saved { public int Today, SignsFrom, RaidsFrom, HostFrom; public bool HostHasCome; public float HeldBack; public ulong Dice; public List<Power> Powers; public List<TownState> Towns; public List<string> Pairs; public List<float> Grudges; }
        public Saved Save() => new Saved { Today = Today, SignsFrom = SignsFrom, RaidsFrom = RaidsFrom, HostFrom = HostFrom, HostHasCome = HostHasCome, HeldBack = HeldBack, Dice = _dice.State, Powers = Powers, Towns = Towns, Pairs = new List<string>(_grudge.Keys), Grudges = new List<float>(_grudge.Values) };
        /// <summary>Powers and towns that a newer version added stay in; ones that are gone are dropped.</summary>
        public void Load(Saved s)
        {
            if (s == null) return;
            Today = s.Today; SignsFrom = s.SignsFrom; RaidsFrom = s.RaidsFrom; HostFrom = s.HostFrom; HostHasCome = s.HostHasCome; HeldBack = s.HeldBack; _dice.State = s.Dice;
            if (s.Powers != null) foreach (var o in s.Powers) { var p = Find(o.Name); if (p == null) continue; p.Strength = o.Strength; p.Aim = o.Aim; p.Against = string.IsNullOrEmpty(o.Against) ? null : o.Against; p.NextStep = o.NextStep; p.Setbacks = o.Setbacks; p.LastTested = o.LastTested; p.Shield = o.Shield; p.Ended = o.Ended; }
            if (s.Towns != null) foreach (var o in s.Towns) { var t = Town(o.Name) ?? AddTown(new TownState { Name = o.Name }); t.Danger = o.Danger; t.Usual = o.Usual; t.Wealth = o.Wealth; t.ProtectorRealm = o.ProtectorRealm; t.LastAttack = o.LastAttack; t.Holder = o.Holder; }
            if (s.Pairs != null && s.Grudges != null) { _grudge.Clear(); for (int i = 0; i < s.Pairs.Count && i < s.Grudges.Count; i++) _grudge[s.Pairs[i]] = s.Grudges[i]; }
        }

        /// <summary>One plain sentence, as an eyewitness would say it. Rumour twists it later.</summary>
        public static string Say(in WorldNews n)
        {
            string at = n.Town != null ? " near " + n.Town : "";
            switch (n.Act)
            {
                case WorldAct.Raid: return Cap(n.Who) + " robbed people" + at + ".";
                case WorldAct.Skirmish: return Cap(n.Who) + " and " + n.Against + " fought" + at + ".";
                case WorldAct.Seized: return Cap(n.Who) + " took something from " + n.Against + at + ".";
                case WorldAct.Broken: return Cap(n.Against) + " is broken. " + Cap(n.Who) + " did it.";
                case WorldAct.Returned: return Cap(n.Who) + " is back on its feet.";
                case WorldAct.Truce: return Cap(n.Who) + " and " + n.Against + " have made peace, for now.";
                case WorldAct.BorderTested: return Cap(n.Who) + " is testing the border of " + n.Against + ".";
                case WorldAct.NewLord: return Cap(n.Who) + " has a new ruler, and not everyone bows.";
                case WorldAct.Trained: return Cap(n.Who) + " has new disciples" + at + ".";
                case WorldAct.HelpedTown: return Cap(n.Who) + " cleared the roads" + at + ".";
                case WorldAct.DemonSign: return "The animals fled at night" + at + ", and the wells taste of ash.";
                case WorldAct.DemonRaid: return "Demons came out of the dark" + at + ".";
                default: return "The demon host has crossed the March.";
            }
        }

        // ---- small things ----
        void Realm(string name, Land land, float full, bool dark = false)
        {
            var l = new List<string>(); foreach (var t in PlacesBook.Towns) if (t.Land == land) l.Add(t.Name);
            Add(new Power { Name = name, Kind = PowerKind.Realm, Land = land, Full = full, Towns = l.ToArray(), Dark = dark });
        }
        void Add(Power p) { Powers.Add(p); _power[p.Name] = p; }
        static bool Touch(Land a, Land b) => a != b && (Near(a, b) || Near(b, a));
        static bool Near(Land a, Land b) => a == Land.Varendell && (b == Land.Halvern || b == Land.Tidemark || b == Land.Silverleaf || b == Land.Ironhold) || a == Land.Ashmane && (b == Land.EmberWastes || b == Land.Ironhold);
        static Land LandOf(string s)
        {
            switch (s)
            {
                case "Winterglass Palace": return Land.Halvern; case "Moon Tree Grove": return Land.Silverleaf; case "Deep Hammer Hall": return Land.Ironhold; case "Hundred Fangs Hall": return Land.Ashmane;
                case "Tidecaller Pavilion": return Land.Tidemark; case "Ashen Throne Temple": return Land.EmberWastes; case "The Black Reeds": return Land.Reedlands; case "Quiet Grave Sect": return Land.ScarredMarch;
                case "Twin Crane Sect": return Land.Accord; default: return Land.Varendell;
            }
        }
        static string[] TownsOf(string s)
        {
            switch (s)
            {
                case "Azure Pine Sect": return new[] { "Willowmere", "Redbarrow", "Rosewick" }; case "Three Coins Sect": return new[] { "Blackharrow", "Lowmeadow", "Stonebridge" };
                case "Crimson Oath Hall": return new[] { "Greywall" }; case "Ashen Throne Temple": return new[] { "Cinderhold", "Hornwatch" }; case "House of Nine Cauldrons": return new[] { "Rosewick" };
                case "Winterglass Palace": return new[] { "Frostgate", "Coldhearth" }; case "Moon Tree Grove": return new[] { "Silverbough", "Mossveil Hollow" }; case "Deep Hammer Hall": return new[] { "Deepforge" };
                case "Hundred Fangs Hall": return new[] { "Stripefall", "Howling Crag" }; case "Twin Crane Sect": return new[] { "Accord" }; case "Tidecaller Pavilion": return new[] { "Pearlhaven" };
                case "Quiet Grave Sect": return new[] { "Gravetend" }; case "The Black Reeds": return new[] { "Eelstand", "Rosewick" }; case "Willow Fist School": return new[] { "Willowmere" };
                default: return Array.Empty<string>();
            }
        }
        static string Pair(string a, string b) => string.CompareOrdinal(a, b) < 0 ? a + "|" + b : b + "|" + a;
        void Grow(string a, string b, float by) { var k = Pair(a, b); _grudge.TryGetValue(k, out var g); _grudge[k] = Math.Min(100f, g + by); }
        void Cool(string a, string b, float by) { var k = Pair(a, b); _grudge.TryGetValue(k, out var g); _grudge[k] = Math.Max(0f, g - by); }
        static void Hurt(TownState t, float by) { if (t != null) t.Danger = Math.Min(5f, t.Danger + by); }
        void Tell(List<WorldNews> n, WorldAct a, string who, string against, string town, int imp) => n?.Add(new WorldNews { Day = Today, Act = a, Who = who, Against = against, Town = town, Importance = imp });
        static string Cap(string s) => string.IsNullOrEmpty(s) ? s : char.ToUpperInvariant(s[0]) + s.Substring(1);
        static float Clamp(float v, float a, float b) => v < a ? a : v > b ? b : v;
    }
}
