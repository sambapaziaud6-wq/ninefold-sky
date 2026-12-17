using UnityEngine;

namespace Ninefold
{
    /// <summary>A forest wolf. Hunts the player at close range; can be fought with left click.</summary>
    public class Wolf : MonoBehaviour
    {
        public Vector3 home;
        public int wolfLevel = 3;
        float health, attackCooldown, respawn;
        Renderer[] rends;

        public float MaxHealth => 30f + wolfLevel * 15f;

        void Start() { health = MaxHealth; home = transform.position; rends = GetComponentsInChildren<Renderer>(); }

        public void Hit(float dmg)
        {
            if (respawn > 0f) return;
            health -= dmg;
            if (health <= 0f)
            {
                GameManager.I.GainXp(25 + wolfLevel * 8, "defeated a wolf");
                respawn = 45f;
                foreach (var r in rends) r.enabled = false;
            }
        }

        void Update()
        {
            if (respawn > 0f)
            {
                respawn -= Time.deltaTime;
                if (respawn <= 0f) { health = MaxHealth; transform.position = home; foreach (var r in rends) r.enabled = true; }
                return;
            }
            var player = FindFirstObjectByType<PlayerController>();
            var life = GameManager.I.Life;
            if (player == null || life == null) return;
            Vector3 to = player.transform.position - transform.position; to.y = 0;
            float d = to.magnitude;
            Vector3 goal = d < 12f ? player.transform.position : home;
            Vector3 dir = goal - transform.position; dir.y = 0;
            if (dir.magnitude > 1.4f)
            {
                transform.position += dir.normalized * (d < 12f ? 3.4f : 2f) * Time.deltaTime;
                transform.rotation = Quaternion.LookRotation(dir);
            }
            attackCooldown -= Time.deltaTime;
            if (d < 1.6f && attackCooldown <= 0f)
            {
                attackCooldown = 1.4f;
                GameManager.I.Damage(6f + wolfLevel * 2f, "a forest wolf");
            }
        }
    }
}
