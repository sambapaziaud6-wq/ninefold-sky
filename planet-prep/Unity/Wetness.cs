using System;
using Ninefold.PlanetCore;
using UnityEngine;

/// <summary>
/// A wet body: drops that fall off it, fewer and fewer, and cloth, hair and skin that stay dark and dry slowly.
///
/// REPLACES the Wetness component in World/WorldMagic.cs (same name, same Soak and IsWet, so its callers keep
/// working). What was wrong there: every frame in water set "wet for 60 more seconds", the drip ran at full
/// strength for 48 of them, and its property block wiped HumanBody's cloth and age settings.
///
/// The rules are BodyWetness (PlanetCore): streaming water for seconds, a trickle for a minute and a half,
/// a soak that dries over game hours by sun, wind, warmth and fire, kept in eight bands from feet to head so
/// only what went under is wet. This component feeds it the water, the rain and the air, lets the drops fall
/// from the wet part of the body, and hands the bands to the body's shaders (NfWet.cginc).
///
/// WIRE (Unity turn):
///  - PlayerController: every frame the body is at water, whatever the depth, call
///    Wetness.InWater(gameObject, wy) with the water's surface height. No depth test: wet feet are wet feet.
///  - The player gets the component at start (Wetness.On(player).Viewer = true) so rain wets them.
///  - Feet and Head: the transform at the soles and the head bone. BodyHeight: the controller's height.
///  - UnderARoof and FireNear: from what the game already knows (indoors, caves, camp fires).
///  - The save (bug thread): Body.Save() and Body.Load(bytes), 25 bytes.
///  - Cloth, Skin, Hair and Pelt shaders: include NfWet.cginc and call NfWet (see that file).
/// </summary>
public sealed class Wetness : MonoBehaviour
{
    /// <summary>Game hours in a real second. WIRE: 24 / GameData.RealSecondsPerDay (1/60 today).</summary>
    public static float GameHoursPerSecond = 1f / 60f;
    /// <summary>True when rain cannot reach a place (a roof, a cave). WIRE. Unset: only caves count.</summary>
    public static Func<Vector3, bool> UnderARoof;
    /// <summary>Warmth of the nearest fire at a place, 0 none to 1 beside it. WIRE. Unset: no fires.</summary>
    public static Func<Vector3, float> FireNear;

    /// <summary>The rules and the state. Save and load through this.</summary>
    public readonly BodyWetness Body = new BodyWetness();
    /// <summary>The soles and the head bone; unset, the body is taken as standing BodyHeight tall on its transform.</summary>
    public Transform Feet, Head;
    public float BodyHeight = 1.75f;
    /// <summary>True on the player: it is the body the weather values (SnowAndRain) are measured at, and it is never switched off.</summary>
    public bool Viewer;
    /// <summary>Most drops let go in one frame.</summary>
    public int MostDropsAFrame = 10;

    private static readonly int FeetId = Shader.PropertyToID("_NfWetFeet"), UpId = Shader.PropertyToID("_NfWetUp");
    private static readonly int SoakAId = Shader.PropertyToID("_NfWetSoakA"), SoakBId = Shader.PropertyToID("_NfWetSoakB");
    private static readonly int SheenAId = Shader.PropertyToID("_NfWetSheenA"), SheenBId = Shader.PropertyToID("_NfWetSheenB");

    private float _surfaceY;
    private int _waterFrame = -100;
    private Vector3 _was;
    private bool _wasSet, _painted, _roofed;
    private float _fire, _nextLook, _nextRenderers, _owed;
    private ParticleSystem _drips;
    private Renderer[] _renderers;
    private MaterialPropertyBlock _block;

    /// <summary>The wetness of a body, added if it has none yet.</summary>
    public static Wetness On(GameObject who)
    {
        Wetness w = who.GetComponent<Wetness>();
        if (w == null) w = who.AddComponent<Wetness>();
        w.enabled = true;
        return w;
    }

    /// <summary>Call every frame a body stands in, swims in or dives under water. surfaceY: the water's surface there, game Y.</summary>
    public static void InWater(GameObject who, float surfaceY)
    {
        Wetness w = On(who);
        w._surfaceY = surfaceY;
        w._waterFrame = Time.frameCount;
    }

    /// <summary>Water thrown over a body (water magic). Kept from the old component: seconds 45 is a drenching.</summary>
    public static void Soak(GameObject who, float seconds)
    {
        On(who).Body.Douse(Mathf.Clamp01(seconds / 45f));
    }

    /// <summary>True while a body is more than barely damp.</summary>
    public static bool IsWet(GameObject who)
    {
        Wetness w = who != null ? who.GetComponent<Wetness>() : null;
        return w != null && w.Body.Mean > 0.03;
    }

    /// <summary>Call after the body's clothes or meshes change, so the new ones are painted too.</summary>
    public void Refresh() { _nextRenderers = 0f; }

    private void Update()
    {
        float dt = Time.deltaTime;
        if (dt <= 0f) return;
        Vector3 feet = Feet != null ? Feet.position : transform.position;
        Vector3 top = Head != null ? Head.position + transform.up * 0.14f : feet + transform.up * BodyHeight;

        if (Time.unscaledTime >= _nextLook)
        {
            _nextLook = Time.unscaledTime + 0.5f;
            _roofed = UnderARoof != null ? UnderARoof(top) : CaveStreamer.ViewerInside;
            _fire = FireNear != null ? FireNear(feet) : 0f;
        }

        var air = new WetAir { FeetUnder = -1.0, HeadUnder = -1.0 };
        if (Time.frameCount - _waterFrame <= 1) { air.FeetUnder = _surfaceY - feet.y; air.HeadUnder = _surfaceY - top.y; }
        // The weather is measured at the viewer; people near enough to be seen stand in the same weather.
        air.Temperature = SnowAndRain.Instance != null ? SnowAndRain.TemperatureHere : 15.0;
        air.Rain = _roofed || SnowAndRain.Instance == null ? 0.0 : SnowAndRain.FallHere * (1 - SnowAndRain.SnowShareHere);
        air.Sun = _roofed ? 0.0 : SnowAndRain.SunHere;
        air.Wind = _roofed ? 0.0 : SnowAndRain.WindHere;
        air.Fire = _fire;
        Vector3 moved = feet - _was;
        float speed = _wasSet ? moved.magnitude / dt : 0f;
        _was = feet; _wasSet = true;
        air.Effort = Mathf.Clamp01((speed - 1.5f) / 4f);

        Body.Step(dt, dt * GameHoursPerSecond, air);
        Drip(feet, top, _wasSet ? moved * (1f / dt) : new Vector3(0, 0, 0), dt);
        Paint(feet, top);

        // Nobody else needs a frame once they are dry.
        if (!Viewer && !_painted && Body.Mean <= 0 && Body.DripsPerSecond <= 0 && Time.frameCount - _waterFrame > 1) enabled = false;
    }

    // Drops leave from where the water is, one at a time, as many a second as the rules say.
    private void Drip(Vector3 feet, Vector3 top, Vector3 velocity, float dt)
    {
        double rate = Body.DripsPerSecond;
        if (rate <= 0) { _owed = 0f; return; }
        _owed += (float)rate * dt;
        if (_owed < 1f) return;
        if (_drips == null) _drips = MakeDrips();
        Vector3 axis = top - feet;
        Vector3 side = Vector3.Cross(axis, Mathf.Abs(axis.y) > Mathf.Abs(axis.x) ? new Vector3(1, 0, 0) : new Vector3(0, 1, 0)).normalized;
        Vector3 other = Vector3.Cross(axis, side).normalized;
        int drops = Mathf.Min(MostDropsAFrame, Mathf.FloorToInt(_owed));
        _owed -= drops;
        if (_owed > MostDropsAFrame) _owed = MostDropsAFrame;                         // a long frame does not owe a burst
        for (int k = 0; k < drops; k++)
        {
            float h = (float)Body.DripHeight(UnityEngine.Random.value);
            float turn = UnityEngine.Random.value * 6.2832f, out_ = 0.13f + 0.1f * UnityEngine.Random.value;
            // Hems, sleeves, hair ends: a ring a hand's width from the body's middle line.
            Vector3 from = feet + axis * h + (side * Mathf.Cos(turn) + other * Mathf.Sin(turn)) * out_;
            var drop = new ParticleSystem.EmitParams
            {
                position = from,
                velocity = velocity * 0.5f + new Vector3(0, -0.2f, 0),
                startSize = 0.016f + 0.014f * UnityEngine.Random.value,
                startLifetime = 1.1f,
            };
            _drips.Emit(drop, 1);
        }
    }

    // WIRE: keep the old Drips system's material and its collision with the ground (drops die where they land).
    private ParticleSystem MakeDrips()
    {
        var go = new GameObject("Drips");
        go.transform.SetParent(transform, false);
        ParticleSystem drips = go.AddComponent<ParticleSystem>();
        ParticleSystem.MainModule main = drips.main;
        main.loop = false; main.playOnAwake = false;
        main.simulationSpace = ParticleSystemSimulationSpace.World;                  // a drop that has let go no longer follows the body
        main.gravityModifier = 1f;
        main.maxParticles = 160;
        main.startColor = new Color(0.82f, 0.9f, 0.95f, 0.55f);
        ParticleSystem.EmissionModule emission = drips.emission;
        emission.rateOverTime = 0f;                                                   // every drop is let go by Drip
        return drips;
    }

    // Hand the bands to the shaders, adding to whatever HumanBody has already put in each renderer's block.
    private void Paint(Vector3 feet, Vector3 top)
    {
        bool wet = Body.Mean > 0 || Body.DripsPerSecond > 0;
        if (!wet && !_painted) return;
        if (_renderers == null || Time.unscaledTime >= _nextRenderers)
        {
            _renderers = GetComponentsInChildren<Renderer>();
            _nextRenderers = Time.unscaledTime + 2f;
        }
        if (_block == null) _block = new MaterialPropertyBlock();
        Vector3 axis = top - feet;
        float inverse = 1f / Mathf.Max(0.01f, axis.sqrMagnitude);
        var feetAt = new Vector4(feet.x, feet.y, feet.z, wet ? 1f : 0f);
        var up = new Vector4(axis.x * inverse, axis.y * inverse, axis.z * inverse, 0f);
        var soakA = new Vector4((float)Body.Band(0), (float)Body.Band(1), (float)Body.Band(2), (float)Body.Band(3));
        var soakB = new Vector4((float)Body.Band(4), (float)Body.Band(5), (float)Body.Band(6), (float)Body.Band(7));
        var sheenA = new Vector4((float)Body.BandSheen(0), (float)Body.BandSheen(1), (float)Body.BandSheen(2), (float)Body.BandSheen(3));
        var sheenB = new Vector4((float)Body.BandSheen(4), (float)Body.BandSheen(5), (float)Body.BandSheen(6), (float)Body.BandSheen(7));
        for (int r = 0; r < _renderers.Length; r++)
        {
            Renderer renderer = _renderers[r];
            if (renderer == null || renderer is ParticleSystemRenderer) continue;
            int materials = renderer.sharedMaterials.Length;
            for (int m = 0; m < materials; m++)
            {
                renderer.GetPropertyBlock(_block, m);                                 // keep cloth, age and anything else already there
                _block.SetVector(FeetId, feetAt);
                _block.SetVector(UpId, up);
                _block.SetVector(SoakAId, soakA); _block.SetVector(SoakBId, soakB);
                _block.SetVector(SheenAId, sheenA); _block.SetVector(SheenBId, sheenB);
                renderer.SetPropertyBlock(_block, m);
            }
        }
        _painted = wet;                                                               // one last pass with w = 0 switches the look off
    }
}
