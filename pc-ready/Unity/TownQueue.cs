using Ninefold.Rules.Folk;
using UnityEngine;

namespace Ninefold
{
    /// <summary>Gives <see cref="FrameQueue"/> a few milliseconds each frame: more behind a black screen, less in play. Off: -notownqueue finishes everything at once, as before.</summary>
    public sealed class TownQueue : MonoBehaviour
    {
        public static readonly bool On = !DoorKeeper.HasArg("-notownqueue");
        static TownQueue _i;
        public static FrameQueue Q { get; } = new FrameQueue(512);
        public static float BudgetMs = 2.5f, LoadingBudgetMs = 25f;
        /// <summary>Set while the screen is black after a journey.</summary>
        public static bool Loading;
        public static Transform Player;

        public static JobTicket Add(ISteps work, Vector3 at, byte rank = 1)
        {
            if (!On) { while (work.Step()) { } return default; }
            if (_i == null) { _i = new GameObject("Town queue").AddComponent<TownQueue>(); Q.Failed = (w, e) => Debug.LogException(e); }
            return Q.Add(work, at.x, at.z, rank);
        }
        void Update()
        {
            if (Q.Count == 0) return;
            if (Player != null) { var p = Player.position; Q.Around(p.x, p.z); }
            Q.Run(Loading ? LoadingBudgetMs : BudgetMs);
        }
        void OnDestroy() { if (_i == this) { _i = null; Q.Clear(); } }
    }
}
