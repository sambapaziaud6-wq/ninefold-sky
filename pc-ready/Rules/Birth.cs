namespace Ninefold.Rules.Folk
{
    public enum FightingWill { None, Low, Moderate, High, Extreme }

    /// <summary>What a villager is born with. The player has their own roll (the paths thread's birth card) and never uses this.</summary>
    public static class Birth
    {
        // Samba, 2026-12-20: none 99.9%, weak 0.09%, average 0.009%, strong 0.0009%, heavenly 0.00001%. Rounded up at the first step.
        public static Talent Root(double roll) => roll < 1e-7 ? Talent.Peak : roll < 1e-7 + 9e-6 ? Talent.Top : roll < 1e-7 + 9.9e-5 ? Talent.Ordinary : roll < 1e-7 + 9.99e-4 ? Talent.Weak : Talent.None;

        public static FightingWill Will(double roll) => roll < 0.003 ? FightingWill.Extreme : roll < 0.02 ? FightingWill.High : roll < 0.095 ? FightingWill.Moderate : roll < 0.345 ? FightingWill.Low : FightingWill.None;

        /// <summary>With a root and no will, someone still never fights: a healer, a smith, a formation master.</summary>
        public static bool SeeksASect(Talent t, FightingWill w, float age) => t >= Talent.Weak && age >= 12f && age < 40f && (w >= FightingWill.Moderate || t >= Talent.Ordinary);

        /// <summary>
        /// 15,000 people with these odds are about 15 cultivators, too few for 19 sects. The people you can meet stand for a land of millions,
        /// so sects fill from all of it. How many newcomers a sect finds in a year at its gate:
        /// </summary>
        public static int NewcomersAYear(SectTier t) => t == SectTier.Great ? 6 : t == SectTier.FirstClass ? 20 : t == SectTier.Hidden ? 1 : 30;

        /// <summary>The talent of a newcomer who already came to a sect's gate, which nobody does without a root.</summary>
        public static Talent NewcomerTalent(double roll) => roll < 0.0005 ? Talent.Peak : roll < 0.012 ? Talent.Top : roll < 0.05 ? Talent.Advanced : roll < 0.25 ? Talent.Ordinary : Talent.Weak;
    }
}
