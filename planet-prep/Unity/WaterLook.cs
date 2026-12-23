// Draft written in the cloud against a stand-in for the engine; not yet compiled in Unity.
// Goes to Assets/Scripts/World/ in the game project. WaterStreamer gives its tiles the material from
// WaterLook.For(kind) instead of its present one (WIRE).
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
            if (_shader == null) _shader = Shader.Find("Ninefold/Water");
            return _shader != null && _shader.isSupported;
        }
    }

    /// <summary>The shared material for one kind of water (null when the shader is not there).</summary>
    public static Material For(Kind kind)
    {
        int k = (int)kind;
        if (_made[k] != null) return _made[k];
        if (!Available) return null;
        var m = new Material(_shader) { name = "Water " + kind };
        switch (kind)
        {
            case Kind.Sea:
                // Clear island sea: you see the sand for metres, then turquoise, then deep blue.
                m.SetFloat("_Clarity", 1.6f);
                m.SetColor("_Scatter", new Color(0.020f, 0.150f, 0.185f, 1f));
                m.SetFloat("_WaveScale", 5.5f); m.SetFloat("_WaveStrength", 0.26f); m.SetFloat("_WaveSpeed", 0.30f);
                m.SetVector("_Flow", new Vector4(0.35f, 0.15f, 0f, 0f));
                m.SetFloat("_FoamDepth", 0.22f); m.SetFloat("_Foam", 0.55f); m.SetFloat("_EdgeFade", 0.08f);
                break;
            case Kind.Lake:
                m.SetFloat("_Clarity", 1.0f);
                m.SetColor("_Scatter", new Color(0.030f, 0.140f, 0.150f, 1f));
                m.SetFloat("_WaveScale", 2.6f); m.SetFloat("_WaveStrength", 0.10f); m.SetFloat("_WaveSpeed", 0.22f);
                m.SetFloat("_FoamDepth", 0.05f); m.SetFloat("_Foam", 0.10f);
                break;
            case Kind.River:
                m.SetFloat("_Clarity", 0.85f);
                m.SetColor("_Scatter", new Color(0.040f, 0.145f, 0.130f, 1f));
                m.SetFloat("_WaveScale", 1.6f); m.SetFloat("_WaveStrength", 0.18f); m.SetFloat("_WaveSpeed", 0.9f);
                m.SetFloat("_FoamDepth", 0.08f); m.SetFloat("_Foam", 0.25f);
                break;
            case Kind.Brook:
                m.SetFloat("_Clarity", 1.3f);
                m.SetColor("_Scatter", new Color(0.035f, 0.130f, 0.115f, 1f));
                m.SetFloat("_WaveScale", 0.7f); m.SetFloat("_WaveStrength", 0.20f); m.SetFloat("_WaveSpeed", 1.3f);
                m.SetFloat("_FoamDepth", 0.05f); m.SetFloat("_Foam", 0.30f);
                break;
            case Kind.Puddle:
                // Still, a little muddy, almost a mirror at a low angle.
                m.SetFloat("_Clarity", 0.45f);
                m.SetColor("_Scatter", new Color(0.085f, 0.075f, 0.055f, 1f));
                m.SetFloat("_WaveScale", 0.9f); m.SetFloat("_WaveStrength", 0.02f); m.SetFloat("_WaveSpeed", 0.1f);
                m.SetFloat("_FoamDepth", 0.0f); m.SetFloat("_Foam", 0.0f); m.SetFloat("_EdgeFade", 0.015f);
                m.SetFloat("_Refraction", 0.004f);
                break;
        }
        _made[k] = m;
        return m;
    }

    /// <summary>The way the ripples of a kind of water drift: for rivers, downstream (x, z in metres a second).</summary>
    public static void SetFlow(Material m, float x, float z)
    {
        if (m != null) m.SetVector("_Flow", new Vector4(x, z, 0f, 0f));
    }

    /// <summary>Call for the camera that draws the world, once (and again if the camera is replaced).</summary>
    public static void Prepare(Camera camera)
    {
        if (camera != null) camera.depthTextureMode |= DepthTextureMode.Depth;
    }
}
