using System;

namespace Ninefold.PlanetCore
{
    /// <summary>
    /// Smooth 3-D noise with exact slopes, in double precision, so the same land comes out on every
    /// machine and at every distance from the map's centre. Values lie roughly in -1..1.
    /// </summary>
    public static class Noise
    {
        private static readonly double[] Gx = new double[256], Gy = new double[256], Gz = new double[256];

        static Noise()
        {
            // 256 unit vectors spread evenly over the sphere (a golden-angle spiral), in a fixed shuffled order.
            var order = new int[256];
            for (int i = 0; i < 256; i++) order[i] = i;
            ulong s = 0x9E3779B97F4A7C15UL;
            for (int i = 255; i > 0; i--)
            {
                s ^= s << 13; s ^= s >> 7; s ^= s << 17;
                int j = (int)(s % (ulong)(i + 1));
                int t = order[i]; order[i] = order[j]; order[j] = t;
            }
            double golden = Math.PI * (3.0 - Math.Sqrt(5.0));
            for (int i = 0; i < 256; i++)
            {
                double y = 1.0 - 2.0 * (i + 0.5) / 256.0;
                double r = Math.Sqrt(1.0 - y * y);
                double a = golden * i;
                int k = order[i];
                Gx[k] = Math.Cos(a) * r; Gy[k] = y; Gz[k] = Math.Sin(a) * r;
            }
        }

        private const ulong HashX = 0x9E3779B97F4A7C15UL, HashY = 0xC2B2AE3D27D4EB4FUL, HashZ = 0x165667B19E3779F9UL, HashSeed = 0xD6E8FEB86659FD93UL;

        [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.AggressiveInlining)]
        private static int Mix(ulong h)
        {
            unchecked
            {
                h ^= h >> 29; h *= 0xBF58476D1CE4E5B9UL; h ^= h >> 32;
                return (int)(h & 255UL);
            }
        }

        /// <summary>Noise value only (the same value as the overload with slopes, at about half the work).</summary>
        public static double At(double x, double y, double z, int seed)
        {
            double fx0 = Math.Floor(x), fy0 = Math.Floor(y), fz0 = Math.Floor(z);
            long ix = (long)fx0, iy = (long)fy0, iz = (long)fz0;
            double fx = x - fx0, fy = y - fy0, fz = z - fz0;

            double ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
            double uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
            double uz = fz * fz * fz * (fz * (fz * 6 - 15) + 10);

            // The eight corners' numbers share most of their arithmetic: one corner's sum, then steps along each axis.
            int a, b, c, d, e, f, g, h;
            unchecked
            {
                ulong h0 = (ulong)ix * HashX + (ulong)iy * HashY + (ulong)iz * HashZ + (ulong)(long)seed * HashSeed;
                a = Mix(h0); b = Mix(h0 + HashX); c = Mix(h0 + HashY); d = Mix(h0 + HashX + HashY);
                ulong h1 = h0 + HashZ;
                e = Mix(h1); f = Mix(h1 + HashX); g = Mix(h1 + HashY); h = Mix(h1 + HashX + HashY);
            }
            double[] gx = Gx, gy = Gy, gz = Gz;

            double va = gx[a] * fx + gy[a] * fy + gz[a] * fz;
            double vb = gx[b] * (fx - 1) + gy[b] * fy + gz[b] * fz;
            double vc = gx[c] * fx + gy[c] * (fy - 1) + gz[c] * fz;
            double vd = gx[d] * (fx - 1) + gy[d] * (fy - 1) + gz[d] * fz;
            double ve = gx[e] * fx + gy[e] * fy + gz[e] * (fz - 1);
            double vf = gx[f] * (fx - 1) + gy[f] * fy + gz[f] * (fz - 1);
            double vg = gx[g] * fx + gy[g] * (fy - 1) + gz[g] * (fz - 1);
            double vh = gx[h] * (fx - 1) + gy[h] * (fy - 1) + gz[h] * (fz - 1);

            double k1 = vb - va, k2 = vc - va, k3 = ve - va;
            double k4 = va - vb - vc + vd, k5 = va - vc - ve + vg, k6 = va - vb - ve + vf;
            double k7 = -va + vb + vc - vd + ve - vf - vg + vh;

            double value = va + ux * k1 + uy * k2 + uz * k3 + ux * uy * k4 + uy * uz * k5 + uz * ux * k6 + ux * uy * uz * k7;
            const double scale = 1.6;   // brings the usual range close to -1..1
            return value * scale;
        }

        /// <summary>Noise value and its exact slope along x, y and z.</summary>
        public static double At(double x, double y, double z, int seed, out double dx, out double dy, out double dz)
        {
            double fx0 = Math.Floor(x), fy0 = Math.Floor(y), fz0 = Math.Floor(z);
            long ix = (long)fx0, iy = (long)fy0, iz = (long)fz0;
            double fx = x - fx0, fy = y - fy0, fz = z - fz0;

            double ux = fx * fx * fx * (fx * (fx * 6 - 15) + 10);
            double uy = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
            double uz = fz * fz * fz * (fz * (fz * 6 - 15) + 10);
            double dux = 30 * fx * fx * (fx * (fx - 2) + 1);
            double duy = 30 * fy * fy * (fy * (fy - 2) + 1);
            double duz = 30 * fz * fz * (fz * (fz - 2) + 1);

            int a, b, c, d, e, f, g, h;
            unchecked
            {
                ulong h0 = (ulong)ix * HashX + (ulong)iy * HashY + (ulong)iz * HashZ + (ulong)(long)seed * HashSeed;
                a = Mix(h0); b = Mix(h0 + HashX); c = Mix(h0 + HashY); d = Mix(h0 + HashX + HashY);
                ulong h1 = h0 + HashZ;
                e = Mix(h1); f = Mix(h1 + HashX); g = Mix(h1 + HashY); h = Mix(h1 + HashX + HashY);
            }

            double va = Gx[a] * fx + Gy[a] * fy + Gz[a] * fz;
            double vb = Gx[b] * (fx - 1) + Gy[b] * fy + Gz[b] * fz;
            double vc = Gx[c] * fx + Gy[c] * (fy - 1) + Gz[c] * fz;
            double vd = Gx[d] * (fx - 1) + Gy[d] * (fy - 1) + Gz[d] * fz;
            double ve = Gx[e] * fx + Gy[e] * fy + Gz[e] * (fz - 1);
            double vf = Gx[f] * (fx - 1) + Gy[f] * fy + Gz[f] * (fz - 1);
            double vg = Gx[g] * fx + Gy[g] * (fy - 1) + Gz[g] * (fz - 1);
            double vh = Gx[h] * (fx - 1) + Gy[h] * (fy - 1) + Gz[h] * (fz - 1);

            double k1 = vb - va, k2 = vc - va, k3 = ve - va;
            double k4 = va - vb - vc + vd, k5 = va - vc - ve + vg, k6 = va - vb - ve + vf;
            double k7 = -va + vb + vc - vd + ve - vf - vg + vh;

            double value = va + ux * k1 + uy * k2 + uz * k3 + ux * uy * k4 + uy * uz * k5 + uz * ux * k6 + ux * uy * uz * k7;

            // Slope: the blended corner gradients plus the change of the blend weights.
            dx = Blend(Gx, a, b, c, d, e, f, g, h, ux, uy, uz) + dux * (k1 + uy * k4 + uz * k6 + uy * uz * k7);
            dy = Blend(Gy, a, b, c, d, e, f, g, h, ux, uy, uz) + duy * (k2 + uz * k5 + ux * k4 + uz * ux * k7);
            dz = Blend(Gz, a, b, c, d, e, f, g, h, ux, uy, uz) + duz * (k3 + ux * k6 + uy * k5 + ux * uy * k7);
            const double scale = 1.6;   // brings the usual range close to -1..1
            dx *= scale; dy *= scale; dz *= scale;
            return value * scale;
        }

        private static double Blend(double[] t, int a, int b, int c, int d, int e, int f, int g, int h,
                                    double ux, double uy, double uz)
        {
            double ga = t[a], gb = t[b], gc = t[c], gd = t[d], ge = t[e], gf = t[f], gg = t[g], gh = t[h];
            return ga + ux * (gb - ga) + uy * (gc - ga) + uz * (ge - ga)
                 + ux * uy * (ga - gb - gc + gd) + uy * uz * (ga - gc - ge + gg) + uz * ux * (ga - gb - ge + gf)
                 + ux * uy * uz * (-ga + gb + gc - gd + ge - gf - gg + gh);
        }

        /// <summary>Layered noise: each octave is twice as fine and <paramref name="gain"/> times as strong.</summary>
        public static double Fbm(Vec3d p, double wavelength, int octaves, double gain, int seed)
        {
            double f = 1.0 / wavelength, amp = 1, sum = 0, norm = 0;
            for (int i = 0; i < octaves; i++)
            {
                sum += amp * At(p.X * f, p.Y * f, p.Z * f, seed + i * 131);
                norm += amp; amp *= gain; f *= 2.03;
            }
            return sum / norm;
        }

        /// <summary>Sharp-crested noise for ridgelines, 0 in the valleys to 1 on the crests.</summary>
        public static double Ridged(Vec3d p, double wavelength, int octaves, double gain, int seed)
        {
            double f = 1.0 / wavelength, amp = 1, sum = 0, norm = 0, prev = 1;
            for (int i = 0; i < octaves; i++)
            {
                double n = 1.0 - Math.Abs(At(p.X * f, p.Y * f, p.Z * f, seed + i * 131));
                n *= n;
                sum += amp * n * prev;
                norm += amp; prev = n; amp *= gain; f *= 2.03;
            }
            return sum / norm;
        }

        /// <summary>A cheap, even pseudo-random number in 0..1 from four integers.</summary>
        public static double Random01(long a, long b, long c, long seed)
        {
            unchecked
            {
                ulong h = (ulong)a * 0x9E3779B97F4A7C15UL + (ulong)b * 0xC2B2AE3D27D4EB4FUL
                        + (ulong)c * 0x165667B19E3779F9UL + (ulong)seed * 0xD6E8FEB86659FD93UL;
                h ^= h >> 29; h *= 0xBF58476D1CE4E5B9UL; h ^= h >> 32; h *= 0x94D049BB133111EBUL; h ^= h >> 29;
                return (h >> 11) * (1.0 / 9007199254740992.0);
            }
        }
    }
}
