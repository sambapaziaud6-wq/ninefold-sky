using System;

namespace Ninefold.Rules.Folk
{
    public enum FoodFrom { None, Pantry, Workmates, Market, Tavern, Stall, Forage, Beg, Steal }

    /// <summary>Hunger, thirst, tiredness and cold of one villager, 100 full to 0 empty. Six floats, moved a few times a game day, never per frame.</summary>
    [Serializable]
    public struct BodyNeeds
    {
        public float Food, Water, Energy, Warmth;
        /// <summary>Days with no food at all left in the body.</summary>
        public float Starving, Parched;

        public static BodyNeeds Fresh => new BodyNeeds { Food = 85f, Water = 90f, Energy = 95f, Warmth = 100f };

        /// <summary>A long stretch is cut up, so catching up on ten days gives the same as ten single days.</summary>
        public void Pass(float hours, bool asleep, bool working, float feltCelsius, bool inside)
        {
            while (hours > 0f)
            {
                float h = Math.Min(1f, hours); hours -= h;
                Food = Down(Food, h * (asleep ? 1.6f : working ? 5f : 3.4f));
                Water = Down(Water, h * (asleep ? 2f : working ? 7f : 4.5f) * (feltCelsius > 28f ? 1.4f : 1f));
                Energy = asleep ? Math.Min(100f, Energy + h * 11f) : Down(Energy, h * (working ? 5.5f : 3.6f));
                float loss = inside ? -12f : feltCelsius < 5f ? (5f - feltCelsius) * 0.6f : -8f;
                Warmth = Math.Max(0f, Math.Min(100f, Warmth - loss * h));
                Starving = Food <= 0f ? Starving + h / 24f : Math.Max(0f, Starving - h / 12f);
                Parched = Water <= 0f ? Parched + h / 24f : 0f;
            }
        }
        public void Eat(float amount) => Food = Math.Min(100f, Food + amount);
        public void Drink() => Water = 100f;

        public bool LooksForFood => Food < 50f;
        public bool FoodFirst => Food < 25f;
        public bool TooWeakToWork => Food < 10f || Water < 5f || Energy < 5f;
        /// <summary>A person lives about three weeks without food and three days without water.</summary>
        public bool Dies => Starving > 21f || Parched > 3f;

        /// <summary>Where the next meal comes from. Stealing is for the desperate whose nature allows it.</summary>
        /// <param name="honesty">0 to 1, part of who they are.</param>
        public FoodFrom NextMeal(int pantryMeals, int coins, int mealPrice, bool marketOpen, bool tavernOpen, bool canForage, float honesty)
        {
            if (!LooksForFood) return FoodFrom.None;
            if (pantryMeals > 0) return FoodFrom.Pantry;
            if (coins >= mealPrice * 3 && tavernOpen) return FoodFrom.Tavern;
            if (coins >= mealPrice && marketOpen) return FoodFrom.Market;
            if (coins >= mealPrice && tavernOpen) return FoodFrom.Tavern;
            if (canForage) return FoodFrom.Forage;
            if (!FoodFirst) return FoodFrom.None;
            return honesty < 0.35f ? FoodFrom.Steal : FoodFrom.Beg;
        }
        static float Down(float v, float by) => v > by ? v - by : 0f;
    }

    /// <summary>A family's purse for one day: wage in, then food, rent, tax, clothes and tools out, and the rest saved.</summary>
    [Serializable]
    public struct Household
    {
        public int Coins, PantryMeals, RentOwed, TaxOwed, DaysToClothes;

        /// <summary>Coins for a working day at skill 0 to 100. Every full-time trade feeds its worker and one child.</summary>
        public static int Wage(Trade t, float skill)
        {
            float b;
            switch (t)
            {
                case Trade.Merchant: b = 11.5f; break;
                case Trade.Smith: case Trade.Healer: case Trade.Scholar: b = 10.5f; break;
                case Trade.TavernKeeper: case Trade.Guard: case Trade.Miner: case Trade.Elder: b = 9.8f; break;
                case Trade.Baker: case Trade.Hunter: case Trade.Herbalist: case Trade.Weaver: case Trade.Cook: case Trade.Priest: b = 9.5f; break;
                case Trade.Farmer: case Trade.Porter: b = 9f; break;
                default: return 0;
            }
            return (int)Math.Round(b * (0.7f + Math.Max(0f, Math.Min(100f, skill)) / 125f));
        }

        /// <summary>One day for the whole family. Food comes first, always; rent and tax wait when they must.</summary>
        /// <returns>Mouths that had nothing to eat today.</returns>
        public int Day(int wages, int mouths, int mealPrice, int rent, double taxRate, bool marketDay)
        {
            Coins += wages;
            TaxOwed += (int)Math.Round(wages * taxRate);
            RentOwed += rent;
            int hungry = 0, need = mouths * 2;
            // Market day: fill the pantry for three days when the purse allows.
            int want = marketDay ? need * 3 : Math.Max(0, need - PantryMeals);
            int buy = Math.Min(want, Coins / Math.Max(1, mealPrice));
            Coins -= buy * mealPrice; PantryMeals += buy;
            int eaten = Math.Min(need, PantryMeals); PantryMeals -= eaten;
            if (eaten < need) hungry = (need - eaten + 1) / 2;

            int keep = mouths * mealPrice * 4;
            RentOwed -= PayFrom(Math.Min(RentOwed, Math.Max(0, Coins - keep)));
            TaxOwed -= PayFrom(Math.Min(TaxOwed, Math.Max(0, Coins - keep)));
            if (--DaysToClothes <= 0 && Coins > keep * 3) { PayFrom(mouths * 4); DaysToClothes = 90; }
            return hungry;
        }
        int PayFrom(int c) { Coins -= c; return c; }

        public Status Status => Coins > 6000 ? Status.Rich : Coins > 1200 ? Status.Comfortable : Coins > 80 ? Status.Common : Status.Poor;
    }
}
