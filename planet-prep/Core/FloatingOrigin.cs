using System;

namespace Ninefold.PlanetCore
{
    /// <summary>
    /// Keeps Unity positions small. The engine works in "local" metres; the map position of anything is
    /// origin + local. When the player strays too far the origin jumps by whole tiles and everything in
    /// the scene is moved back by the same amount, so nothing shakes however far you travel.
    /// Inside <see cref="HomeRadius"/> of the map's centre the origin stays at zero, so everything that was
    /// built with plain coordinates around the first kingdom keeps working untouched.
    /// </summary>
    public sealed class FloatingOrigin
    {
        /// <summary>The origin only ever sits on multiples of this (the ground tile size).</summary>
        public double Step = 1200.0;
        /// <summary>Jump when the player is farther than this from the origin on either axis.</summary>
        public double Threshold = 4800.0;
        public double HomeRadius = 12000.0;
        public double HomeMargin = 1500.0;

        public double OriginX { get; private set; }
        public double OriginZ { get; private set; }
        public bool AtHome { get; private set; } = true;

        /// <summary>
        /// Call with the player's local position. Returns true when the origin moved; add
        /// (<paramref name="moveX"/>, <paramref name="moveZ"/>) to every local position in the scene.
        /// </summary>
        public bool Update(double localX, double localZ, out double moveX, out double moveZ)
        {
            double mapX = OriginX + localX, mapZ = OriginZ + localZ;
            double fromHome = Math.Sqrt(mapX * mapX + mapZ * mapZ);
            if (AtHome && fromHome > HomeRadius + HomeMargin) AtHome = false;
            else if (!AtHome && fromHome < HomeRadius - HomeMargin) AtHome = true;

            double newX = OriginX, newZ = OriginZ;
            if (AtHome) { newX = 0; newZ = 0; }
            else if (Math.Abs(localX) > Threshold || Math.Abs(localZ) > Threshold)
            {
                newX = Math.Round(mapX / Step) * Step;
                newZ = Math.Round(mapZ / Step) * Step;
            }

            moveX = OriginX - newX; moveZ = OriginZ - newZ;
            if (moveX == 0 && moveZ == 0) return false;
            OriginX = newX; OriginZ = newZ;
            return true;
        }

        /// <summary>Put the origin somewhere outright (loading a save, changing map).</summary>
        public void Reset(double mapX, double mapZ)
        {
            double fromHome = Math.Sqrt(mapX * mapX + mapZ * mapZ);
            AtHome = fromHome <= HomeRadius;
            OriginX = AtHome ? 0 : Math.Round(mapX / Step) * Step;
            OriginZ = AtHome ? 0 : Math.Round(mapZ / Step) * Step;
        }
    }

    /// <summary>
    /// The set of flat maps that together cover the globe. One map is in use at a time; the traveller is
    /// moved to a neighbouring map only when its centre is clearly nearer, so the change cannot flicker.
    /// </summary>
    public sealed class Atlas
    {
        private readonly TangentChart[] _charts;
        /// <summary>A new map must be nearer than the current one by this many metres before we change.</summary>
        public double Hysteresis = 60000.0;
        /// <summary>Map 0 (home) is kept while the traveller is within this distance of its centre.</summary>
        public double HomeKeep = 700000.0;

        public Atlas(Vec3d home, double homeYaw = 0.0)
        {
            var list = new System.Collections.Generic.List<TangentChart> { new TangentChart(home, homeYaw) };
            // 12 corners and 20 face centres of an icosahedron: every point is within about 650 km of one.
            double t = (1.0 + Math.Sqrt(5.0)) / 2.0;
            var v = new[]
            {
                new Vec3d(-1, t, 0), new Vec3d(1, t, 0), new Vec3d(-1, -t, 0), new Vec3d(1, -t, 0),
                new Vec3d(0, -1, t), new Vec3d(0, 1, t), new Vec3d(0, -1, -t), new Vec3d(0, 1, -t),
                new Vec3d(t, 0, -1), new Vec3d(t, 0, 1), new Vec3d(-t, 0, -1), new Vec3d(-t, 0, 1),
            };
            int[,] f =
            {
                {0,11,5},{0,5,1},{0,1,7},{0,7,10},{0,10,11},{1,5,9},{5,11,4},{11,10,2},{10,7,6},{7,1,8},
                {3,9,4},{3,4,2},{3,2,6},{3,6,8},{3,8,9},{4,9,5},{2,4,11},{6,2,10},{8,6,7},{9,8,1},
            };
            foreach (Vec3d p in v) list.Add(new TangentChart(p.Normalized()));
            for (int i = 0; i < 20; i++)
                list.Add(new TangentChart((v[f[i, 0]] + v[f[i, 1]] + v[f[i, 2]]).Normalized()));
            _charts = list.ToArray();
        }

        public int Count => _charts.Length;
        public TangentChart this[int i] => _charts[i];

        /// <summary>The map to use for a traveller now on map <paramref name="current"/>.</summary>
        public int Choose(int current, Vec3d dir)
        {
            double here = Geo.Distance(dir, _charts[current].Anchor);
            if (current == 0 && here < HomeKeep) return 0;
            int best = current; double bestD = here - Hysteresis;
            for (int i = 0; i < _charts.Length; i++)
            {
                double d = Geo.Distance(dir, _charts[i].Anchor);
                if (i == 0 && d < HomeKeep - Hysteresis) return 0;
                if (d < bestD) { bestD = d; best = i; }
            }
            return best;
        }
    }
}
