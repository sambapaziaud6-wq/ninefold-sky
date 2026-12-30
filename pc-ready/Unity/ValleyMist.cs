using System;
using Ninefold.Rules.Folk;
using UnityEngine;

namespace Ninefold
{
    /// <summary>
    /// Morning mist in the valleys (realism step 1). Put on the camera, before the game's own picture effects. Costs nothing while there is no mist.
    /// The valley floor under it is read from the land a few points per frame. On only with -valleymist until Samba has judged pictures.
    /// </summary>
    [RequireComponent(typeof(Camera))]
    public sealed class ValleyMist : MonoBehaviour
    {
        public static readonly bool On = DoorKeeper.HasArg("-valleymist");
        const int N = 64; const float Size = 5120f, Step = Size / N; const int Around = 7;     // the lowest ground within 7 x 80 m = 560 m

        /// <summary>0 to 1, from SkyLight.ValleyMist. Glides, never jumps.</summary>
        public float Target;
        public Color Colour = new Color(0.72f, 0.76f, 0.80f), Sun = new Color(1f, 0.72f, 0.45f); public Vector3 ToSun = Vector3.up; [Range(0f, 1f)] public float SunGlow = 0.35f;

        Func<float, float, float> _height; Camera _cam; Material _mat; Texture2D _map; Color[] _pix; float[] _h; float _now; Vector2 _corner, _newCorner; int _row = -1; bool _ready;
        static readonly int IdFloor = Shader.PropertyToID("_Floor"), IdArea = Shader.PropertyToID("_FloorArea"), IdCorners = Shader.PropertyToID("_Corners"), IdColour = Shader.PropertyToID("_MistColour"), IdSun = Shader.PropertyToID("_MistSun"), IdDir = Shader.PropertyToID("_SunDir"), IdMist = Shader.PropertyToID("_Mist"), IdReach = Shader.PropertyToID("_Reach");

        public static ValleyMist Begin(Camera cam, Shader shader, Func<float, float, float> groundHeight)
        {
            if (!On || cam == null || shader == null || !shader.isSupported) return null;
            var m = cam.GetComponent<ValleyMist>(); if (m == null) m = cam.gameObject.AddComponent<ValleyMist>();
            m._cam = cam; m._height = groundHeight; m._mat = new Material(shader) { hideFlags = HideFlags.HideAndDontSave }; cam.depthTextureMode |= DepthTextureMode.Depth;
            m._map = new Texture2D(N, N, TextureFormat.RGFloat, false, true) { wrapMode = TextureWrapMode.Clamp, filterMode = FilterMode.Bilinear, hideFlags = HideFlags.HideAndDontSave };
            m._pix = new Color[N * N]; m._h = new float[N * N];
            return m;
        }

        /// <summary>Colour and strength for this minute.</summary>
        public void Set(in LightNow light, float mist, float brightness)
        {
            Target = mist; var h = light.SkyHorizon; Colour = new Color(h.R, h.G, h.B) * brightness; var s = light.SunColour; Sun = new Color(s.R, s.G, s.B) * (light.Sun * brightness); SunGlow = 0.35f * (1f - light.Softness);
            float e = light.Elevation * Mathf.Deg2Rad, a = light.Azimuth * Mathf.Deg2Rad; ToSun = new Vector3(Mathf.Sin(a) * Mathf.Cos(e), Mathf.Sin(e), Mathf.Cos(a) * Mathf.Cos(e));
        }

        void Update()
        {
            _now = Mathf.MoveTowards(_now, Target, Time.deltaTime / 40f);
            if (Target <= 0.005f && _now <= 0.005f) return;
            Vector3 p = transform.position;
            if (_row < 0 && (!_ready || Mathf.Abs(p.x - _corner.x - Size / 2) > Size * 0.12f || Mathf.Abs(p.z - _corner.y - Size / 2) > Size * 0.12f))
            { _row = 0; _newCorner = new Vector2(Mathf.Floor(p.x / Step) * Step - Size / 2, Mathf.Floor(p.z / Step) * Step - Size / 2); }
            if (_row >= 0) Rows();
        }

        void Rows()
        {
            if (_row < N) { for (int x = 0; x < N; x++) _h[_row * N + x] = _height(_newCorner.x + (x + 0.5f) * Step, _newCorner.y + (_row + 0.5f) * Step); _row++; return; }
            int z = _row - N;
            if (z < N)
            {
                for (int x = 0; x < N; x++)
                {
                    float low = float.MaxValue, high = float.MinValue;
                    for (int j = Mathf.Max(0, z - Around); j <= Mathf.Min(N - 1, z + Around); j++) for (int i = Mathf.Max(0, x - Around); i <= Mathf.Min(N - 1, x + Around); i++) { float h = _h[j * N + i]; if (h < low) low = h; if (h > high) high = h; }
                    _pix[z * N + x] = new Color(low, high - low, 0f);
                }
                _row++; return;
            }
            // Smooth steps of the lowest value into slopes, then hand it to the graphics card in one go.
            for (int j = 0; j < N; j++) for (int i = 0; i < N; i++) { Color s = default; int n = 0; for (int v = Mathf.Max(0, j - 1); v <= Mathf.Min(N - 1, j + 1); v++) for (int u = Mathf.Max(0, i - 1); u <= Mathf.Min(N - 1, i + 1); u++) { s += _pix[v * N + u]; n++; } _smooth[j * N + i] = s / n; }
            _map.SetPixels(_smooth); _map.Apply(false); _corner = _newCorner; _ready = true; _row = -1;
        }
        readonly Color[] _smooth = new Color[N * N];

        void OnRenderImage(RenderTexture from, RenderTexture to)
        {
            if (!_ready || _now <= 0.005f) { Graphics.Blit(from, to); return; }
            float far = _cam.farClipPlane; var c = Matrix4x4.zero;
            c.SetRow(0, Ray(0, 0, far)); c.SetRow(1, Ray(1, 0, far)); c.SetRow(2, Ray(0, 1, far)); c.SetRow(3, Ray(1, 1, far));
            _mat.SetMatrix(IdCorners, c); _mat.SetTexture(IdFloor, _map); _mat.SetVector(IdArea, new Vector4(_corner.x, _corner.y, 1f / Size, 0f));
            _mat.SetColor(IdColour, Colour); _mat.SetVector(IdSun, new Vector4(Sun.r, Sun.g, Sun.b, SunGlow)); _mat.SetVector(IdDir, ToSun); _mat.SetFloat(IdMist, _now); _mat.SetFloat(IdReach, Mathf.Min(far, 2200f));
            Graphics.Blit(from, to, _mat);
        }
        Vector4 Ray(float x, float y, float far) => _cam.ViewportToWorldPoint(new Vector3(x, y, far)) - _cam.transform.position;
        void OnDestroy() { if (_mat != null) Destroy(_mat); if (_map != null) Destroy(_map); }
    }
}
