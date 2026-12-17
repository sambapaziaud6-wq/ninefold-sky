using UnityEngine;

namespace Ninefold
{
    public enum LightStyle { Natural, Warm, Cool, Mystic }

    /// <summary>Sun, sky and ambient light driven by the sky clock, plus player controls (time override, brightness, style).</summary>
    public class LightingController : MonoBehaviour
    {
        public Light sun;
        public Light moon;
        public Camera cam;

        public float brightness = 1f;
        public LightStyle style = LightStyle.Natural;
        /// <summary>When set (0-24), the sky clock is jumped to this hour.</summary>

        static readonly Color dayNatural = new Color(0.53f, 0.75f, 0.95f);
        static readonly Color dusk = new Color(0.95f, 0.55f, 0.35f);
        static readonly Color night = new Color(0.03f, 0.04f, 0.10f);

        Color StyleTint => style switch
        {
            LightStyle.Warm => new Color(1f, 0.86f, 0.7f),
            LightStyle.Cool => new Color(0.75f, 0.88f, 1f),
            LightStyle.Mystic => new Color(0.78f, 0.6f, 1f),
            _ => Color.white,
        };

        public void SetHour(float hour)
        {
            if (GameManager.I?.Life != null) GameManager.I.Life.dayTime = Mathf.Repeat(hour, 24f);
        }

        void Update()
        {
            var life = GameManager.I?.Life;
            float hour = life != null ? life.dayTime : 10f;

            // Sun angle: rises at 6, sets at 18.
            float sunAngle = (hour - 6f) / 12f * 180f;
            sun.transform.rotation = Quaternion.Euler(sunAngle, 170f, 0);
            moon.transform.rotation = Quaternion.Euler(sunAngle + 180f, 170f, 0);

            float dayAmount = Mathf.Clamp01(Mathf.Sin(sunAngle * Mathf.Deg2Rad) * 2.5f);
            float duskAmount = Mathf.Clamp01(1f - Mathf.Abs(Mathf.Sin(sunAngle * Mathf.Deg2Rad)) * 4f) * (hour > 4 && hour < 20 ? 1 : 0);

            Color tint = StyleTint;
            sun.intensity = 1.25f * dayAmount * brightness;
            sun.color = Color.Lerp(Color.white, dusk, duskAmount) * tint;
            moon.intensity = 0.25f * (1f - dayAmount) * brightness;
            moon.color = new Color(0.6f, 0.7f, 1f) * tint;

            Color sky = Color.Lerp(night, dayNatural, dayAmount);
            sky = Color.Lerp(sky, dusk, duskAmount * 0.6f) * tint;
            cam.backgroundColor = sky * Mathf.Clamp(brightness, 0.3f, 1.5f);
            RenderSettings.ambientLight = Color.Lerp(new Color(0.08f, 0.09f, 0.16f), new Color(0.5f, 0.52f, 0.55f), dayAmount) * tint * brightness;
            RenderSettings.fogColor = cam.backgroundColor;
        }
    }
}
