using UnityEngine;

namespace Ninefold
{
    public abstract class Interactable : MonoBehaviour
    {
        public float range = 2.2f;
        public abstract string Prompt { get; }
        public abstract void Use(PlayerController player);
    }
}
