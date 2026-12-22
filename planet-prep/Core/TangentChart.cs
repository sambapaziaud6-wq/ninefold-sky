using System;

namespace Ninefold.PlanetCore
{
    /// <summary>A flat map of part of the globe. X is metres east, Z metres north at the anchor.</summary>
    public interface IChart
    {
        Vec3d ToDir(double x, double z);
        void FromDir(Vec3d dir, out double x, out double z);
        Vec3d Anchor { get; }
    }

    /// <summary>
    /// The flat map the game world is drawn in: distances and bearings from the anchor are exact
    /// (azimuthal equidistant), so within a few hundred km of the anchor the map is the ground to within
    /// a fraction of a percent. Lengths across the line of sight from the anchor are stretched by
    /// (d/R)/sin(d/R): 0.02% at 60 km, 0.9% at 400 km, 5.7% at 1,000 km.
    /// </summary>
    public sealed class TangentChart : IChart
    {
        public Vec3d Anchor { get; }
        public Vec3d East { get; }
        public Vec3d North { get; }

        /// <summary>North-up chart at an anchor.</summary>
        public TangentChart(Vec3d anchor)
        {
            Anchor = anchor.Normalized();
            Geo.Tangents(Anchor, out Vec3d e, out Vec3d n);
            East = e; North = n;
        }

        /// <summary>Chart turned by <paramref name="yaw"/> radians: its +Z points that far clockwise from north.</summary>
        public TangentChart(Vec3d anchor, double yaw)
        {
            Anchor = anchor.Normalized();
            Geo.Tangents(Anchor, out Vec3d e, out Vec3d n);
            double c = Math.Cos(yaw), s = Math.Sin(yaw);
            East = (e * c - n * s).Normalized();
            North = (n * c + e * s).Normalized();
        }

        public Vec3d ToDir(double x, double z)
        {
            double rho = Math.Sqrt(x * x + z * z);
            if (rho < 1e-9) return Anchor;
            double theta = rho / Geo.Radius;
            double k = Math.Sin(theta) / rho;
            return (Anchor * Math.Cos(theta) + (East * x + North * z) * k).Normalized();
        }

        public void FromDir(Vec3d dir, out double x, out double z)
        {
            double c = Vec3d.Dot(dir, Anchor);
            double e = Vec3d.Dot(dir, East);
            double n = Vec3d.Dot(dir, North);
            double h = Math.Sqrt(e * e + n * n);
            if (h < 1e-15) { x = 0; z = 0; return; }
            double rho = Math.Atan2(h, c) * Geo.Radius;
            x = e * rho / h;
            z = n * rho / h;
        }
    }

    public static class ChartMath
    {
        /// <summary>Unit map vector that points to true north at a map position (compass, sun path, minimap).</summary>
        public static void NorthAt(IChart chart, double x, double z, out double nx, out double nz)
        {
            Vec3d d = chart.ToDir(x, z);
            Geo.Tangents(d, out _, out Vec3d north);
            Vec3d ahead = (d + north * (10.0 / Geo.Radius)).Normalized();
            chart.FromDir(ahead, out double ax, out double az);
            double dx = ax - x, dz = az - z;
            double l = Math.Sqrt(dx * dx + dz * dz);
            if (l < 1e-9) { nx = 0; nz = 1; return; }
            nx = dx / l; nz = dz / l;
        }

        /// <summary>
        /// Carries a position and a heading (radians clockwise from the map's +Z) from one map to another.
        /// The ground under the traveller is the same point of the globe before and after.
        /// </summary>
        public static void Rechart(IChart from, IChart to, double x, double z, double heading,
                                   out double x2, out double z2, out double heading2)
        {
            Vec3d d = from.ToDir(x, z);
            to.FromDir(d, out x2, out z2);
            const double step = 10.0;
            Vec3d ahead = from.ToDir(x + Math.Sin(heading) * step, z + Math.Cos(heading) * step);
            to.FromDir(ahead, out double ax, out double az);
            heading2 = Math.Atan2(ax - x2, az - z2);
        }

        /// <summary>How far the true ground has fallen below the flat map plane at a distance from where you stand.</summary>
        public static double CurveDrop(double distance)
        {
            double r = Geo.Radius;
            if (distance >= r) return r;
            return r - Math.Sqrt(r * r - distance * distance);
        }
    }
}
