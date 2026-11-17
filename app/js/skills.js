// Karta zawodnika jak w grach: 6 głównych pasków (skala 25–99). Paski ustawia admin / sędzia.
export const SKILL_SETS = {
  basketball: [{ key: 'g_main', items: ['inside', 'shooting', 'playmaking', 'defense', 'rebounding', 'athleticism'] }],
  football: [{ key: 'g_main', items: ['pace', 'shot', 'passing', 'dribbling', 'defending', 'physical'] }],
};

export const POSITIONS = {
  basketball: ['PG', 'SG', 'SF', 'PF', 'C'],
  football: ['GK', 'DEF', 'MID', 'FWD'],
};

export const skillGroups = (sport) => SKILL_SETS[sport] || SKILL_SETS.basketball;
export const skillKeys = (sport) => skillGroups(sport).flatMap((g) => g.items);

const avg = (a) => a.reduce((s, x) => s + x, 0) / a.length;

export function defaultSkills(sport) {
  return Object.fromEntries(skillKeys(sport).map((k) => [k, 60]));
}

// zatwierdzone skille zawodnika dla danego sportu
export const skillsOf = (p, sport) => (p && p.skills && p.skills[sport || p.sport]) || null;

// OVR jak w grach: średnia WAŻONA – każda pozycja ceni inne umiejętności.
// (rozgrywający: rozgrywanie i rzut; środkowy: gra pod koszem, zbiórki, obrona itd.)
export const OVR_WEIGHTS = {
  basketball: {
    PG: { playmaking: 26, shooting: 22, athleticism: 18, defense: 15, inside: 12, rebounding: 7 },
    SG: { shooting: 28, athleticism: 18, playmaking: 16, defense: 16, inside: 14, rebounding: 8 },
    SF: { shooting: 20, inside: 18, defense: 18, athleticism: 18, playmaking: 13, rebounding: 13 },
    PF: { inside: 22, rebounding: 22, defense: 20, athleticism: 16, shooting: 12, playmaking: 8 },
    C: { inside: 25, rebounding: 25, defense: 22, athleticism: 14, shooting: 7, playmaking: 7 },
  },
  football: {
    GK: { defending: 40, physical: 30, passing: 15, pace: 10, dribbling: 3, shot: 2 },
    DEF: { defending: 35, physical: 25, pace: 15, passing: 15, dribbling: 5, shot: 5 },
    MID: { passing: 30, dribbling: 20, pace: 15, defending: 15, shot: 10, physical: 10 },
    FWD: { shot: 30, pace: 22, dribbling: 20, physical: 13, passing: 10, defending: 5 },
  },
};

export function ovr(values, sport, position) {
  if (!values) return null;
  const keys = sport ? skillKeys(sport) : Object.keys(values);
  const w = (sport && OVR_WEIGHTS[sport] && OVR_WEIGHTS[sport][position]) || null;   // bez pozycji: wszystko równo
  let sum = 0, wsum = 0;
  for (const k of keys) {
    const v = Number(values[k]);
    if (isNaN(v)) continue;
    const ww = w ? (w[k] || 0) : 1;
    sum += v * ww; wsum += ww;
  }
  return wsum ? Math.round(sum / wsum) : null;
}

// rodzaj karty kolekcjonerskiej wg OVR
export function cardTier(o) {
  if (o == null) return 'base';
  if (o >= 90) return 'legend';
  if (o >= 80) return 'gold';
  if (o >= 70) return 'silver';
  return 'bronze';
}

export const playerOvr = (p, sport) => ovr(skillsOf(p, sport), sport || p?.sport, p?.position);

export function groupAvg(values, group) {
  if (!values) return null;
  return Math.round(avg(group.items.map((k) => Number(values[k]) || 0)));
}

export function tier(v) {
  if (v == null) return 't-none';
  if (v >= 90) return 't-elite';
  if (v >= 80) return 't-gold';
  if (v >= 70) return 't-green';
  if (v >= 60) return 't-yellow';
  return 't-low';
}

// RATING DRUŻYNY – TYMCZASOWY wzór (średni OVR zawodników w sporcie drużyny)
export function teamRating(members, sport) {
  const o = members.map((m) => playerOvr(m, sport)).filter((x) => x != null);
  if (!o.length) return null;
  return Math.round(avg(o));
}
