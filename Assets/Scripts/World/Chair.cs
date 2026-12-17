using UnityEngine;

namespace Ninefold
{
    public class Chair : Interactable
    {
        public override string Prompt => "E: Sit and eat a meal";
        public override void Use(PlayerController player)
        {
            player.PlaceAt(transform.position, transform.eulerAngles.y);
            player.SetPose(false, true);
            GameManager.I.Life.energy = 100f;
            GameManager.I.Toast("You eat a warm bowl of rice. Energy restored.");
        }
    }
}
