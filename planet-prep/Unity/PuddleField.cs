// Draft written in the cloud against PlanetCore and a stand-in for the engine; not yet compiled in Unity.
// Goes to Assets/Scripts/World/ in the game project. The places marked WIRE need the game's own names.
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Ninefold.PlanetCore;
using UnityEngine;
using UnityEngine.Rendering;

/// <summary>
/// Draws the water that stands on the ground after rain, round the viewer.
///
/// Where it stands and how deep is PlanetCore's business (GroundWeather steps the standing water from the
/// weather; Continent.PuddleFill says how full the hollows of a piece of ground are, PuddleHollow where the
/// hollows are). This class only turns that into thin sheets of water: the ground round the viewer is cut
/// into patches of 12 m, each a grid of 0.4 m, and every grid square with water on a corner is drawn, its
/// corners carrying the depth so that the shader fades the edge. Patches are made on worker threads and
/// made again when the standing water has changed (it grows in rain and shrinks as it sinks in and dries):
/// a patch whose share of ground under water has not moved keeps the mesh it has.
///
/// Puddles are small and lie where a walker expects them: on lanes and trodden ground (Trodden), and in
/// the dips of the ground as it is drawn (a point lower than the ground 2.4 m round it counts as a hollow,
/// a point higher never holds water). A meadow in a storm shows a few films of water, a lane a row of
/// puddles; nothing is ever a sheet.
/// </summary>
public sealed class PuddleField : MonoBehaviour
{
    public static PuddleField Instance { get; private set; }

    public const float Patch = 12f;
    public const int Cells = 30;
    public float Radius = 38f;
    [Tooltip("Metres the sheet lies above the ground it is drawn on.")]
    public float Lift = 0.012f;
    public int Workers = 1;
    [Tooltip("How strongly a dip of the drawn ground draws the water: hollow measure per metre of dip. 0: the drawn ground's shape is ignored.")]
    public float DipWeight = 5f;

    /// <summary>
    /// How trodden the ground is at a place, 0 (open ground) to 1 (a lane, a yard, a road of earth). Called
    /// from worker threads. WIRE: the game's road and lane data; paved roads answer 1 too (water stands on
    /// stone), a road with a camber or a ditch can answer less. Null: open ground everywhere.
    /// </summary>
    public static Func<double, double, float> Trodden;

    private Continent _world;
    private Func<GroundWeather> _weather;
    private Func<double, double, double> _groundAltitude;      // the ground the player walks on, safe to call from a worker thread
    private double _gameYOfSeaLevel;
    private Transform _viewer;
    private Material _material;

    private sealed class Piece
    {
        public GameObject Go; public Mesh Mesh;
        public bool Building; public int Stamp = -1;
        public float[] Fill;                                                            // what the mesh it has was made from
        public bool Same;                                                               // the worker found nothing changed
        public Vector3[] Vertices; public Color32[] Colors; public int[] Triangles;       // from the worker
    }

    private readonly Dictionary<long, Piece> _pieces = new Dictionary<long, Piece>();
    private readonly Queue<long> _finished = new Queue<long>();
    private readonly List<long> _drop = new List<long>();
    private int _inFlight, _stamp;
    private float _nextScan;

    /// <summary>
    /// Call once the world is loaded. weather(): the game's GroundWeather (the one it steps and saves).
    /// groundAltitude(x, z): altitude of the ground as drawn where the player walks; called from worker
    /// threads. WIRE: over the Unity Terrain at Willowmere that is the terrain's own height, elsewhere the
    /// land tile's mesh.
    /// </summary>
    public static PuddleField Begin(Continent world, Func<GroundWeather> weather, Func<double, double, double> groundAltitude, double gameYOfSeaLevel, Transform viewer)
    {
        if (Instance == null) Instance = new GameObject("Puddles").AddComponent<PuddleField>();
        Instance._world = world; Instance._weather = weather; Instance._groundAltitude = groundAltitude;
        Instance._gameYOfSeaLevel = gameYOfSeaLevel; Instance._viewer = viewer;
        return Instance;
    }

    /// <summary>0 none, 1 hard rain: rings on the puddles. Set by whatever drives the rain.</summary>
    public static float Raining { get; set; }

    private static long Key(int ix, int iz) => ((long)ix << 32) ^ (uint)iz;

    private void Update()
    {
        if (_world == null || _weather == null) return;
        GroundWeather weather = _weather();
        if (weather == null) return;
        if (_viewer == null) { var cam = Camera.main; if (cam == null) return; _viewer = cam.transform; }
        if (_material == null)
        {
            Shader shader = Shader.Find("Ninefold/Puddle");
            if (shader == null) { enabled = false; return; }
            _material = new Material(shader) { name = "Puddle" };
        }

        _material.SetVector("_Centre", _viewer.position);
        _material.SetFloat("_Far", Radius - 2f);
        if (Time.unscaledTime >= _nextScan)
        {
            _nextScan = Time.unscaledTime + 0.5f;
            Vector3 at = _viewer.position;
            // The ground's water changes with the game's hours: a new stamp every eighth of an hour of weather.
            _stamp = (int)Math.Floor(weather.Hours * 8.0);
            GroundSample here = _world.Sample(at.x, at.z);
            GroundState state = _world.WeatherAt(at.x, at.z, here, weather);
            _material.SetFloat("_Frost", state.Frozen ? 1f : 0f);
            _material.SetFloat("_Ripple", state.Frozen ? 0f : Raining);
            bool wet = state.Standing > 0.05 || state.StandingTight > 0.05;
            Scan(at, weather, wet);
        }
        Finish();
    }

    private void Scan(Vector3 at, GroundWeather weather, bool wet)
    {
        int reach = Mathf.CeilToInt(Radius / Patch);
        int cx = Mathf.FloorToInt(at.x / Patch), cz = Mathf.FloorToInt(at.z / Patch);

        _drop.Clear();
        foreach (KeyValuePair<long, Piece> e in _pieces)
        {
            if (e.Value.Building) continue;
            int ix = (int)(e.Key >> 32), iz = unchecked((int)e.Key);
            if (!wet || Mathf.Abs(ix - cx) > reach + 1 || Mathf.Abs(iz - cz) > reach + 1) _drop.Add(e.Key);
        }
        for (int k = 0; k < _drop.Count; k++) { Clear(_pieces[_drop[k]]); _pieces.Remove(_drop[k]); }
        if (!wet) return;

        // Nearest first: the one stale or missing patch closest to the viewer per free worker.
        while (_inFlight < Workers)
        {
            long best = 0; float bestApart = float.MaxValue; bool found = false;
            for (int iz = cz - reach; iz <= cz + reach; iz++)
                for (int ix = cx - reach; ix <= cx + reach; ix++)
                {
                    float dx = (ix + 0.5f) * Patch - at.x, dz = (iz + 0.5f) * Patch - at.z, apart = dx * dx + dz * dz;
                    if (apart > (Radius + Patch) * (Radius + Patch) || apart >= bestApart) continue;
                    long key = Key(ix, iz);
                    if (_pieces.TryGetValue(key, out Piece have) && (have.Building || have.Stamp == _stamp)) continue;
                    best = key; bestApart = apart; found = true;
                }
            if (!found) break;
            if (!_pieces.TryGetValue(best, out Piece piece)) _pieces[best] = piece = new Piece();
            piece.Building = true; piece.Stamp = _stamp;
            _inFlight++;
            int bx = (int)(best >> 32), bz = unchecked((int)best);
            long done = best;
            Task.Run(() =>
            {
                try { Make(piece, bx, bz, weather); }
                catch (Exception e) { Debug.LogException(e); piece.Triangles = null; }
                lock (_finished) _finished.Enqueue(done);
            });
        }
    }

    // A grid of 1.2 m carries what changes slowly over a patch (how trodden, how much of a dip); the 0.4 m
    // grid of the sheet goes straight between its points.
    private const int Coarse = 3;                                   // sheet cells per coarse cell
    private const int Rim = 2;                                      // coarse cells beyond the patch, for the dip

    // On a worker: the sheet of one patch, as corners relative to the patch's own corner.
    private void Make(Piece piece, int ix, int iz, GroundWeather weather)
    {
        piece.Vertices = null; piece.Colors = null; piece.Triangles = null; piece.Same = false;
        double x0 = ix * (double)Patch, z0 = iz * (double)Patch;
        // The share of ground under water changes slowly: found at the four corners, for open ground and
        // for trodden ground, straight between.
        var fill = new float[8];
        bool any = false;
        Func<double, double, float> trodden = Trodden;
        for (int c = 0; c < 4; c++)
        {
            double x = x0 + (c & 1) * Patch, z = z0 + (c >> 1) * Patch;
            GroundSample g = _world.Sample(x, z);
            Cover cover = _world.CoverAt(x, z, g);
            GroundState state = _world.WeatherAt(x, z, g, weather);
            fill[c] = (float)_world.PuddleFill(g, cover, state);
            fill[4 + c] = trodden == null ? fill[c] : (float)_world.PuddleFill(g, cover, state, 1.0);
            if (fill[c] > 0 || fill[4 + c] > 0) any = true;
        }
        // Nothing to do where the water has not moved since this patch's mesh was made.
        if (piece.Fill != null)
        {
            bool same = true;
            for (int c = 0; c < 8 && same; c++)
                same = Math.Abs(fill[c] - piece.Fill[c]) < 0.004f && (fill[c] > 0) == (piece.Fill[c] > 0);
            if (same) { piece.Same = true; return; }
        }
        piece.Fill = fill;
        if (!any) return;

        // How trodden, and how much lower than the ground round it, on the coarse grid with a rim.
        int coarseSide = Cells / Coarse + 1 + 2 * Rim;
        double coarseStep = Patch / (double)Cells * Coarse;
        var height = new double[coarseSide * coarseSide];
        var worn = new float[coarseSide * coarseSide];
        for (int k = 0; k < coarseSide; k++)
            for (int i = 0; i < coarseSide; i++)
            {
                double x = x0 + (i - Rim) * coarseStep, z = z0 + (k - Rim) * coarseStep;
                height[k * coarseSide + i] = _groundAltitude(x, z);
                worn[k * coarseSide + i] = trodden == null ? 0f : Mathf.Clamp01(trodden(x, z));
            }
        var dip = new float[coarseSide * coarseSide];               // metres the ground 2.4 m round a point stands above it
        for (int k = Rim; k < coarseSide - Rim; k++)
            for (int i = Rim; i < coarseSide - Rim; i++)
            {
                int n = k * coarseSide + i;
                double round = (height[n - Rim] + height[n + Rim] + height[n - Rim * coarseSide] + height[n + Rim * coarseSide]) * 0.25;
                dip[n] = (float)(round - height[n]);
            }

        int side = Cells + 1;
        double step = Patch / (double)Cells;
        var depth = new float[side * side];
        bool water = false;
        for (int k = 0; k < side; k++)
            for (int i = 0; i < side; i++)
            {
                double u = i / (double)Cells, v = k / (double)Cells;
                double open = (fill[0] * (1 - u) + fill[1] * u) * (1 - v) + (fill[2] * (1 - u) + fill[3] * u) * v;
                double lane = (fill[4] * (1 - u) + fill[5] * u) * (1 - v) + (fill[6] * (1 - u) + fill[7] * u) * v;
                Between(i, k, out int at, out float tu, out float tv);
                float w = Grid(worn, at, tu, tv, coarseSide), low = Grid(dip, at, tu, tv, coarseSide);
                double f = open + (lane - open) * w;
                double d = 0;
                if (f > 0)
                {
                    // A real dip of 4 cm counts as the lowest fifth of the ground; a rise of as much never floods.
                    double hollow = _world.PuddleHollow(x0 + i * step, z0 + k * step) - Mathf.Clamp(low * DipWeight, -0.3f, 0.3f);
                    d = Continent.PuddleDepth(f, Math.Max(0.0, hollow));
                }
                depth[k * side + i] = (float)d;
                if (d > 0) water = true;
            }
        if (!water) return;

        var slot = new int[side * side];
        for (int n = 0; n < slot.Length; n++) slot[n] = -1;
        var vertices = new List<Vector3>(256); var colors = new List<Color32>(256); var triangles = new List<int>(512);
        for (int k = 0; k < Cells; k++)
            for (int i = 0; i < Cells; i++)
            {
                int a = k * side + i, b = a + 1, c = a + side, d = c + 1;
                if (depth[a] <= 0 && depth[b] <= 0 && depth[c] <= 0 && depth[d] <= 0) continue;
                int va = Corner(a, i, k), vb = Corner(b, i + 1, k), vc = Corner(c, i, k + 1), vd = Corner(d, i + 1, k + 1);
                triangles.Add(va); triangles.Add(vc); triangles.Add(vb);
                triangles.Add(vb); triangles.Add(vc); triangles.Add(vd);
            }
        piece.Vertices = vertices.ToArray(); piece.Colors = colors.ToArray(); piece.Triangles = triangles.ToArray();

        int Corner(int index, int i, int k)
        {
            if (slot[index] >= 0) return slot[index];
            double x = x0 + i * step, z = z0 + k * step;
            float y = (float)(_groundAltitude(x, z) + _gameYOfSeaLevel) + Lift;
            slot[index] = vertices.Count;
            vertices.Add(new Vector3((float)(i * step), y, (float)(k * step)));
            // A centimetre of water is "deep" to the eye; the alpha carries the depth to the shader.
            colors.Add(new Color32(255, 255, 255, (byte)Mathf.Clamp(Mathf.RoundToInt(depth[index] / 0.012f * 255f), 0, 255)));
            return slot[index];
        }

        // Where sheet corner (i, k) lies on the coarse grid.
        void Between(int i, int k, out int at, out float tu, out float tv)
        {
            int ci = Math.Min(i / Coarse, Cells / Coarse - 1), ck = Math.Min(k / Coarse, Cells / Coarse - 1);
            tu = (i - ci * Coarse) / (float)Coarse; tv = (k - ck * Coarse) / (float)Coarse;
            at = (ck + Rim) * coarseSide + ci + Rim;
        }
    }

    private static float Grid(float[] a, int at, float tu, float tv, int side)
    {
        return (a[at] * (1 - tu) + a[at + 1] * tu) * (1 - tv) + (a[at + side] * (1 - tu) + a[at + side + 1] * tu) * tv;
    }

    private void Finish()
    {
        long key; bool any;
        lock (_finished) { any = _finished.Count > 0; key = any ? _finished.Dequeue() : 0; }
        if (!any) return;
        _inFlight--;
        if (!_pieces.TryGetValue(key, out Piece piece)) return;
        piece.Building = false;
        if (piece.Same) return;                                                         // the mesh it has still stands
        if (piece.Triangles == null || piece.Triangles.Length == 0) { Clear(piece); return; }

        int ix = (int)(key >> 32), iz = unchecked((int)key);
        if (piece.Go == null)
        {
            piece.Go = new GameObject("Puddles " + ix + " " + iz);
            piece.Go.transform.SetParent(transform, false);
            piece.Go.transform.position = new Vector3(ix * Patch, 0f, iz * Patch);
            piece.Mesh = new Mesh { name = piece.Go.name };
            piece.Go.AddComponent<MeshFilter>().sharedMesh = piece.Mesh;
            var renderer = piece.Go.AddComponent<MeshRenderer>();
            renderer.sharedMaterial = _material;
            renderer.shadowCastingMode = ShadowCastingMode.Off;
            renderer.receiveShadows = false;
        }
        piece.Mesh.Clear();
        piece.Mesh.vertices = piece.Vertices; piece.Mesh.colors32 = piece.Colors; piece.Mesh.triangles = piece.Triangles;
        piece.Mesh.RecalculateBounds();
        piece.Vertices = null; piece.Colors = null; piece.Triangles = null;
    }

    private static void Clear(Piece piece)
    {
        if (piece.Go != null) Destroy(piece.Go);
        if (piece.Mesh != null) Destroy(piece.Mesh);
        piece.Go = null; piece.Mesh = null;
        piece.Vertices = null; piece.Colors = null; piece.Triangles = null;
    }

    private void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }
}
