using System;
using System.Collections.Generic;

namespace Ninefold.Rules.Folk
{
    public enum HidingPlace { Cave, Ruin, SecretRealm, Inheritance }

    /// <summary>
    /// Where arts are and how rare the great ones are (spec 12). Bands are levels 1-10, 11-20 ... 51-60, numbered 1 to 6.
    /// One instance per age; a new age has another seed, so an old life's knowledge leads nowhere.
    /// </summary>
    public sealed class HiddenArts
    {
        public static readonly int[] ArtsInBand = { 0, 40, 34, 26, 18, 10, 6 };
        public static readonly int[] TopLevel = { 0, 3, 4, 5, 6, 8, 9 };
        // place, then: bands 1-2, 3, 4, 5, 6
        static readonly double[,] Odds = { { 0.25, 0.03, 0, 0, 0 }, { 0.30, 0.20, 0.05, 0, 0 }, { 0, 0.25, 0.35, 0.12, 0.01 }, { 0, 0.10, 0.45, 0.30, 0.05 } };

        readonly int _age;
        readonly Dictionary<int, int> _left = new Dictionary<int, int>();
        public HiddenArts(int ageSeed)
        {
            _age = ageSeed;
            for (int b = 1; b <= 6; b++) for (int i = 0; i < ArtsInBand[b]; i++) _left[Id(b, i)] = Copies(b, i);
        }

        /// <summary>Art id: band times 100 plus its place in the band's list.</summary>
        public static int Id(int band, int index) => band * 100 + index;
        public static int BandOf(int art) => art / 100;
        public static int BandOfLevel(int level) => Math.Max(1, Math.Min(6, (level + 9) / 10));
        int Copies(int band, int i) => band <= 2 ? 1000000 : band == 3 ? 12 + (int)(Dice.Fixed(_age, band, i) * 10) : band == 4 ? 3 + (int)(Dice.Fixed(_age, band, i) * 3) : band == 5 ? 2 : 1;
        public int CopiesLeft(int art) => _left.TryGetValue(art, out int n) ? n : 0;

        /// <summary>What lies in this place in this age. 0: nothing. Opening it twice finds it empty, because the caller marks it open.</summary>
        public int Look(HidingPlace place, int placeId)
        {
            var d = new Dice(_age, placeId, 300 + (int)place);
            double r = d.Next(); int col = -1;
            for (int c = 0; c < 5; c++) { double p = Odds[(int)place, c]; if (r < p) { col = c; break; } r -= p; }
            if (col < 0) return 0;
            int band = col == 0 ? (d.Chance(0.55) ? 1 : 2) : col + 2;
            // First come: a source that a rival emptied is gone, and another of its band may still be there.
            int n = ArtsInBand[band], from = d.Whole(0, n);
            for (int k = 0; k < n; k++) { int art = Id(band, (from + k) % n); if (CopiesLeft(art) > 0) return art; }
            return 0;
        }
        /// <summary>False when someone was faster.</summary>
        public bool Take(int art) { int n = CopiesLeft(art); if (n <= 0) return false; if (n < 1000000) _left[art] = n - 1; return true; }
        /// <summary>Its owner died or gave it back to the world.</summary>
        public void Return(int art) { if (_left.TryGetValue(art, out int n) && n < Copies(BandOf(art), art % 100)) _left[art] = n + 1; }
        public Dictionary<int, int> Taken() { var t = new Dictionary<int, int>(); foreach (var k in _left) { int c = Copies(BandOf(k.Key), k.Key % 100); if (k.Value < c) t[k.Key] = c - k.Value; } return t; }
        public void SetTaken(Dictionary<int, int> t) { if (t != null) foreach (var k in t) if (_left.ContainsKey(k.Key)) _left[k.Key] = Math.Max(0, Copies(BandOf(k.Key), k.Key % 100) - k.Value); }

        // ---- how strong it is in your hands ----

        /// <summary>The highest skill level your realm lets you use: First Breath 2 ... Star Sovereign 9. None before Qi.</summary>
        public static int UsableLevel(int realm, int band) => realm < 2 ? 0 : Math.Min(TopLevel[Math.Max(1, Math.Min(6, band))], Math.Min(9, realm));
        /// <summary>Times the damage of your realm. A great art in weak hands is only a little better.</summary>
        public static double Power(int skillLevel, int realm, int band)
        {
            int l = Math.Min(skillLevel, UsableLevel(realm, band)); if (l <= 0) return 0;
            return (1 + 0.15 * (l - 1)) * (1 + 0.03 * (band - 1));
        }
        /// <summary>One great art in ten cannot be used early at all: it needs flight, Divine Sense or a body that survives it.</summary>
        public static bool NeedsItsRealm(int art) => BandOf(art) >= 4 && Dice.Fixed(art, 404) < 0.12;
        public static bool NpcMayKnow(int npcLevel, int art) => BandOf(art) <= BandOfLevel(npcLevel);
    }

    public enum MethodKind { Common, Sect, Secret, Great, Limitless }

    /// <summary>Cultivation methods: how fast you grow and how far they carry you.</summary>
    public static class Methods
    {
        public static int CarriesTo(MethodKind k) => k == MethodKind.Common ? 20 : k == MethodKind.Sect ? 35 : k == MethodKind.Secret ? 50 : k == MethodKind.Great ? 75 : int.MaxValue;
        /// <summary>Limitless starts slow and gains a tenth with every realm.</summary>
        public static double Speed(MethodKind k, int realm) => k == MethodKind.Common ? 1.0 : k == MethodKind.Sect ? 1.2 : k == MethodKind.Secret ? 1.4 : k == MethodKind.Great ? 1.6 : 1.0 + 0.1 * Math.Max(0, realm - 1);
        /// <param name="daysSinceChange">A new method: a fifth slower for one month.</param>
        /// <param name="insight">0 to 1. Only a player can push past the end of a method, slowly.</param>
        public static double Growth(MethodKind k, int realm, int level, float daysSinceChange, bool isPlayer, double insight)
        {
            double s = Speed(k, realm) * (daysSinceChange < 30f ? 0.8 : 1.0);
            if (level < CarriesTo(k)) return s;
            return isPlayer ? 0.12 * Math.Max(0, Math.Min(1, insight)) * s : 0;
        }
        /// <summary>
        /// The level at which this life meets a limitless manual if it goes looking, or 0 for never: 2 lives in 100 before level 10, 30 in 100 by level 60.
        /// The manual looks like any worn book, and nothing on screen may say otherwise.
        /// </summary>
        public static int LimitlessAt(int lifeSeed)
        {
            double r = Dice.Fixed(lifeSeed, 777);
            return r < 0.02 ? 1 + (int)(r / 0.02 * 9) : r < 0.30 ? 10 + (int)((r - 0.02) / 0.28 * 51) : 0;
        }
    }
}
