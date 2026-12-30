using System;
using System.Collections.Generic;

namespace Ninefold.Rules.Folk
{
    public enum Status { Poor, Common, Comfortable, Rich, Noble }

    public sealed class RoomSlot
    {
        public int Id, House;
        public float Area;
        public bool Bed, Table, Storage;
        /// <summary>A double bed, for a couple.</summary>
        public bool Double;
        public bool Complete => Bed && Table && Storage;
    }

    public struct Sleeper
    {
        public int Id, Household;
        /// <summary>0 when single. Both must name each other to share a room.</summary>
        public int Spouse;
        /// <summary>For a child under three, whose cradle stands with this parent.</summary>
        public int Parent;
        public float Age;
        public Status Status;
    }

    public struct RoomNeed { public int Household; public float Area; public bool Double; public int For; }

    public sealed class RoomPlan
    {
        /// <summary>person id to room id</summary>
        public readonly Dictionary<int, int> RoomOf = new Dictionary<int, int>();
        /// <summary>What the builder still has to add. Never solved by putting two strangers in one room.</summary>
        public readonly List<RoomNeed> Missing = new List<RoomNeed>();
        /// <summary>Rooms in use that lack a bed, a table or storage.</summary>
        public readonly List<int> Unfinished = new List<int>();
    }

    /// <summary>Everyone has a room of their own (Samba, 2026-12-20). Couples share one; a child under three sleeps with a parent.</summary>
    public static class OwnRooms
    {
        public const float Smallest = 6f, CradleAge = 3f;
        public static float AreaFor(Status s, bool couple)
        {
            float one = s == Status.Noble ? 35f : s == Status.Rich ? 20f : s == Status.Comfortable ? 14f : s == Status.Common ? 10f : Smallest;
            return couple ? Math.Min(50f, one * 1.4f) : one;
        }

        /// <param name="houseOf">household to house id: a family stays under one roof.</param>
        /// <param name="before">Yesterday's plan. Nobody moves without a reason.</param>
        public static RoomPlan Assign(IList<Sleeper> people, IList<RoomSlot> rooms, IDictionary<int, int> houseOf, IDictionary<int, int> before = null)
        {
            var plan = new RoomPlan();
            var by = new Dictionary<int, Sleeper>(people.Count);
            foreach (var p in people) by[p.Id] = p;
            var free = new Dictionary<int, List<RoomSlot>>();
            var room = new Dictionary<int, RoomSlot>(rooms.Count);
            foreach (var r in rooms)
            {
                if (r.Area < Smallest) continue;
                room[r.Id] = r;
                if (!free.TryGetValue(r.House, out var l)) free[r.House] = l = new List<RoomSlot>();
                l.Add(r);
            }
            foreach (var l in free.Values) l.Sort((a, b) => a.Area != b.Area ? a.Area.CompareTo(b.Area) : a.Id.CompareTo(b.Id));

            // One entry per room wanted; the elder of a couple speaks for both.
            var heads = new List<Sleeper>();
            foreach (var p in people)
            {
                if (Cradle(p, by)) continue;
                if (Couple(p, by) && p.Spouse < p.Id) continue;
                heads.Add(p);
            }
            heads.Sort((a, b) => a.Status != b.Status ? b.Status.CompareTo(a.Status) : a.Age != b.Age ? b.Age.CompareTo(a.Age) : a.Id.CompareTo(b.Id));

            var settled = new HashSet<int>();
            if (before != null)
                foreach (var p in heads)
                {
                    bool two = Couple(p, by);
                    if (!before.TryGetValue(p.Id, out int id) && !(two && before.TryGetValue(p.Spouse, out id))) continue;
                    if (!room.TryGetValue(id, out var r) || !houseOf.TryGetValue(p.Household, out int h) || r.House != h || two && !r.Double) continue;
                    if (!free[h].Remove(r)) continue;
                    Take(plan, p, two, r); settled.Add(p.Id);
                }
            foreach (var p in heads)
            {
                if (settled.Contains(p.Id)) continue;
                bool two = Couple(p, by); float want = AreaFor(p.Status, two);
                RoomSlot best = null;
                if (houseOf.TryGetValue(p.Household, out int h) && free.TryGetValue(h, out var l))
                {
                    // The smallest that is big enough; else the biggest there is. Doubles are kept for couples.
                    foreach (var r in l)
                    {
                        if (two && !r.Double) continue;
                        if (best == null) { best = r; continue; }
                        bool fits = r.Area >= want, had = best.Area >= want;
                        if (!two && best.Double && !r.Double) { best = r; continue; }
                        if (!two && r.Double && !best.Double) continue;
                        if (!had && r.Area > best.Area || had && fits && r.Area < best.Area) best = r;
                    }
                    if (best != null) l.Remove(best);
                }
                if (best != null) Take(plan, p, two, best);
                else plan.Missing.Add(new RoomNeed { Household = p.Household, Area = want, Double = two, For = p.Id });
            }
            foreach (var p in people)
                if (Cradle(p, by) && plan.RoomOf.TryGetValue(p.Parent, out int with)) plan.RoomOf[p.Id] = with;
            return plan;
        }

        static bool Couple(in Sleeper p, Dictionary<int, Sleeper> by) => p.Spouse != 0 && by.TryGetValue(p.Spouse, out var s) && s.Spouse == p.Id && s.Household == p.Household;
        static bool Cradle(in Sleeper p, Dictionary<int, Sleeper> by) => p.Age < CradleAge && p.Parent != 0 && by.TryGetValue(p.Parent, out var m) && m.Household == p.Household;
        static void Take(RoomPlan plan, in Sleeper p, bool two, RoomSlot r)
        {
            plan.RoomOf[p.Id] = r.Id; if (two) plan.RoomOf[p.Spouse] = r.Id;
            if (!r.Complete) plan.Unfinished.Add(r.Id);
        }
    }

    public enum WayThrough { HouseDoor, ShopDoor, PublicDoor, Gate, HouseStair, ShopStair, PublicStair, GrandStair, Corridor }

    /// <summary>Widths a building must keep, so that a dozen people never jam (Samba's screenshot of 2026-12-20).</summary>
    public static class Widths
    {
        static readonly float[] Low = { 0.9f, 1.5f, 2f, 3f, 0.9f, 1.2f, 1.5f, 3f, 1.5f }, High = { 1.2f, 2f, 3f, 4f, 1.1f, 1.5f, 2.5f, 5f, 3f };
        public static float Least(WayThrough w) => Low[(int)w];
        public static float Most(WayThrough w) => High[(int)w];
        /// <summary>Null when fine, else what is wrong.</summary>
        public static string Check(WayThrough w, float width) => width < Low[(int)w] - 0.005f ? $"{w} is {width:0.00} m wide, needs {Low[(int)w]:0.0}" : width > High[(int)w] + 0.005f ? $"{w} is {width:0.00} m wide, at most {High[(int)w]:0.0}" : null;
        public static string CheckStair(int stepsBetweenLandings, bool railing, float clearOfWall) =>
            stepsBetweenLandings > 15 ? "no landing for " + stepsBetweenLandings + " steps" : !railing ? "no railing" : clearOfWall < 0f ? "runs into a wall" : null;
        /// <summary>How many people pass side by side. 0.75 m each, and never fewer than one.</summary>
        public static int Lanes(float width) => Math.Max(1, (int)(width / 0.75f));
    }
}
