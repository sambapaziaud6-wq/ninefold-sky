using System;

namespace Ninefold.Rules
{
    public enum Rest { Moving, Standing, Sitting, Meditating }

    public struct BodyState
    {
        /// <summary>0 to 1.</summary>
        public float Health;
        /// <summary>0 (starving) to 1 (full).</summary>
        public float Food;
        public Rest Rest;
    }

    /// <summary>
    /// One bar that is spent and refills (spec 04, bug B19). Used for energy and, from First Breath, for Qi.
    /// Nothing outside this class writes the value.
    /// </summary>
    public sealed class EnergyPool
    {
        public const float ClimbStart = 10f;
        private const float DelayAfterEffort = 0.8f;
        private const float DelayAfterArt = 1.5f;
        private const float RecoveredFraction = 0.2f;

        private float _delay;

        public float Max { get; private set; }
        public float Current { get; private set; }
        /// <summary>Empty: no sprint, roll, climbing or arts until the bar is back to 20%.</summary>
        public bool Winded { get; private set; }

        public EnergyPool(int level)
        {
            Max = MaxFor(level);
            Current = Max;
        }

        public static float MaxFor(int level) => 100f + 4f * level;

        /// <summary>Raises the ceiling and gives the player the difference.</summary>
        public void SetLevel(int level)
        {
            float max = MaxFor(level);
            Current = Math.Min(max, Current + Math.Max(0f, max - Max));
            Max = max;
        }

        public static float HealthCostFactor(float health) => Lerp(1.4f, 1f, health);

        /// <summary>One-off cost: a roll or an art. Refused, with nothing taken, when it cannot be paid.</summary>
        public bool TrySpend(float cost, BodyState body, bool isArt = false)
        {
            if (cost <= 0f) return true;
            float real = cost * HealthCostFactor(body.Health);
            if (Winded || Current < real) return false;
            Take(real, isArt ? DelayAfterArt : DelayAfterEffort);
            return true;
        }

        /// <summary>Continuous effort: sprint, climb, swim. Returns false when the effort must stop.</summary>
        public bool Drain(float costPerSecond, float deltaTime, BodyState body)
        {
            if (costPerSecond <= 0f) return true;
            if (Winded) return false;
            Take(costPerSecond * HealthCostFactor(body.Health) * deltaTime, DelayAfterEffort);
            return !Winded;
        }

        public bool CanStartClimb => !Winded && Current >= ClimbStart;

        public float RegenPerSecond(BodyState body)
        {
            float food = body.Food > 0.3f ? 1f : body.Food >= 0.1f ? 0.7f : 0.4f;
            float rest = body.Rest == Rest.Meditating ? 2.5f
                : body.Rest == Rest.Sitting ? 1.6f
                : body.Rest == Rest.Standing ? 1.25f : 1f;
            return Max * 0.2f * Lerp(0.35f, 1f, body.Health) * food * rest;
        }

        /// <summary>Call once per frame, always. There are deliberately no "is climbing" or "map open" conditions.</summary>
        public void Tick(float deltaTime, BodyState body)
        {
            float refillTime = deltaTime - _delay;
            _delay = Math.Max(0f, _delay - deltaTime);
            if (refillTime <= 0f) return;
            Current = Math.Min(Max, Current + RegenPerSecond(body) * refillTime);
            if (Winded && Current >= Max * RecoveredFraction) Winded = false;
        }

        private void Take(float amount, float delay)
        {
            Current -= amount;
            _delay = Math.Max(_delay, delay);
            if (Current > 0f) return;
            Current = 0f;
            Winded = true;
        }

        private static float Lerp(float a, float b, float t) => a + (b - a) * Math.Max(0f, Math.Min(1f, t));
    }
}
