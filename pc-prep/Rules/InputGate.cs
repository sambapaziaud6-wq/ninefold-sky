using System;
using System.Collections.Generic;

namespace Ninefold.Rules
{
    /// <summary>
    /// The only owner of "is the player allowed to move" (bug B1).
    /// Panels take a lock when they open and dispose it when they close or are disabled.
    /// The Unity side listens to Changed and is the only code that sets the action map, time scale and cursor.
    /// </summary>
    public sealed class InputGate
    {
        private readonly List<Lock> _locks = new List<Lock>();

        public event Action Changed;

        public bool PlayerHasControl => _locks.Count == 0;

        /// <summary>The most recent open panel, or null. Useful in the debug overlay.</summary>
        public string Top => _locks.Count == 0 ? null : _locks[_locks.Count - 1].Reason;

        public IDisposable Push(string reason)
        {
            var taken = new Lock(this, reason);
            _locks.Add(taken);
            Changed?.Invoke();
            return taken;
        }

        /// <summary>Called on death, respawn and world load, where no panel can still be open.</summary>
        public void Clear()
        {
            if (_locks.Count == 0) return;
            _locks.Clear();
            Changed?.Invoke();
        }

        private sealed class Lock : IDisposable
        {
            private readonly InputGate _gate;
            public readonly string Reason;

            public Lock(InputGate gate, string reason)
            {
                _gate = gate;
                Reason = reason;
            }

            // Closing twice is harmless: the second Dispose finds nothing to remove.
            public void Dispose()
            {
                if (_gate._locks.Remove(this)) _gate.Changed?.Invoke();
            }
        }
    }
}
