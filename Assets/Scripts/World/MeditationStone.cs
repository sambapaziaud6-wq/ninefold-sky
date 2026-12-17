using UnityEngine;

namespace Ninefold
{
    public class MeditationStone : Interactable
    {
        float tick;
        bool meditating;
        public override string Prompt => GameManager.I.Life != null && GameManager.I.Life.ReadyForBreakthrough
            ? "E: Attempt a breakthrough" : (meditating ? "Meditating... (move to stop)" : "E: Meditate");

        public override void Use(PlayerController player)
        {
            if (GameManager.I.Life.ReadyForBreakthrough) { GameManager.I.TryBreakthrough(); return; }
            player.SetPose(false, true);
            meditating = true;
        }

        void Update()
        {
            var p = FindFirstObjectByType<PlayerController>();
            if (!meditating || p == null) return;
            if (!p.IsSitting) { meditating = false; return; }
            tick += Time.deltaTime;
            if (tick > 1f) { tick = 0f; GameManager.I.GainXp(3, "meditation"); }
        }
    }
}
