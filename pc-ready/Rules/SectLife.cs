using System;
using System.Collections.Generic;

namespace Ninefold.Rules.Folk
{
    /// <summary>What a sect is built on. Someone whose nature fits learns there; someone whose nature clashes does not.</summary>
    public enum Way { Any, Sword, Fist, War, Fire, Ice, Water, Wood, Wind, Lightning, Medicine, Forging, Beast, Soul, Poison, YinYang, Meditation, Body, SpaceTime }

    public enum Talent { None, Weak, Ordinary, Advanced, Top, Peak }
    public enum SectRank { None, Outer, Ordinary, Inner, Core, Elder, Master }
    public enum Verdict { Accepted, NoOpenTrial, NeedsInvitation, WrongWay, TalentTooLow, FailedTrial, BadName, PeopleNotTaken, TooStrongElsewhere }

    public struct Applicant
    {
        public int Id;
        public Kin Kin;
        public Talent Talent;
        /// <summary>Ways the body leans to. Nobody is born with an element; this is only how easily a way comes.</summary>
        public Way[] Leanings;
        public int Realm;
        public float Age;
        /// <summary>0 cruel and false to 1 honest and kind, from deeds.</summary>
        public float Character;
        /// <summary>-100 to 100 in the land where the sect stands.</summary>
        public int Name;
        public bool Invited, Recommended;
        public SectRank ComesFromRank;
    }

    public sealed class SectBook
    {
        public string Name;
        public SectTier Tier;
        public Way[] Ways;
        /// <summary>Dark sects do not ask for a clean name; they ask for no questions.</summary>
        public bool Dark;
        /// <summary>The people it takes gladly. Others must show one step more talent.</summary>
        public Kin? Own;
        public float WantsCharacter;
        /// <summary>Days between open trials. 0: any day. Negative: never, invitation only.</summary>
        public int TrialEvery;
        public Talent LeastTalent;
        public string[] Quarrels;

        static SectBook S(string name, Way[] ways, float character, bool dark = false, Kin? own = null, params string[] quarrels)
        {
            var e = PlacesBook.Sect(name) ?? throw new ArgumentException("not in the book: " + name);
            return new SectBook
            {
                Name = name, Tier = e.Tier, Ways = ways, WantsCharacter = character, Dark = dark, Own = own, Quarrels = quarrels,
                TrialEvery = e.Tier == SectTier.Great || e.Tier == SectTier.Hidden ? -1 : e.Tier == SectTier.FirstClass ? 90 : 0,
                LeastTalent = e.Tier == SectTier.Great ? Talent.Top : e.Tier == SectTier.FirstClass ? Talent.Ordinary : e.Tier == SectTier.Hidden ? Talent.Weak : Talent.Weak
            };
        }
        static Way[] W(params Way[] w) => w;

        public static readonly SectBook[] All =
        {
            S("Ninefold Sky Sect", W(Way.Any), 0.4f),
            S("Azure Pine Sect", W(Way.Sword, Way.Wood), 0.6f, quarrels: new[] { "Three Coins Sect" }),
            S("Ashen Throne Temple", W(Way.Fire), 0f, dark: true, own: Kin.Demon, quarrels: new[] { "Crimson Oath Hall" }),
            S("Crimson Oath Hall", W(Way.War, Way.Fist, Way.Sword), 0.4f, quarrels: new[] { "Ashen Throne Temple" }),
            S("Winterglass Palace", W(Way.Ice), 0.5f, quarrels: new[] { "Thunder Step Hall" }),
            S("House of Nine Cauldrons", W(Way.Medicine, Way.Fire, Way.Wood), 0.5f, quarrels: new[] { "The Black Reeds" }),
            S("Moon Tree Grove", W(Way.Wind, Way.Wood, Way.Medicine), 0.6f, own: Kin.Elf),
            S("Deep Hammer Hall", W(Way.Forging, Way.Fire), 0.4f, own: Kin.Dwarf),
            S("Hundred Fangs Hall", W(Way.Beast, Way.Fist), 0.3f, own: Kin.Beastkin),
            S("Twin Crane Sect", W(Way.YinYang), 0.6f),
            S("Tidecaller Pavilion", W(Way.Water), 0.2f),
            S("Quiet Grave Sect", W(Way.Soul), 0.4f),
            S("The Black Reeds", W(Way.Poison), 0f, dark: true, quarrels: new[] { "House of Nine Cauldrons" }),
            S("Thunder Step Hall", W(Way.Lightning, Way.Wind), 0.3f, quarrels: new[] { "Winterglass Palace" }),
            S("Three Coins Sect", W(Way.Fist), 0f, dark: true, quarrels: new[] { "Azure Pine Sect" }),
            S("Willow Fist School", W(Way.Any), 0.3f),
            S("Cloudstep Order", W(Way.Meditation, Way.Any), 0.6f),
            S("The Nameless Quarry", W(Way.Body), 0.4f),
            S("Falling Star Pavilion", W(Way.SpaceTime), 0.4f),
        };
        static Dictionary<string, SectBook> _byName;
        public static SectBook Find(string name)
        {
            if (_byName == null) { var d = new Dictionary<string, SectBook>(); foreach (var s in All) d[s.Name] = s; _byName = d; }
            return name != null && _byName.TryGetValue(name, out var b) ? b : null;
        }

        public bool Fits(Way[] leanings)
        {
            if (Array.IndexOf(Ways, Way.Any) >= 0) return true;
            if (leanings == null) return false;
            foreach (var l in leanings) if (Array.IndexOf(Ways, l) >= 0) return true;
            return false;
        }
        public bool OpenOn(int day) => TrialEvery == 0 || TrialEvery > 0 && ((day + (Dice.Name(Name) & 0x7fffffff) % TrialEvery) % TrialEvery) < 3;
        public int DaysToNextTrial(int day)
        {
            if (TrialEvery < 0) return -1;
            for (int d = 0; d <= Math.Max(1, TrialEvery); d++) if (OpenOn(day + d)) return d;
            return -1;
        }
    }

    public struct TrialResult
    {
        public Verdict Verdict;
        public SectRank Starts;
        /// <summary>0 to 1 for the three parts. The person hears which part was weak.</summary>
        public float TalentMark, PracticeMark, CharacterMark;
        public string Why;
        public string[] WhatNow;
        public bool Accepted => Verdict == Verdict.Accepted;
    }

    /// <summary>Joining: way, talent, name, timing, then a trial in three parts. A no always comes with its reason and what to do next.</summary>
    public static class SectJoin
    {
        static readonly float[] TalentMarks = { 0f, 0.2f, 0.45f, 0.65f, 0.85f, 1f };
        public static float PassMark(SectTier t) => t == SectTier.Great ? 0.72f : t == SectTier.FirstClass ? 0.5f : t == SectTier.Hidden ? 0.45f : 0.25f;

        /// <param name="practice">0 to 1: how the practical trial went. For the player it comes from what they did, for others from <see cref="NpcPractice"/>.</param>
        public static TrialResult Try(SectBook sect, in Applicant a, int day, float practice)
        {
            bool fits = sect.Fits(a.Leanings);
            // A peak genius with the right nature is welcome on any day, at any gate.
            bool genius = a.Talent == Talent.Peak && fits;
            var r = new TrialResult { TalentMark = TalentMarks[(int)a.Talent], PracticeMark = Clamp(practice), CharacterMark = Clamp(a.Character) };

            if (!genius)
            {
                if (sect.TrialEvery < 0 && !a.Invited)
                    return No(r, Verdict.NeedsInvitation, sect.Tier == SectTier.Hidden ? "Nobody here knows that name." : sect.Name + " chooses its own. Nobody applies.",
                              "become known in this land", "ask an elder you have helped to speak for you");
                if (!a.Invited && !sect.OpenOn(day))
                    return No(r, Verdict.NoOpenTrial, "The trial is closed. It opens again in " + sect.DaysToNextTrial(day) + " days.", "come back on the day of the trial", "try a school that takes people any day");
                if (!fits)
                    return No(r, Verdict.WrongWay, "Your nature does not lean to what we teach. You would waste your years here.", "look for a sect of your own way", "a great master can sometimes open a second way");
                var least = sect.LeastTalent;
                if (sect.Own.HasValue && sect.Own.Value != a.Kin && least < Talent.Peak) least++;
                if (a.Recommended && least > Talent.Weak) least--;
                if (a.Talent < least)
                    return No(r, sect.Own.HasValue && sect.Own.Value != a.Kin && a.Talent >= sect.LeastTalent ? Verdict.PeopleNotTaken : Verdict.TalentTooLow,
                              sect.Own.HasValue && sect.Own.Value != a.Kin && a.Talent >= sect.LeastTalent ? "We teach our own first. A stranger must be better than they are." : "Your body carries too little for our methods.",
                              "a local school teaches the same first steps", "a master's recommendation lowers the bar", "break through once on your own, then come back");
            }
            if (!sect.Dark && (a.Name < -30 || a.Character < sect.WantsCharacter - 0.3f))
                return No(r, Verdict.BadName, "We have heard what you did. Not in our halls.", "repair your name in this land", "some doors never ask about the past");

            float mark = 0.4f * r.TalentMark + 0.4f * r.PracticeMark + 0.2f * (sect.Dark ? 0.5f : r.CharacterMark) + (a.Recommended ? 0.08f : 0f) + (a.Realm >= 2 ? 0.05f : 0f);
            if (!genius && mark < PassMark(sect.Tier))
            {
                string weak = r.PracticeMark <= r.TalentMark && r.PracticeMark <= r.CharacterMark ? "You were not ready for the practical trial." : r.TalentMark <= r.CharacterMark ? "Others with more talent stood beside you today." : "We watched how you treated the others.";
                return No(r, Verdict.FailedTrial, weak, "train and come back for the next trial", "join a lower sect and ask to move up later", "find a mentor");
            }
            r.Verdict = Verdict.Accepted;
            r.Starts = genius ? SectRank.Inner : a.ComesFromRank >= SectRank.Inner || mark > PassMark(sect.Tier) + 0.25f ? SectRank.Ordinary : SectRank.Outer;
            r.Why = genius ? "The elders rise from their seats." : "You are one of us from today.";
            r.WhatNow = Array.Empty<string>();
            return r;
        }

        public static float NpcPractice(in Applicant a, int day)
        {
            double luck = Dice.Fixed(a.Id, day, 71);
            return Clamp((float)(0.25 + 0.5 * luck + 0.06 * a.Realm + 0.05 * (int)a.Talent));
        }

        /// <summary>What someone does after a no. The same rules drive the villagers and what the game may suggest to the player.</summary>
        public static string AfterRejection(in Applicant a, int noes, FightingWill will)
        {
            if (will <= FightingWill.Low && noes >= 1) return "goes home";
            if (noes >= 4) return a.Character < 0.35f ? "dark sect" : will >= FightingWill.High ? "wanders alone" : "goes home";
            if (a.Character < 0.25f && noes >= 2) return "dark sect";
            return "tries another sect";
        }

        static TrialResult No(TrialResult r, Verdict v, string why, params string[] now) { r.Verdict = v; r.Why = why; r.WhatNow = now; r.Starts = SectRank.None; return r; }
        static float Clamp(float v) => v < 0f ? 0f : v > 1f ? 1f : v;
    }

    public enum SectEvent { None, Promoted, LastWarning, Expelled, CannotYet }

    /// <summary>One person's life inside a sect. Plain fields, so that it goes into a save as it is.</summary>
    [Serializable]
    public sealed class Membership
    {
        public string Sect = "";
        public SectRank Rank = SectRank.None;
        public int Points, PointsEver, JoinedDay, LastBreakthroughDay, WarnedDay = -1;
        public int Deeds;

        public const int YearDays = 365;
        static readonly int[] RealmFor = { 0, 1, 2, 3, 4, 5, 6 };   // the first continent holds realms up to 6 and a few hidden 7s
        static readonly int[] PointsFor = { 0, 0, 100, 600, 3000, 12000, 40000 };
        /// <summary>Seats, so that a sect is not all elders. 0: no limit.</summary>
        public static int Seats(SectRank r, int members) => r == SectRank.Master ? 1 : r == SectRank.Elder ? Math.Max(2, members / 40) : r == SectRank.Core ? Math.Max(3, members / 12) : r == SectRank.Inner ? Math.Max(5, members / 4) : 0;

        public void Join(string sect, SectRank rank, int day) { Sect = sect; Rank = rank; JoinedDay = LastBreakthroughDay = day; Points = PointsEver = 0; WarnedDay = -1; Deeds = 0; }
        public void Leave() { Sect = ""; Rank = SectRank.None; Points = 0; WarnedDay = -1; }

        public void Earn(int points) { if (points <= 0) return; Points += points; PointsEver += points; }
        public bool Spend(int points) { if (points < 0 || points > Points) return false; Points -= points; return true; }
        public void BrokeThrough(int day) { LastBreakthroughDay = day; WarnedDay = -1; }

        public static int MissionPoints(int difficulty) => difficulty <= 0 ? 0 : 10 * difficulty * difficulty;
        /// <summary>Price at the sect's hall. Grade 1 is Ordinary; a stranger's grade is never sold.</summary>
        public static int PriceOf(int grade) => 30 * grade * grade * grade;
        /// <summary>The highest grade a rank may ask for.</summary>
        public static int GradeOpenTo(SectRank r) => r == SectRank.None ? 0 : Math.Min(6, (int)r);

        public static bool MayDuel(int stagesA, int stagesB) => Math.Abs(stagesA - stagesB) < 3;
        /// <summary>Beating someone above you is worth more. Losing never costs points, so people dare to fight.</summary>
        public static int DuelPoints(bool won, int stagesA, int stagesB) => won ? Math.Max(5, 20 + 10 * (stagesB - stagesA)) : 0;

        public string Missing(SectRank next, int realm, int seatsTaken, int members)
        {
            if (next > SectRank.Master) return "there is nothing above";
            if (realm < RealmFor[(int)next]) return "a higher realm";
            if (PointsEver < PointsFor[(int)next]) return (PointsFor[(int)next] - PointsEver) + " more merit";
            int seats = Seats(next, members);
            if (seats > 0 && seatsTaken >= seats) return "an empty seat, or a won challenge";
            return null;
        }

        public SectEvent AskPromotion(int realm, int seatsTaken, int members)
        {
            if (Rank == SectRank.None || Rank == SectRank.Master || Missing(Rank + 1, realm, seatsTaken, members) != null) return SectEvent.CannotYet;
            Rank++;
            return SectEvent.Promoted;
        }

        /// <summary>Once a day. Only outer disciples can be sent away: three years without a breakthrough, with a warning half a year before.</summary>
        public SectEvent Day(int day)
        {
            if (Rank != SectRank.Outer) return SectEvent.None;
            int still = day - LastBreakthroughDay;
            if (still >= 3 * YearDays && WarnedDay >= 0 && day - WarnedDay >= YearDays / 2 - 1) { Leave(); return SectEvent.Expelled; }
            if (still >= 3 * YearDays - YearDays / 2 && WarnedDay < 0) { WarnedDay = day; return SectEvent.LastWarning; }
            return SectEvent.None;
        }

        /// <summary>How people of a land see you because of your sect: part of its name rubs off, more the higher you stand.</summary>
        public static int StandingFrom(int sectName, SectRank rank) => rank == SectRank.None ? 0 : (int)Math.Round(sectName * (0.1 + 0.08 * (int)rank));
        /// <summary>And back: what a member does moves the sect's name, more the higher they stand.</summary>
        public static double SectNameShift(int deed, SectRank rank, int members) => rank == SectRank.None ? 0 : deed * (int)rank / (10.0 + Math.Sqrt(Math.Max(1, members)));
    }
}
