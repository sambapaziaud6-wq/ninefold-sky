using System;

namespace Ninefold.Rules.Folk
{
    /// <summary>Repeatable chance. The same seed gives the same run on every PC and in every session
    /// (string.GetHashCode does not), so a person asked twice answers the same and a save can be replayed.</summary>
    public sealed class Dice
    {
        ulong _state;
        public Dice(ulong seed) { _state = seed; }
        public Dice(int a, int b = 0, int c = 0) { _state = Key(a, b, c); }

        public ulong State { get => _state; set => _state = value; }

        public ulong NextBits() { unchecked { _state += 0x9E3779B97F4A7C15UL; return Mix(_state); } }
        /// <summary>0 up to, not including, 1.</summary>
        public double Next() => (NextBits() >> 11) * (1.0 / 9007199254740992.0);
        public double Between(double low, double high) => low + (high - low) * Next();
        /// <summary>low up to, not including, high.</summary>
        public int Whole(int low, int high) => high <= low ? low : low + (int)(Next() * (high - low));
        public bool Chance(double p) => Next() < p;

        public static ulong Mix(ulong z)
        {
            unchecked
            {
                z = (z ^ (z >> 30)) * 0xBF58476D1CE4E5B9UL;
                z = (z ^ (z >> 27)) * 0x94D049BB133111EBUL;
                return z ^ (z >> 31);
            }
        }
        public static ulong Key(int a, int b = 0, int c = 0)
        {
            unchecked { return Mix(Mix(Mix((uint)a + 0x9E3779B97F4A7C15UL) ^ (uint)b) + (uint)c * 0xD6E8FEB86659FD93UL); }
        }
        /// <summary>A fixed 0 to 1 for this person and this question.</summary>
        public static double Fixed(int a, int b = 0, int c = 0) => (Key(a, b, c) >> 11) * (1.0 / 9007199254740992.0);
        public static int Name(string s)
        {
            unchecked { uint h = 2166136261u; if (s != null) foreach (char ch in s) h = (h ^ ch) * 16777619u; return (int)h; }
        }
    }
}
