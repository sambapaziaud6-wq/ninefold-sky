// Draft written in the cloud against PlanetCore and a stand-in for the engine; not yet compiled in Unity.
// Goes to Assets/Scripts/World/ in the game project. The places marked WIRE need the game's own names.
using System;
using Ninefold.PlanetCore;
using UnityEngine;

/// <summary>
/// Keeps the ground's weather (PlanetCore's GroundWeather: the snow pack, standing water and damp of the
/// whole world) in step with the game's weather, and shows what falls: snow where the air is at freezing,
/// rain where it is warmer, the two mixed between. Snow is never switched on: it falls as flakes, the pack
/// under it grows by what fell, and the ground is repainted as it grows (the Repaint event).
///
/// The game's own Weather stays the truth for the sky. This class only reads it, through four functions
/// given to Begin, so it does not need to know that class.
/// </summary>
public sealed class SnowAndRain : MonoBehaviour
{
    public static SnowAndRain Instance { get; private set; }

    /// <summary>The world's ground weather: the one that is stepped, drawn from and saved.</summary>
    public GroundWeather Weather { get; private set; }

    /// <summary>At the viewer, now: degrees, millimetres of water an hour falling, and the share of it that is snow.</summary>
    public static double TemperatureHere, FallHere, SnowShareHere;
    /// <summary>At the viewer, now: the sun (0 night or thick cloud to 1 clear midday) and the wind's speed, metres a second. For whoever dries in them (Wetness).</summary>
    public static double SunHere, WindHere;
    /// <summary>0..1 strengths for whoever draws them: rain (the game's rain, PuddleField.Raining) and snow (the flakes here).</summary>
    public static float RainStrength, SnowStrength;

    /// <summary>
    /// The snow on the ground looks different somewhere (GroundWeather.Look moved): it came, went, or grew or
    /// shrank while still thin enough for the ground to show. Never fired for rain or for deep snow growing
    /// deeper. WIRE: repaint with Continent.CoverUnder only the land whose own climate changed: keep
    /// Weather.LookOf(coldest warmth, warmest warmth) with every tile painted and repaint a tile when that
    /// number has grown; a few tiles a frame, nearest first.
    /// </summary>
    public event Action Repaint;

    [Tooltip("Game hours between steps of the ground's weather.")]
    public double StepHours = 0.25;
    [Tooltip("Flakes a second for one millimetre of water an hour falling as snow.")]
    public float FlakesPerMillimetre = 700f;
    public float MostFlakes = 3000f;
    [Tooltip("Metres: the flakes are let go in a square this wide, this far above the viewer.")]
    public float Wide = 60f, Above = 14f;

    private Continent _world;
    private Transform _viewer;
    private double _gameYOfSeaLevel;
    private Func<double> _gameHours, _homeTemperature, _fall, _sun;
    private Func<Vector3> _wind;
    private static readonly int GroundWetId = Shader.PropertyToID("_NfGroundWet"), RainId = Shader.PropertyToID("_NfRain");
    /// <summary>1: the ground shows its wetness. 0: switched off (a speed test's "planet weather off").</summary>
    public static float WetLook = 1f;
    private double _steppedTo = double.NaN;
    private int _lookPainted;
    private ParticleSystem _flakes;
    private float _nextLook;

    /// <summary>
    /// Call once the world and the save are loaded.
    /// gameHours(): game time in hours, only ever growing while the game runs.
    /// homeTemperature(): degrees at Willowmere's green right now (this hour, not the day's mean).
    /// fall(): millimetres of water an hour falling at Willowmere now, rain or snow alike
    ///         (0 dry, 0.5 drizzle, 2.5 rain, 8 heavy rain, 15 storm).
    /// sun(): 0 at night or under thick cloud, 1 at clear midday.
    /// wind(): metres a second, in the world.
    /// saved: the bytes of GroundWeather.Save() from the save file, or null for a new world.
    /// WIRE: all five come from the game's Weather and clock; the bytes from the save (bug thread).
    /// </summary>
    public static SnowAndRain Begin(Continent world, Transform viewer, double gameYOfSeaLevel,
        Func<double> gameHours, Func<double> homeTemperature, Func<double> fall, Func<double> sun, Func<Vector3> wind, byte[] saved)
    {
        if (Instance == null) Instance = new GameObject("Snow and rain").AddComponent<SnowAndRain>();
        SnowAndRain s = Instance;
        s._world = world; s._viewer = viewer; s._gameYOfSeaLevel = gameYOfSeaLevel;
        s._gameHours = gameHours; s._homeTemperature = homeTemperature; s._fall = fall; s._sun = sun; s._wind = wind;
        GroundWeather weather = saved != null ? GroundWeather.Load(saved) : null;
        if (weather == null)
        {
            // A new world: the ground as it would be after weeks of today's weather, not bare in midwinter.
            weather = new GroundWeather();
            weather.SettleTo(homeTemperature() + HomeGreenToSeaLevel);
        }
        s.Weather = weather;
        s._steppedTo = gameHours();
        return s;
    }

    /// <summary>Willowmere's green lies 60 m above the sea; Core counts temperatures from sea level there.</summary>
    public const double HomeGreenToSeaLevel = 0.39;

    /// <summary>The bytes to put in the save file.</summary>
    public byte[] Save() => Weather != null ? Weather.Save() : null;

    private void Update()
    {
        if (Weather == null || _viewer == null) return;
        double now = _gameHours();
        double due = now - _steppedTo;
        if (due < 0 || double.IsNaN(due)) { _steppedTo = now; due = 0; }            // the clock was set back (a new life)
        if (due >= StepHours)
        {
            // Time away is caught up an hour at a time with the weather as it is now, thirty days at most.
            double hours = Math.Min(due, 720.0);
            Weather.Step(hours, _homeTemperature() + HomeGreenToSeaLevel, _fall(), _sun());
            _steppedTo = now;
            // Only when the ground LOOKS different somewhere (snow came, went, or changed while still thin):
            // never for rain, never for deep snow growing deeper. Listeners repaint only the land whose
            // climate changed: keep Weather.LookOf(coldest, warmest) with each piece painted.
            if (Weather.Look != _lookPainted)
            {
                _lookPainted = Weather.Look;
                Action repaint = Repaint;
                if (repaint != null) repaint();
            }
        }
        if (Time.unscaledTime >= _nextLook) { _nextLook = Time.unscaledTime + 0.5f; Look(); }
        Follow();
    }

    // What is falling where the viewer stands: the same storm rains in the valley and snows on the hill.
    private void Look()
    {
        Vector3 p = _viewer.position;
        double altitude = p.y - _gameYOfSeaLevel;
        TemperatureHere = _homeTemperature() + HomeGreenToSeaLevel + GroundWeather.Warmth(p.z, altitude);
        FallHere = _fall() * (_world != null ? _world.RainAgainstHome(p.x, p.z) : 1.0);
        SnowShareHere = GroundWeather.SnowShare(TemperatureHere);
        SunHere = _sun != null ? _sun() : 0.0;
        Vector3 blowing = _wind != null ? _wind() : new Vector3(0, 0, 0);
        WindHere = Math.Sqrt(blowing.x * blowing.x + blowing.z * blowing.z);
        bool under = CaveStreamer.ViewerInside;                                     // WIRE: and indoors, as the game's rain already knows
        double strength = under ? 0.0 : Math.Min(1.0, FallHere / 8.0);
        RainStrength = (float)(strength * (1 - SnowShareHere));
        SnowStrength = (float)(strength * SnowShareHere);
        PuddleField.Raining = RainStrength;
        // The ground draws its own wetness (NfGroundWet.cginc): how damp, how much of open and of trodden
        // ground is under water, whether that water is ice; and the rain that rings it.
        if (_world != null && Weather != null)
        {
            GroundSample here = _world.Sample(p.x, p.z);
            GroundState state = _world.WeatherAt(p.x, p.z, here, Weather);
            _world.PuddleShares(state, out double open, out double trodden);
            bool snowed = state.SnowDepth > 0.02;
            // Settled soil is moist (0.45 on a dry day) without looking wet: earth darkens from there upward.
            double dark = (state.Damp - 0.5) / 0.4; dark = dark < 0 ? 0 : dark > 1 ? 1 : dark; dark = dark * dark * (3 - 2 * dark);
            Shader.SetGlobalVector(GroundWetId, new Vector4(snowed ? 0f : (float)dark * WetLook, snowed ? 0f : (float)open * WetLook, snowed ? 0f : (float)trodden * WetLook, state.Frozen ? 1f : 0f));
            Shader.SetGlobalFloat(RainId, RainStrength * WetLook);
        }
        float flakes = under ? 0f : Mathf.Min(MostFlakes, FlakesPerMillimetre * (float)(FallHere * SnowShareHere));
        if (flakes > 0 && _flakes == null) _flakes = MakeFlakes();
        if (_flakes != null)
        {
            ParticleSystem.EmissionModule emission = _flakes.emission;
            emission.rateOverTime = flakes;
            Vector3 wind = _wind != null ? _wind() : new Vector3(0, 0, 0);
            ParticleSystem.VelocityOverLifetimeModule velocity = _flakes.velocityOverLifetime;
            // Flakes fall at one to two metres a second and go where the wind goes.
            velocity.x = new ParticleSystem.MinMaxCurve(wind.x * 0.8f, wind.x * 1.1f);
            velocity.y = new ParticleSystem.MinMaxCurve(-1.9f, -1.0f);
            velocity.z = new ParticleSystem.MinMaxCurve(wind.z * 0.8f, wind.z * 1.1f);
        }
    }

    // The flakes are let go above the viewer, a little upwind, and then belong to the world: walking does not drag them along.
    private void Follow()
    {
        if (_flakes == null) return;
        Vector3 p = _viewer.position;
        Vector3 wind = _wind != null ? _wind() : new Vector3(0, 0, 0);
        _flakes.transform.position = new Vector3(p.x - wind.x * 5f, p.y + Above, p.z - wind.z * 5f);
    }

    private ParticleSystem MakeFlakes()
    {
        var go = new GameObject("Snowfall");
        go.transform.SetParent(transform, false);
        ParticleSystem flakes = go.AddComponent<ParticleSystem>();
        ParticleSystem.MainModule main = flakes.main;
        main.loop = true;
        main.playOnAwake = true;
        main.startLifetime = Above / 1.4f + 1.5f;                                  // down to the ground and a little under
        main.startSpeed = 0f;
        main.startSize = new ParticleSystem.MinMaxCurve(0.018f, 0.05f);
        main.startColor = new Color(1f, 1f, 1f, 0.9f);
        main.gravityModifier = 0f;
        main.simulationSpace = ParticleSystemSimulationSpace.World;
        main.maxParticles = (int)(MostFlakes * (Above / 1.4f + 1.5f)) + 500;
        ParticleSystem.EmissionModule emission = flakes.emission;
        emission.rateOverTime = 0f;
        ParticleSystem.ShapeModule shape = flakes.shape;
        shape.shapeType = ParticleSystemShapeType.Box;
        shape.scale = new Vector3(Wide, 1f, Wide);
        ParticleSystem.VelocityOverLifetimeModule velocity = flakes.velocityOverLifetime;
        velocity.enabled = true;
        velocity.space = ParticleSystemSimulationSpace.World;
        velocity.x = new ParticleSystem.MinMaxCurve(0f, 0f);
        velocity.y = new ParticleSystem.MinMaxCurve(-1.9f, -1.0f);
        velocity.z = new ParticleSystem.MinMaxCurve(0f, 0f);
        // Each flake wanders a little on its way down.
        ParticleSystem.NoiseModule noise = flakes.noise;
        noise.enabled = true;
        noise.strength = 0.35f;
        noise.frequency = 0.35f;
        ParticleSystemRenderer renderer = go.GetComponent<ParticleSystemRenderer>();
        renderer.renderMode = ParticleSystemRenderMode.Billboard;
        renderer.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
        renderer.receiveShadows = false;
        // WIRE: the shader must be in the build (Always Included Shaders), or use the material of the game's rain.
        Shader shader = Shader.Find("Particles/Standard Unlit");
        if (shader == null) shader = Shader.Find("Sprites/Default");
        var material = new Material(shader);
        material.mainTexture = Flake();
        renderer.sharedMaterial = material;
        flakes.Play();
        return flakes;
    }

    // A soft round dot.
    private static Texture2D Flake()
    {
        const int N = 16;
        var texture = new Texture2D(N, N);
        for (int y = 0; y < N; y++)
            for (int x = 0; x < N; x++)
            {
                float dx = (x + 0.5f) / N * 2 - 1, dy = (y + 0.5f) / N * 2 - 1;
                float a = Mathf.Clamp01(1f - (dx * dx + dy * dy));
                texture.SetPixel(x, y, new Color(1f, 1f, 1f, a * a));
            }
        texture.Apply();
        return texture;
    }
}
