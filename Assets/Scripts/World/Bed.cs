using UnityEngine;

namespace Ninefold
{
    public class Bed : Interactable
    {
        public Transform lieSpot;
        bool lying;
        public override string Prompt => lying ? "E: Sleep until morning    R: Get up" : "E: Lie down on your bed";

        public override void Use(PlayerController player)
        {
            if (!lying)
            {
                player.PlaceAt(lieSpot.position, lieSpot.eulerAngles.y);
                player.SetPose(true, false);
                lying = true;
            }
            else
            {
                GameManager.I.Sleep();
                FindFirstObjectByType<GameUI>()?.FadeToBlack();
            }
        }

        void Update()
        {
            var p = FindFirstObjectByType<PlayerController>();
            if (lying && p != null && (!p.IsLyingDown || Input.GetKeyDown(KeyCode.R))) { lying = false; p.SetPose(false, false); }
        }
    }
}
