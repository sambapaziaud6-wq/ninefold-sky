using System.Collections.Generic;

namespace Ninefold.Rules
{
    /// <summary>In order of priority: the first kind in reach wins.</summary>
    public enum InteractKind { Carcass, Npc, Item, Door, MeditationSpot }

    public struct InteractCandidate
    {
        public int Id;
        public InteractKind Kind;
        public float Distance;
        /// <summary>Degrees between where the player faces and the object, 0 to 180.</summary>
        public float Angle;
    }

    /// <summary>One prompt at a time, so skinning can no longer flip to meditation (bug B17).</summary>
    public sealed class InteractionResolver
    {
        public const float Reach = 2f;
        public const float HalfCone = 60f;

        private InteractCandidate? _held;

        /// <summary>A held action such as skinning keeps the button until EndHold.</summary>
        public void BeginHold(InteractCandidate target) => _held = target;
        public void EndHold() => _held = null;

        public InteractCandidate? Resolve(IEnumerable<InteractCandidate> nearby)
        {
            if (_held.HasValue) return _held;
            InteractCandidate? best = null;
            foreach (InteractCandidate c in nearby)
            {
                if (c.Distance > Reach || c.Angle > HalfCone) continue;
                if (!best.HasValue || c.Kind < best.Value.Kind ||
                    c.Kind == best.Value.Kind && c.Distance < best.Value.Distance)
                    best = c;
            }
            return best;
        }
    }
}
