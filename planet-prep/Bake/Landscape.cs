using System;
using Ninefold.PlanetCore;

namespace Ninefold.PlanetBake
{
    /// <summary>
    /// Shapes the land the way rain and rivers do. Every cell drains to a lower neighbour and so to the sea;
    /// the slope of each stretch follows the river law (steep where little water gathers, gentle where much
    /// does). Solving that over and over while the streams reorganise gives real valleys, ridges and
    /// river networks, and a steepness map is tuned until the result matches the drawn continent.
    /// </summary>
    public sealed class Landscape
    {
        public const double Concavity = 0.45;          // the river law: slope = steepness x area^-0.45
        public const double MinSlope = 2e-5;

        public readonly int N;
        public readonly double Cell;                   // metres
        public readonly bool[] Land;
        public readonly double[] H;                    // height (m); 0 at sea while solving
        public readonly double[] Target;               // the drawn average height
        public readonly double[] Ks;                   // steepness
        public readonly double[] Rain;                 // relative rainfall, about 1 on average
        public readonly double[] Soft;                 // how easily the rock wears away
        public readonly double[] Rock;                 // how steep a face this rock holds, about 1 on average
        public readonly double[] Coast;                // km from the coast, positive on land
        public readonly int[] Recv;                    // the cell each cell drains to (-1 for sea)
        public readonly int[] Order;                   // land cells from the coast upstream
        public int OrderCount;
        public readonly double[] Acc;                  // rain-weighted area drained (m2)
        public readonly double[] Fill;                 // height with hollows filled, used for routing
        private double[] _targetSmooth;

        public Landscape(int n)
        {
            N = n; Cell = Hearthland.Size / n;
            int len = n * n;
            Land = new bool[len]; H = new double[len]; Target = new double[len]; Ks = new double[len];
            Rain = new double[len]; Soft = new double[len]; Coast = new double[len]; Recv = new int[len]; Order = new int[len];
            Acc = new double[len]; Fill = new double[len]; Rock = new double[len];
        }

        public double Xkm(int i) => (Hearthland.X0 + (i + 0.5) * Cell) / 1000.0;
        public double Zkm(int j) => (Hearthland.Z0 + (j + 0.5) * Cell) / 1000.0;

        /// <summary>Works out the coast, the drawn heights and a first guess for everything else.</summary>
        public void Draw(Landscape coarser)
        {
            int n = N;
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                    Land[j * n + i] = Hearthland.LandField(Xkm(i), Zkm(j)) > 0;
            CloseInlandSeas();
            DropSpecks(n >= 2048 ? 6 : (n >= 1024 ? 3 : 2));

            double[] d = Field.CoastDistance(Land, n);
            for (int k = 0; k < d.Length; k++) Coast[k] = d[k] * Cell / 1000.0;

            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                {
                    int k = j * n + i;
                    Target[k] = Land[k] ? Hearthland.Macro(Xkm(i), Zkm(j), Coast[k]) : 0;
                }
            _targetSmooth = null;

            // Start from an almost flat, rough plain that only leans the way the drawn land does. The first
            // streams then wander and join like real ones instead of running straight down smooth slopes.
            double km = Cell / 1000.0;
            // The lean has its hollows filled first, so a low plain starts level and rough, not as a bowl.
            double[] lean = Field.Blur(Target, n, 3.0 / km);
            Array.Copy(lean, H, lean.Length);
            Route(0);
            for (int k = 0; k < lean.Length; k++) if (Land[k]) lean[k] = Fill[k];
            double[] ks = null;
            if (coarser != null)
            {
                for (int k = 0; k < coarser.Ks.Length; k++) if (!coarser.Land[k]) coarser.Ks[k] = 4;
                ks = Field.Upsample(coarser.Ks, coarser.N);
            }
            for (int j = 0; j < n; j++)
                for (int i = 0; i < n; i++)
                {
                    int k = j * n + i;
                    Soft[k] = 1; Rock[k] = 1;
                    if (!Land[k]) { H[k] = 0; Ks[k] = 4; continue; }
                    double x = Xkm(i), z = Zkm(j);
                    // Bands of harder and weaker rock, a few kilometres across with finer seams inside them.
                    Rock[k] = Field.Clamp(Math.Exp(0.55 * Hearthland.N2(x, z, 3.4, 4, 733)), 0.68, 1.45);
                    double rough = 7 * (Noise.Random01(i, j, n, 5) - 0.5) + 9 * Hearthland.N2(x, z, km * 7, 3, 41);
                    double groove = 28 * Hearthland.RiverHint(x, z, 2.5);
                    H[k] = Math.Max(0.2, 3 + 0.05 * lean[k] + 0.3 * Coast[k] + rough - groove);
                    Ks[k] = ks != null ? Math.Max(1.0, ks[k]) : Field.Clamp(2 + Target[k] / 22, 2, 250);
                    Soft[k] = Hearthland.Softness(x, z);
                }
            ComputeRain();
        }

        private void CloseInlandSeas()
        {
            // Sea that the open ocean cannot reach becomes low land (it will hold a lake instead).
            int n = N; var open = new bool[n * n]; var stack = new System.Collections.Generic.Stack<int>();
            for (int i = 0; i < n; i++)
            {
                Seed(i, open, stack); Seed((n - 1) * n + i, open, stack); Seed(i * n, open, stack); Seed(i * n + n - 1, open, stack);
            }
            while (stack.Count > 0)
            {
                int c = stack.Pop(); int ci = c % n, cj = c / n;
                for (int q = 0; q < 8; q += 2)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x < 0 || z < 0 || x >= n || z >= n) continue;
                    Seed(z * n + x, open, stack);
                }
            }
            for (int k = 0; k < open.Length; k++) if (!Land[k] && !open[k]) Land[k] = true;
        }

        private void Seed(int k, bool[] open, System.Collections.Generic.Stack<int> stack)
        {
            if (Land[k] || open[k]) return;
            open[k] = true; stack.Push(k);
        }

        private void DropSpecks(int minCells)
        {
            int n = N; var seen = new bool[n * n]; var group = new System.Collections.Generic.List<int>();
            for (int s = 0; s < seen.Length; s++)
            {
                if (!Land[s] || seen[s]) continue;
                group.Clear(); group.Add(s); seen[s] = true;
                for (int g = 0; g < group.Count; g++)
                {
                    int c = group[g]; int ci = c % n, cj = c / n;
                    for (int q = 0; q < 8; q++)
                    {
                        int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                        if (x < 0 || z < 0 || x >= n || z >= n) continue;
                        int k = z * n + x;
                        if (Land[k] && !seen[k]) { seen[k] = true; group.Add(k); }
                    }
                }
                if (group.Count < minCells) foreach (int c in group) Land[c] = false;
            }
        }

        /// <summary>Rain carried by the wind from the western sea (and from the south in the warm lands).</summary>
        public void ComputeRain()
        {
            int n = N; double km = Cell / 1000.0;
            var src = new double[n * n];
            for (int k = 0; k < src.Length; k++) src[k] = Land[k] ? Math.Max(Target[k], H[k]) : 0;
            double[] hs = Field.Blur(src, n, 5.0 / km);
            var west = new double[n * n]; var south = new double[n * n];
            for (int j = 0; j < n; j++)
            {
                double m = 1;
                for (int i = 0; i < n; i++)
                {
                    int k = j * n + i;
                    if (!Land[k]) { m = Math.Min(1, m + 0.012 * km); continue; }
                    double up = i > 0 ? Math.Max(0, (hs[k] - hs[k - 1]) / Cell) : 0;
                    double r = m * (0.22 + 14 * up);
                    m = Math.Max(0.07, m - r * 0.006 * km);
                    west[k] = r;
                }
            }
            for (int i = 0; i < n; i++)
            {
                double m = 1;
                for (int j = 0; j < n; j++)
                {
                    int k = j * n + i;
                    if (!Land[k]) { m = Math.Min(1, m + 0.012 * km); continue; }
                    double up = j > 0 ? Math.Max(0, (hs[k] - hs[k - n]) / Cell) : 0;
                    double r = m * (0.22 + 14 * up);
                    m = Math.Max(0.07, m - r * 0.006 * km);
                    south[k] = r;
                }
            }
            double sum = 0; int count = 0;
            for (int j = 0; j < n; j++)
            {
                double z = Zkm(j); double warm = Field.Smooth(-20, -150, z);
                for (int i = 0; i < n; i++)
                {
                    int k = j * n + i;
                    if (!Land[k]) { Rain[k] = 0; continue; }
                    double r = (west[k] + 0.9 * warm * south[k]) * Hearthland.BaseRain(Xkm(i), z);
                    Rain[k] = r; sum += r; count++;
                }
            }
            double[] soft = Field.Blur(Rain, n, 4.0 / km);
            double scale = count > 0 ? count / sum : 1;
            for (int k = 0; k < Rain.Length; k++) Rain[k] = Land[k] ? Field.Clamp(soft[k] * scale, 0.12, 3.5) : 0;
        }

        /// <summary>Finds where every cell drains: hollows are filled just enough to spill, then each cell picks its steepest way down.</summary>
        public void Route(int salt, bool keepCourse = false)
        {
            int n = N; int len = n * n;
            var closed = new bool[len];
            var heap = new CellHeap(len / 4 + 1024);
            for (int k = 0; k < len; k++)
            {
                if (Land[k]) continue;
                closed[k] = true; Fill[k] = 0;
                int ci = k % n, cj = k / n; bool shore = false;
                for (int q = 0; q < 8 && !shore; q++)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x >= 0 && z >= 0 && x < n && z < n && Land[z * n + x]) shore = true;
                }
                if (shore) heap.Push(0, k);
            }
            double eps = 1e-4 * Cell;
            OrderCount = 0;
            while (heap.Count > 0)
            {
                int c = heap.Pop(out double level);
                if (Land[c]) Order[OrderCount++] = c;
                int ci = c % n, cj = c / n;
                for (int q = 0; q < 8; q++)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x < 0 || z < 0 || x >= n || z >= n) continue;
                    int k = z * n + x;
                    if (closed[k]) continue;
                    closed[k] = true;
                    double f = Math.Max(H[k], level + eps * Field.Dd[q] * (0.3 + 1.4 * Noise.Random01(k, q, 0, 91)));
                    Fill[k] = f;
                    heap.Push(f, k);
                }
            }
            for (int o = 0; o < OrderCount; o++)
            {
                int c = Order[o]; int ci = c % n, cj = c / n;
                double best = 0; int bestK = -1; double here = Fill[c];
                for (int q = 0; q < 8; q++)
                {
                    int x = ci + Field.Dx[q], z = cj + Field.Dz[q];
                    if (x < 0 || z < 0 || x >= n || z >= n) continue;
                    int k = z * n + x;
                    double drop = here - Fill[k];
                    if (drop <= 0) continue;
                    // Chance has a strong say: on an even face neighbouring trickles then run together into
                    // gullies, as they do on a real mountainside, instead of each running straight down alone.
                    double s = drop / Field.Dd[q] * (0.7 + 0.6 * Noise.Random01(c, q, salt, 77));
                    if (s > best) { best = s; bestK = k; }
                }
                if (keepCourse)
                {
                    // A stream keeps its bed unless another way down is clearly steeper.
                    int was = Recv[c];
                    if (was >= 0 && was != bestK)
                    {
                        int dq = was - c; bool near = dq == 1 || dq == -1 || dq == n || dq == -n || dq == n + 1 || dq == n - 1 || dq == -n + 1 || dq == -n - 1;
                        double drop = here - Fill[was];
                        if (near && drop > 0)
                        {
                            double s = drop / ((dq == 1 || dq == -1 || dq == n || dq == -n) ? 1.0 : 1.41421356237);
                            if (best < 1.6 * s) bestK = was;
                        }
                    }
                }
                Recv[c] = bestK;
            }
        }

        public void Accumulate()
        {
            double area = Cell * Cell;
            for (int o = 0; o < OrderCount; o++) { int c = Order[o]; Acc[c] = Rain[c] * area; }
            for (int o = OrderCount - 1; o >= 0; o--)
            {
                int c = Order[o]; int r = Recv[c];
                if (r >= 0 && Land[r]) Acc[r] += Acc[c];
            }
        }

        /// <summary>The steepest slope bare ground holds: scree and forest slopes low down, rock walls on the giant peaks.</summary>
        public static double SlopeCap(double height) => 0.86 + 0.60 * Field.Smooth(4200, 7600, height);

        /// <summary>
        /// A gully carries more water than the bare face beside it, so it cuts a little lower: the steepest
        /// slope eases as the drained area grows. This is what gathers a face into ribs and gullies.
        /// </summary>
        public const double FaceConcavity = 0.13;
        public const double FaceArea = 62_500.0;       // m2: ground that drains less than this is a bare face

        /// <summary>Rebuilds every height from the coast upstream with the river law, then moves the land part of the way there.</summary>
        public void Integrate(double alpha)
        {
            int n = N;
            for (int o = 0; o < OrderCount; o++)
            {
                int c = Order[o]; int r = Recv[c];
                double below = (r >= 0 && Land[r]) ? Fill[r] : 0;     // Fill is reused here as the rebuilt height
                int dq = r - c; double dist = (dq == 1 || dq == -1 || dq == n || dq == -n) ? Cell : Cell * 1.41421356237;
                dist *= 0.92 + 0.16 * Noise.Random01(c, 3, 0, 311);                 // no two steps are quite alike
                double slope = Ks[c] / Soft[c] * Math.Pow(Acc[c], -Concavity);
                double cap = SlopeCap(below) * Rock[c] * Math.Pow(Math.Max(1.0, Acc[c] / FaceArea), -FaceConcavity);
                if (slope > cap) slope = cap; else if (slope < MinSlope) slope = MinSlope;
                Fill[c] = below + slope * dist;
            }
            for (int o = 0; o < OrderCount; o++) { int c = Order[o]; H[c] += alpha * (Fill[c] - H[c]); }
        }

        /// <summary>Makes the land steeper where it came out lower than drawn, gentler where higher.</summary>
        public void Tune(double sigmaKm)
        {
            int n = N; double sig = sigmaKm * 1000.0 / Cell;
            if (_targetSmooth == null) _targetSmooth = Field.Blur(Target, n, sig);
            double[] hs = Field.Blur(H, n, sig);
            for (int k = 0; k < Ks.Length; k++)
            {
                if (!Land[k]) continue;
                double ratio = (_targetSmooth[k] + 15) / (hs[k] + 15);
                Ks[k] = Field.Clamp(Ks[k] * Field.Clamp(Math.Pow(ratio, 0.6), 0.85, 1.2), 1.0, 2500);
            }
            double[] soft = Field.Blur(Ks, n, 1.0);
            for (int k = 0; k < Ks.Length; k++) if (Land[k]) Ks[k] = Math.Max(1.0, soft[k]);
        }

        public void Solve(int iterations, int settle, double sigmaKm, Action<string> log)
        {
            for (int it = 0; it < iterations; it++)
            {
                Route(it + N, it >= 1);
                Accumulate();
                bool last = it >= iterations - settle;
                Integrate(last ? 1.0 : 0.5);
                if (!last) Tune(sigmaKm);
                if (it == iterations / 2) ComputeRain();
                if (log != null && (it % 10 == 9 || it == iterations - 1))
                {
                    double max = 0, sum = 0; int cnt = 0;
                    for (int k = 0; k < H.Length; k++) if (Land[k]) { if (H[k] > max) max = H[k]; sum += H[k]; cnt++; }
                    log($"  {N}: pass {it + 1}/{iterations}  highest {max:F0} m  mean {sum / Math.Max(1, cnt):F0} m");
                }
            }
            Route(7 + N, true); Accumulate();
        }
    }
}
