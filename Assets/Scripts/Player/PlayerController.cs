using UnityEngine;

namespace Ninefold
{
    /// <summary>Walks, runs and jumps. Body size follows age; speed and jump follow level and race.</summary>
    [RequireComponent(typeof(CharacterController))]
    public class PlayerController : MonoBehaviour
    {
        public Transform body;        // visual root, scaled by age
        public Transform bodyPivot;   // rotated forward for elders' stoop
        public CameraRig cameraRig;
        public Light torch;

        CharacterController cc;
        Vector3 velocity;
        int jumpsUsed;
        public bool InputLocked { get; set; }
        public bool IsLyingDown { get; private set; }
        public bool IsSitting { get; private set; }

        void Awake() { cc = GetComponent<CharacterController>(); }

        public void PlaceAt(Vector3 pos, float yaw)
        {
            cc.enabled = false;
            transform.SetPositionAndRotation(pos, Quaternion.Euler(0, yaw, 0));
            cc.enabled = true;
            velocity = Vector3.zero;
        }

        public void SetPose(bool lying, bool sitting)
        {
            IsLyingDown = lying; IsSitting = sitting;
        }

        void Update()
        {
            var gm = GameManager.I;
            if (gm == null || gm.Life == null) return;
            var life = gm.Life;

            // Size follows age only.
            float h = life.Height;
            float scale = h / 1.8f;
            body.localScale = Vector3.one * scale;
            cc.height = Mathf.Max(0.6f, h);
            cc.center = new Vector3(0, cc.height / 2f, 0);
            cc.radius = Mathf.Clamp(0.3f * scale, 0.15f, 0.35f);

            float poseTilt = IsLyingDown ? -90f : 0f;
            bodyPivot.localRotation = Quaternion.Euler(GameData.StoopDegrees(life.age) + poseTilt, 0, 0);
            bodyPivot.localPosition = IsLyingDown ? new Vector3(0, 0.25f, -h * 0.5f) : (IsSitting ? new Vector3(0, -h * 0.2f, 0) : Vector3.zero);

            if (Input.GetKeyDown(KeyCode.T) && !InputLocked) torch.enabled = !torch.enabled;

            Vector3 move = Vector3.zero;
            if (!InputLocked)
            {
                float x = Input.GetAxisRaw("Horizontal"), z = Input.GetAxisRaw("Vertical");
                Vector3 fwd = cameraRig.FlatForward, right = Vector3.Cross(Vector3.up, fwd);
                move = (fwd * z + right * x);
                if (move.sqrMagnitude > 1f) move.Normalize();
                if (move.sqrMagnitude > 0.01f && (IsLyingDown || IsSitting)) SetPose(false, false);
            }

            // Speed comes from level (realm) and race, not age.
            int realm = life.RealmIndex;
            float speed = (3.2f + life.level * 0.04f + (realm >= 1 ? 1.2f : 0f)) * life.Race.speedMul;
            if (Input.GetKey(KeyCode.LeftShift) && life.energy > 1f) speed *= 1.7f;
            cc.Move(move * speed * Time.deltaTime);

            if (move.sqrMagnitude > 0.01f)
            {
                if (cameraRig.FirstPerson) transform.rotation = Quaternion.LookRotation(cameraRig.FlatForward);
                else transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(move), 12f * Time.deltaTime);
            }

            if (cc.isGrounded) { jumpsUsed = 0; if (velocity.y < 0) velocity.y = -2f; }
            int maxJumps = realm >= 2 ? 2 : 1;   // Flowing Core unlocks double jump
            if (!InputLocked && Input.GetKeyDown(KeyCode.Space) && jumpsUsed < maxJumps)
            {
                velocity.y = Mathf.Sqrt(2f * 9.81f * (1.1f + life.level * 0.02f));
                jumpsUsed++;
            }
            velocity.y -= 9.81f * Time.deltaTime;
            cc.Move(velocity * Time.deltaTime);
            if (velocity.y < -22f && cc.isGrounded) gm.Damage(40f, "a fall");

            if (transform.position.y < -30f) gm.Die("falling into the abyss");
        }
    }
}
