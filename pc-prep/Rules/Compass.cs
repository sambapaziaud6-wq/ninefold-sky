using System;

namespace Ninefold.Rules
{
    /// <summary>One idea of north for the minimap, NPC directions and quests (spec 03).</summary>
    public static class Compass
    {
        private static readonly string[] Short = { "N", "NE", "E", "SE", "S", "SW", "W", "NW" };
        private static readonly string[] Long =
            { "north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west" };

        /// <summary>Heading in degrees, 0 = north, 90 = east, from metres travelled east and north.</summary>
        public static float Heading(float east, float north) => Wrap((float)(Math.Atan2(east, north) * 180 / Math.PI));

        /// <summary>The label under the minimap, for example "NW 315°".</summary>
        public static string Label(float heading)
        {
            int degrees = (int)Math.Round(Wrap(heading)) % 360;
            return Short[Sector(degrees)] + " " + degrees + "°";
        }

        /// <summary>
        /// Where a letter or rim marker sits on the ring, in degrees clockwise from the top,
        /// when the map turns with the camera.
        /// </summary>
        public static float RingAngle(float markerHeading, float cameraHeading) => Wrap(markerHeading - cameraHeading);

        /// <summary>What an NPC says: "north-west, about 1,000 paces".</summary>
        public static string Describe(float east, float north)
        {
            double metres = Math.Sqrt((double)east * east + (double)north * north);
            if (metres < 15) return "right here";
            string way = Long[Sector(Heading(east, north))];
            if (metres >= 2000) return way + ", about " + Math.Round(metres / 1000) + " kilometres";
            double paces = metres / 0.75;
            double rounding = paces < 200 ? 10 : 100;
            double rounded = Math.Round(paces / rounding) * rounding;
            return way + ", about " + rounded.ToString("#,0", System.Globalization.CultureInfo.InvariantCulture) + " paces";
        }

        private static int Sector(float heading) => (int)Math.Floor((Wrap(heading) + 22.5f) / 45f) % 8;

        private static float Wrap(float degrees)
        {
            float d = degrees % 360f;
            return d < 0 ? d + 360f : d;
        }
    }
}
