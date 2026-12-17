using System.Collections.Generic;
using UnityEngine;

namespace Ninefold
{
    /// <summary>
    /// All screens, drawn with Unity's immediate-mode GUI so the prototype needs no hand-made UI assets:
    /// character creation, HUD, interaction prompts, dialogue, pause menu, the four-step End this life,
    /// lighting panel and the Rebirth screen.
    /// </summary>
    public class GameUI : MonoBehaviour
    {
        public PlayerController player;
        public CameraRig cameraRig;
        public PlayerCombat combat;
        public LightingController lighting;

        // Creation
        string nameInput = "";
        Race race; PathClass cls; Element element = Element.Fire;

        // Menus
        bool menuOpen, lightingOpen;
        int endStep;            // 0 = not ending; 1-4 = confirmation step
        string endTyped = "";

        // Dialogue
        Npc talkingTo; DialogueNode[] nodes; int nodeIndex;

        // Feedback
        readonly List<(string msg, float until)> toasts = new List<(string, float)>();
        string regionBanner; float regionUntil;
        float fade;

        GUIStyle title, big, body, small, box;

        static readonly string[] EndPrompts =
        {
            "Do you want to end this life?",
            "Your level, items and progress will be lost forever. Continue?",
            "There is no way back. This cannot be undone. Are you sure?",
            "Final confirmation: type END to end this life.",
        };

        void Start()
        {
            GameManager.I.OnToast += m => toasts.Add((m, Time.unscaledTime + 5f));
        }

        public bool InDialogueWith(Npc n) => talkingTo == n;

        public void StartDialogue(Npc npc, DialogueNode[] d) { talkingTo = npc; nodes = d; nodeIndex = 0; }
        public void ShowRegion(string name, bool isNew) { regionBanner = (isNew ? "Discovered: " : "") + name; regionUntil = Time.unscaledTime + 3.5f; }
        public void FadeToBlack() { fade = 1.6f; }

        bool AnyMenu => menuOpen || lightingOpen || talkingTo != null || endStep > 0;

        void Update()
        {
            var gm = GameManager.I;
            bool playing = gm.Phase == GamePhase.Playing;
            fade = Mathf.Max(0, fade - Time.unscaledDeltaTime);

            if (playing)
            {
                if (Input.GetKeyDown(KeyCode.Escape))
                {
                    if (endStep > 0) endStep = 0;
                    else if (talkingTo != null) talkingTo = null;
                    else if (lightingOpen) lightingOpen = false;
                    else menuOpen = !menuOpen;
                }
                if (Input.GetKeyDown(KeyCode.L) && endStep == 0 && talkingTo == null) lightingOpen = !lightingOpen;
                if (!AnyMenu && Input.GetKeyDown(KeyCode.E))
                {
                    var it = NearestInteractable();
                    if (it != null) it.Use(player);
                }
                if (talkingTo != null && Vector3.Distance(talkingTo.transform.position, player.transform.position) > 5f) talkingTo = null;
            }

            bool locked = !playing || AnyMenu;
            player.InputLocked = locked;
            cameraRig.Locked = locked;
            combat.Locked = locked;
            Cursor.lockState = (!locked && cameraRig.FirstPerson) ? CursorLockMode.Locked : CursorLockMode.None;
            Cursor.visible = Cursor.lockState != CursorLockMode.Locked;
        }

        Interactable NearestInteractable()
        {
            Interactable best = null; float bestD = float.MaxValue;
            foreach (var it in FindObjectsByType<Interactable>(FindObjectsSortMode.None))
            {
                float d = Vector3.Distance(it.transform.position, player.transform.position);
                if (d < it.range + 0.8f && d < bestD) { best = it; bestD = d; }
            }
            return best;
        }

        void Styles()
        {
            if (title != null) return;
            title = new GUIStyle(GUI.skin.label) { fontSize = 34, fontStyle = FontStyle.Bold, alignment = TextAnchor.MiddleCenter, wordWrap = true };
            title.normal.textColor = new Color(1f, 0.9f, 0.6f);
            big = new GUIStyle(GUI.skin.label) { fontSize = 20, wordWrap = true, alignment = TextAnchor.MiddleCenter };
            body = new GUIStyle(GUI.skin.label) { fontSize = 15, wordWrap = true };
            small = new GUIStyle(GUI.skin.label) { fontSize = 12, wordWrap = true };
            box = new GUIStyle(GUI.skin.box);
        }

        void OnGUI()
        {
            Styles();
            var gm = GameManager.I;
            switch (gm.Phase)
            {
                case GamePhase.Creation: DrawCreation(gm); break;
                case GamePhase.Rebirth: DrawRebirth(gm); break;
                case GamePhase.Playing: DrawPlaying(gm); break;
            }
            DrawToasts();
            if (fade > 0f)
            {
                GUI.color = new Color(0, 0, 0, Mathf.Clamp01(fade));
                GUI.DrawTexture(new Rect(0, 0, Screen.width, Screen.height), Texture2D.whiteTexture);
                GUI.color = Color.white;
            }
        }

        Rect Center(float w, float h) => new Rect((Screen.width - w) / 2, (Screen.height - h) / 2, w, h);

        void Dim(float a = 0.6f)
        {
            GUI.color = new Color(0, 0, 0, a);
            GUI.DrawTexture(new Rect(0, 0, Screen.width, Screen.height), Texture2D.whiteTexture);
            GUI.color = Color.white;
        }

        void DrawCreation(GameManager gm)
        {
            Dim(0.75f);
            var r = Center(760, 600);
            GUILayout.BeginArea(r, box);
            GUILayout.Label("Ascension of the Ninefold Sky", title);
            GUILayout.Label("Choose who you will be born as. This choice lasts your whole life.", big);
            GUILayout.Space(8);
            GUILayout.BeginHorizontal(); GUILayout.Label("Name", body, GUILayout.Width(80)); nameInput = GUILayout.TextField(nameInput, 20); GUILayout.EndHorizontal();

            GUILayout.Label("Being", body);
            race = (Race)GUILayout.Toolbar((int)race, System.Array.ConvertAll(GameData.Races, x => x.name));
            var ri = GameData.GetRace(race);
            GUILayout.Label($"Strong: {ri.strength}.  Weak: {ri.weakness}.  Adult height {ri.adultHeight} m, lifespan {ri.lifespan} years.", small);

            GUILayout.Label("Path", body);
            cls = (PathClass)GUILayout.Toolbar((int)cls, System.Array.ConvertAll(GameData.Classes, x => x.name));
            var ci = GameData.GetClass(cls);
            GUILayout.Label($"Weapon: {ci.weapon}. Starting skills: {string.Join(", ", ci.startingSkills)}.", small);

            if (race == Race.Spiritborn || cls == PathClass.Elementalist)
            {
                GUILayout.Label("Element", body);
                int e = GUILayout.Toolbar((int)element - 1, new[] { "Fire", "Water", "Wind", "Earth", "Lightning" });
                element = (Element)(e + 1);
            }

            GUILayout.FlexibleSpace();
            GUILayout.Label("You will be born at age 3. Time never stops: one year passes every 10 minutes. Your power comes only from your level.", small);
            if (GUILayout.Button("Be born", GUILayout.Height(44)))
            {
                var el = (race == Race.Spiritborn || cls == PathClass.Elementalist) ? element : Element.None;
                gm.BeginLife(nameInput, race, cls, el);
            }
            GUILayout.EndArea();
        }

        void DrawRebirth(GameManager gm)
        {
            Dim(0.85f);
            var s = gm.LastLife;
            var r = Center(620, 420);
            GUILayout.BeginArea(r, box);
            GUILayout.Label("This life has ended", title);
            if (s != null)
            {
                GUILayout.Label($"{s.name}, {s.race} {s.cls}", big);
                GUILayout.Label($"Died of {s.cause} at age {s.ageReached}.", body);
                GUILayout.Label($"Reached level {s.level}, {s.realm} realm.", body);
                GUILayout.Label("Regions found: " + (s.regions != null && s.regions.Length > 0 ? string.Join(", ", s.regions) : "none"), body);
            }
            GUILayout.FlexibleSpace();
            GUILayout.Label("There is no way to revive. A new life begins from childhood.", small);
            if (GUILayout.Button("Be reborn", GUILayout.Height(44))) gm.GoToCreation();
            GUILayout.EndArea();
        }

        void DrawPlaying(GameManager gm)
        {
            var life = gm.Life;
            if (life == null) return;

            // HUD (top left)
            GUILayout.BeginArea(new Rect(12, 12, 330, 210), box);
            GUILayout.Label($"{life.characterName} — {life.Race.name} {life.Class.name}", body);
            GUILayout.Label($"Age {life.age:0.0} / lifespan {life.Lifespan}   Height {life.Height:0.00} m", small);
            GUILayout.Label($"Level {life.level}  ·  {life.Realm.name}", body);
            Bar("XP", life.xp / (float)GameData.XpToNext(life.level), new Color(0.9f, 0.8f, 0.3f));
            Bar("Health", life.health / life.MaxHealth, new Color(0.85f, 0.25f, 0.25f));
            Bar("Energy", life.energy / 100f, new Color(0.3f, 0.7f, 0.95f));
            int hh = (int)life.dayTime, mm = (int)((life.dayTime - hh) * 60);
            GUILayout.Label($"Day {life.day}, {hh:00}:{mm:00}   Coins {life.coins}   View: {(cameraRig.FirstPerson ? "1st" : "3rd")} person", small);
            GUILayout.EndArea();

            GUI.Label(new Rect(12, Screen.height - 28, Screen.width - 24, 24),
                "WASD move · Shift run · Space jump · Mouse (right-drag) look · V camera · E use/talk · Left click attack · T torch · L lighting · Esc menu", small);

            if (Time.unscaledTime < regionUntil)
                GUI.Label(new Rect(0, 60, Screen.width, 50), regionBanner, title);

            if (!AnyMenu)
            {
                var it = NearestInteractable();
                if (it != null) GUI.Label(new Rect(0, Screen.height * 0.62f, Screen.width, 30), it.Prompt, big);
                if (cameraRig.FirstPerson) GUI.Label(new Rect(Screen.width / 2 - 5, Screen.height / 2 - 12, 20, 24), "+", big);
            }

            if (talkingTo != null) DrawDialogue();
            if (lightingOpen) DrawLighting();
            if (menuOpen && endStep == 0) DrawMenu();
            if (endStep > 0) DrawEndLife(gm);
        }

        void Bar(string label, float v, Color c)
        {
            GUILayout.BeginHorizontal();
            GUILayout.Label(label, small, GUILayout.Width(50));
            var r = GUILayoutUtility.GetRect(240, 12);
            GUI.color = new Color(0, 0, 0, 0.5f); GUI.DrawTexture(r, Texture2D.whiteTexture);
            GUI.color = c; GUI.DrawTexture(new Rect(r.x, r.y, r.width * Mathf.Clamp01(v), r.height), Texture2D.whiteTexture);
            GUI.color = Color.white;
            GUILayout.EndHorizontal();
        }

        void DrawDialogue()
        {
            var node = nodes[nodeIndex];
            var r = new Rect(Screen.width / 2 - 360, Screen.height - 250, 720, 210);
            GUILayout.BeginArea(r, box);
            GUILayout.Label($"{talkingTo.npcName} ({talkingTo.role})", body);
            GUILayout.Label(node.line, big);
            GUILayout.FlexibleSpace();
            foreach (var o in node.options)
            {
                if (GUILayout.Button(o.text, GUILayout.Height(28)))
                {
                    o.onChoose?.Invoke();
                    if (o.next < 0) talkingTo = null; else nodeIndex = o.next;
                    break;
                }
            }
            GUILayout.EndArea();
        }

        void DrawLighting()
        {
            var life = GameManager.I.Life;
            var r = new Rect(Screen.width - 340, 12, 328, 240);
            GUILayout.BeginArea(r, box);
            GUILayout.Label("Lighting (L to close)", body);
            GUILayout.Label($"Time of day: {life.dayTime:00.0}h", small);
            float h = GUILayout.HorizontalSlider(life.dayTime, 0f, 23.99f);
            if (Mathf.Abs(h - life.dayTime) > 0.01f) lighting.SetHour(h);
            GUILayout.Space(10);
            GUILayout.Label($"Brightness: {lighting.brightness:0.00}", small);
            lighting.brightness = GUILayout.HorizontalSlider(lighting.brightness, 0.3f, 2f);
            GUILayout.Space(10);
            GUILayout.Label("Light style", small);
            lighting.style = (LightStyle)GUILayout.Toolbar((int)lighting.style, new[] { "Natural", "Warm", "Cool", "Mystic" });
            GUILayout.Space(6);
            if (GUILayout.Button(player.torch.enabled ? "Put out torch (T)" : "Light torch (T)")) player.torch.enabled = !player.torch.enabled;
            GUILayout.EndArea();
        }

        void DrawMenu()
        {
            Dim(0.5f);
            var r = Center(380, 300);
            GUILayout.BeginArea(r, box);
            GUILayout.Label("Menu", title);
            GUILayout.Label("Time never stops, even here. Closing the game saves your life.", small);
            if (GUILayout.Button("Resume", GUILayout.Height(36))) menuOpen = false;
            if (GUILayout.Button(cameraRig.FirstPerson ? "Switch to third person (V)" : "Switch to first person (V)", GUILayout.Height(30))) cameraRig.SetFirstPerson(!cameraRig.FirstPerson);
            if (GUILayout.Button("Lighting (L)", GUILayout.Height(30))) { menuOpen = false; lightingOpen = true; }
            GUILayout.FlexibleSpace();
            GUI.backgroundColor = new Color(0.8f, 0.2f, 0.2f);
            if (GUILayout.Button("End this life", GUILayout.Height(36))) { endStep = 1; endTyped = ""; }
            GUI.backgroundColor = Color.white;
            GUILayout.EndArea();
        }

        /// <summary>Four confirmations, each stronger. No or Escape at any step cancels everything.</summary>
        void DrawEndLife(GameManager gm)
        {
            Dim(0.6f + endStep * 0.08f);
            var r = Center(520, 240);
            GUILayout.BeginArea(r, box);
            GUILayout.Label($"Confirmation {endStep} of 4", small);
            GUILayout.Label(EndPrompts[endStep - 1], big);
            GUILayout.FlexibleSpace();
            if (endStep == 4) endTyped = GUILayout.TextField(endTyped, 10, GUILayout.Height(30));
            GUILayout.BeginHorizontal();
            if (GUILayout.Button("No, keep living", GUILayout.Height(36))) { endStep = 0; menuOpen = false; }
            bool canGo = endStep < 4 || endTyped.Trim().ToUpperInvariant() == "END";
            GUI.enabled = canGo;
            GUI.backgroundColor = new Color(0.8f, 0.2f, 0.2f);
            if (GUILayout.Button(endStep < 4 ? "Yes" : "End this life", GUILayout.Height(36)))
            {
                if (endStep < 4) endStep++;
                else { endStep = 0; menuOpen = false; gm.Die("their own choice"); }
            }
            GUI.backgroundColor = Color.white; GUI.enabled = true;
            GUILayout.EndHorizontal();
            GUILayout.EndArea();
        }

        void DrawToasts()
        {
            toasts.RemoveAll(t => t.until < Time.unscaledTime);
            float y = Screen.height - 80;
            for (int i = toasts.Count - 1; i >= 0 && i >= toasts.Count - 4; i--)
            {
                GUI.Label(new Rect(Screen.width / 2 - 350, y, 700, 26), toasts[i].msg, big);
                y -= 28;
            }
        }
    }
}
