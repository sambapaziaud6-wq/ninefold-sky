using System;

namespace Ninefold.Rules
{
    public enum BarColour { Grey, PaleBlue, Green, WhiteGreen, Amber, Orange, Red, DarkRed }
    public enum Reading { ColourOnly, RealmOnly, Exact, False }

    public struct Being
    {
        public int Level;
        /// <summary>Position on the 15-realm ladder. The game's own level table fills this in.</summary>
        public int Realm;
        public float Soul;
        public float PerceptionSkill;
        public float ConcealSkill;
        public bool IsConcealing;
        /// <summary>The level a concealer pretends to have.</summary>
        public int ShownLevel;
        public int ShownRealm;
        public bool AuraReleased;
        public bool IsBeast;
    }

    public struct LevelReading
    {
        public Reading Kind;
        public BarColour Colour;
        /// <summary>Set when the level text may be shown.</summary>
        public int? Level;
        /// <summary>Set when the realm name may be shown.</summary>
        public int? Realm;
    }

    /// <summary>
    /// What one being can tell about another's strength (spec 02, bug B25).
    /// The bar, NPC decisions and the minimap all call this, so they always agree.
    /// </summary>
    public static class Perception
    {
        /// <summary>Soul Sea, the 6th realm.</summary>
        public const int DivineSenseRealm = 6;
        private const float ProbeBonus = 1.5f;
        private const float ConcealBonus = 1.5f;
        private const float RealmOnlyFraction = 0.8f;

        public static LevelReading Read(Being me, Being target, bool probing = false)
        {
            bool hasDivineSense = me.Realm >= DivineSenseRealm;
            bool concealing = target.IsConcealing && !target.IsBeast && !target.AuraReleased;
            float read = me.Soul * (1f + me.PerceptionSkill / 100f) * (probing && hasDivineSense ? ProbeBonus : 1f);
            float hide = target.Soul * (1f + target.ConcealSkill / 100f) * (concealing ? ConcealBonus : 1f);

            bool seesThrough = read >= hide;
            if (concealing && !seesThrough)
                return new LevelReading
                {
                    Kind = Reading.False,
                    Colour = Colour(me.Level, me.Realm, target.ShownLevel, target.ShownRealm),
                    Level = target.ShownLevel <= me.Level ? target.ShownLevel : (int?)null,
                    Realm = target.ShownLevel <= me.Level ? target.ShownRealm : (int?)null
                };

            var result = new LevelReading { Colour = Colour(me.Level, me.Realm, target.Level, target.Realm) };
            bool weakerOrEqual = target.Level <= me.Level;
            if (weakerOrEqual && (target.IsBeast || seesThrough) || hasDivineSense && seesThrough)
            {
                result.Kind = Reading.Exact;
                result.Level = target.Level;
                result.Realm = target.Realm;
            }
            else if (hasDivineSense && read >= RealmOnlyFraction * hide)
            {
                result.Kind = Reading.RealmOnly;
                result.Realm = target.Realm;
            }
            return result;
        }

        /// <summary>Each great realm between the two pushes the colour at least one step from white-green.</summary>
        public static BarColour Colour(int myLevel, int myRealm, int level, int realm)
        {
            int gap = level - myLevel;
            int step = gap >= 20 ? 4 : gap >= 10 ? 3 : gap >= 4 ? 2 : gap >= 1 ? 1
                : gap == 0 ? 0 : gap >= -5 ? -1 : gap >= -19 ? -2 : -3;
            int realms = realm - myRealm;
            if (gap > 0) step = Math.Max(step, Math.Min(4, realms));
            if (gap < 0) step = Math.Min(step, Math.Max(-3, realms));
            return (BarColour)(step + (int)BarColour.WhiteGreen);
        }
    }
}
