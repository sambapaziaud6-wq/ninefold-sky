using System;

namespace Ninefold.Rules
{
    /// <summary>Who has heard what inside a settlement (spec 05, bug B23). Travel between places is done by carriers.</summary>
    public static class NewsSpread
    {
        /// <summary>Share of residents who have heard, 0 to 1.</summary>
        public static double Share(int importance, double hoursSinceArrival)
        {
            if (hoursSinceArrival <= 0) return 0;
            double t = importance >= 5 ? 1 : importance == 4 ? 4 : importance == 3 ? 12 : importance == 2 ? 36 : 72;
            double share = 1 - Math.Exp(-hoursSinceArrival / t);
            return importance <= 1 ? Math.Min(0.6, share) : share;
        }

        /// <summary>
        /// The same person always gives the same answer, and never un-hears something.
        /// </summary>
        /// <param name="directlyInvolved">Family, neighbours and the people the news is about.</param>
        /// <param name="wellConnected">Tavern keeper, chief, gossip: three times sooner.</param>
        public static bool Knows(int npcId, int newsId, int importance, double hoursSinceArrival,
            bool directlyInvolved = false, bool wellConnected = false)
        {
            if (hoursSinceArrival < 0) return false;
            if (directlyInvolved) return true;
            double hours = wellConnected ? hoursSinceArrival * 3 : hoursSinceArrival;
            return Roll(npcId, newsId) < Share(importance, hours);
        }

        public static bool StillBringsUp(int importance, double daysOld) => daysOld <= 3 * importance;

        public static bool StillRemembers(int importance, double daysOld) => importance >= 5 || daysOld <= 20 * importance;

        // string and object hash codes can change between runs, so this mixes the bits itself.
        private static double Roll(int npcId, int newsId)
        {
            unchecked
            {
                uint h = (uint)npcId * 2654435761u ^ (uint)newsId * 2246822519u;
                h ^= h >> 15; h *= 2246822519u;
                h ^= h >> 13; h *= 3266489917u;
                h ^= h >> 16;
                return h / 4294967296.0;
            }
        }
    }
}
