using UnityEngine;

namespace Ninefold
{
    /// <summary>Keeps the player's position in the save.</summary>
    public class PositionRecorder : MonoBehaviour
    {
        public Transform player;
        void Update()
        {
            var life = GameManager.I.Life;
            if (life == null || !player.gameObject.activeSelf) return;
            life.position = player.position; life.hasPosition = true;
        }
    }
}
