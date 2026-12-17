using System;
using System.IO;
using UnityEngine;

namespace Ninefold
{
    /// <summary>Everything about the current life. Saved to disk; erased on death.</summary>
    [Serializable]
    public class LifeState
    {
        public string characterName = "Wanderer";
        public Race race;
        public PathClass pathClass;
        public Element element;
        public float age = GameData.StartAge;
        public float dayTime = 8f;          // hour of day, 0-24
        public int day = 1;
        public int level = 1;
        public int xp;
        public float health = 100f;
        public float energy = 100f;
        public int coins = 10;
        public Vector3 position;
        public bool hasPosition;
        public string[] regionsFound = new string[0];

        public RaceInfo Race => GameData.GetRace(race);
        public ClassInfo Class => GameData.GetClass(pathClass);
        public int RealmIndex => GameData.RealmIndexForLevel(level);
        public RealmInfo Realm => GameData.RealmForLevel(level);
        public int Lifespan => GameData.Lifespan(race, RealmIndex);
        public float MaxHealth => (80f + level * 12f) * Race.maxHealthMul;
        public float Height => Race.adultHeight * GameData.GrowthFraction(age);

        /// <summary>Adds experience. Crossing into a new realm needs a breakthrough, so XP caps at a realm's last level.</summary>
        public bool AddXp(int amount, out bool atRealmGate)
        {
            atRealmGate = false;
            if (level >= GameData.MaxLevel) return false;
            xp += Mathf.RoundToInt(amount * Race.xpMultiplier);
            bool leveled = false;
            while (xp >= GameData.XpToNext(level) && level < GameData.MaxLevel)
            {
                if (level == Realm.maxLevel) { xp = GameData.XpToNext(level); atRealmGate = true; break; }
                xp -= GameData.XpToNext(level);
                level++;
                leveled = true;
                health = MaxHealth;
            }
            return leveled;
        }

        public bool ReadyForBreakthrough => level == Realm.maxLevel && level < GameData.MaxLevel && xp >= GameData.XpToNext(level);

        public void AddRegion(string region)
        {
            if (Array.IndexOf(regionsFound, region) >= 0) return;
            var list = new string[regionsFound.Length + 1];
            regionsFound.CopyTo(list, 0);
            list[regionsFound.Length] = region;
            regionsFound = list;
        }
    }

    /// <summary>Summary shown on the Rebirth screen after a life ends.</summary>
    [Serializable]
    public class LifeSummary
    {
        public string name, race, cls, realm, cause;
        public int level, ageReached;
        public string[] regions;
    }

    public static class SaveSystem
    {
        static string PathFor => System.IO.Path.Combine(Application.persistentDataPath, "life.json");

        public static bool HasLife => File.Exists(PathFor);

        public static void Save(LifeState s)
        {
            try { File.WriteAllText(PathFor, JsonUtility.ToJson(s)); }
            catch (Exception e) { Debug.LogWarning("Save failed: " + e.Message); }
        }

        public static LifeState Load()
        {
            try { return HasLife ? JsonUtility.FromJson<LifeState>(File.ReadAllText(PathFor)) : null; }
            catch { return null; }
        }

        /// <summary>Permadeath: the save is erased for good.</summary>
        public static void Erase()
        {
            if (HasLife) File.Delete(PathFor);
        }
    }
}
