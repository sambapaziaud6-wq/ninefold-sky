using UnityEngine;

namespace Ninefold
{
    /// <summary>Left click attacks. Damage comes from level and race, never from age. Mages and Elementalists strike at range.</summary>
    public class PlayerCombat : MonoBehaviour
    {
        float cooldown;
        public bool Locked { get; set; }

        void Update()
        {
            cooldown -= Time.deltaTime;
            var life = GameManager.I?.Life;
            if (life == null || Locked || cooldown > 0f || !Input.GetMouseButtonDown(0)) return;
            if (life.energy < 2f) { GameManager.I.Toast("Too tired to fight."); return; }

            bool magic = life.pathClass == PathClass.Mage || life.pathClass == PathClass.Elementalist;
            float power = magic ? life.Race.magicPower : life.Race.physicalPower;
            if (life.pathClass == PathClass.Elementalist && life.race == Race.Spiritborn) power *= 1.5f;
            float damage = (8f + life.level * 3f) * power;
            float reach = magic ? 12f : 3f;

            cooldown = 0.5f;
            life.energy -= 1.5f;
            Wolf best = null; float bestD = reach;
            foreach (var w in FindObjectsByType<Wolf>(FindObjectsSortMode.None))
            {
                Vector3 to = w.transform.position - transform.position;
                float d = to.magnitude;
                if (d < bestD && Vector3.Angle(transform.forward, to) < 70f) { best = w; bestD = d; }
            }
            if (best != null) best.Hit(damage);
        }
    }
}
