"""Turns spec 14 (places, laws and sects) into Rules/PlacesBook.cs, so that no name is typed twice.
Usage: python3 tools/make_places.py <14-places-laws-and-sects.md> Rules/PlacesBook.cs"""
import re, sys
t = open(sys.argv[1], encoding='utf-8').read()
def section(n): return re.search(rf'^## {n}\. .*?(?=^## |\Z)', t, re.S | re.M).group(0)
def rows(s): return [[c.strip().replace('’', "'") for c in l.strip().strip('|').split('|')] for l in s.splitlines() if l.startswith('|') and not re.match(r'^\|[\s\-|]+$', l)]
def q(s): return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'
danger = {'deadly': 5, 'very high': 4, 'high': 3, 'medium': 2, 'low': 1, 'safe': 0}
def dg(s):
    s = s.lower(); first = min(((s.find(k), -len(k), v) for k, v in danger.items() if k in s))
    return first[2]
def night(s):
    s = s.lower(); m = re.search(r'(low|medium|high) at night', s)
    return danger[m.group(1)] if m else dg(s)
def outsiders(s): return dg(s) if 'for demons' not in s.lower() else max(4, dg(s))
land = None; sets = []
names = {'Varendell': 'Varendell', 'Halvern Keep': 'Halvern', 'Pearlhaven': 'Tidemark', 'Threemasts': 'Tidemark', 'Gullrock': 'Tidemark', 'Lanternquay': 'Tidemark', 'Driftwood': 'Tidemark',
         'Sinkwater': 'Reedlands', 'Eelstand': 'Reedlands', 'Quiet Ferry': 'Reedlands', 'Silverbough': 'Silverleaf', 'Mossveil Hollow': 'Silverleaf', 'Lanternleaf': 'Silverleaf', 'Nightfern': 'Silverleaf',
         'Deepforge': 'Ironhold', 'Copperhall': 'Ironhold', 'Gatehold': 'Ironhold', 'Lastlamp': 'Ironhold', 'Goatstair': 'Ironhold', 'Accord': 'Accord',
         'Threeflags': 'ScarredMarch', "Nobody's Rest": 'ScarredMarch', 'Gravetend': 'ScarredMarch'}
for part in re.split(r'^### ', section(4), flags=re.M)[1:]:
    head = part.splitlines()[0]
    for r in rows(part)[1:]:
        if 'Ember' in head: l = 'EmberWastes'
        elif 'Ashmane' in head: l = 'Ashmane'
        elif head.startswith('Varendell'): l = 'Varendell'
        else: l = names.get(r[0], 'Halvern' if 'Halvern' in head else None)
        assert l, r
        sets.append((r[0], l, r[1], dg(r[3]), night(r[3]), outsiders(r[3]), r[2]))
wild = [(r[0], dg(r[2]), r[1]) for r in rows(section(5))[1:]]
sects = [(r[0], r[1], r[2], r[3], r[4].replace(' ', '')) for r in rows(section(6))[1:]]
o = ['// Made by tools/make_places.py from spec 14 (places, laws and sects). Change the spec, then make it again.', 'using System.Collections.Generic;', '', 'namespace Ninefold.Rules.Folk', '{',
 '    public enum Land { Varendell, Halvern, Tidemark, Reedlands, Silverleaf, Ironhold, Accord, Ashmane, ScarredMarch, EmberWastes, WildReaches, DragonIsle }',
 '    public enum TownSize { Hamlet, Village, Town, City, Capital }',
 '    public enum SectTier { Local, FirstClass, Great, Hidden }', '',
 '    /// <summary>Danger: 0 safe, 1 low, 2 medium, 3 high, 4 very high, 5 deadly. A description, never a lock.</summary>',
 '    public sealed class TownEntry', '    {', '        public string Name, About; public Land Land; public TownSize Size; public int Danger, DangerAtNight, DangerForStrangers;', '    }',
 '    public sealed class WildEntry { public string Name, About; public int Danger; }',
 '    public sealed class SectEntry { public string Name, Home, Teaches, Character; public SectTier Tier; }', '',
 '    /// <summary>The first continent\'s named places (spec 14).</summary>', '    public static class PlacesBook', '    {',
 '        public static readonly TownEntry[] Towns =', '        {']
for n, l, s, a, b, c, d in sets: o.append(f'            new TownEntry {{ Name = {q(n)}, Land = Land.{l}, Size = TownSize.{s}, Danger = {a}, DangerAtNight = {b}, DangerForStrangers = {c}, About = {q(d)} }},')
o += ['        };', '', '        public static readonly WildEntry[] Wilds =', '        {']
for n, a, d in wild: o.append(f'            new WildEntry {{ Name = {q(n)}, Danger = {a}, About = {q(d)} }},')
o += ['        };', '', '        public static readonly SectEntry[] Sects =', '        {']
for n, h, te, ch, ti in sects: o.append(f'            new SectEntry {{ Name = {q(n)}, Tier = SectTier.{ {"Firstclass": "FirstClass"}.get(ti, ti)}, Home = {q(h)}, Teaches = {q(te)}, Character = {q(ch)} }},')
o += ['        };', '',
 '        static Dictionary<string, TownEntry> _towns; static Dictionary<string, SectEntry> _sects;',
 '        /// <summary>Null when the game has a place the book does not name.</summary>',
 '        public static TownEntry Town(string name)', '        {', '            if (_towns == null) { var d = new Dictionary<string, TownEntry>(); foreach (var t in Towns) d[t.Name] = t; _towns = d; }',
 '            return name != null && _towns.TryGetValue(name, out var e) ? e : null;', '        }',
 '        public static SectEntry Sect(string name)', '        {', '            if (_sects == null) { var d = new Dictionary<string, SectEntry>(); foreach (var s in Sects) d[s.Name] = s; _sects = d; }',
 '            return name != null && _sects.TryGetValue(name, out var e) ? e : null;', '        }', '    }', '}', '']
open(sys.argv[2], 'w', encoding='utf-8').write('\n'.join(o)); print(len(sets), 'towns', len(wild), 'wild', len(sects), 'sects')
