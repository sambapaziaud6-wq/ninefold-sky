using System;
using System.Collections.Generic;
using System.IO;
using Ninefold.Rules.Folk;
using UnityEngine;

namespace Ninefold
{
    /// <summary>What the game tells the folk rules, and what they tell it. One class in the PC project implements this, so only one file knows both sides.</summary>
    public interface IFolkHost
    {
        int Day { get; }
        float Hour { get; }
        float Sunrise { get; }
        float Sunset { get; }
        /// <summary>The number that makes this world this world. Not tied to one life.</summary>
        int WorldSeed { get; }
        /// <summary>Where the world's file goes: the test folder in a test game, never Samba's own save then.</summary>
        string SaveFolder { get; }
        /// <summary>People who are in the scene now.</summary>
        int PeopleCount { get; }
        /// <summary>False when this place in the list is empty, or this person's day is not ours to plan (talking, fighting, a keeper at a post).</summary>
        bool Person(int index, out FolkPerson person);
        /// <summary>Called only when what they should be doing changes, not each frame.</summary>
        void Send(int index, in FolkPerson person, Doing doing, Where where, Route route);
        /// <summary>To the news service only. Never to the screen: news travels by people.</summary>
        void World(in WorldNews news, string sentence);
    }

    public struct FolkPerson { public int Id; public Trade Trade; public float Age; public int PlaceInRoster; public int Settlement; }

    /// <summary>
    /// Runs the engine-free rules at a price that does not show: one person's plan per frame, one day of the world at midnight.
    /// Off: -nofolk (all of it), -nofolkplans (people keep their old routine), -nomovingworld.
    /// </summary>
    public sealed class FolkLife : MonoBehaviour
    {
        public static FolkLife I { get; private set; }
        public static readonly bool On = !DoorKeeper.HasArg("-nofolk"), Plans = !DoorKeeper.HasArg("-nofolkplans"), Moving = !DoorKeeper.HasArg("-nomovingworld");
        const string FileName = "folk-world.json"; const int MostDaysAtOnce = 400;

        public MovingWorld World { get; private set; }
        public Membership Sect { get; private set; } = new Membership();
        IFolkHost _host; readonly DayPlan _plan = new DayPlan(); readonly Dictionary<int, int> _doing = new Dictionary<int, int>(); readonly List<WorldNews> _news = new List<WorldNews>();
        int _next, _day = -1, _owed; float _saveAt;
        public float LastMs { get; private set; }

        [Serializable] sealed class Saved { public int version = 1, seed, day; public MovingWorld.Saved world; public Membership sect; }

        public static FolkLife Begin(IFolkHost host)
        {
            if (!On || host == null) return null;
            if (I == null) I = new GameObject("Folk life").AddComponent<FolkLife>();
            I.Setup(host); return I;
        }

        void Setup(IFolkHost host)
        {
            _host = host; _doing.Clear(); _next = 0; World = new MovingWorld(host.WorldSeed); Sect = new Membership(); _day = host.Day; _owed = 0;
            var s = Read(); if (s == null || s.seed != host.WorldSeed) return;
            if (s.world != null) World.Load(s.world);
            if (s.sect != null) Sect = s.sect;
            // Time went on while nobody played. It is caught up a few days per frame.
            _owed = Mathf.Clamp(host.Day - s.day, 0, MostDaysAtOnce);
        }

        /// <summary>A new life in the same age keeps the world and loses the sect.</summary>
        public void NewLife() { Sect = new Membership(); Write(); }

        void OnDestroy() { if (I == this) I = null; }
        void OnApplicationQuit() { Write(); }

        void Update()
        {
            if (_host == null) return;
            float t0 = Time.realtimeSinceStartup;
            int day = _host.Day;
            if (day != _day) { if (day > _day) _owed = Mathf.Min(MostDaysAtOnce, _owed + day - _day); _day = day; _saveAt = Time.unscaledTime + 5f; Sect.Day(day); }
            if (_owed > 0 && Moving)
            {
                _owed--; _news.Clear(); World.Day(_news);
                for (int i = 0; i < _news.Count; i++) { var n = _news[i]; _host.World(n, MovingWorld.Say(n)); }
            }
            else if (Plans) OnePerson();
            if (_saveAt > 0f && Time.unscaledTime > _saveAt && _owed == 0) { _saveAt = 0f; Write(); }
            LastMs = (Time.realtimeSinceStartup - t0) * 1000f;
        }

        void OnePerson()
        {
            int n = _host.PeopleCount; if (n == 0) return;
            if (_next >= n) _next = 0;
            int at = _next++;
            if (!_host.Person(at, out var p)) return;
            _plan.Make(p.Id, p.Trade, p.Age, _day, _host.Sunrise, _host.Sunset, p.PlaceInRoster, _day % 3 == 0);
            var b = _plan.At(_host.Hour);
            int now = (int)b.Doing * 16 + (int)b.Where;
            if (_doing.TryGetValue(p.Id, out int was) && was == now) return;
            _doing[p.Id] = now; _host.Send(at, p, b.Doing, b.Where, _plan.Route);
        }

        string PathOf() => Path.Combine(_host.SaveFolder, FileName);
        Saved Read()
        {
            try { var f = PathOf(); return File.Exists(f) ? JsonUtility.FromJson<Saved>(File.ReadAllText(f)) : null; }
            catch (Exception e) { Debug.LogWarning("folk world not read, starting a new one: " + e.Message); return null; }
        }
        /// <summary>Written beside, then swapped in, so that a crash in the middle leaves the old file whole.</summary>
        public void Write()
        {
            if (_host == null || World == null) return;
            try
            {
                Directory.CreateDirectory(_host.SaveFolder); string f = PathOf(), t = f + ".new";
                File.WriteAllText(t, JsonUtility.ToJson(new Saved { seed = _host.WorldSeed, day = _day - _owed, world = World.Save(), sect = Sect }));
                if (File.Exists(f)) File.Replace(t, f, f + ".old"); else File.Move(t, f);
            }
            catch (Exception e) { Debug.LogWarning("folk world not saved: " + e.Message); }
        }
    }
}
