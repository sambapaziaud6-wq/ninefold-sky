using UnityEngine;

namespace Ninefold
{
    public class Door : Interactable
    {
        public Transform hinge;
        bool open;
        public override string Prompt => open ? "E: Close the door" : "E: Open the door";
        public override void Use(PlayerController player) { open = !open; }
        void Update()
        {
            var target = Quaternion.Euler(0, open ? 100f : 0f, 0);
            hinge.localRotation = Quaternion.Slerp(hinge.localRotation, target, 8f * Time.deltaTime);
        }
    }
}
