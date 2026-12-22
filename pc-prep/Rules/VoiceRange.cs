using System;

namespace Ninefold.Rules
{
    public enum Voice { Whisper, Normal, Raised, Shout }

    public struct HeardVoice
    {
        /// <summary>0 to 1, for AudioSource.volume.</summary>
        public float Volume;
        /// <summary>Low-pass filter on: behind one wall or a closed door.</summary>
        public bool Muffled;
    }

    /// <summary>How far people are heard (bug B8). Killing intent is a separate sense and never goes through here.</summary>
    public static class VoiceRange
    {
        public const int MaxVoices = 3;
        private const float FullVolumeMetres = 1.5f;
        private const float WallVolume = 0.126f; // -18 dB

        /// <param name="hearing">Race factor: 1 for humans, more for beastkin.</param>
        public static float Metres(Voice voice, float hearing) => hearing *
            (voice == Voice.Whisper ? 2f : voice == Voice.Normal ? 8f : voice == Voice.Raised ? 25f : 60f);

        public static HeardVoice Hear(Voice voice, float distance, float hearing, int wallsBetween)
        {
            float range = Metres(voice, hearing);
            if (wallsBetween >= 2 || distance >= range) return new HeardVoice();
            float near = Math.Min(FullVolumeMetres, range * 0.5f);
            float volume = distance <= near ? 1f : 1f - (distance - near) / (range - near);
            return new HeardVoice
            {
                Volume = wallsBetween == 1 ? volume * WallVolume : volume,
                Muffled = wallsBetween == 1
            };
        }
    }
}
