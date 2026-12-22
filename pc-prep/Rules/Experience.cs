using System;

namespace Ninefold.Rules
{
    public enum FoeRank { Normal, Elite, Boss }

    /// <summary>XP from kills (spec 04 section 2, bug B18).</summary>
    public static class Experience
    {
        public const float DefaultGlobalRate = 3f;

        public static double Base(int level, FoeRank rank = FoeRank.Normal)
        {
            double factor = rank == FoeRank.Boss ? 8 : rank == FoeRank.Elite ? 2.5 : 1;
            return 20 * Math.Pow(level, 1.5) * factor;
        }

        public static double ToNext(int level) => 100 * Math.Pow(level, 1.8);

        public static double GapFactor(int foeLevel, int myLevel)
        {
            int gap = foeLevel - myLevel;
            if (gap >= 10) return 3;
            if (gap >= 5) return 2;
            if (gap >= 1) return 1.4;
            if (gap >= -4) return 1;
            if (gap >= -9) return 0.5;
            if (gap >= -19) return 0.1;
            return 0;
        }

        /// <param name="damageShare">0 to 1: the part of the damage the player and companions dealt.</param>
        /// <param name="personalRate">Species, bloodline and genius multipliers together.</param>
        public static int ForKill(int foeLevel, int myLevel, FoeRank rank = FoeRank.Normal,
            double damageShare = 1, double personalRate = 1, double globalRate = DefaultGlobalRate)
        {
            double share = Math.Max(0, Math.Min(1, damageShare));
            return (int)Math.Round(Base(foeLevel, rank) * GapFactor(foeLevel, myLevel) * share * personalRate * globalRate);
        }
    }
}
