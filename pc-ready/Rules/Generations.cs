using System;
using System.Collections.Generic;

namespace Ninefold.Rules.Folk
{
    [Serializable]
    public sealed class Villager
    {
        public int Id;
        public bool Female;
        public Kin Kin;
        public float Age;
        public int Mother, Father, Spouse, Household, Master;
        public Trade Trade;
        public float Skill;
        public Talent Root;
        public FightingWill Will;
        /// <summary>Days still to carry. 0: not pregnant.</summary>
        public int DaysToBirth;
        /// <summary>0 well to 1 dying.</summary>
        public float Illness;
        public int MourningUntil;
    }

    public enum LifeEvent { Born, Died, Married, Pregnant, Apprenticed, CameOfAge, TookOver, SetOut }

    public struct LifeNews
    {
        public LifeEvent Event;
        public int Who, Other;
        /// <summary>Why someone died: old age, illness, hunger.</summary>
        public string Cause;
        /// <summary>For the news system: 1 stays in the village, 2 reaches the neighbours.</summary>
        public int Importance;
    }

    /// <summary>
    /// Families over the years, one step a day: courting, weddings, nine months, births with a rolled root and will, children who follow their parents,
    /// an apprenticeship, work, age, illness, death, and someone who takes over the work. A village neither empties nor bursts.
    /// </summary>
    public sealed class Generations
    {
        public const int YearDays = 365, Carrying = 274;
        public readonly List<Villager> People = new List<Villager>();
        readonly Dictionary<int, Villager> _by = new Dictionary<int, Villager>();
        public int NextId;
        /// <summary>What the houses and fields can carry. Births follow it softly.</summary>
        public int Room;
        readonly Dice _dice;
        readonly List<Villager> _courting = new List<Villager>();

        public Generations(int seed, int room, int firstId) { _dice = new Dice(seed, 5151); Room = room; NextId = firstId; }
        public ulong DiceState { get => _dice.State; set => _dice.State = value; }

        public Villager Get(int id) => _by.TryGetValue(id, out var v) ? v : null;
        public void Add(Villager v) { People.Add(v); _by[v.Id] = v; if (v.Id >= NextId) NextId = v.Id + 1; }

        public static float LifeSpan(Kin k) { switch (k) { case Kin.Elf: return 400f; case Kin.Dwarf: return 180f; case Kin.Demon: return 150f; case Kin.Beastkin: return 65f; case Kin.Dragon: return 3000f; default: return 72f; } }
        public static float Adult(Kin k) => k == Kin.Elf ? 30f : k == Kin.Dwarf ? 22f : 16f;
        public static float LastBirth(Kin k) => k == Kin.Elf ? 220f : k == Kin.Dwarf ? 80f : k == Kin.Demon ? 75f : k == Kin.Dragon ? 1500f : 43f;

        /// <summary>Chance to die of age today. About half the people reach their people's span, almost nobody half again.</summary>
        public static double AgeDeath(Kin k, float age)
        {
            double x = age / LifeSpan(k);
            return x < 0.55 ? 0 : 1 - Math.Exp(-Math.Pow((x - 0.55) / 0.45, 3.2) * 2.6 / (LifeSpan(k) * 0.45 * YearDays));
        }

        /// <param name="winter">0 to 1: cold months bring more illness.</param>
        /// <param name="hungry">Asked for each person: has gone without food for weeks (from <see cref="BodyNeeds.Dies"/>). May be null.</param>
        public void Day(int day, float winter, Func<int, bool> starved, List<LifeNews> news)
        {
            int born = 0, today = People.Count;
            for (int i = 0; i < today; i++)
            {
                var p = People[i];
                p.Age += 1f / YearDays;
                if (p.DaysToBirth > 0 && --p.DaysToBirth == 0) { Birth(p, news); born++; }
                if (p.Illness > 0f)
                {
                    bool frail = p.Age < 3f || p.Age > LifeSpan(p.Kin) * 0.85f;
                    p.Illness += _dice.Chance(frail ? 0.36 : 0.25) ? 0.12f : -0.09f;
                    if (p.Illness < 0f) p.Illness = 0f;
                }
                else if (_dice.Chance((0.0004 + 0.0012 * winter) * (p.Age < 5f ? 1.6 : 1.0))) p.Illness = 0.25f;
                if (p.Trade > Trade.Child && p.Skill < 100f) p.Skill = Math.Min(100f, p.Skill + 0.02f * (1.1f - p.Skill / 100f) * (p.Master != 0 ? 1.6f : 1f));
            }
            for (int i = People.Count - 1; i >= 0; i--)
            {
                var p = People[i];
                string cause = p.Illness >= 1f ? "illness" : starved != null && starved(p.Id) ? "hunger" : _dice.Chance(AgeDeath(p.Kin, p.Age)) ? "old age" : null;
                if (cause != null) Die(i, p, day, cause, news);
            }
            GrowUp(news);
            if (day % 7 == 0) Weddings(day, news);
            Pregnancies(news);
        }

        void Birth(Villager mother, List<LifeNews> news)
        {
            var father = Get(mother.Spouse);
            var b = new Villager
            {
                Id = NextId++, Female = _dice.Chance(0.49), Kin = father != null && _dice.Chance(0.5) ? father.Kin : mother.Kin, Trade = Trade.Child,
                Mother = mother.Id, Father = father?.Id ?? 0, Household = mother.Household, Root = Folk.Birth.Root(_dice.Next()), Will = Folk.Birth.Will(_dice.Next())
            };
            Add(b);
            news?.Add(new LifeNews { Event = LifeEvent.Born, Who = b.Id, Other = mother.Id, Importance = b.Root >= Talent.Top ? 4 : 1 });
        }

        void Die(int at, Villager p, int day, string cause, List<LifeNews> news)
        {
            People[at] = People[People.Count - 1]; People.RemoveAt(People.Count - 1); _by.Remove(p.Id);
            news?.Add(new LifeNews { Event = LifeEvent.Died, Who = p.Id, Other = p.Spouse, Cause = cause, Importance = 2 });
            var s = Get(p.Spouse); if (s != null) { s.Spouse = 0; s.MourningUntil = day + YearDays; }
            Villager heir = null; bool orphans = false;
            foreach (var q in People)
            {
                if (q.Master == p.Id) { q.Master = 0; if (q.Trade == p.Trade && (heir == null || q.Skill > heir.Skill)) heir = q; }
                if (q.Household == p.Household && q.Age < 12f) orphans = true;
            }
            if (heir != null) news?.Add(new LifeNews { Event = LifeEvent.TookOver, Who = heir.Id, Other = p.Id, Importance = 1 });
            if (orphans) RehomeOrphans(p.Household);
        }

        /// <summary>No child is ever left without an adult: grandparents or kin first, then the house of whoever has the fewest children.</summary>
        void RehomeOrphans(int household)
        {
            foreach (var q in People) if (q.Household == household && q.Age >= 16f) return;
            Villager to = null; int best = int.MaxValue;
            foreach (var q in People)
            {
                if (q.Age < 18f) continue;
                int load = 0; bool kin = false;
                foreach (var c in People)
                {
                    if (c.Household == q.Household && c.Age < 12f) load += 10;
                    if (c.Household == household && c.Age < 12f && (c.Mother != 0 && Get(c.Mother) == null)) kin |= SharesParent(q, c);
                }
                if (kin) load -= 1000;
                if (load < best) { best = load; to = q; }
            }
            if (to == null) return;
            foreach (var q in People) if (q.Household == household) q.Household = to.Household;
        }
        static bool SharesParent(Villager a, Villager b) => a.Mother != 0 && a.Mother == b.Mother || a.Father != 0 && a.Father == b.Father;

        void GrowUp(List<LifeNews> news)
        {
            for (int i = 0; i < People.Count; i++)
            {
                var p = People[i];
                if (p.Trade == Trade.Child && p.Age >= 12f)
                {
                    // Six in ten follow a parent; the others go where the fewest hands are for the need.
                    var parent = _dice.Chance(0.5) ? Get(p.Father) ?? Get(p.Mother) : Get(p.Mother) ?? Get(p.Father);
                    var t = parent != null && parent.Trade > Trade.Child && _dice.Chance(0.6) ? parent.Trade : Needed();
                    p.Trade = t; p.Skill = 5f;
                    Villager master = parent != null && parent.Trade == t ? parent : null;
                    if (master == null) foreach (var q in People) if (q.Trade == t && q != p && q.Age > 20f && (master == null || q.Skill > master.Skill)) master = q;
                    p.Master = master?.Id ?? 0;
                    news?.Add(new LifeNews { Event = LifeEvent.Apprenticed, Who = p.Id, Other = p.Master, Importance = 1 });
                }
                else if (p.Master != 0 && p.Age >= Adult(p.Kin) + 2f)
                {
                    p.Master = 0; news?.Add(new LifeNews { Event = LifeEvent.CameOfAge, Who = p.Id, Importance = 1 });
                    if (Folk.Birth.SeeksASect(p.Root, p.Will, p.Age)) news?.Add(new LifeNews { Event = LifeEvent.SetOut, Who = p.Id, Importance = 3 });
                }
            }
        }

        static readonly Trade[] Trades = { Trade.Farmer, Trade.Farmer, Trade.Farmer, Trade.Farmer, Trade.Farmer, Trade.Farmer, Trade.Guard, Trade.Guard, Trade.Porter, Trade.Hunter, Trade.Herbalist, Trade.Miner, Trade.Weaver,
                                           Trade.Baker, Trade.Merchant, Trade.Merchant, Trade.Smith, Trade.Cook, Trade.TavernKeeper, Trade.Healer, Trade.Scholar, Trade.Priest };
        readonly int[] _have = new int[32], _share = new int[32];
        /// <summary>The trade furthest under its share.</summary>
        public Trade Needed()
        {
            Array.Clear(_have, 0, 32); Array.Clear(_share, 0, 32); int all = 1;
            foreach (var p in People) if (p.Trade > Trade.Child) { _have[(int)p.Trade]++; all++; }
            foreach (var t in Trades) _share[(int)t]++;
            Trade best = Trade.Farmer; double gap = double.MinValue;
            foreach (var t in Trades)
            {
                double want = _share[(int)t] * (double)all / Trades.Length, g = (want - _have[(int)t]) / want;
                if (g > gap) { gap = g; best = t; }
            }
            return best;
        }

        void Weddings(int day, List<LifeNews> news)
        {
            _courting.Clear();
            foreach (var p in People) if (p.Spouse == 0 && p.Age >= Adult(p.Kin) + 2f && p.Age < LifeSpan(p.Kin) * 0.75f && day >= p.MourningUntil) _courting.Add(p);
            foreach (var a in _courting)
            {
                if (a.Spouse != 0 || !a.Female || !_dice.Chance(0.05)) continue;
                Villager best = null; float gap = LifeSpan(a.Kin) * 0.14f;
                foreach (var b in _courting)
                {
                    if (b.Female || b.Spouse != 0 || b.Kin != a.Kin || SharesParent(a, b) || Close(a, b)) continue;
                    float g = Math.Abs(a.Age - b.Age); if (g < gap) { gap = g; best = b; }
                }
                if (best == null) continue;
                a.Spouse = best.Id; best.Spouse = a.Id;
                int home = NextId++;       // a home of their own; children from before come along
                int fa = a.Household, fb = best.Household;
                foreach (var c in People) if (c.Age < Adult(c.Kin) && (c.Mother == a.Id || c.Father == best.Id) && (c.Household == fa || c.Household == fb)) c.Household = home;
                a.Household = best.Household = home;
                news?.Add(new LifeNews { Event = LifeEvent.Married, Who = a.Id, Other = best.Id, Importance = 2 });
                RehomeOrphansIfAlone(fa); RehomeOrphansIfAlone(fb);
            }
        }
        void RehomeOrphansIfAlone(int household)
        {
            bool child = false; foreach (var q in People) if (q.Household == household) { if (q.Age >= 16f) return; child = true; }
            if (child) RehomeOrphans(household);
        }
        static bool Close(Villager a, Villager b) => a.Mother == b.Id || a.Father == b.Id || b.Mother == a.Id || b.Father == a.Id;

        void Pregnancies(List<LifeNews> news)
        {
            // Births follow the room there is: at half full families grow fast, at 115% almost nobody has another child.
            double fill = People.Count / (double)Math.Max(1, Room);
            double wish = Math.Max(0.02, Math.Min(2.2, 1.0 + (1.0 - fill) * 6.5));
            foreach (var p in People)
            {
                if (!p.Female || p.Spouse == 0 || p.DaysToBirth > 0 || p.Age > LastBirth(p.Kin)) continue;
                double years = Math.Max(8.0, LastBirth(p.Kin) - Adult(p.Kin) - 6.0);
                if (!_dice.Chance(3.1 / (years * YearDays) * wish)) continue;
                p.DaysToBirth = Carrying;
                news?.Add(new LifeNews { Event = LifeEvent.Pregnant, Who = p.Id, Other = p.Spouse, Importance = 1 });
            }
        }

        /// <summary>A village on its first day: couples, their children, a few old people, with every trade filled.</summary>
        public static Generations Found(int seed, int count, Kin kin, int firstId)
        {
            var g = new Generations(seed, count, firstId); var d = g._dice; float span = LifeSpan(kin), adult = Adult(kin);
            while (g.People.Count < count)
            {
                int home = g.NextId++;
                float age = (float)d.Between(adult + 3f, span * 0.92);
                bool pair = d.Chance(age > span * 0.75f ? 0.45 : 0.8);
                Villager w = null, m = null;
                if (pair || d.Chance(0.5)) g.Add(w = New(g, d, kin, true, age, home));
                if (pair || w == null) g.Add(m = New(g, d, kin, false, Math.Max(adult + 2f, age + (float)d.Between(-2, 5)), home));
                if (!pair) continue;
                w.Spouse = m.Id; m.Spouse = w.Id;
                int kids = d.Whole(0, 4);
                for (int i = 0; i < kids && g.People.Count < count; i++)
                {
                    float a = (float)d.Between(0, Math.Min(adult + 1f, age - adult));
                    var c = New(g, d, kin, d.Chance(0.49), a, home); c.Mother = w.Id; c.Father = m.Id; g.Add(c);
                }
            }
            return g;
        }
        static Villager New(Generations g, Dice d, Kin k, bool f, float age, int home) => new Villager
        {
            Id = g.NextId++, Female = f, Kin = k, Age = age, Household = home, Trade = age < 12f ? Trade.Child : g.Needed(), Skill = age < 12f ? 0f : (float)Math.Min(95, (age - 11f) * d.Between(1.2, 2.6)),
            Root = Folk.Birth.Root(d.Next()), Will = Folk.Birth.Will(d.Next())
        };
    }
}
