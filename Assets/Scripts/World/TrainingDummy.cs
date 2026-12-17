using UnityEngine;

namespace Ninefold
{
    public class TrainingDummy : Interactable
    {
        float cooldown;
        public override string Prompt => "E: Train (strike the dummy)";
        public override void Use(PlayerController player)
        {
            if (cooldown > 0f) return;
            var life = GameManager.I.Life;
            if (life.energy < 3f) { GameManager.I.Toast("Too tired to train. Eat or sleep first."); return; }
            cooldown = 0.35f;
            life.energy -= 2f;
            GameManager.I.GainXp(6, "training");
            transform.localRotation = Quaternion.Euler(Random.Range(-12f, 12f), 0, Random.Range(-12f, 12f));
        }
        void Update()
        {
            cooldown -= Time.deltaTime;
            transform.localRotation = Quaternion.Slerp(transform.localRotation, Quaternion.identity, 6f * Time.deltaTime);
        }
    }
}
