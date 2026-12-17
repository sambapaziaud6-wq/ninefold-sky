using UnityEngine;

namespace Ninefold
{
    /// <summary>Third-person orbit camera and first-person eye camera. V switches between them.</summary>
    public class CameraRig : MonoBehaviour
    {
        public Transform target;      // player root
        public Transform headVisual;  // hidden in first person
        public Camera cam;

        public bool FirstPerson { get; private set; }
        public bool Locked { get; set; }   // menus open: stop mouse look
        float yaw, pitch = 15f, distance = 4.5f;

        public Vector3 FlatForward
        {
            get { var f = Quaternion.Euler(0, yaw, 0) * Vector3.forward; return f; }
        }

        public void SetFirstPerson(bool fp)
        {
            FirstPerson = fp;
            if (headVisual) headVisual.gameObject.SetActive(!fp);
        }

        void LateUpdate()
        {
            var gm = GameManager.I;
            if (target == null || gm == null || gm.Life == null) return;

            if (!Locked)
            {
                if (Input.GetKeyDown(KeyCode.V)) SetFirstPerson(!FirstPerson);
                if (Input.GetMouseButton(1) || FirstPerson || Cursor.lockState == CursorLockMode.Locked)
                {
                    yaw += Input.GetAxis("Mouse X") * 3f;
                    pitch -= Input.GetAxis("Mouse Y") * 3f;
                }
                distance = Mathf.Clamp(distance - Input.mouseScrollDelta.y * 0.5f, 1.5f, 10f);
            }
            pitch = Mathf.Clamp(pitch, FirstPerson ? -80f : -10f, 80f);

            // Eye height follows age, so a child sees the world from lower down.
            float eye = gm.Life.Height * 0.93f;
            Vector3 eyePos = target.position + Vector3.up * eye;
            Quaternion rot = Quaternion.Euler(pitch, yaw, 0);

            if (FirstPerson)
            {
                cam.transform.SetPositionAndRotation(eyePos + rot * new Vector3(0, 0, 0.1f), rot);
            }
            else
            {
                Vector3 desired = eyePos - rot * Vector3.forward * distance;
                if (Physics.Linecast(eyePos, desired, out var hit, Physics.DefaultRaycastLayers, QueryTriggerInteraction.Ignore))
                    desired = hit.point + (eyePos - desired).normalized * 0.2f;
                cam.transform.SetPositionAndRotation(desired, Quaternion.LookRotation(eyePos - desired));
            }
        }
    }
}
