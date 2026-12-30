using System;

namespace Ninefold.Rules.Folk
{
    public enum DoorSay { Go, Wait, NotAllowed }

    public struct DoorAnswer
    {
        public DoorSay Say;
        /// <summary>Place in the line on this side, 0 first. Lines stand beside the way, never in it.</summary>
        public int Place;
    }

    /// <summary>
    /// Whose turn it is at a door, a stair or a narrow bridge. One per opening, asked only by people within a few metres of it.
    /// Those coming out go first; the way changes after a few people when both sides wait; whoever stops in the opening loses it.
    /// No garbage after the first call: fixed arrays.
    /// </summary>
    public sealed class DoorTurn
    {
        public const float TooLong = 5f, Forget = 3f;
        const int Turns = 3;
        struct Entry { public int Id; public bool Out; public float Since, Seen; }

        readonly Entry[] _in, _line;
        readonly int _lanes;
        int _inCount, _lineCount, _sameWay;
        bool _wayOut = true;
        public readonly bool PeopleOnly;

        public DoorTurn(float width, bool peopleOnly = true, int longestLine = 16)
        {
            _lanes = Widths.Lanes(width); _in = new Entry[_lanes]; _line = new Entry[longestLine]; PeopleOnly = peopleOnly;
        }
        public int Inside => _inCount;
        public int Waiting => _lineCount;

        /// <summary>Ask again every half second or so until Go. Walk through, then call <see cref="Through"/>.</summary>
        public DoorAnswer Ask(int id, bool goingOut, float now, bool isPerson = true)
        {
            if (PeopleOnly && !isPerson) return new DoorAnswer { Say = DoorSay.NotAllowed };
            Clean(now);
            for (int i = 0; i < _inCount; i++) if (_in[i].Id == id) return new DoorAnswer { Say = DoorSay.Go };
            int at = -1;
            for (int i = 0; i < _lineCount; i++) if (_line[i].Id == id) { at = i; break; }
            if (at < 0)
            {
                if (_lineCount == _line.Length) return new DoorAnswer { Say = DoorSay.Wait, Place = _lineCount };
                at = _lineCount++; _line[at] = new Entry { Id = id, Out = goingOut, Since = now, Seen = now };
            }
            _line[at].Seen = now; _line[at].Out = goingOut;

            int place = 0; bool otherWaits = false;
            for (int i = 0; i < _lineCount; i++)
            {
                if (_line[i].Out != goingOut) otherWaits = true;
                else if (i < at) place++;
            }
            bool wide = _lanes >= 2;
            bool opposed = false; int mine = 0;
            for (int i = 0; i < _inCount; i++) if (_in[i].Out != goingOut) opposed = true; else mine++;

            bool may;
            if (wide) may = _inCount < _lanes && mine < Math.Max(1, _lanes - (otherWaits ? 1 : 0));      // a lane stays free for the other side
            else may = _inCount == 0 && !opposed && (!otherWaits || Turn() == goingOut);
            if (!may || place > 0) return new DoorAnswer { Say = DoorSay.Wait, Place = place };

            RemoveLine(at);
            _in[_inCount++] = new Entry { Id = id, Out = goingOut, Since = now, Seen = now };
            if (_wayOut == goingOut) _sameWay++; else { _wayOut = goingOut; _sameWay = 1; }
            return new DoorAnswer { Say = DoorSay.Go };
        }

        bool Turn() => _sameWay == 0 || _sameWay < Turns ? _wayOut : !_wayOut;

        public void Through(int id) { for (int i = 0; i < _inCount; i++) if (_in[i].Id == id) { _in[i] = _in[--_inCount]; return; } }
        public void GiveUp(int id) { Through(id); for (int i = 0; i < _lineCount; i++) if (_line[i].Id == id) { RemoveLine(i); return; } }

        void Clean(float now)
        {
            for (int i = _inCount - 1; i >= 0; i--) if (now - _in[i].Since > TooLong) _in[i] = _in[--_inCount];
            for (int i = _lineCount - 1; i >= 0; i--) if (now - _line[i].Seen > Forget) RemoveLine(i);
        }
        void RemoveLine(int at) { for (int i = at; i < _lineCount - 1; i++) _line[i] = _line[i + 1]; _lineCount--; }

        /// <summary>Where the n-th in line stands, in the door's own space: x to the side, z away from the opening. The way itself stays clear.</summary>
        public static void LineSpot(int place, float width, out float side, out float away) { side = width * 0.5f + 0.55f; away = 1f + 0.8f * place; }
    }
}
