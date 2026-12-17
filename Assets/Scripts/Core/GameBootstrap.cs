using UnityEngine;

namespace Ninefold
{
    /// <summary>
    /// Builds the whole game from code when any scene loads, so the project needs no hand-made scene.
    /// Open the project, press Play in any (even empty) scene, and Chapter One starts.
    /// </summary>
    public static class GameBootstrap
    {
        [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
        static void Boot()
        {
            if (Object.FindFirstObjectByType<GameManager>() != null) return;

            // Remove default scene camera/light; we build our own.
            foreach (var c in Object.FindObjectsByType<Camera>(FindObjectsSortMode.None)) Object.Destroy(c.gameObject);
            foreach (var l in Object.FindObjectsByType<Light>(FindObjectsSortMode.None)) Object.Destroy(l.gameObject);

            var root = new GameObject("Ninefold Game");
            var gm = root.AddComponent<GameManager>();

            // Camera
            var camGo = new GameObject("Main Camera") { tag = "MainCamera" };
            var cam = camGo.AddComponent<Camera>();
            cam.clearFlags = CameraClearFlags.SolidColor;
            cam.nearClipPlane = 0.05f; cam.farClipPlane = 400f; cam.fieldOfView = 65f;
            camGo.AddComponent<AudioListener>();
            camGo.transform.position = new Vector3(0, 12, -25);
            camGo.transform.LookAt(Vector3.zero);

            // Sun and moon
            var sun = new GameObject("Sun").AddComponent<Light>();
            sun.type = LightType.Directional; sun.shadows = LightShadows.Soft;
            var moon = new GameObject("Moon").AddComponent<Light>();
            moon.type = LightType.Directional; moon.shadows = LightShadows.None;
            RenderSettings.ambientMode = UnityEngine.Rendering.AmbientMode.Flat;
            var lighting = root.AddComponent<LightingController>();
            lighting.sun = sun; lighting.moon = moon; lighting.cam = cam;

            // World
            var world = root.AddComponent<WorldBuilder>();
            world.Build();

            // Player (on the Ignore Raycast layer so the camera doesn't collide with it)
            var player = new GameObject("Player") { layer = 2 };
            var cc = player.AddComponent<CharacterController>();
            cc.slopeLimit = 50f; cc.stepOffset = 0.35f;
            var pivot = new GameObject("Body Pivot").transform; pivot.SetParent(player.transform, false);
            var body = new GameObject("Body").transform; body.SetParent(pivot, false);
            var torso = GameObject.CreatePrimitive(PrimitiveType.Capsule);
            Object.Destroy(torso.GetComponent<Collider>());
            torso.transform.SetParent(body, false);
            torso.transform.localPosition = new Vector3(0, 0.75f, 0); torso.transform.localScale = new Vector3(0.55f, 0.75f, 0.45f);
            var head = GameObject.CreatePrimitive(PrimitiveType.Sphere);
            Object.Destroy(head.GetComponent<Collider>());
            head.transform.SetParent(body, false);
            head.transform.localPosition = new Vector3(0, 1.62f, 0); head.transform.localScale = Vector3.one * 0.38f;
            var torch = new GameObject("Torch").AddComponent<Light>();
            torch.transform.SetParent(player.transform, false); torch.transform.localPosition = new Vector3(0.3f, 1.4f, 0.4f);
            torch.type = LightType.Point; torch.range = 12f; torch.intensity = 1.6f; torch.color = new Color(1f, 0.7f, 0.4f); torch.enabled = false;

            var rig = root.AddComponent<CameraRig>();
            rig.target = player.transform; rig.cam = cam; rig.headVisual = head.transform;

            var pc = player.AddComponent<PlayerController>();
            pc.body = body; pc.bodyPivot = pivot; pc.cameraRig = rig; pc.torch = torch;
            var combat = player.AddComponent<PlayerCombat>();

            var ui = root.AddComponent<GameUI>();
            ui.player = pc; ui.cameraRig = rig; ui.combat = combat; ui.lighting = lighting;

            void Spawn()
            {
                var life = gm.Life;
                player.SetActive(true);
                var robe = new Material(torso.GetComponent<Renderer>().sharedMaterial) { color = ClassColor(life.pathClass) };
                torso.GetComponent<Renderer>().material = robe;
                head.GetComponent<Renderer>().material.color = life.Race.skin;
                if (life.hasPosition) pc.PlaceAt(life.position, 0f);
                else pc.PlaceAt(world.HomeSpawn, 0f);
            }

            gm.OnLifeStarted += Spawn;
            gm.OnLifeEnded += () => player.SetActive(false);
            if (gm.Life != null) Spawn(); else player.SetActive(false);

            // Keep the player's position in the save.
            root.AddComponent<PositionRecorder>().player = player.transform;
        }

        static Color ClassColor(PathClass c) => c switch
        {
            PathClass.Mage => new Color(0.35f, 0.3f, 0.8f),
            PathClass.Swordsman => new Color(0.75f, 0.75f, 0.8f),
            PathClass.MartialArtist => new Color(0.8f, 0.35f, 0.2f),
            _ => new Color(0.2f, 0.7f, 0.6f),
        };
    }
}
