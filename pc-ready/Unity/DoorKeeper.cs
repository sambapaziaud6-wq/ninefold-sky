using System.Collections.Generic;
using Ninefold.Rules.Folk;
using UnityEngine;
using UnityEngine.AI;

namespace Ninefold
{
    /// <summary>
    /// People take turns at doors and stairs (Rules/DoorTurn). One component for the whole game: it looks at a few walkers per frame, only near the player,
    /// and touches nobody who is not within three metres of a known opening. Off: -nodoorturns.
    /// </summary>
    public sealed class DoorKeeper : MonoBehaviour
    {
        public static DoorKeeper I { get; private set; }
        public static bool On = !HasArg("-nodoorturns");

        public const int PerFrame = 6;
        const float Cell = 8f, Reach = 3f, Near = 60f, AskEvery = 0.35f;

        sealed class Door { public Vector3 At, Out; public float Width; public DoorTurn Turn; public object Owner; }
        struct Walk { public Door Door; public bool GoingOut, Passing, Held; public float NextAsk; public Vector3 Goal; public bool HasGoal; }

        readonly Dictionary<long, List<Door>> _grid = new Dictionary<long, List<Door>>();
        readonly Dictionary<int, Walk> _walks = new Dictionary<int, Walk>();
        IReadOnlyList<NavMeshAgent> _walkers; Transform _player; System.Func<NavMeshAgent, bool> _isPerson;
        int _next;
        public int Doors { get; private set; }
        /// <summary>For the test: how often someone had to wait, and the time spent by this component in the last frame.</summary>
        public static int Waits; public float LastMs { get; private set; }

        /// <param name="walkers">The live list of everyone with an agent. Read only, never copied. Empty places are fine.</param>
        public static DoorKeeper Begin(IReadOnlyList<NavMeshAgent> walkers, Transform player, System.Func<NavMeshAgent, bool> isPerson = null)
        {
            if (!On) return null;
            if (I == null) I = new GameObject("Door keeper").AddComponent<DoorKeeper>();
            I._walkers = walkers; I._player = player; I._isPerson = isPerson;
            return I;
        }

        /// <param name="outward">Level direction from inside to outside.</param>
        /// <param name="owner">The house: <see cref="Forget"/> takes all its doors away again.</param>
        public void Add(Vector3 at, Vector3 outward, float width, object owner)
        {
            outward.y = 0f; if (outward.sqrMagnitude < 0.01f) return;
            var d = new Door { At = at, Out = outward.normalized, Width = width, Turn = new DoorTurn(width), Owner = owner };
            long k = Key(at.x, at.z); if (!_grid.TryGetValue(k, out var l)) _grid[k] = l = new List<Door>(2);
            l.Add(d); Doors++;
        }
        public void Forget(object owner)
        {
            foreach (var l in _grid.Values) for (int i = l.Count - 1; i >= 0; i--) if (ReferenceEquals(l[i].Owner, owner)) { l.RemoveAt(i); Doors--; }
        }

        void OnDestroy() { if (I == this) I = null; }

        void Update()
        {
            if (_walkers == null || _player == null || _walkers.Count == 0 || Doors == 0) return;
            float t0 = Time.realtimeSinceStartup;
            int n = Mathf.Min(PerFrame, _walkers.Count);
            for (int i = 0; i < n; i++)
            {
                if (_next >= _walkers.Count) _next = 0;
                var a = _walkers[_next++];
                if (a != null) Look(a);
            }
            LastMs = (Time.realtimeSinceStartup - t0) * 1000f;
        }

        void Look(NavMeshAgent a)
        {
            int id = a.GetInstanceID(); bool known = _walks.TryGetValue(id, out var w);
            Vector3 p = a.transform.position;
            if (!a.isActiveAndEnabled || !a.isOnNavMesh || (p - _player.position).sqrMagnitude > Near * Near) { if (known) Release(a, id, w); return; }

            if (known)
            {
                Vector3 from = p - w.Door.At; from.y = 0f; float side = Vector3.Dot(from, w.Door.Out);
                bool across = w.GoingOut ? side > 0.7f : side < -0.7f;
                if (across || from.sqrMagnitude > (Reach + 1.5f) * (Reach + 1.5f)) { Release(a, id, w); return; }
                if (w.Passing || Time.time < w.NextAsk) return;
                Ask(a, id, ref w); return;
            }

            if (!a.hasPath || a.isStopped) return;
            var d = Nearest(p); if (d == null) return;
            Vector3 rel = p - d.At; rel.y = 0f; float mine = Vector3.Dot(rel, d.Out);
            Vector3 next = a.steeringTarget - d.At; next.y = 0f; float then = Vector3.Dot(next, d.Out);
            Vector3 end = a.destination - d.At; end.y = 0f; float last = Vector3.Dot(end, d.Out);
            // Really going through: here on one side, the way or its end on the other, and the way crosses the opening itself.
            float far = Mathf.Abs(then) > 0.15f && then * mine < 0f ? then : last;
            if (mine * far >= 0f || Mathf.Abs(mine) < 0.25f) return;
            var aim = Mathf.Abs(then) > 0.15f && then * mine < 0f ? next : end;
            Vector3 cross = Vector3.Lerp(rel, aim, Mathf.Abs(mine) / (Mathf.Abs(mine) + Mathf.Abs(far)));
            if (cross.sqrMagnitude > (d.Width * 0.5f + 0.6f) * (d.Width * 0.5f + 0.6f)) return;
            w = new Walk { Door = d, GoingOut = mine < 0f };
            Ask(a, id, ref w);
        }

        void Ask(NavMeshAgent a, int id, ref Walk w)
        {
            var r = w.Door.Turn.Ask(id, w.GoingOut, Time.time, _isPerson == null || _isPerson(a));
            if (r.Say == DoorSay.Go)
            {
                w.Passing = true;
                if (w.Held) { w.Held = false; if (w.HasGoal) a.SetDestination(w.Goal); }
            }
            else
            {
                w.NextAsk = Time.time + AskEvery;
                if (!w.Held)
                {
                    // Beside the way, one behind the other, so that those coming out have room.
                    Waits++; w.Held = true; w.Goal = a.destination; w.HasGoal = true;
                    DoorTurn.LineSpot(r.Place, w.Door.Width, out float side, out float away);
                    Vector3 o = w.GoingOut ? -w.Door.Out : w.Door.Out, s = Vector3.Cross(Vector3.up, o);
                    Vector3 spot = w.Door.At + o * away + s * side;
                    a.SetDestination(NavMesh.SamplePosition(spot, out var hit, 0.8f, a.areaMask) ? hit.position : a.transform.position);
                }
            }
            _walks[id] = w;
        }

        void Release(NavMeshAgent a, int id, in Walk w)
        {
            w.Door.Turn.GiveUp(id); _walks.Remove(id);
            // Only give the way back if nobody has sent them elsewhere meanwhile.
            if (w.Held && w.HasGoal && a.isActiveAndEnabled && a.isOnNavMesh && (a.destination - w.Door.At).sqrMagnitude < 60f) a.SetDestination(w.Goal);
        }

        Door Nearest(Vector3 p)
        {
            Door best = null; float b = Reach * Reach;
            int cx = Mathf.FloorToInt(p.x / Cell), cz = Mathf.FloorToInt(p.z / Cell);
            for (int x = cx - 1; x <= cx + 1; x++) for (int z = cz - 1; z <= cz + 1; z++)
            {
                if (!_grid.TryGetValue(((long)x << 32) ^ (uint)z, out var l)) continue;
                for (int i = 0; i < l.Count; i++) { var d = l[i]; if (Mathf.Abs(d.At.y - p.y) > 2f) continue; float dx = d.At.x - p.x, dz = d.At.z - p.z, q = dx * dx + dz * dz; if (q < b) { b = q; best = d; } }
            }
            return best;
        }
        static long Key(float x, float z) => ((long)Mathf.FloorToInt(x / Cell) << 32) ^ (uint)Mathf.FloorToInt(z / Cell);
        internal static bool HasArg(string a) => System.Array.IndexOf(System.Environment.GetCommandLineArgs(), a) >= 0;
    }
}
