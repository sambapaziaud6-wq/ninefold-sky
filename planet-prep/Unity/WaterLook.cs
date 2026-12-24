// Draft written in the cloud against a stand-in for the engine; not yet compiled in Unity.
// Goes to Assets/Scripts/World/ in the game project. WaterStreamer gives its tiles the material from
// WaterLook.For(kind) instead of its present one (WIRE).
using Ninefold.PlanetCore;
using UnityEngine;

/// <summary>
/// The materials of the "Ninefold/Water" shader for the kinds of water there are, and the one thing that
/// shader needs from the camera (its depth texture).
/// </summary>
public static class WaterLook
{
    public enum Kind { Sea, Lake, River, Brook, Puddle }

    private static readonly Material[] _made = new Material[5];
    private static Shader _shader;

    /// <summary>False when the shader is missing from the build; callers then keep their old material.</summary>
    public static bool Available
    {
        get
        {
            if (_shader == null) _shader = Shader.Find("Ninefold/OneWater");
            return _shader != null && _shader.isSupported;
        }
    }

    /// <summary>The shared material for one kind of water (null when the shader is not there).</summary>
    public static Material For(Kind kind)
    {
        int k = (int)kind;
        if (_made[k] != null) return _made[k];
        if (!Available) return null;
        Rule();
        var m = new Material(_shader) { name = "Water " + kind };
        // Kinds differ only in how the surface moves (ripples, foam). The colour is never set here: it comes
        // from the water's depth and from the tone the mesh carries, by one rule for all of them.
        switch (kind)
        {
            case Kind.Sea:
                // Clear island sea: you see the sand for metres, then turquoise, then deep blue.
                m.SetFloat("_WaveScale", 5.5f); m.SetFloat("_WaveStrength", 0.26f); m.SetFloat("_WaveSpeed", 0.30f);
                m.SetVector("_Flow", new Vector4(0.35f, 0.15f, 0f, 0f));
                m.SetFloat("_FoamDepth", 0.22f); m.SetFloat("_Foam", 0.55f); m.SetFloat("_EdgeFade", 0.08f);
                break;
            case Kind.Lake:
                m.SetFloat("_WaveScale", 2.6f); m.SetFloat("_WaveStrength", 0.10f); m.SetFloat("_WaveSpeed", 0.22f);
                m.SetFloat("_FoamDepth", 0.05f); m.SetFloat("_Foam", 0.04f); m.SetFloat("_Swell", 0.8f);
                break;
            case Kind.River:
                m.SetFloat("_WaveScale", 1.6f); m.SetFloat("_WaveStrength", 0.18f); m.SetFloat("_WaveSpeed", 0.9f);
                // Calm water has no white line along its bank: foam belongs to surf and rapids.
                m.SetFloat("_FoamDepth", 0.08f); m.SetFloat("_Foam", 0.10f); m.SetFloat("_Swell", 0.6f);
                break;
            case Kind.Brook:
                m.SetFloat("_WaveScale", 0.7f); m.SetFloat("_WaveStrength", 0.20f); m.SetFloat("_WaveSpeed", 1.3f);
                // A brook has fine ripples only: with the large swell its surface broke into metre-wide mirrors.
                m.SetFloat("_FoamDepth", 0.05f); m.SetFloat("_Foam", 0.06f); m.SetFloat("_Swell", 0.25f);
                break;
            case Kind.Puddle:
                // Still, a little muddy, almost a mirror at a low angle.
                m.SetFloat("_WaveScale", 0.9f); m.SetFloat("_WaveStrength", 0.02f); m.SetFloat("_WaveSpeed", 0.1f);
                m.SetFloat("_FoamDepth", 0.0f); m.SetFloat("_Foam", 0.0f); m.SetFloat("_EdgeFade", 0.015f);
                m.SetFloat("_Refraction", 0.004f);
                break;
        }
        _made[k] = m;
        return m;
    }

    private static bool _ruled;

    // PlanetCore's numbers for the colour of water, given to every water material at once.
    private static void Rule()
    {
        if (_ruled) return;
        _ruled = true;
        Shader.SetGlobalVector("_NinefoldWaterClear", V(WaterColour.Clear));
        Shader.SetGlobalVector("_NinefoldWaterClearBody", V(WaterColour.ClearBody));
        Shader.SetGlobalVector("_NinefoldWaterSiltBody", V(WaterColour.SiltBody));
        Shader.SetGlobalVector("_NinefoldWaterMilkBody", V(WaterColour.MilkBody));
        Shader.SetGlobalVector("_NinefoldWaterPeatBody", V(WaterColour.PeatBody));
        Shader.SetGlobalVector("_NinefoldWaterSiltDims", V(WaterColour.SiltDims));
        Shader.SetGlobalVector("_NinefoldWaterMilkDims", V(WaterColour.MilkDims));
        Shader.SetGlobalVector("_NinefoldWaterPeatDims", V(WaterColour.PeatDims));
    }

    private static Vector4 V(double[] c) => new Vector4((float)c[0], (float)c[1], (float)c[2], 0f);

    /// <summary>
    /// The vertex colour that tells the water shader what the water carries. For a river ribbon:
    /// Tone(world.ToneOf(reach, i, u)) at each point; for a lake's sheet: its LakeInfo's Silt, Milk, Peat with
    /// Sea 0; the sea's sheet needs none (white reads as sea water).
    /// </summary>
    public static Color Tone(WaterTone tone) => new Color((float)tone.Silt, (float)tone.Milk, (float)tone.Peat, (float)tone.Sea);

    /// <summary>The way the ripples of a kind of water drift: for rivers, downstream (x, z in metres a second).</summary>
    public static void SetFlow(Material m, float x, float z)
    {
        if (m != null) m.SetVector("_Flow", new Vector4(x, z, 0f, 0f));
    }

    /// <summary>Call for the camera that draws the world, once (and again if the camera is replaced).</summary>
    public static void Prepare(Camera camera)
    {
        if (camera != null) camera.depthTextureMode |= DepthTextureMode.Depth;
        Hook();
    }

    private static readonly int SkyGainId = Shader.PropertyToID("_NfSkyGain");

    // Before every camera's frame: the sun's shadows count as not made until the sun's buffer says so, and
    // water is told how far the game has turned the sky's mirror image down (it wants all of it).
    private static void Hook()
    {
        if (_hooked) return;
        _hooked = true;
        Camera.onPreCull += c =>
        {
            Shader.SetGlobalFloat(ShadowOnId, 0f);
            Shader.SetGlobalFloat(SkyGainId, 1f / Mathf.Max(0.05f, RenderSettings.reflectionIntensity));
        };
    }

    private static UnityEngine.Rendering.CommandBuffer _shadows;
    private static Light _shadowsOf;
    private static bool _hooked;
    private static readonly int ShadowId = Shader.PropertyToID("_NfSunShadow"), ShadowOnId = Shader.PropertyToID("_NfSunShadowOn");

    /// <summary>
    /// Call once with the sun's light (and again if another light becomes the sun). Water is drawn after the
    /// solid world and gets no shadows by itself: under trees a brook glinted in full sun. This hands the
    /// sun's screen shadows to the water shader, in the frames in which the sun casts any.
    /// </summary>
    public static void TakeShadowsOf(Light sun)
    {
        if (sun == _shadowsOf) return;
        if (_shadowsOf != null && _shadows != null) _shadowsOf.RemoveCommandBuffer(UnityEngine.Rendering.LightEvent.AfterScreenspaceMask, _shadows);
        _shadowsOf = sun;
        // Off at the start of every camera's frame (Hook); the buffer below switches it on when the shadows
        // were really made this frame (the sun below the horizon or nothing in range to cast one: none are).
        Hook();
        if (sun == null) return;
        if (_shadows == null)
        {
            _shadows = new UnityEngine.Rendering.CommandBuffer { name = "Sun shadows for water" };
            _shadows.SetGlobalTexture(ShadowId, UnityEngine.Rendering.BuiltinRenderTextureType.CurrentActive);
            _shadows.SetGlobalFloat(ShadowOnId, 1f);
        }
        sun.AddCommandBuffer(UnityEngine.Rendering.LightEvent.AfterScreenspaceMask, _shadows);
    }
}
