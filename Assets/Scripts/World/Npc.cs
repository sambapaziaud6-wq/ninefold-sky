using System;
using UnityEngine;

namespace Ninefold
{
    [Serializable]
    public class DialogueOption
    {
        public string text;
        public int next = -1;          // -1 ends the conversation
        public Action onChoose;
    }

    [Serializable]
    public class DialogueNode
    {
        public string line;
        public DialogueOption[] options;
    }

    /// <summary>A villager with a daily routine (works by day, goes home at night) and a conversation.</summary>
    public class Npc : Interactable
    {
        public string npcName;
        public string role;
        public Vector3 workSpot;
        public Vector3 homeSpot;
        public Func<DialogueNode[]> dialogue;

        public override string Prompt => IsAsleep ? $"{npcName} is asleep" : $"E: Talk to {npcName}";
        bool IsAsleep
        {
            get { var l = GameManager.I.Life; return l != null && (l.dayTime < 6f || l.dayTime > 21.5f) && Vector3.Distance(transform.position, homeSpot) < 0.6f; }
        }

        public override void Use(PlayerController player)
        {
            if (IsAsleep) { GameManager.I.Toast($"{npcName} is sleeping. Come back in the morning."); return; }
            FindFirstObjectByType<GameUI>()?.StartDialogue(this, dialogue());
        }

        void Update()
        {
            var life = GameManager.I.Life;
            if (life == null) return;
            bool working = life.dayTime >= 7f && life.dayTime < 19f;
            Vector3 goal = working ? workSpot : homeSpot;
            Vector3 to = goal - transform.position; to.y = 0;
            if (to.magnitude > 0.3f && !FindFirstObjectByType<GameUI>().InDialogueWith(this))
            {
                transform.position += to.normalized * 1.6f * Time.deltaTime;
                transform.rotation = Quaternion.Slerp(transform.rotation, Quaternion.LookRotation(to), 6f * Time.deltaTime);
            }
        }
    }
}
