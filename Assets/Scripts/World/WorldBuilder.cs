using System.Collections.Generic;
using UnityEngine;

namespace Ninefold
{
    /// <summary>
    /// Builds Chapter One's playable area from code: Willowmere Village (your home, bed, villagers,
    /// training yard, meditation stone, market) and the edge of Whisperpine Forest, with Mistveil Lake beyond.
    /// Simple shapes stand in for final art (design doc, build phase 5).
    /// </summary>
    public class WorldBuilder : MonoBehaviour
    {
        Material baseMat;
        readonly Dictionary<Color, Material> mats = new Dictionary<Color, Material>();
        public Vector3 HomeSpawn { get; private set; }

        Material Mat(Color c)
        {
            if (mats.TryGetValue(c, out var m)) return m;
            m = new Material(baseMat) { color = c };
            mats[c] = m;
            return m;
        }

        GameObject Box(string name, Vector3 pos, Vector3 size, Color c, Transform parent = null, bool collider = true)
            => Prim(PrimitiveType.Cube, name, pos, size, c, parent, collider);

        GameObject Prim(PrimitiveType t, string name, Vector3 pos, Vector3 size, Color c, Transform parent = null, bool collider = true)
        {
            var g = GameObject.CreatePrimitive(t);
            g.name = name;
            g.transform.SetParent(parent, false);
            g.transform.localPosition = pos;
            g.transform.localScale = size;
            g.GetComponent<Renderer>().sharedMaterial = Mat(c);
            if (!collider) Destroy(g.GetComponent<Collider>());
            return g;
        }

        public void Build()
        {
            var probe = GameObject.CreatePrimitive(PrimitiveType.Cube);
            baseMat = probe.GetComponent<Renderer>().sharedMaterial;
            Destroy(probe);

            RenderSettings.fog = true;
            RenderSettings.fogMode = FogMode.Linear;
            RenderSettings.fogStartDistance = 60f;
            RenderSettings.fogEndDistance = 180f;

            // Ground of the Azure Cradle.
            Box("Ground", new Vector3(0, -0.5f, 0), new Vector3(400, 1, 400), new Color(0.36f, 0.55f, 0.29f));
            Box("Village Square", new Vector3(0, 0.01f, 0), new Vector3(36, 0.02f, 36), new Color(0.62f, 0.55f, 0.42f), null, false);
            Box("Forest Path", new Vector3(0, 0.01f, 45), new Vector3(4, 0.02f, 55), new Color(0.55f, 0.47f, 0.33f), null, false);

            BuildHome(new Vector3(-10, 0, -8));
            BuildHouse("Elder's Hall", new Vector3(10, 0, -10), new Vector3(8, 4.5f, 7), new Color(0.7f, 0.4f, 0.3f));
            BuildHouse("Smithy", new Vector3(12, 0, 8), new Vector3(6, 3.5f, 5), new Color(0.45f, 0.42f, 0.4f));
            BuildHouse("Neighbour's House", new Vector3(-12, 0, 9), new Vector3(6, 3.5f, 5), new Color(0.75f, 0.68f, 0.52f));
            BuildMarket(new Vector3(0, 0, 10));
            BuildTrainingYard(new Vector3(-2, 0, -12));
            BuildMeditationStone(new Vector3(4, 0, -4));
            BuildForest();
            BuildLake(new Vector3(70, 0, 60));
            BuildNpcs();

            Zone("Willowmere Village", Vector3.zero, new Vector3(40, 10, 40));
            Zone("Whisperpine Forest", new Vector3(0, 0, 70), new Vector3(140, 20, 60));
            Zone("Mistveil Lake", new Vector3(70, 0, 60), new Vector3(40, 20, 40));
        }

        void Zone(string name, Vector3 pos, Vector3 size)
        {
            var g = new GameObject("Zone: " + name);
            g.transform.position = pos + Vector3.up * size.y / 2f;
            var bc = g.AddComponent<BoxCollider>(); bc.size = size; bc.isTrigger = true;
            g.AddComponent<RegionZone>().regionName = name;
        }

        void BuildHouse(string name, Vector3 pos, Vector3 size, Color wall)
        {
            var root = new GameObject(name).transform; root.position = pos;
            Box("Walls", new Vector3(0, size.y / 2, 0), size, wall, root);
            var roof = Box("Roof", new Vector3(0, size.y + 0.6f, 0), new Vector3(size.x + 1, 1.2f, size.z + 1), new Color(0.35f, 0.18f, 0.12f), root);
            roof.transform.localRotation = Quaternion.Euler(0, 0, 0);
            Box("Door (closed)", new Vector3(0, 1.1f, -size.z / 2 - 0.02f), new Vector3(1.2f, 2.2f, 0.05f), new Color(0.3f, 0.2f, 0.1f), root, false);
        }

        /// <summary>Your family home: a hollow house you can walk into, with your own room, bed, table and chair.</summary>
        void BuildHome(Vector3 pos)
        {
            var root = new GameObject("Your Home").transform; root.position = pos;
            root.rotation = Quaternion.Euler(0, 180f, 0);   // front door faces the village square
            Color wall = new Color(0.82f, 0.72f, 0.55f), wood = new Color(0.45f, 0.3f, 0.18f);
            float w = 9, d = 8, h = 3.4f, t = 0.25f;
            Box("Floor", new Vector3(0, 0.05f, 0), new Vector3(w, 0.1f, d), new Color(0.55f, 0.4f, 0.26f), root);
            Box("Back Wall", new Vector3(0, h / 2, d / 2), new Vector3(w, h, t), wall, root);
            Box("Left Wall", new Vector3(-w / 2, h / 2, 0), new Vector3(t, h, d), wall, root);
            Box("Right Wall", new Vector3(w / 2, h / 2, 0), new Vector3(t, h, d), wall, root);
            Box("Front Wall L", new Vector3(-w / 4 - 0.4f, h / 2, -d / 2), new Vector3(w / 2 - 0.8f, h, t), wall, root);
            Box("Front Wall R", new Vector3(w / 4 + 0.4f, h / 2, -d / 2), new Vector3(w / 2 - 0.8f, h, t), wall, root);
            Box("Front Wall Top", new Vector3(0, h - 0.5f, -d / 2), new Vector3(1.6f, 1f, t), wall, root);
            Box("Roof", new Vector3(0, h + 0.3f, 0), new Vector3(w + 1, 0.6f, d + 1), new Color(0.35f, 0.18f, 0.12f), root);
            Box("Inner Wall", new Vector3(0.5f, h / 2, 1), new Vector3(t, h, 2.5f), wall, root);

            // Door on a hinge.
            var hinge = new GameObject("Door Hinge").transform;
            hinge.SetParent(root, false); hinge.localPosition = new Vector3(-0.8f, 0, -d / 2);
            var door = Box("Front Door", new Vector3(0.8f, 1.2f, 0), new Vector3(1.6f, 2.4f, 0.1f), wood, hinge);
            var doorI = door.AddComponent<Door>(); doorI.hinge = hinge;

            // Your room (back right).
            var bed = Box("Your Bed", new Vector3(3, 0.35f, 2.6f), new Vector3(1.4f, 0.5f, 2.2f), wood, root);
            Box("Blanket", new Vector3(3, 0.65f, 2.3f), new Vector3(1.35f, 0.1f, 1.5f), new Color(0.3f, 0.45f, 0.75f), root, false);
            Box("Pillow", new Vector3(3, 0.68f, 3.4f), new Vector3(0.9f, 0.15f, 0.4f), Color.white, root, false);
            var lie = new GameObject("Lie Spot").transform; lie.SetParent(root, false);
            lie.localPosition = new Vector3(3, 0.7f, 2.6f); lie.localRotation = Quaternion.Euler(0, 180, 0);
            bed.AddComponent<Bed>().lieSpot = lie;

            // Table and chair (left side).
            Box("Table", new Vector3(-2.5f, 0.45f, 1.5f), new Vector3(1.6f, 0.9f, 1f), wood, root);
            var chair = Box("Chair", new Vector3(-2.5f, 0.25f, 0.5f), new Vector3(0.6f, 0.5f, 0.6f), wood, root);
            chair.AddComponent<Chair>();

            var lamp = new GameObject("Lamp").AddComponent<Light>();
            lamp.transform.SetParent(root, false); lamp.transform.localPosition = new Vector3(0, h - 0.4f, 1);
            lamp.type = LightType.Point; lamp.range = 8f; lamp.intensity = 1.2f; lamp.color = new Color(1f, 0.8f, 0.55f);

            HomeSpawn = root.TransformPoint(new Vector3(1.5f, 0.2f, -1f));
        }

        void BuildMarket(Vector3 pos)
        {
            Color[] cloth = { new Color(0.8f, 0.25f, 0.2f), new Color(0.2f, 0.5f, 0.75f), new Color(0.85f, 0.7f, 0.2f) };
            for (int i = 0; i < 3; i++)
            {
                var root = new GameObject("Market Stall " + (i + 1)).transform;
                root.position = pos + new Vector3((i - 1) * 5f, 0, 0);
                Box("Counter", new Vector3(0, 0.5f, 0), new Vector3(3, 1, 1.2f), new Color(0.5f, 0.35f, 0.2f), root);
                Box("Awning", new Vector3(0, 2.4f, 0), new Vector3(3.4f, 0.1f, 2f), cloth[i], root, false);
                for (int p = -1; p <= 1; p += 2)
                    Box("Pole", new Vector3(p * 1.5f, 1.2f, -0.8f), new Vector3(0.1f, 2.4f, 0.1f), new Color(0.4f, 0.28f, 0.16f), root);
            }
        }

        void BuildTrainingYard(Vector3 pos)
        {
            var root = new GameObject("Training Yard").transform; root.position = pos;
            Box("Yard Floor", new Vector3(0, 0.02f, 0), new Vector3(8, 0.04f, 6), new Color(0.7f, 0.6f, 0.45f), root, false);
            for (int i = 0; i < 2; i++)
            {
                var dummy = new GameObject("Training Dummy").transform;
                dummy.SetParent(root, false); dummy.localPosition = new Vector3(-2 + i * 4, 0, 0);
                Box("Post", new Vector3(0, 0.9f, 0), new Vector3(0.25f, 1.8f, 0.25f), new Color(0.5f, 0.35f, 0.2f), dummy);
                Box("Arms", new Vector3(0, 1.3f, 0), new Vector3(1.2f, 0.18f, 0.18f), new Color(0.5f, 0.35f, 0.2f), dummy, false);
                Prim(PrimitiveType.Sphere, "Head", new Vector3(0, 1.95f, 0), Vector3.one * 0.45f, new Color(0.85f, 0.75f, 0.5f), dummy, false);
                dummy.gameObject.AddComponent<TrainingDummy>();
            }
        }

        void BuildMeditationStone(Vector3 pos)
        {
            var stone = Prim(PrimitiveType.Cylinder, "Meditation Stone", pos + new Vector3(0, 0.2f, 0), new Vector3(2.2f, 0.2f, 2.2f), new Color(0.55f, 0.6f, 0.68f));
            stone.AddComponent<MeditationStone>();
            var glow = new GameObject("Stone Glow").AddComponent<Light>();
            glow.transform.position = pos + Vector3.up * 1.2f;
            glow.type = LightType.Point; glow.range = 5; glow.intensity = 0.8f; glow.color = new Color(0.55f, 0.75f, 1f);
        }

        void BuildForest()
        {
            var root = new GameObject("Whisperpine Forest").transform;
            var rng = new System.Random(7);
            for (int i = 0; i < 260; i++)
            {
                float x = (float)(rng.NextDouble() * 180 - 90);
                float z = (float)(rng.NextDouble() * 70 + 38);
                if (Mathf.Abs(x) < 3.5f) continue;                 // keep the path clear
                if (new Vector2(x - 70, z - 60).magnitude < 22) continue; // the lake
                float s = 0.8f + (float)rng.NextDouble() * 0.8f;
                var tree = new GameObject("Pine").transform; tree.SetParent(root, false);
                tree.localPosition = new Vector3(x, 0, z);
                Prim(PrimitiveType.Cylinder, "Trunk", new Vector3(0, 1.5f * s, 0), new Vector3(0.4f * s, 1.5f * s, 0.4f * s), new Color(0.38f, 0.25f, 0.15f), tree);
                for (int k = 0; k < 3; k++)
                    Prim(PrimitiveType.Sphere, "Needles", new Vector3(0, (3f + k * 1.3f) * s, 0), new Vector3(3f - k * 0.8f, 1.6f, 3f - k * 0.8f) * s, new Color(0.13f, 0.35f + k * 0.04f, 0.2f), tree, false);
            }
            // Wolves deeper in the forest.
            Vector3[] spots = { new Vector3(-15, 0, 60), new Vector3(18, 0, 72), new Vector3(-30, 0, 85), new Vector3(8, 0, 95) };
            for (int i = 0; i < spots.Length; i++)
            {
                var wolf = new GameObject("Forest Wolf").transform; wolf.position = spots[i];
                Box("Body", new Vector3(0, 0.6f, 0), new Vector3(0.6f, 0.6f, 1.3f), new Color(0.35f, 0.33f, 0.32f), wolf, false);
                Box("Head", new Vector3(0, 0.95f, 0.75f), new Vector3(0.45f, 0.45f, 0.55f), new Color(0.3f, 0.28f, 0.27f), wolf, false);
                Prim(PrimitiveType.Sphere, "Eye", new Vector3(0.12f, 1.05f, 1.02f), Vector3.one * 0.08f, new Color(1f, 0.85f, 0.2f), wolf, false);
                Prim(PrimitiveType.Sphere, "Eye", new Vector3(-0.12f, 1.05f, 1.02f), Vector3.one * 0.08f, new Color(1f, 0.85f, 0.2f), wolf, false);
                wolf.gameObject.AddComponent<Wolf>().wolfLevel = 3 + i * 2;
            }
        }

        void BuildLake(Vector3 pos)
        {
            Prim(PrimitiveType.Cylinder, "Mistveil Lake", pos + new Vector3(0, 0.02f, 0), new Vector3(36, 0.02f, 36), new Color(0.25f, 0.45f, 0.65f), null, false);
            var shrine = new GameObject("Hidden Shrine").transform; shrine.position = pos + new Vector3(0, 0, 0);
            Box("Shrine Base", new Vector3(0, 0.3f, 0), new Vector3(3, 0.6f, 3), new Color(0.6f, 0.6f, 0.62f), shrine);
            Box("Shrine Gate", new Vector3(0, 2.2f, 0), new Vector3(3.4f, 0.3f, 0.3f), new Color(0.75f, 0.15f, 0.12f), shrine);
        }

        // ---- Villagers ----

        void BuildNpcs()
        {
            var gm = GameManager.I;
            MakeNpc("Granny Lio", "Your guardian", new Vector3(-7, 0, -1.5f), new Vector3(-12, 0, -9.5f), new Color(0.6f, 0.3f, 0.5f), () => new[]
            {
                new DialogueNode { line = $"Ah, little {gm.Life.characterName}! You grow taller every day. Have you eaten?", options = new[]
                {
                    new DialogueOption { text = "How do I become strong?", next = 1 },
                    new DialogueOption { text = "Tell me about this world.", next = 2 },
                    new DialogueOption { text = "Goodbye, Granny." },
                }},
                new DialogueNode { line = "Strength doesn't come with age, child. Old Pell down the road is seventy and can't lift a bucket. Train at the dummies, meditate at the stone, and your level will rise.", options = new[]
                {
                    new DialogueOption { text = "I'll go train now.", onChoose = () => gm.GainXp(10, "Granny's advice") },
                }},
                new DialogueNode { line = "This is the Azure Cradle, under the first of nine skies. North lies Whisperpine Forest. Beyond it, Mistveil Lake. Don't go near the wolves until you're stronger!", options = new[]
                {
                    new DialogueOption { text = "What's beyond the lake?", next = 3 },
                    new DialogueOption { text = "Thank you." },
                }},
                new DialogueNode { line = "The Emberstone Hills, the old Hollowcrown Ruins, and Skyreach Peak where the sect lives. Only those who pass the Ascension Trial see the second sky.", options = new[]
                {
                    new DialogueOption { text = "One day I will." },
                }},
            });

            MakeNpc("Elder Varn", "Village elder", new Vector3(10, 0, -5), new Vector3(10, 0, -14), new Color(0.85f, 0.85f, 0.8f), () => new[]
            {
                new DialogueNode { line = $"You walk the {gm.Life.Realm.name} realm, level {gm.Life.level}. Do you wish to know about the path?", options = new[]
                {
                    new DialogueOption { text = "What are the realms?", next = 1 },
                    new DialogueOption { text = "How do breakthroughs work?", next = 2 },
                    new DialogueOption { text = "Not now, Elder." },
                }},
                new DialogueNode { line = "Mortal Shell, Awakened Vein, Flowing Core, Radiant Soul, Sky Sovereign. Each realm adds years to your life. Without cultivation, a body withers at its natural age.", options = new[]
                {
                    new DialogueOption { text = "I understand.", onChoose = () => gm.GainXp(15, "the Elder's teaching") },
                }},
                new DialogueNode { line = "When you reach the peak of a realm, sit at the meditation stone and push through. If you fail, you lose some progress, but never your life.", options = new[]
                {
                    new DialogueOption { text = "Thank you, Elder." },
                }},
            });

            MakeNpc("Brakka", "Smith", new Vector3(12, 0, 4.5f), new Vector3(12, 0, 11), new Color(0.4f, 0.25f, 0.15f), () => new[]
            {
                new DialogueNode { line = $"A {gm.Life.Class.name}, eh? I've got a fine {gm.Life.Class.weapon.ToLower()} for you when your arms can hold it. Come back with coins.", options = new[]
                {
                    new DialogueOption { text = $"I have {gm.Life.coins} coins." , next = 1 },
                    new DialogueOption { text = "Later." },
                }},
                new DialogueNode { line = "Ha! Not enough. Hunt some wolves in the forest and Mira will pay for their pelts.", options = new[] { new DialogueOption { text = "Got it." } }},
            });

            MakeNpc("Mira", "Herbalist", new Vector3(5, 0, 8.6f), new Vector3(-12, 0, 6.5f), new Color(0.3f, 0.6f, 0.35f), () => new[]
            {
                new DialogueNode { line = "Herbs, pills, salves! Need healing?", options = new[]
                {
                    new DialogueOption { text = "Heal me (5 coins)", onChoose = () => { if (gm.Life.coins >= 5) { gm.Life.coins -= 5; gm.Life.health = gm.Life.MaxHealth; gm.Toast("Mira's salve heals you fully."); } else gm.Toast("Not enough coins."); } },
                    new DialogueOption { text = "Just looking." },
                }},
            });

            MakeNpc("Tomo", "Village child", new Vector3(-3, 0, -9), new Vector3(-12, 0, 6.5f), new Color(0.9f, 0.55f, 0.2f), () => new[]
            {
                new DialogueNode { line = gm.Life.age < 12 ? "Race you to the training yard! Last one there is a slime!" : "We're not kids anymore, huh? I'm going to join Skyreach Sect one day.", options = new[]
                {
                    new DialogueOption { text = "You're on!", onChoose = () => gm.GainXp(5, "playing with Tomo") },
                    new DialogueOption { text = "Maybe later." },
                }},
            });
        }

        void MakeNpc(string name, string role, Vector3 work, Vector3 home, Color robe, System.Func<DialogueNode[]> talk)
        {
            var root = new GameObject(name).transform; root.position = work;
            Prim(PrimitiveType.Capsule, "Body", new Vector3(0, 0.9f, 0), new Vector3(0.6f, 0.9f, 0.6f), robe, root);
            Prim(PrimitiveType.Sphere, "Head", new Vector3(0, 1.95f, 0), Vector3.one * 0.42f, new Color(0.93f, 0.76f, 0.62f), root, false);
            var npc = root.gameObject.AddComponent<Npc>();
            npc.npcName = name; npc.role = role; npc.workSpot = work; npc.homeSpot = home; npc.dialogue = talk;
        }
    }
}
