using System;

namespace Ninefold.Rules.Folk
{
    public enum Trade { None, Child, Farmer, Baker, Merchant, Smith, TavernKeeper, Guard, Hunter, Miner, Weaver, Herbalist, Cook, Porter, Scholar, Healer, Elder, Priest }
    public enum Doing { Sleep, Wash, Eat, Walk, Work, Market, Rest, Friends, Tavern, Lesson, Play, Pray }
    public enum Where { OwnRoom, HomeTable, Workplace, Market, Square, Tavern, Shrine, School }
    public enum Route { MainRoad, SideStreet, Alley, BackRoad }

    public struct Block { public float From, To; public Doing Doing; public Where Where; }

    /// <summary>
    /// A person's day, worked out from who they are and the date: nothing to save, and the same whether they are near or a town away.
    /// Work hours differ by trade and each person starts a little earlier or later, so that streets and doors never fill all at once.
    /// </summary>
    public sealed class DayPlan
    {
        public const int Max = 14;
        public readonly Block[] Blocks = new Block[Max];
        public int Count;
        public Route Route;

        /// <summary>From 6 to 18: dawn to dusk in the fields follows the sun.</summary>
        public static void Hours(Trade t, float sunrise, float sunset, int guardShift, out float from, out float to)
        {
            switch (t)
            {
                case Trade.Farmer: from = sunrise; to = Math.Min(sunset, sunrise + 11f); return;
                case Trade.Baker: from = 4f; to = 12f; return;
                case Trade.Merchant: from = 9.5f; to = 18.5f; return;
                case Trade.Smith: from = 7.5f; to = Math.Max(16f, Math.Min(18.5f, sunset)); return;
                case Trade.TavernKeeper: from = 15f; to = 24f; return;
                case Trade.Cook: from = 10f; to = 20f; return;
                case Trade.Guard: from = 6f * guardShift; to = from + 6f; return;
                case Trade.Hunter: from = Math.Max(4f, sunrise - 1f); to = from + 8f; return;
                case Trade.Miner: from = 6.5f; to = 15.5f; return;
                case Trade.Porter: from = 7f; to = 16f; return;
                case Trade.Herbalist: from = sunrise + 0.5f; to = from + 8f; return;
                case Trade.Elder: from = 10f; to = 15f; return;
                default: from = 8f; to = 17f; return;
            }
        }

        /// <summary>A post is never empty: with four or more guards all four watches are filled. The night moves on every ten days.</summary>
        public static int GuardShift(int placeInRoster, int day) => (placeInRoster + day / 10) & 3;

        /// <param name="placeInRoster">Guards: 0, 1, 2... within their settlement.</param>
        public void Make(int id, Trade trade, float age, int day, float sunrise, float sunset, int placeInRoster = 0, bool marketDay = false)
        {
            Count = 0;
            Route = PickRoute(id, trade, day);
            // Up to 25 minutes either way for good, up to 5 more from day to day.
            float own = (float)(Dice.Fixed(id, 11) - 0.5) * 0.83f + (float)(Dice.Fixed(id, 12, day) - 0.5) * 0.17f;
            bool child = trade == Trade.Child || age < 12f;
            bool idle = trade == Trade.None || age < 5f;
            bool rest = !child && trade != Trade.Guard && trade != Trade.TavernKeeper && (day + Fix(id, 13, 7)) % 7 == 0;

            if (child) { ChildDay(own, age); return; }
            float from, to;
            if (idle || rest) { from = 9f; to = 17f; }
            else Hours(trade, sunrise, sunset, GuardShift(placeInRoster, day), out from, out to);
            // Old hands work shorter days.
            if (age > 65f && trade != Trade.Elder) to = from + (to - from) * 0.65f;
            // A watch starts on the hour, so that nobody leaves the post empty; everyone else drifts.
            if (trade != Trade.Guard || idle || rest) { from += own; to = Math.Min(24f, to + own); }

            // Awake long enough before work to wash and eat, then a day of about sixteen hours with work inside it.
            float up = from - 1.5f - (float)Dice.Fixed(id, 14) * 0.4f;
            // Late work (tavern, evening watch): to bed two hours after closing, and up late.
            if (to >= 22f) up = to + 2f - 16f;
            float bed = up + 16f;
            float walk = 0.3f;

            float t = up;
            Add(t, t += 0.3f, Doing.Wash, Where.OwnRoom);
            Add(t, t += 0.5f, Doing.Eat, Where.HomeTable);
            if (idle || rest)
            {
                Add(t, 10.5f + own, Doing.Rest, Where.OwnRoom); t = 10.5f + own;
                Add(t, 12f + own, rest && Fix(id, 15, 3) == 0 ? Doing.Pray : marketDay ? Doing.Market : Doing.Friends, rest && Fix(id, 15, 3) == 0 ? Where.Shrine : marketDay ? Where.Market : Where.Square); t = 12f + own;
                Add(t, t += 0.8f, Doing.Eat, Where.HomeTable);
                Add(t, 17f + own, Doing.Friends, Where.Square); t = 17f + own;
            }
            else
            {
                Add(t, from - walk, Doing.Rest, Where.HomeTable);
                Add(from - walk, from, Doing.Walk, Where.Workplace);
                float lunch = from + (to - from) * 0.5f + (float)(Dice.Fixed(id, 16) - 0.5) * 1.4f;
                bool shortWork = to - from <= 6.01f;
                if (shortWork) Add(from, to, Doing.Work, Where.Workplace);     // no break inside a watch
                else
                {
                    Add(from, lunch, Doing.Work, Where.Workplace);
                    Add(lunch, lunch + 0.6f, Doing.Eat, Fix(id, 17, 4) == 0 ? Where.Tavern : Where.Workplace);
                    Add(lunch + 0.6f, to, Doing.Work, Where.Workplace);
                }
                t = to;
                if (marketDay && Fix(id, 18, 2) == 0 && bed - t > 4f) Add(t, t += 0.7f, Doing.Market, Where.Market);
                Add(t, t += walk, Doing.Walk, Where.HomeTable);
            }
            float supper = Math.Max(t, Math.Min(bed - 2f, t + 0.4f));
            Add(t, supper, Doing.Rest, Where.HomeTable); t = supper;
            Add(t, t += 0.7f, Doing.Eat, Where.HomeTable);
            float evening = bed - 0.5f;
            if (evening > t)
            {
                bool tavern = Dice.Fixed(id, 19, day) < 0.25 && trade != Trade.TavernKeeper && age >= 18f && Clock(t) >= 15f && Clock(t) < 22f;
                Add(t, evening, tavern ? Doing.Tavern : Doing.Rest, tavern ? Where.Tavern : Where.HomeTable);
                t = evening;
            }
            Add(t, bed, Doing.Wash, Where.OwnRoom);
            Add(bed, up + 24f, Doing.Sleep, Where.OwnRoom);
        }

        void ChildDay(float own, float age)
        {
            float up = 7f + own;
            Add(up, up + 0.3f, Doing.Wash, Where.OwnRoom);
            Add(up + 0.3f, up + 1f, Doing.Eat, Where.HomeTable);
            if (age >= 6f) { Add(up + 1f, up + 1.3f, Doing.Walk, Where.School); Add(up + 1.3f, up + 5f, Doing.Lesson, Where.School); }
            else Add(up + 1f, up + 5f, Doing.Play, Where.HomeTable);
            Add(up + 5f, up + 5.7f, Doing.Eat, Where.HomeTable);
            Add(up + 5.7f, up + 11f, Doing.Play, Where.Square);
            Add(up + 11f, up + 11.7f, Doing.Eat, Where.HomeTable);
            Add(up + 11.7f, up + 13.5f, Doing.Rest, Where.HomeTable);
            Add(up + 13.5f, up + 24f, Doing.Sleep, Where.OwnRoom);
        }

        /// <summary>What they are doing at this hour, 0 to 24. The last block runs past midnight into the morning.</summary>
        public Block At(float hour)
        {
            float first = Blocks[0].From;
            while (hour < first) hour += 24f;
            while (hour >= first + 24f) hour -= 24f;
            for (int i = Count - 1; i > 0; i--) if (hour >= Blocks[i].From) return Blocks[i];
            return Blocks[0];
        }

        public static float Clock(float h) { h %= 24f; return h < 0f ? h + 24f : h; }

        static Route PickRoute(int id, Trade t, int day)
        {
            double r = Dice.Fixed(id, 21, day / 5);
            switch (t)
            {
                case Trade.Merchant: case Trade.Porter: return r < 0.8 ? Route.MainRoad : Route.SideStreet;
                case Trade.Farmer: case Trade.Hunter: case Trade.Herbalist: case Trade.Miner: return r < 0.6 ? Route.BackRoad : r < 0.85 ? Route.SideStreet : Route.MainRoad;
                case Trade.Guard: return r < 0.4 ? Route.MainRoad : r < 0.7 ? Route.SideStreet : Route.Alley;
                default: return r < 0.35 ? Route.MainRoad : r < 0.75 ? Route.SideStreet : Route.Alley;
            }
        }
        static int Fix(int id, int q, int n) => (int)(Dice.Fixed(id, q) * n);
        void Add(float from, float to, Doing d, Where w) { if (to - from > 0.01f && Count < Max) Blocks[Count++] = new Block { From = from, To = to, Doing = d, Where = w }; }
    }
}
