// Calendar, sun, seasons, temperature and weather for Azure Cradle.
// One master clock: 24 real minutes = 24 game hours = 1 game day; 365 days a year with real month lengths.
// Everything downstream (daylight, season label, colours, temperature, weather) reads the day of the year,
// so offline time and time skips land in the right state without special cases.

export const MONTHS = [['January', 31], ['February', 28], ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31], ['September', 30], ['October', 31], ['November', 30], ['December', 31]];
export const START_DOY = 90; // a new life begins on 1 April, Year 1 (day-of-year 0 = 1 January)
export const LAT = 46 * Math.PI / 180; // the Azure Cradle sits at a temperate latitude

// absolute world day (L.day, 1-based) -> calendar
export function calendar(day) {
  const n = START_DOY + Math.max(0, day - 1), doy = n % 365, year = Math.floor(n / 365) + 1;
  let m = 0, d = doy; while (d >= MONTHS[m][1]) { d -= MONTHS[m][1]; m++; }
  return { doy, year, month: m, date: d + 1, monthName: MONTHS[m][0], season: seasonOf(doy) };
}
// hard season label: northern-hemisphere astronomical dates (20 Mar, 21 Jun, 22 Sep, 21 Dec)
export const SEASON_START = { spring: 78, summer: 171, autumn: 264, winter: 354 };
export function seasonOf(doy) { return doy >= 354 || doy < 78 ? 'winter' : doy < 171 ? 'spring' : doy < 264 ? 'summer' : 'autumn'; }
export const SEASON_NAME = { spring: 'Spring', summer: 'Summer', autumn: 'Autumn', winter: 'Winter' };

// the sun: declination from the day of the year, day length from latitude (≈15.6 h at midsummer, 8.4 h midwinter)
export function sunInfo(doy) {
  const decl = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (doy - 79) / 365);
  const c = Math.max(-1, Math.min(1, -Math.tan(LAT) * Math.tan(decl)));
  const dayLen = 24 / Math.PI * Math.acos(c), noon = 12.5; // solar noon a little after 12:00, as on real clocks
  return { decl, dayLen, rise: noon - dayLen / 2, set: noon + dayLen / 2, noonElev: Math.PI / 2 - LAT + decl };
}
// clock hour -> "solar hour" where sunrise is 6 and sunset 18, so one lighting curve serves every season
export function solarHour(hour, S) {
  if (hour >= S.rise && hour <= S.set) return 6 + (hour - S.rise) / (S.set - S.rise) * 12;
  const nightLen = 24 - (S.set - S.rise), h = hour < S.rise ? hour + 24 : hour;
  return (18 + (h - S.set) / nightLen * 12) % 24;
}

// smooth 0..1 ramps across the year (wrapping), used for leaf colour, bare branches, dry grass
const ramp = (doy, a, b) => { const d = (doy - a + 365) % 365, L = (b - a + 365) % 365; return d >= L ? 1 : d / L; };
export function seasonLook(doy) {
  // leaves turn from early September, fall from late October, are bare through winter, bud from late March and are full by May
  const turn = doy >= 250 ? ramp(doy, 250, 300) : doy < 85 ? 1 : 0; // new spring leaves come out green, never orange
  const bare = doy >= 290 || doy < 125 ? (doy >= 290 ? ramp(doy, 290, 330) : 1 - ramp(doy, 80, 125)) * .88 : 0;
  // grass greens in spring, dries a little in late summer, is straw-coloured in autumn and winter
  const dry = doy >= 200 && doy < 260 ? ramp(doy, 200, 240) * .3 : doy >= 260 || doy < 95 ? (doy >= 260 ? .3 + ramp(doy, 260, 320) * .35 : .65 - ramp(doy, 60, 95) * .65) : 0;
  return { turn, bare, dry, blossom: doy >= 85 && doy < 135 ? Math.sin((doy - 85) / 50 * Math.PI) : 0 };
}

// moon: 29.5-day cycle. 0 = new, .5 = full
export function moonPhase(day) { return ((day + 11) % 29.53) / 29.53; }
export function moonLight(day) { return .5 - .5 * Math.cos(moonPhase(day) * 2 * Math.PI); }
export function moonName(day) { const p = moonPhase(day); return p < .03 || p > .97 ? 'new moon' : p < .22 ? 'waxing crescent' : p < .28 ? 'first quarter' : p < .47 ? 'waxing gibbous' : p < .53 ? 'full moon' : p < .72 ? 'waning gibbous' : p < .78 ? 'last quarter' : 'waning crescent'; }

// temperature (°C): seasonal baseline lags the sun by about a month; the daily curve peaks mid-afternoon and bottoms out before dawn
export function baseTemp(doy) { return 11 + 12 * Math.sin(2 * Math.PI * (doy - 115) / 365); }
export function diurnal(hour) { // -1 at 05:00, +1 at 15:00, warming faster than it cools
  const h = (hour + 24) % 24; if (h >= 5 && h < 15) return -Math.cos((h - 5) / 10 * Math.PI); const k = h >= 15 ? h - 15 : h + 9; return Math.cos(k / 14 * Math.PI); }

// weather: each half-day either keeps the previous state (weather has memory) or rolls the season's table,
// blended with the neighbouring season's table over about a week either side of the boundary.
export const WEATHER = {
  clear: { name: 'Clear', cloud: 0, swing: 1 }, partly: { name: 'Partly cloudy', cloud: .3, swing: .85 }, overcast: { name: 'Overcast', cloud: .75, swing: .45 },
  fog: { name: 'Fog', cloud: .5, fog: 1, swing: .3 }, drizzle: { name: 'Drizzle', cloud: .7, rain: .25, swing: .4 }, rain: { name: 'Light rain', cloud: .8, rain: .5, swing: .35, dT: -2 },
  heavy: { name: 'Heavy rain', cloud: .95, rain: 1, swing: .25, dT: -3, wind: .9 }, storm: { name: 'Thunderstorm', cloud: 1, rain: 1, storm: 1, swing: .3, dT: -3, wind: 1.3 },
  snow: { name: 'Snow', cloud: .85, snow: .6, swing: .3, dT: -2 }, blizzard: { name: 'Blizzard', cloud: 1, snow: 1, swing: .2, dT: -6, wind: 1.4, fog: .6 },
  heatwave: { name: 'Heatwave', cloud: 0, swing: 1.2, dT: 7 }, coldsnap: { name: 'Cold snap', cloud: .1, swing: 1, dT: -8 }, windy: { name: 'Windy', cloud: .35, swing: .8, wind: 1.2 },
  ash: { name: 'Ash haze', cloud: .55, swing: 1, fog: .5, dT: 2 },
};
const TABLES = { // temperate forest (Varendell, Silverleaf, the plains)
  winter: { snow: 34, overcast: 26, clear: 16, fog: 10, coldsnap: 6, blizzard: 3, drizzle: 5 },
  spring: { rain: 30, partly: 27, clear: 18, fog: 8, drizzle: 8, storm: 5, windy: 4 },
  summer: { clear: 38, partly: 28, storm: 14, heavy: 9, heatwave: 6, windy: 5 },
  autumn: { overcast: 30, rain: 24, clear: 22, fog: 14, windy: 6, heavy: 4 },
};
const ORDER = ['winter', 'spring', 'summer', 'autumn'];
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
function roll(table, u) { let tot = 0; for (const k in table) tot += table[k]; let x = u * tot; for (const k in table) { x -= table[k]; if (x <= 0) return k; } return 'clear'; }
function tableFor(doy, u) { // blend: near a boundary, sometimes use the neighbouring season's table
  const s = seasonOf(doy), i = ORDER.indexOf(s), start = SEASON_START[s], next = ORDER[(i + 1) % 4], prev = ORDER[(i + 3) % 4];
  const since = (doy - start + 365) % 365, until = (SEASON_START[next] - doy + 365) % 365;
  if (until < 8 && u < (8 - until) / 16) return TABLES[next];
  if (since < 8 && u < (8 - since) / 16) return TABLES[prev];
  return TABLES[s];
}
// weather for half-day index h (= day*2 + (hour>=12)); deterministic, so offline time needs no simulation
export function weatherAt(h, depth = 0) {
  if (depth < 6 && hash(h, 7) < .5) return weatherAt(h - 1, depth + 1);
  const day = Math.floor(h / 2), doy = (START_DOY + Math.max(0, day - 1)) % 365;
  return roll(tableFor(doy, hash(h, 3)), hash(h, 11));
}
