// Draft written in the cloud against PlanetCore only; it has not been compiled in Unity yet.
// It goes to Assets/Scripts/World/ in the game project. The three places marked WIRE need the game's own
// names (PlanetWorld, LandTiles, the ground layer).
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Ninefold.PlanetCore;
using UnityEngine;
using UnityEngine.Rendering;

/// <summary>
/// Loads the caves round the viewer as blocks of rock mesh with colliders, and drops them again behind.
///
/// A block is three land squares on a side (28.125 m) and as high, cut into 30 cubes each way. Whether a
/// block holds anything is asked first (CaveNet.Touches, boxes only); the ones that do are measured and
/// meshed on worker threads (CaveMesher.Build), their colliders baked there too, and only the last cheap
/// step (handing the mesh to Unity) runs on the main thread, one block a frame.
///
/// The land tiles must leave out the squares CaveNet.OpensLand names: this class draws their ground.
/// </summary>
public sealed class CaveStreamer : MonoBehaviour
{
    public static CaveStreamer Instance { get; private set; }

    /// <summary>0 in daylight, 1 deep inside a cave (more than about 30 m of passage from the nearest mouth). For the sky and ambient light to fade by.</summary>
    public static float Darkness { get; private set; }
    /// <summary>True while the viewer's head is in the air of a cave. Ground rescue code must not lift the player then.</summary>
    public static bool ViewerInside { get; private set; }

    public const int SquaresPerBlock = 3, CubesPerSquare = 10;
    public const int Cubes = SquaresPerBlock * CubesPerSquare;
    public const double Square = 9.375;                       // WIRE: must equal LandTiles.Spacing
    public const double Side = Square * SquaresPerBlock;
    public const double Cube = Square / CubesPerSquare;
    /// <summary>Where the land tiles' squares start (the remainder of the tiles' origin by Square): blocks and squares are counted from here.</summary>
    public static double OriginX, OriginZ;

    [Tooltip("Blocks whose nearest point is within this many metres of the viewer are loaded.")]
    public float LoadRadius = 80f;
    [Tooltip("Blocks farther than this are dropped. Keep it well above LoadRadius so that blocks do not flicker at the edge.")]
    public float DropRadius = 115f;
    [Tooltip("The ground of a cave mouth is loaded from this far off (on the map): the land tile leaves it out, so until the cave draws it there is nothing to stand on.")]
    public float MouthRadius = 260f;
    public int Workers = 2;
    public Material Rock;
    public int GroundLayer;

    private CaveNet _caves;
    private Func<double, double, double> _landMeshAltitude;
    private double _gameYOfSeaLevel;                          // game Y = altitude + this (the game uses -60)
    private Transform _viewer;

    private sealed class Block
    {
        public GameObject Go; public Mesh Mesh; public MeshCollider Collider;
        public bool Building, Ready, Empty;
        public CaveMesh Made; public bool Baked;
        public float[] Openings;                          // where passages run on through the block's faces (CaveMesh.Openings)
        public GameObject[] Caps;                         // the darkness hung on such a face while the next block is not drawn
    }

    private readonly Dictionary<long, Block> _blocks = new Dictionary<long, Block>();
    private readonly List<long> _order = new List<long>();
    private readonly Queue<long> _finished = new Queue<long>();     // filled by workers, under lock
    private readonly List<long> _drop = new List<long>();
    private readonly HashSet<long> _mouthNear = new HashSet<long>();
    private readonly Dictionary<long, long[]> _mouthBlocks = new Dictionary<long, long[]>();   // by cave id: the blocks that hold its opened ground
    private int _inFlight;
    private bool _capsStale;
    private static Material _dark;
    private float _nextScan, _nextSense;
    private Vector3 _scannedAt = new Vector3(float.MaxValue, 0, 0);

    /// <summary>
    /// Call once the world is loaded. landMeshAltitude(x, z): altitude of the land MESH at a place (the
    /// tile's own two-triangle surface between its corners, not the exact ground); it is called from worker
    /// threads. gameYOfSeaLevel: what altitude 0 is in game Y (-60).
    /// </summary>
    public static CaveStreamer Begin(Continent world, Func<double, double, double> landMeshAltitude, double gameYOfSeaLevel, Transform viewer, Material rock, int groundLayer, double landX0 = 0.0, double landZ0 = 0.0)
    {
        if (Instance == null)
        {
            var go = new GameObject("Caves");
            Instance = go.AddComponent<CaveStreamer>();
        }
        // WIRE: landX0, landZ0 = the tiles' origin less whole squares (tiles from (-1200, -400): 0 and 3.125).
        OriginX = landX0; OriginZ = landZ0;
        Instance._caves = new CaveNet(world) { LandSquare = Square, LandX0 = landX0, LandZ0 = landZ0 };
        Instance._landMeshAltitude = landMeshAltitude;
        Instance._gameYOfSeaLevel = gameYOfSeaLevel;
        Instance._viewer = viewer;
        Instance.Rock = rock;
        Instance.GroundLayer = groundLayer;
        return Instance;
    }

    /// <summary>The caves, for land tiles (OpensLand), for placing things (Inside) and for tests.</summary>
    public CaveNet Caves => _caves;

    /// <summary>True when the land tiles must leave out the square whose south-west corner is (OriginX + qx * Square, OriginZ + qz * Square).</summary>
    public static bool OpensLand(int qx, int qz) => Instance != null && Instance._caves != null && Instance._caves.OpensLand(qx, qz);

    /// <summary>True when a point (game coordinates) is in the air of a cave.</summary>
    public static bool Inside(Vector3 p) => Instance != null && Instance._caves != null && Instance._caves.Inside(new Vec3d(p.x, p.y - Instance._gameYOfSeaLevel, p.z));

    private static long Key(int bx, int by, int bz) => ((long)(bx + 100000) << 42) | ((long)(by + 100000) << 21) | (long)(bz + 100000);
    private static void Unkey(long key, out int bx, out int by, out int bz)
    {
        bx = (int)(key >> 42) - 100000; by = (int)((key >> 21) & 0x1FFFFF) - 100000; bz = (int)(key & 0x1FFFFF) - 100000;
    }

    private void Update()
    {
        if (_caves == null) return;
        if (_viewer == null) { var cam = Camera.main; if (cam == null) return; _viewer = cam.transform; }
        Vector3 at = _viewer.position;

        if (Time.unscaledTime >= _nextSense) { _nextSense = Time.unscaledTime + 0.25f; Sense(at); }
        if (Time.unscaledTime >= _nextScan || (at - _scannedAt).sqrMagnitude > 36f) { _nextScan = Time.unscaledTime + 1.0f; _scannedAt = at; Scan(at); }
        Launch(at);
        Finish();
        if (_capsStale) { _capsStale = false; Caps(); }
    }

    // Which blocks are wanted, nearest first; which are too far.
    private void Scan(Vector3 at)
    {
        double ax = at.x - OriginX, ay = at.y - _gameYOfSeaLevel, az = at.z - OriginZ;
        int reach = Mathf.CeilToInt(LoadRadius / (float)Side);
        int cx = (int)Math.Floor(ax / Side), cy = (int)Math.Floor(ay / Side), cz = (int)Math.Floor(az / Side);
        _order.Clear();
        for (int bz = cz - reach; bz <= cz + reach; bz++)
            for (int by = cy - reach; by <= cy + reach; by++)
                for (int bx = cx - reach; bx <= cx + reach; bx++)
                {
                    if (Apart(bx, by, bz, ax, ay, az) > LoadRadius) continue;
                    long key = Key(bx, by, bz);
                    if (_blocks.ContainsKey(key)) continue;
                    _order.Add(key);
                }
        // The ground of every mouth within MouthRadius, however far the rest of the cave is.
        _mouthNear.Clear();
        _near.Clear();
        _caves.Near(at.x, at.z, MouthRadius, _near);
        for (int s = 0; s < _near.Count; s++)
        {
            long[] keys = MouthBlocks(_near[s]);
            for (int k = 0; k < keys.Length; k++)
            {
                Unkey(keys[k], out int bx, out int by, out int bz);
                double dx = Math.Max(Math.Max(bx * Side - ax, ax - (bx + 1) * Side), 0.0), dz = Math.Max(Math.Max(bz * Side - az, az - (bz + 1) * Side), 0.0);
                if (dx * dx + dz * dz > MouthRadius * MouthRadius) continue;
                _mouthNear.Add(keys[k]);
                if (!_blocks.ContainsKey(keys[k]) && !_order.Contains(keys[k])) _order.Add(keys[k]);
            }
        }

        _order.Sort((a, b) =>
        {
            Unkey(a, out int x0, out int y0, out int z0); Unkey(b, out int x1, out int y1, out int z1);
            return Apart(x1, y1, z1, ax, ay, az).CompareTo(Apart(x0, y0, z0, ax, ay, az));    // farthest first: taken from the end
        });

        _drop.Clear();
        foreach (KeyValuePair<long, Block> e in _blocks)
        {
            if (e.Value.Building) continue;
            Unkey(e.Key, out int bx, out int by, out int bz);
            if (Apart(bx, by, bz, ax, ay, az) > DropRadius && !_mouthNear.Contains(e.Key)) _drop.Add(e.Key);
        }
        for (int k = 0; k < _drop.Count; k++)
        {
            Block b = _blocks[_drop[k]];
            if (b.Go != null) Destroy(b.Go);                                         // its caps are its children and go with it
            if (b.Mesh != null) Destroy(b.Mesh);
            _blocks.Remove(_drop[k]);
            _capsStale = true;
        }
    }

    // The blocks that hold the ground of a cave's opened land squares and the cutting under it (found once a cave).
    private long[] MouthBlocks(CaveSystem cave)
    {
        if (_mouthBlocks.TryGetValue(cave.Id, out long[] have)) return have;
        _squares.Clear();
        _caves.OpenSquares(cave, _squares);
        var keys = new HashSet<long>();
        for (int k = 0; k < _squares.Count; k += 2)
        {
            int q = _squares[k], r = _squares[k + 1];
            double low = double.MaxValue, high = double.MinValue;
            for (int c = 0; c < 4; c++)
            {
                double y = _landMeshAltitude(OriginX + (q + (c & 1)) * Square, OriginZ + (r + (c >> 1)) * Square);
                if (y < low) low = y;
                if (y > high) high = y;
            }
            int bx = (int)Math.Floor(q / (double)SquaresPerBlock), bz = (int)Math.Floor(r / (double)SquaresPerBlock);
            for (int by = (int)Math.Floor((low - 9.0) / Side); by <= (int)Math.Floor((high + 1.0) / Side); by++) keys.Add(Key(bx, by, bz));
        }
        var list = new long[keys.Count];
        keys.CopyTo(list);
        _mouthBlocks[cave.Id] = list;
        return list;
    }

    private readonly List<int> _squares = new List<int>();

    // Metres from a place to the nearest point of a block.
    private static float Apart(int bx, int by, int bz, double x, double y, double z)
    {
        double dx = Math.Max(Math.Max(bx * Side - x, x - (bx + 1) * Side), 0.0);
        double dy = Math.Max(Math.Max(by * Side - y, y - (by + 1) * Side), 0.0);
        double dz = Math.Max(Math.Max(bz * Side - z, z - (bz + 1) * Side), 0.0);
        return (float)Math.Sqrt(dx * dx + dy * dy + dz * dz);
    }

    private void Launch(Vector3 at)
    {
        while (_inFlight < Workers && _order.Count > 0)
        {
            long key = _order[_order.Count - 1];
            _order.RemoveAt(_order.Count - 1);
            if (_blocks.ContainsKey(key)) continue;
            var block = new Block { Building = true };
            _blocks[key] = block;
            _inFlight++;
            Unkey(key, out int bx, out int by, out int bz);
            CaveNet caves = _caves; Func<double, double, double> land = _landMeshAltitude;
            Task.Run(() =>
            {
                try
                {
                    double x0 = OriginX + bx * Side, y0 = by * Side, z0 = OriginZ + bz * Side;
                    if (!caves.Touches(x0, y0, z0, x0 + Side, y0 + Side, z0 + Side)) block.Empty = true;
                    else
                    {
                        CaveMesh made = CaveMesher.Build(caves, x0, y0, z0, Cubes, Cubes, Cubes, Cube, land, true);
                        if (made.Empty) block.Empty = true; else block.Made = made;
                    }
                }
                catch (Exception e) { Debug.LogException(e); block.Empty = true; }
                lock (_finished) _finished.Enqueue(key);
            });
        }
    }

    // Hands at most one finished block a frame to Unity; its collider is baked on a worker before it is switched on.
    private void Finish()
    {
        long key; bool any;
        lock (_finished) { any = _finished.Count > 0; key = any ? _finished.Dequeue() : 0; }
        if (!any) return;
        if (!_blocks.TryGetValue(key, out Block block)) { _inFlight--; return; }

        if (block.Baked)
        {
            // Second visit: the collider's data is ready.
            block.Collider.sharedMesh = block.Mesh;
            block.Collider.enabled = true;
            block.Building = false; block.Ready = true;
            _inFlight--;
            _capsStale = true;
            return;
        }
        if (block.Empty || block.Made == null) { block.Building = false; block.Ready = true; block.Made = null; _inFlight--; _capsStale = true; return; }

        Unkey(key, out int bx, out int by, out int bz);
        CaveMesh made = block.Made; block.Made = null;
        block.Openings = made.Openings;
        int count = made.Positions.Length / 3;
        var vertices = new Vector3[count]; var normals = new Vector3[count]; var daylight = new Color32[count];
        for (int v = 0; v < count; v++)
        {
            vertices[v] = new Vector3(made.Positions[v * 3], made.Positions[v * 3 + 1], made.Positions[v * 3 + 2]);
            normals[v] = new Vector3(made.Normals[v * 3], made.Normals[v * 3 + 1], made.Normals[v * 3 + 2]);
            // Alpha: the share of daylight that reaches this corner (Ninefold/CaveRock gives sun and sky only that).
            daylight[v] = new Color32(255, 255, 255, (byte)Mathf.Clamp(Mathf.RoundToInt((made.Daylight != null ? made.Daylight[v] : 1f) * 255f), 0, 255));
        }
        var mesh = new Mesh { name = "Cave " + bx + " " + by + " " + bz };
        if (count > 65000) mesh.indexFormat = IndexFormat.UInt32;
        mesh.vertices = vertices; mesh.normals = normals; mesh.colors32 = daylight; mesh.triangles = made.Triangles;
        mesh.RecalculateBounds();

        var go = new GameObject(mesh.name);
        go.transform.SetParent(transform, false);
        go.transform.position = new Vector3((float)(OriginX + bx * Side), (float)(by * Side + _gameYOfSeaLevel), (float)(OriginZ + bz * Side));
        go.layer = GroundLayer;
        go.isStatic = false;
        go.AddComponent<MeshFilter>().sharedMesh = mesh;
        var renderer = go.AddComponent<MeshRenderer>();
        renderer.sharedMaterial = Rock != null ? Rock : Fallback();
        // The rock is drawn from inside only, so for shadows it must count from both sides: the cave's own
        // roof then keeps the sun off its floor, however far above the land is.
        renderer.shadowCastingMode = ShadowCastingMode.TwoSided;
        renderer.receiveShadows = true;
        var collider = go.AddComponent<MeshCollider>();
        collider.enabled = false;
        block.Go = go; block.Mesh = mesh; block.Collider = collider; block.Baked = true;
        _capsStale = true;                                                           // drawn from now on: close its open ends at once

        int id = mesh.GetInstanceID();
        Task.Run(() =>
        {
            try { Physics.BakeMesh(id, false); } catch (Exception e) { Debug.LogException(e); }
            lock (_finished) _finished.Enqueue(key);
        });
    }

    // A passage that runs on into a block not drawn yet (too far, or still being made) would end in a hole
    // with the sky in it. Until the next block is there, the face is closed with darkness, which is also a
    // wall: nobody walks out of the end of the world. Hung when a block appears, taken down when its
    // neighbour is settled (drawn, or known to be solid rock).
    private void Caps()
    {
        foreach (KeyValuePair<long, Block> e in _blocks)
        {
            Block block = e.Value;
            if (block.Go == null || block.Openings == null) continue;
            Unkey(e.Key, out int bx, out int by, out int bz);
            for (int face = 0; face < 6; face++)
            {
                bool want = !float.IsNaN(block.Openings[face * 4]);
                if (want)
                {
                    int step = (face & 1) == 0 ? -1 : 1;
                    long next = Key(bx + (face / 2 == 0 ? step : 0), by + (face / 2 == 1 ? step : 0), bz + (face / 2 == 2 ? step : 0));
                    if (_blocks.TryGetValue(next, out Block there) && there.Ready) want = false;
                }
                GameObject have = block.Caps != null ? block.Caps[face] : null;
                if (want && have == null)
                {
                    if (block.Caps == null) block.Caps = new GameObject[6];
                    block.Caps[face] = MakeCap(block.Go.transform, face, block.Openings);
                }
                else if (!want && have != null) { Destroy(have); block.Caps[face] = null; }
            }
        }
    }

    // A black sheet over one opening, in the block's own frame, seen from both sides, and solid.
    private GameObject MakeCap(Transform block, int face, float[] openings)
    {
        int axis = face / 2, a = axis == 0 ? 1 : 0, b = axis == 2 ? 1 : 2;
        float at = (face & 1) == 0 ? 0f : (float)Side;
        float a0 = openings[face * 4], b0 = openings[face * 4 + 1], a1 = openings[face * 4 + 2], b1 = openings[face * 4 + 3];
        var corners = new Vector3[4];
        for (int c = 0; c < 4; c++)
        {
            var p = new float[3];
            p[axis] = at; p[a] = (c == 0 || c == 3) ? a0 : a1; p[b] = c < 2 ? b0 : b1;
            corners[c] = new Vector3(p[0], p[1], p[2]);
        }
        var mesh = new Mesh { name = "Cave dark" };
        mesh.vertices = corners;
        mesh.triangles = new[] { 0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2 };
        mesh.RecalculateBounds();
        var go = new GameObject("Dark");
        go.transform.SetParent(block, false);
        go.layer = GroundLayer;
        go.AddComponent<MeshFilter>().sharedMesh = mesh;
        var renderer = go.AddComponent<MeshRenderer>();
        if (_dark == null)
        {
            // WIRE: "Unlit/Color" must be in the build (Always Included Shaders); without it the rock stands in.
            Shader unlit = Shader.Find("Unlit/Color");
            if (unlit != null) { _dark = new Material(unlit); _dark.color = new Color(0f, 0f, 0f, 1f); }
        }
        renderer.sharedMaterial = _dark != null ? _dark : (Rock != null ? Rock : Fallback());
        renderer.shadowCastingMode = ShadowCastingMode.Off;
        renderer.receiveShadows = false;
        var wall = go.AddComponent<BoxCollider>();
        var mid = new float[3]; var size = new float[3];
        mid[axis] = at; mid[a] = (a0 + a1) * 0.5f; mid[b] = (b0 + b1) * 0.5f;
        size[axis] = 0.3f; size[a] = a1 - a0; size[b] = b1 - b0;
        wall.center = new Vector3(mid[0], mid[1], mid[2]);
        wall.size = new Vector3(size[0], size[1], size[2]);
        return go;
    }

    // Whether the viewer is in a cave, and how dark it is there.
    private void Sense(Vector3 at)
    {
        var p = new Vec3d(at.x, at.y - _gameYOfSeaLevel, at.z);
        bool inside = _caves.Inside(p);
        ViewerInside = inside;
        float target = 0f;
        if (inside)
        {
            // Daylight reaches some 30 m in from a mouth, less round a corner; the nearest mouth is what counts.
            _near.Clear();
            _caves.Near(p.X, p.Z, 4.0, _near);
            double nearest = 1e9;
            for (int s = 0; s < _near.Count; s++)
            {
                CaveNode[] nodes = _near[s].Nodes;
                for (int n = 0; n < nodes.Length; n++)
                {
                    if (!nodes[n].Mouth) continue;
                    double d = (nodes[n].Floor - p).Length;
                    if (d < nearest) nearest = d;
                }
            }
            target = Mathf.SmoothStep(0f, 1f, Mathf.InverseLerp(6f, 32f, (float)nearest));
        }
        Darkness = Mathf.MoveTowards(Darkness, target, 0.25f * 0.8f);
    }

    private readonly List<CaveSystem> _near = new List<CaveSystem>();

    /// <summary>True when every block within <paramref name="metres"/> of a place (game coordinates) is loaded with its collider. For teleports and tests: wait for this before letting a body fall.</summary>
    public bool ReadyAround(Vector3 at, float metres)
    {
        double ax = at.x - OriginX, ay = at.y - _gameYOfSeaLevel, az = at.z - OriginZ;
        int reach = Mathf.CeilToInt(metres / (float)Side);
        int cx = (int)Math.Floor(ax / Side), cy = (int)Math.Floor(ay / Side), cz = (int)Math.Floor(az / Side);
        for (int bz = cz - reach; bz <= cz + reach; bz++)
            for (int by = cy - reach; by <= cy + reach; by++)
                for (int bx = cx - reach; bx <= cx + reach; bx++)
                {
                    if (Apart(bx, by, bz, ax, ay, az) > metres) continue;
                    if (!_blocks.TryGetValue(Key(bx, by, bz), out Block b) || !b.Ready) return false;
                }
        return true;
    }

    /// <summary>How many blocks are loaded with rock in them, and how many are still being made. For the test report.</summary>
    public void Count(out int withRock, out int making)
    {
        withRock = 0; making = 0;
        foreach (KeyValuePair<long, Block> e in _blocks)
        {
            if (e.Value.Building) making++;
            else if (e.Value.Go != null) withRock++;
        }
    }

    private static Material _fallback;
    private static Material Fallback()
    {
        if (_fallback == null)
        {
            // WIRE: give Begin a material of Ninefold/CaveRock with one of the game's rock textures. This
            // stand-in has the right light (daylight by the mesh, no fog) but a plain grey face.
            Shader rock = Shader.Find("Ninefold/CaveRock");
            _fallback = new Material(rock != null ? rock : Shader.Find("Standard")) { name = "Cave rock (plain)" };
            if (rock == null) { _fallback.color = new Color(0.36f, 0.34f, 0.31f); _fallback.SetFloat("_Glossiness", 0.08f); }
        }
        return _fallback;
    }

    private void OnDestroy()
    {
        if (Instance == this) { Instance = null; Darkness = 0f; ViewerInside = false; }
    }
}
