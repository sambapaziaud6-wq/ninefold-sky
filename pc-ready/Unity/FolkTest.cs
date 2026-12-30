using System;
using System.Collections;
using System.Collections.Generic;
using Ninefold.Rules.Folk;
using UnityEngine;

namespace Ninefold
{
    /// <summary>-folktest: the folk rules inside the game. Rules and speed first, then what the live components cost over 20 seconds of play.</summary>
    public static class FolkTest
    {
        public static IEnumerator Run(Action<bool, string> check, Action<string> note)
        {
            note("-- folk rules in the game");
            FolkCheck.Run(check, note);
            yield return null;

            var w = new MovingWorld(77); for (int d = 0; d < 300; d++) w.Day(null);
            string json = JsonUtility.ToJson(w.Save()); var back = new MovingWorld(1); back.Load(JsonUtility.FromJson<MovingWorld.Saved>(json));
            var a = new List<WorldNews>(); var b = new List<WorldNews>(); for (int d = 0; d < 300; d++) { w.Day(a); back.Day(b); }
            bool same = a.Count == b.Count; for (int i = 0; same && i < a.Count; i++) same = MovingWorld.Say(a[i]) == MovingWorld.Say(b[i]);
            check(same, $"the world goes on the same after a save ({json.Length / 1024} KB, {a.Count} events)");
            yield return null;

            var q = new FrameQueue(); int done = 0; for (int i = 0; i < 200; i++) q.Add(new Spin(() => done++), i * 5, 0);
            float worst = 0f; int frames = 0;
            while (q.Count > 0 && frames < 2000) { float t = Time.realtimeSinceStartup; q.Run(2.5); worst = Mathf.Max(worst, (Time.realtimeSinceStartup - t) * 1000f); frames++; yield return null; }
            check(done == 200 && worst < 4f, $"200 jobs of 2 ms in {frames} frames, at most {worst:0.0} ms in one (budget 2.5)");

            if (FolkLife.I == null && DoorKeeper.I == null) { note("folk life and door turns are not running in this game: only the rules were tested"); yield break; }
            float life = 0f, lifeWorst = 0f, door = 0f, doorWorst = 0f; int n = 0; int waits = DoorKeeper.Waits;
            for (float t = 0f; t < 20f; t += Time.unscaledDeltaTime)
            {
                yield return null; n++;
                if (FolkLife.I != null) { life += FolkLife.I.LastMs; lifeWorst = Mathf.Max(lifeWorst, FolkLife.I.LastMs); }
                if (DoorKeeper.I != null) { door += DoorKeeper.I.LastMs; doorWorst = Mathf.Max(doorWorst, DoorKeeper.I.LastMs); }
            }
            check(life / n < 0.1f, $"folk life costs {life / n:0.000} ms a frame, at most {lifeWorst:0.00} (limit 0.1 on average)");
            check(door / n < 0.1f, $"door turns cost {door / n:0.000} ms a frame, at most {doorWorst:0.00} (limit 0.1); {(DoorKeeper.I != null ? DoorKeeper.I.Doors : 0)} doors, {DoorKeeper.Waits - waits} waits");
        }

        sealed class Spin : ISteps
        {
            readonly Action _end; int _left = 4; public Spin(Action end) { _end = end; }
            public bool Step() { var c = System.Diagnostics.Stopwatch.StartNew(); while (c.Elapsed.TotalMilliseconds < 0.5) { } if (--_left > 0) return true; _end(); return false; }
        }
    }
}
