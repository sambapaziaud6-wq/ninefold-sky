using System;
using UnityEngine;

namespace Ninefold
{
    public enum GamePhase { Creation, Playing, Rebirth }

    /// <summary>
    /// Runs the two clocks (sky and life), autosave, levelling and permadeath.
    /// Both clocks keep running in every menu and while sleeping; only closing the game stops them.
    /// </summary>
    public class GameManager : MonoBehaviour
    {
        public static GameManager I { get; private set; }

        public GamePhase Phase { get; private set; } = GamePhase.Creation;
        public LifeState Life { get; private set; }
        public LifeSummary LastLife { get; private set; }

        public event Action OnLifeStarted;
        public event Action OnLifeEnded;
        public event Action<string> OnToast;

        public float timeScale = 1f;   // debug speed-up for the life and sky clocks
        float autosaveTimer;

        void Awake()
        {
            I = this;
            var saved = SaveSystem.Load();
            if (saved != null) { Life = saved; Phase = GamePhase.Playing; }
        }

        public void BeginLife(string name, Race race, PathClass cls, Element element)
        {
            Life = new LifeState { characterName = string.IsNullOrWhiteSpace(name) ? "Wanderer" : name.Trim(), race = race, pathClass = cls, element = element };
            Life.health = Life.MaxHealth;
            Phase = GamePhase.Playing;
            SaveSystem.Save(Life);
            OnLifeStarted?.Invoke();
            Toast($"You are born in Willowmere Village as a {Life.Race.name} {Life.Class.name}.");
        }

        void Update()
        {
            if (Phase != GamePhase.Playing || Life == null) return;
            float dt = Time.unscaledDeltaTime * timeScale;

            // Life clock: age always advances.
            Life.age += dt / GameData.RealSecondsPerYear;
            // Sky clock: day and night.
            Life.dayTime += dt * 24f / GameData.RealSecondsPerDay;
            if (Life.dayTime >= 24f) { Life.dayTime -= 24f; Life.day++; }

            Life.energy = Mathf.Max(0f, Life.energy - dt * 0.05f);

            if (Life.age >= Life.Lifespan) { Die("old age"); return; }

            autosaveTimer += Time.unscaledDeltaTime;
            if (autosaveTimer > 60f) { autosaveTimer = 0f; SaveSystem.Save(Life); }
        }

        void OnApplicationQuit() { if (Phase == GamePhase.Playing && Life != null) SaveSystem.Save(Life); }
        void OnApplicationPause(bool paused) { if (paused && Phase == GamePhase.Playing && Life != null) SaveSystem.Save(Life); }

        public void GainXp(int amount, string reason)
        {
            if (Life == null) return;
            int before = Life.level;
            Life.AddXp(amount, out bool gate);
            if (Life.level > before) Toast($"Level {Life.level}! ({reason})");
            if (gate) Toast("You have reached the peak of your realm. Meditate at the stone to break through.");
        }

        public bool TryBreakthrough()
        {
            if (Life == null || !Life.ReadyForBreakthrough) return false;
            // 70% success; failure costs a third of the bar but never kills.
            if (UnityEngine.Random.value < 0.7f)
            {
                Life.xp = 0; Life.level++;
                Life.health = Life.MaxHealth;
                Toast($"Breakthrough! You entered the {Life.Realm.name} realm. Lifespan is now {Life.Lifespan} years.");
                return true;
            }
            Life.xp = Mathf.RoundToInt(Life.xp * 0.66f);
            Toast("The breakthrough failed. Your energy scatters, but you are unharmed.");
            return false;
        }

        public void Sleep()
        {
            if (Life == null) return;
            // Sleep until 7 am. The life clock advances by the same amount of time.
            float hours = (7f - Life.dayTime + 24f) % 24f;
            if (hours < 1f) hours += 24f;
            float realSeconds = hours / 24f * GameData.RealSecondsPerDay;
            Life.age += realSeconds / GameData.RealSecondsPerYear;
            Life.dayTime = 7f; Life.day++;
            Life.health = Life.MaxHealth; Life.energy = 100f;
            SaveSystem.Save(Life);
            Toast($"You slept {hours:0} hours. Day {Life.day}, age {Life.age:0.0}.");
            if (Life.age >= Life.Lifespan) Die("old age");
        }

        public void Damage(float amount, string source)
        {
            if (Life == null || Phase != GamePhase.Playing) return;
            Life.health -= amount;
            if (Life.health <= 0f) Die(source);
        }

        /// <summary>Permadeath: the life is over and its save is erased.</summary>
        public void Die(string cause)
        {
            if (Phase != GamePhase.Playing || Life == null) return;
            LastLife = new LifeSummary
            {
                name = Life.characterName, race = Life.Race.name, cls = Life.Class.name, realm = Life.Realm.name,
                level = Life.level, ageReached = Mathf.FloorToInt(Life.age), cause = cause, regions = Life.regionsFound,
            };
            SaveSystem.Erase();
            Life = null;
            Phase = GamePhase.Rebirth;
            OnLifeEnded?.Invoke();
        }

        public void GoToCreation() { Phase = GamePhase.Creation; }

        public void Toast(string msg) => OnToast?.Invoke(msg);
    }
}
