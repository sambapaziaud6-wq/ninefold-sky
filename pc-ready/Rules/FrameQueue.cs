using System;
using System.Diagnostics;

namespace Ninefold.Rules.Folk
{
    /// <summary>Work cut into small steps. Return true when there is more to do. Each step should stay well under a millisecond.</summary>
    public interface ISteps { bool Step(); }

    /// <summary>A ticket to cancel or re-aim a job. Stays harmless after the job is over.</summary>
    public readonly struct JobTicket
    {
        internal readonly int Slot, Stamp;
        internal JobTicket(int slot, int stamp) { Slot = slot; Stamp = stamp; }
    }

    /// <summary>
    /// Does big work a little each frame, nearest first (asked for by the bug-fix thread: a city is built in one frame of 0.5 to 2.1 s).
    /// Main thread only. After it has grown to its working size it makes no garbage. A job that throws is dropped and reported; the rest go on.
    /// </summary>
    public sealed class FrameQueue
    {
        struct Job { public ISteps Work; public double X, Z; public int Order, Stamp, Next; public byte Rank; public bool Live; }

        Job[] _jobs; int[] _heap; int _count, _free = -1, _used, _order;
        double _px, _pz;
        readonly Func<double> _ms;
        /// <summary>The slowest single step since the last <see cref="ResetWorst"/>, in ms: whoever it is should be cut finer.</summary>
        public double WorstStep { get; private set; }
        public ISteps WorstJob { get; private set; }
        public Action<ISteps, Exception> Failed;
        public int Count => _count;

        public FrameQueue(int room = 64, Func<double> clockMs = null)
        {
            _jobs = new Job[Math.Max(4, room)]; _heap = new int[_jobs.Length];
            if (clockMs == null) { double k = 1000.0 / Stopwatch.Frequency; clockMs = () => Stopwatch.GetTimestamp() * k; }
            _ms = clockMs;
        }

        /// <param name="rank">Lower goes first whatever the distance: 0 the ground and walls you can fall through, 1 houses, 2 dressing.</param>
        public JobTicket Add(ISteps work, double x, double z, byte rank = 1)
        {
            if (work == null) throw new ArgumentNullException(nameof(work));
            int s;
            if (_free >= 0) { s = _free; _free = _jobs[s].Next; }
            else { if (_used == _jobs.Length) { Array.Resize(ref _jobs, _used * 2); Array.Resize(ref _heap, _used * 2); } s = _used++; }
            int stamp = _jobs[s].Stamp + 1;
            _jobs[s] = new Job { Work = work, X = x, Z = z, Rank = rank, Live = true, Stamp = stamp, Order = _order++ };
            _heap[_count] = s; Up(_count++);
            return new JobTicket(s, stamp);
        }

        /// <summary>False when it was already done or cancelled.</summary>
        public bool Cancel(JobTicket t)
        {
            if (!IsLive(t)) return false;
            for (int i = 0; i < _count; i++) if (_heap[i] == t.Slot) { RemoveAt(i); return true; }
            return false;
        }
        public bool IsLive(JobTicket t) => t.Stamp > 0 && t.Slot < _used && _jobs[t.Slot].Live && _jobs[t.Slot].Stamp == t.Stamp;
        public void Clear() { while (_count > 0) RemoveAt(_count - 1); }

        /// <summary>Tell it where the player is. Cheap to call every frame: the order is only made again after 8 m of walking.</summary>
        public void Around(double x, double z)
        {
            double dx = x - _px, dz = z - _pz;
            if (dx * dx + dz * dz < 64) return;
            _px = x; _pz = z;
            for (int i = _count / 2 - 1; i >= 0; i--) Down(i);
        }

        /// <summary>Works until the time is used up. Always does at least one step, so that nothing can stay stuck.</summary>
        /// <returns>Steps done.</returns>
        public int Run(double budgetMs)
        {
            if (_count == 0) return 0;
            double start = _ms(), at = start; int steps = 0;
            // Stop early when the usual step would no longer fit.
            double mean = 0;
            while (_count > 0 && (steps == 0 || at - start + mean <= budgetMs))
            {
                int s = _heap[0]; int stamp = _jobs[s].Stamp; var work = _jobs[s].Work; bool more;
                try { more = work.Step(); }
                catch (Exception e) { more = false; Failed?.Invoke(work, e); }
                double now = _ms(), took = now - at; at = now; steps++;
                mean += (took - mean) / steps;
                if (took > WorstStep) { WorstStep = took; WorstJob = work; }
                // The step may itself have added or cancelled jobs.
                if (!more && _jobs[s].Live && _jobs[s].Stamp == stamp) Cancel(new JobTicket(s, stamp));
            }
            return steps;
        }
        /// <summary>Everything of this rank or lower, now. For a loading screen, or the ground under someone's feet.</summary>
        public void Finish(byte upToRank = 255)
        {
            while (_count > 0 && _jobs[_heap[0]].Rank <= upToRank) Run(0);
        }
        public void ResetWorst() { WorstStep = 0; WorstJob = null; }

        bool Before(int a, int b)
        {
            ref Job x = ref _jobs[a]; ref Job y = ref _jobs[b];
            if (x.Rank != y.Rank) return x.Rank < y.Rank;
            double dx = (x.X - _px) * (x.X - _px) + (x.Z - _pz) * (x.Z - _pz), dy = (y.X - _px) * (y.X - _px) + (y.Z - _pz) * (y.Z - _pz);
            return dx != dy ? dx < dy : x.Order < y.Order;
        }
        void Up(int i) { while (i > 0) { int p = (i - 1) / 2; if (!Before(_heap[i], _heap[p])) return; Swap(i, p); i = p; } }
        void Down(int i)
        {
            while (true)
            {
                int l = i * 2 + 1; if (l >= _count) return;
                int m = l + 1 < _count && Before(_heap[l + 1], _heap[l]) ? l + 1 : l;
                if (!Before(_heap[m], _heap[i])) return;
                Swap(i, m); i = m;
            }
        }
        void Swap(int a, int b) { int t = _heap[a]; _heap[a] = _heap[b]; _heap[b] = t; }
        void RemoveAt(int i)
        {
            int s = _heap[i];
            _heap[i] = _heap[--_count];
            if (i < _count) { Down(i); Up(i); }
            _jobs[s].Live = false; _jobs[s].Work = null; _jobs[s].Next = _free; _free = s;
        }
    }
}
