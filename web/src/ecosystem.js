// The living web of the Azure Cradle: 72 species in 8 habitats, simulated once per game day.
// Built from real ecology, our own species and names:
//  - the 10% law: energy thins at each step up, so populations form a bottom-heavy pyramid (base head-counts below);
//  - a food web, not chains: every species lists what it eats, and overlapping diets let a predator switch prey;
//  - predator and prey cycle (Lotka-Volterra): hares boom, lynx follow a season later, hares crash, lynx starve;
//    the rates are set so one full cycle takes about three years of game time, like the real 10-year lynx-hare cycle scaled down;
//  - keystones: wolves keep deer from stripping the herbs, otters keep carp from eating the lakeweed,
//    glowmoths pollinate moonpetal, and rot-fungi return the dead to the soil;
//  - spirit veins raise what a habitat can grow, and spirit plants grow only where a vein runs;
//  - the Hollowroot Warren is a closed web: nothing walks in from outside, so what dies out there stays dead.
// Model: each species has an abundance x per habitat (1 = its natural level). Each day, in log form,
//   d ln x = b·(food − 1) − μ·(predators − 1) − c·(x − 1) + migration
// which is Lotka-Volterra written around the balance point, with a Holling type II limit on how fast a predator can eat.

export const LEVEL = ['Producer', 'Plant-eater', 'Small hunter', 'Large hunter', 'Apex', 'Decomposer'];
export const HABITATS = {
  meadow: { name: 'Varendell meadows', vein: .6 },
  forest: { name: 'Thornwood forests', vein: .9 },
  wetland: { name: 'Riverbanks and marshes', vein: .8 },
  steppe: { name: 'Ashmane Steppe', vein: .5 },
  mountain: { name: 'Ironhold crags', vein: .7 },
  wastes: { name: 'The Ember Wastes', vein: .3 },
  warren: { name: 'Hollowroot Warren (closed)', vein: .5, closed: true },
  realm: { name: 'Starveil Realm (closed)', vein: 1.6, closed: true } };
// [id, name, level, habitats, base head-count (per habitat), eats, extra]
// extra: spirit (needs a vein), order (spirit-beast order: a core worth refining), pollinator, keystone, demon, endemic
const S = (id, name, lv, hab, n, eats = [], x = {}) => Object.assign({ id, name, lv, hab, n, eats }, x);
export const SPECIES = [
  // producers (15)
  S('silkgrass', 'Silkgrass', 0, ['meadow', 'forest', 'steppe'], 90000),
  S('dewleaf', 'Dewleaf', 0, ['meadow', 'forest', 'wetland'], 40000),
  S('moonpetal', 'Moonpetal', 0, ['meadow', 'wetland'], 6000, [], { spirit: 1, pollinated: 'glowmoth' }),
  S('emberroot', 'Emberroot', 0, ['wastes', 'mountain'], 8000, [], { spirit: 1 }),
  S('silverfern', 'Silverfern', 0, ['forest', 'mountain'], 9000, [], { spirit: 1 }),
  S('browncap', 'Browncap mushroom', 0, ['forest'], 20000),
  S('bramble', 'Berry bramble', 0, ['forest', 'meadow'], 15000, [], { pollinated: 'amberbee' }),
  S('oakmast', 'Oak mast (acorns)', 0, ['forest'], 30000),
  S('reedbed', 'Reedbeds', 0, ['wetland'], 50000),
  S('lakeweed', 'Lakeweed', 0, ['wetland'], 60000),
  S('feathergrass', 'Feathergrass', 0, ['steppe'], 120000),
  S('cragmoss', 'Crag moss', 0, ['mountain'], 40000),
  S('cinderbloom', 'Cinderbloom', 0, ['wastes'], 15000),
  S('glowcap', 'Glowcap fungus', 0, ['warren'], 20000, [], { endemic: 1 }),
  S('starlotus', 'Star lotus', 0, ['realm'], 300, [], { spirit: 1 }),
  // plant-eaters (20)
  S('rabbit', 'Meadow rabbit', 1, ['meadow', 'forest'], 900, ['silkgrass', 'dewleaf', 'bramble']),
  S('deer', 'Red deer', 1, ['forest', 'meadow'], 160, ['silkgrass', 'dewleaf', 'bramble', 'oakmast', 'silverfern']),
  S('boar', 'Wild boar', 1, ['forest'], 90, ['oakmast', 'browncap', 'emberroot', 'bramble']),
  S('vole', 'Field vole', 1, ['meadow', 'steppe'], 4000, ['silkgrass', 'feathergrass']),
  S('chirrbug', 'Chirrbug swarm', 1, ['meadow', 'steppe', 'forest', 'wetland'], 20000, ['silkgrass', 'feathergrass', 'dewleaf']),
  S('glowmoth', 'Glowmoth', 1, ['meadow', 'wetland'], 6000, ['moonpetal', 'dewleaf'], { keystone: 'pollinates moonpetal: no moths, no moonpetal' }),
  S('amberbee', 'Amber bee', 1, ['meadow', 'forest'], 8000, ['bramble', 'dewleaf'], { keystone: 'pollinates the berry brambles' }),
  S('squirrel', 'Acorn squirrel', 1, ['forest'], 1200, ['oakmast', 'browncap']),
  S('reedduck', 'Reed duck', 1, ['wetland'], 500, ['lakeweed', 'reedbed']),
  S('pondsnail', 'Pond snail', 1, ['wetland'], 15000, ['lakeweed']),
  S('carp', 'Mud carp', 1, ['wetland'], 2500, ['lakeweed', 'reedbed']),
  S('gazelle', 'Steppe gazelle', 1, ['steppe'], 400, ['feathergrass']),
  S('bison', 'Steppe bison', 1, ['steppe'], 150, ['feathergrass', 'silkgrass']),
  S('marmot', 'Crag marmot', 1, ['mountain'], 700, ['cragmoss', 'silverfern']),
  S('ibex', 'Crag ibex', 1, ['mountain'], 200, ['cragmoss', 'silverfern', 'emberroot']),
  S('ashbeetle', 'Ash beetle', 1, ['wastes'], 9000, ['cinderbloom']),
  S('skink', 'Embertail skink', 1, ['wastes'], 1500, ['cinderbloom', 'emberroot']),
  S('cavebeetle', 'Cave beetle', 1, ['warren'], 6000, ['glowcap'], { endemic: 1 }),
  S('jaderabbit', 'Jade-eared hare', 1, ['meadow', 'realm'], 60, ['moonpetal', 'dewleaf', 'starlotus'], { order: 1 }),
  S('hornbuck', 'Silverhorn buck', 1, ['forest', 'mountain'], 25, ['silverfern', 'moonpetal'], { order: 2 }),
  // small hunters (18)
  S('spiritfox', 'Spirit fox', 2, ['forest', 'meadow'], 60, ['rabbit', 'vole', 'jaderabbit', 'bramble'], { order: 1 }),
  S('stoat', 'Stoat', 2, ['meadow', 'forest'], 300, ['vole', 'rabbit']),
  S('hedgehog', 'Hedgehog', 2, ['meadow', 'forest'], 500, ['chirrbug', 'pondsnail']),
  S('reedfrog', 'Reed frog', 2, ['wetland'], 5000, ['chirrbug', 'glowmoth']),
  S('thornwren', 'Thornwren', 2, ['forest', 'meadow'], 2000, ['chirrbug', 'amberbee']),
  S('duskbat', 'Dusk bat', 2, ['forest', 'wetland'], 3000, ['glowmoth', 'chirrbug']),
  S('trout', 'Streak trout', 2, ['wetland'], 800, ['pondsnail', 'chirrbug']),
  S('adder', 'Grass adder', 2, ['meadow', 'steppe'], 250, ['vole', 'reedfrog']),
  S('badger', 'Badger', 2, ['forest'], 120, ['browncap', 'chirrbug', 'rabbit', 'oakmast']),
  S('shrew', 'Bog shrew', 2, ['wetland', 'meadow'], 3000, ['chirrbug', 'pondsnail']),
  S('crow', 'Carrion crow', 2, ['meadow', 'forest', 'steppe'], 600, ['chirrbug', 'vole', 'bramble'], { scavenger: 1 }),
  S('kestrel', 'Steppe kestrel', 2, ['steppe', 'meadow'], 120, ['vole', 'chirrbug']),
  S('salamander', 'Blind salamander', 2, ['warren'], 900, ['cavebeetle'], { endemic: 1 }),
  S('scorpion', 'Ash scorpion', 2, ['wastes'], 1200, ['ashbeetle']),
  S('cavespider', 'Warren spider', 2, ['warren'], 1500, ['cavebeetle'], { endemic: 1 }),
  S('wildcat', 'Wildcat', 2, ['forest'], 60, ['vole', 'rabbit', 'squirrel']),
  S('jackal', 'Steppe jackal', 2, ['steppe'], 200, ['vole', 'gazelle', 'marmot'], { scavenger: 1 }),
  S('viper', 'Rock viper', 2, ['mountain'], 200, ['marmot', 'skink']),
  // large hunters (12)
  S('wolf', 'Grey wolf', 3, ['forest', 'meadow'], 24, ['deer', 'rabbit', 'boar', 'hornbuck'], { keystone: 'keeps the deer moving: without wolves the deer strip the herbs' }),
  S('lynx', 'Lynx', 3, ['forest', 'mountain'], 14, ['rabbit', 'squirrel', 'marmot', 'jaderabbit']),
  S('eagle', 'Crag eagle', 3, ['mountain', 'steppe'], 12, ['marmot', 'rabbit', 'ibex', 'vole', 'gazelle']),
  S('owl', 'Tawny owl', 3, ['forest', 'meadow'], 40, ['vole', 'shrew', 'thornwren']),
  S('heron', 'Marsh heron', 3, ['wetland'], 40, ['reedfrog', 'trout', 'carp']),
  S('otter', 'Reed otter', 3, ['wetland'], 20, ['carp', 'trout', 'reedfrog'], { keystone: 'eats the carp that would eat the lakeweed' }),
  S('pike', 'Great pike', 3, ['wetland'], 60, ['carp', 'trout', 'reedduck']),
  S('emberhound', 'Ember hound', 3, ['wastes'], 30, ['skink', 'scorpion', 'cultivators'], { demon: 1, order: 2 }),
  S('snowpard', 'Frost pard', 3, ['mountain'], 8, ['ibex', 'marmot']),
  S('steppelion', 'Steppe lion', 3, ['steppe'], 16, ['gazelle', 'bison']),
  S('falcon', 'Thunder falcon', 3, ['mountain', 'realm'], 6, ['jaderabbit', 'hornbuck', 'eagle'], { order: 3 }),
  S('bogserpent', 'Bog serpent', 3, ['wetland'], 10, ['reedduck', 'reedfrog', 'carp']),
  // apex (5)
  S('ironbear', 'Ironback bear', 4, ['forest', 'mountain'], 6, ['boar', 'deer', 'trout', 'bramble', 'oakmast', 'marmot', 'silverfern'], { order: 3 }),
  S('wyvern', 'Wild wyvern', 4, ['mountain', 'steppe'], 3, ['ibex', 'bison', 'snowpard'], { order: 4 }),
  S('cindermaw', 'Cinder Maw', 4, ['wastes'], 2, ['emberhound', 'cultivators'], { demon: 1, order: 4 }),
  S('matriarch', 'Hollow Matriarch', 4, ['warren'], 1, ['salamander', 'cavespider'], { endemic: 1, order: 3, boss: 1 }),
  S('miredrake', 'Mire drake', 4, ['wetland'], 3, ['pike', 'heron', 'otter', 'bogserpent'], { order: 3 }),
  // decomposers (2 groups)
  S('rotcap', 'Rot-fungi and soil beetles', 5, ['meadow', 'forest', 'wetland', 'steppe', 'mountain', 'warren'], 1e6, ['detritus']),
  S('carrionfly', 'Carrion flies and worms', 5, ['meadow', 'forest', 'wetland', 'steppe', 'wastes', 'mountain'], 1e6, ['detritus']) ];
export const SP = Object.fromEntries(SPECIES.map(s => [s.id, s]));
// eaten_by lists are derived from the eats lists, so the web stays consistent
for (const s of SPECIES) s.eatenBy = SPECIES.filter(p => p.eats.includes(s.id)).map(p => p.id);
// rates per game day, by level: growth on food (b), loss to predators (mu), crowding (c)
const B = [.03, .009, .0068, .0052, .0038, .02], MU = [.006, .0065, .005, .004, 0, 0], C = [.012, .0012, .0012, .0012, .0012, .02];
const SEASON = { spring: 1.3, summer: 1.12, autumn: .88, winter: .7 };

export function ecoNew() { const E = { day: 0, x: {}, hist: {}, news: [], hunt: {}, raids: 0 };
  for (const h in HABITATS) { E.x[h] = {}; E.hist[h] = {}; for (const s of SPECIES) if (s.hab.includes(h) && (!s.spirit || HABITATS[h].vein >= .5)) { E.x[h][s.id] = .85 + Math.random() * .3; E.hist[h][s.id] = []; } }
  return E; }
const sat = f => f * 2 / (f + 1);
// how well fed a hunter is right now (1 = normal; below .8 it is hungry and takes risks)
export function fed(E, h, id) { const X = E.x[h], s = SP[id]; if (!X || X[id] === undefined) return 1; let w = 0, f = 0; for (const p of s.eats) if (X[p] !== undefined) { w++; f += X[p]; } return w ? sat(f / w) : 1; } // Holling type II: food beyond plenty gives less and less
export function ecoDay(E, season) { const sf = SEASON[season] || 1;
  for (const h in E.x) { const X = E.x[h], H = HABITATS[h], dec = ((X.rotcap ?? 1) + (X.carrionfly ?? 1)) / 2;
    const nx = {};
    for (const id in X) { const s = SP[id], x = X[id]; let food = 1, pred = 1, g = 0;
      if (s.lv === 0) { food = sf * (.85 + .15 * Math.min(1.3, dec)) * (s.spirit ? Math.min(1.15, .55 + .5 * H.vein) : 1); if (s.pollinated) food *= .75 + .25 * Math.min(1.3, X[s.pollinated] ?? 0); }
      else if (s.lv === 5) { food = .7 + .3 * avgDeath(E, h); }
      else { let w = 0, f = 0; for (const p of s.eats) { if (p === 'cultivators') { w += .5; f += .5 * (E.cult || 1); continue; } if (X[p] === undefined) continue; w += 1; f += X[p]; } food = w ? sat(f / w) : .5;
        if (s.lv >= 1 && sf < .8 && s.lv < 4) food *= .97; } // winter hunger
      if (s.eatenBy.length) { let w = 0, f = 0; for (const p of s.eatenBy) if (X[p] !== undefined) { w += 1; f += X[p]; } pred = w ? f / w : 0; if (!w) pred = 1; }
      g = B[s.lv] * (food - 1) - MU[s.lv] * (pred - 1) - C[s.lv] * (x - 1);
      if (!H.closed) if (x < .6) g += .002 * (.6 / Math.max(x, .02) - 1); // wanderers drift in from neighbouring land
      nx[id] = H.closed && x < .02 ? 0 : Math.min(4, x * Math.exp(g)); }
    for (const id in nx) X[id] = nx[id]; }
  E.day++; if (E.day % 30 === 0) for (const h in E.x) for (const id in E.x[h]) { const a = E.hist[h][id] ||= []; a.push(+E.x[h][id].toFixed(3)); if (a.length > 24) a.shift(); } }
function avgDeath(E, h) { const X = E.x[h]; let s = 0, n = 0; for (const id in X) if (SP[id].lv >= 1 && SP[id].lv <= 4) { s += X[id]; n++; } return n ? s / n : 1; }
// a hunter (or the player) removes some animals: abundance falls by kills ÷ head-count
export function ecoKill(E, h, id, n = 1) { const X = E.x[h]; if (!X || X[id] === undefined) return; X[id] = Math.max(0, X[id] - n / SP[id].n); E.hunt[h] ||= {}; E.hunt[h][id] = (E.hunt[h][id] || 0) + n; }
export const heads = (E, h, id) => Math.round((E.x[h][id] || 0) * SP[id].n);
// trend over the last 30 days (from the monthly history), as −1..+1
export function trend(E, h, id) { const a = E.hist[h][id]; if (!a || !a.length) return 0; const p = a[a.length - 1]; return (E.x[h][id] - p) / Math.max(.05, p); }
