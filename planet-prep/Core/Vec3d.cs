using System;

namespace Ninefold.PlanetCore
{
    /// <summary>Double-precision vector. Planet axes: +Y is the north pole; longitude runs from +X toward +Z.</summary>
    public readonly struct Vec3d
    {
        public readonly double X, Y, Z;
        public Vec3d(double x, double y, double z) { X = x; Y = y; Z = z; }

        public static readonly Vec3d Pole = new Vec3d(0, 1, 0);

        public static Vec3d operator +(Vec3d a, Vec3d b) => new Vec3d(a.X + b.X, a.Y + b.Y, a.Z + b.Z);
        public static Vec3d operator -(Vec3d a, Vec3d b) => new Vec3d(a.X - b.X, a.Y - b.Y, a.Z - b.Z);
        public static Vec3d operator -(Vec3d a) => new Vec3d(-a.X, -a.Y, -a.Z);
        public static Vec3d operator *(Vec3d a, double s) => new Vec3d(a.X * s, a.Y * s, a.Z * s);
        public static Vec3d operator *(double s, Vec3d a) => new Vec3d(a.X * s, a.Y * s, a.Z * s);

        public double Length => Math.Sqrt(X * X + Y * Y + Z * Z);
        public static double Dot(Vec3d a, Vec3d b) => a.X * b.X + a.Y * b.Y + a.Z * b.Z;
        public static Vec3d Cross(Vec3d a, Vec3d b) =>
            new Vec3d(a.Y * b.Z - a.Z * b.Y, a.Z * b.X - a.X * b.Z, a.X * b.Y - a.Y * b.X);

        public Vec3d Normalized()
        {
            double l = Length;
            return l > 1e-300 ? this * (1.0 / l) : Pole;
        }

        /// <summary>Angle between two unit vectors, accurate for tiny and for near-opposite angles.</summary>
        public static double Angle(Vec3d a, Vec3d b) => Math.Atan2(Cross(a, b).Length, Dot(a, b));

        public override string ToString() => $"({X:R}, {Y:R}, {Z:R})";
    }

    public static class Geo
    {
        /// <summary>Radius of the world: the size of the Moon (Samba, 2026-12-22).</summary>
        public const double Radius = 1_737_000.0;
        public const double Circumference = 2.0 * Math.PI * Radius;
        public const double Deg = Math.PI / 180.0;

        /// <summary>Unit direction from latitude and longitude in radians.</summary>
        public static Vec3d Dir(double lat, double lon)
        {
            double cl = Math.Cos(lat);
            return new Vec3d(cl * Math.Cos(lon), Math.Sin(lat), cl * Math.Sin(lon));
        }

        public static double Lat(Vec3d d) => Math.Asin(Math.Max(-1.0, Math.Min(1.0, d.Y)));
        public static double Lon(Vec3d d) => Math.Atan2(d.Z, d.X);

        /// <summary>Great-circle distance in metres along the surface.</summary>
        public static double Distance(Vec3d a, Vec3d b) => Vec3d.Angle(a, b) * Radius;

        /// <summary>East and north unit vectors at a direction. At the poles east is +Z by convention.</summary>
        public static void Tangents(Vec3d d, out Vec3d east, out Vec3d north)
        {
            Vec3d e = Vec3d.Cross(Vec3d.Pole, d);
            // Cross(pole, d) points west with this handedness, so flip it: east = d/dlon.
            e = new Vec3d(-e.X, -e.Y, -e.Z);
            if (e.Length < 1e-12) e = new Vec3d(0, 0, 1);
            east = e.Normalized();
            north = Vec3d.Cross(east, d).Normalized();
        }
    }
}
