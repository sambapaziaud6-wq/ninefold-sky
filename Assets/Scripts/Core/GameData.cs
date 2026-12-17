using System;
using UnityEngine;

namespace Ninefold
{
    public enum Race { Human, Elf, Beastkin, Dwarf, Spiritborn }
    public enum PathClass { Mage, Swordsman, MartialArtist, Elementalist }
    public enum Element { None, Fire, Water, Wind, Earth, Lightning }

    [Serializable]
    public class RaceInfo
    {
        public Race race;
        public string name;
        public string strength;
        public string weakness;
        public float adultHeight;   // metres
        public int lifespan;        // natural years
        public float xpMultiplier = 1f;
        public float magicPower = 1f;
        public float physicalPower = 1f;
        public float maxHealthMul = 1f;
        public float speedMul = 1f;
        public Color skin;
    }

    [Serializable]
    public class ClassInfo
    {
        public PathClass cls;
        public string name;
        public string weapon;
        public string[] startingSkills;
    }

    [Serializable]
    public class RealmInfo
    {
        public string name;
        public int minLevel;
        public int maxLevel;
        public int lifespanBonus;
        public string unlock;
    }

    /// <summary>All static design data for Chapter One, matching the design document.</summary>
    public static class GameData
    {
        public const int MaxLevel = 50;
        public const float StartAge = 3f;
        public const float AdultAge = 20f;
        public const float RealSecondsPerYear = 600f;    // 10 real minutes = 1 year of life
        public const float RealSecondsPerDay = 1440f;    // 24 real minutes = 1 in-game day

        public static readonly RaceInfo[] Races =
        {
            new RaceInfo { race = Race.Human, name = "Human", strength = "Balanced; levels up 10% faster", weakness = "No special affinity",
                adultHeight = 1.75f, lifespan = 80, xpMultiplier = 1.1f, skin = new Color(0.93f, 0.76f, 0.62f) },
            new RaceInfo { race = Race.Elf, name = "Elf", strength = "+30% spell power, +25% mana", weakness = "-15% physical strength",
                adultHeight = 1.85f, lifespan = 400, magicPower = 1.3f, physicalPower = 0.85f, skin = new Color(0.96f, 0.88f, 0.78f) },
            new RaceInfo { race = Race.Beastkin, name = "Beastkin", strength = "+30% strength, +20% speed", weakness = "-20% mana",
                adultHeight = 1.90f, lifespan = 90, physicalPower = 1.3f, magicPower = 0.8f, speedMul = 1.2f, skin = new Color(0.72f, 0.52f, 0.36f) },
            new RaceInfo { race = Race.Dwarf, name = "Dwarf", strength = "Earth magic and defence; +30% health", weakness = "-15% speed",
                adultHeight = 1.35f, lifespan = 250, maxHealthMul = 1.3f, speedMul = 0.85f, skin = new Color(0.85f, 0.64f, 0.52f) },
            new RaceInfo { race = Race.Spiritborn, name = "Spiritborn", strength = "One chosen element at +50%", weakness = "-30% to the opposite element",
                adultHeight = 1.70f, lifespan = 150, magicPower = 1.15f, skin = new Color(0.74f, 0.84f, 0.95f) },
        };

        public static readonly ClassInfo[] Classes =
        {
            new ClassInfo { cls = PathClass.Mage, name = "Mage", weapon = "Staff", startingSkills = new[] { "Spirit Bolt", "Mana Shield" } },
            new ClassInfo { cls = PathClass.Swordsman, name = "Swordsman", weapon = "Sword", startingSkills = new[] { "Rising Slash", "Parry" } },
            new ClassInfo { cls = PathClass.MartialArtist, name = "Martial Artist", weapon = "Fists", startingSkills = new[] { "Iron Palm", "Stone Skin" } },
            new ClassInfo { cls = PathClass.Elementalist, name = "Elementalist", weapon = "Element", startingSkills = new[] { "Element Burst", "Element Ward" } },
        };

        public static readonly RealmInfo[] Realms =
        {
            new RealmInfo { name = "Mortal Shell",  minLevel = 1,  maxLevel = 9,  lifespanBonus = 0,   unlock = "Basic attacks, first class skill" },
            new RealmInfo { name = "Awakened Vein", minLevel = 10, maxLevel = 19, lifespanBonus = 20,  unlock = "Run faster, sense spirit beasts" },
            new RealmInfo { name = "Flowing Core",  minLevel = 20, maxLevel = 29, lifespanBonus = 50,  unlock = "Double jump, stronger skills" },
            new RealmInfo { name = "Radiant Soul",  minLevel = 30, maxLevel = 39, lifespanBonus = 100, unlock = "Aura, short flight bursts" },
            new RealmInfo { name = "Sky Sovereign", minLevel = 40, maxLevel = 50, lifespanBonus = 200, unlock = "Signature technique, Ascension Trial" },
        };

        public static RaceInfo GetRace(Race r) => Races[(int)r];
        public static ClassInfo GetClass(PathClass c) => Classes[(int)c];

        public static int RealmIndexForLevel(int level)
        {
            for (int i = Realms.Length - 1; i >= 0; i--)
                if (level >= Realms[i].minLevel) return i;
            return 0;
        }

        public static RealmInfo RealmForLevel(int level) => Realms[RealmIndexForLevel(level)];

        /// <summary>Experience needed to go from this level to the next.</summary>
        public static int XpToNext(int level) => Mathf.RoundToInt(40f * Mathf.Pow(level, 1.45f));

        /// <summary>Total lifespan = race lifespan + bonus of every realm reached.</summary>
        public static int Lifespan(Race race, int realmIndex)
        {
            int total = GetRace(race).lifespan;
            for (int i = 0; i <= realmIndex; i++) total += Realms[i].lifespanBonus;
            return total;
        }

        /// <summary>Body height as a fraction of adult height. Depends only on age.</summary>
        public static float GrowthFraction(float age)
        {
            if (age >= AdultAge) return 1f;
            float t = Mathf.InverseLerp(StartAge, AdultAge, Mathf.Max(age, StartAge));
            return Mathf.Lerp(0.5f, 1f, Mathf.SmoothStep(0f, 1f, t));
        }

        /// <summary>Forward stoop in degrees for elders, after 60.</summary>
        public static float StoopDegrees(float age) => Mathf.Clamp((age - 60f) * 0.4f, 0f, 12f);

        public static Element Opposite(Element e) => e switch
        {
            Element.Fire => Element.Water,
            Element.Water => Element.Fire,
            Element.Wind => Element.Earth,
            Element.Earth => Element.Wind,
            Element.Lightning => Element.Earth,
            _ => Element.None,
        };
    }
}
