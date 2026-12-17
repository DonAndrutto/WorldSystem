// The ruler counts equal intermediate kalpas (AKBh III.90–93, 100–102).
// Film time expands intervals 1 and 60. Never infer chronology from seconds.
export const PHASES = [
  ['formation', 'Formation', 'ཆགས་པའི་བསྐལ་པ་'],
  ['duration', 'Duration', 'གནས་པའི་བསྐལ་པ་'],
  ['destruction', 'Destruction', 'འཇིག་པའི་བསྐལ་པ་'],
  ['emptiness', 'Emptiness', 'སྟོང་པའི་བསྐལ་པ་']
];
export const limit = x => Math.max(0, Math.min(1, x));
export function endingOf(n) {
  if (!Number.isInteger(n) || n < 1 || n > 64) throw new RangeError('Choose a great kalpa from 1 to 64');
  return n === 64 ? 'wind' : n % 8 === 0 ? 'water' : 'fire';
}
export const previousOf = n => n === 1 ? 64 : n - 1;
export const nextOf = n => n === 64 ? 1 : n + 1;

// A direction and the two endpoints given in the text, never a spurious
// year-by-year estimate. The first decline has no finite upper bound.
export function lifespanAt(t) {
  const x = limit(t) * 20;
  const i = Math.min(19, Math.floor(x));
  const rising = i === 19 || (i !== 0 && x - i < .5);
  const edge = i === 0 || i === 19;
  return { interval: i + 1, rising, from: i === 0 ? null : rising ? 10 : 80000,
    to: rising ? 80000 : 10, fraction: edge ? x - i : (x - i) * 2 - (rising ? 0 : 1) };
}
export function momentAt(position, cycle) {
  const k = Math.max(0, Math.min(80, Number(position) || 0));
  const quarter = Math.min(3, Math.floor(k / 20));
  const phase = PHASES[quarter][0];
  const t = (k - 20 * quarter) / 20;
  const visual = quarter === 0 ? (k < 1 ? k * .72 : .72 + .28 * (k - 1) / 19)
    : quarter === 2 ? (k < 59 ? .18 * (k - 40) / 19 : .18 + .82 * (k - 59)) : t;
  return { k, cycle, quarter, phase, t, visual: limit(visual), interval: Math.min(80, Math.floor(k) + 1),
    kind: endingOf(cycle), previous: endingOf(previousOf(cycle)),
    catastrophe: k >= 59 && k < 60, progress: limit(k - 59),
    lifespan: phase === 'duration' ? lifespanAt(t) : null };
}

// Piecewise linear segments, in milliseconds. Carry the remainder of a frame
// across a cut so a slow frame cannot skip the first sun or the last kalpa.
export function advance(position, elapsed, endingDuration) {
  let k = Math.max(0, position);
  for (const [start, end, ms] of [[0,1,34000], [1,20,26000], [20,40,36000],
    [40,59,19000], [59,60,endingDuration], [60,80,14000]]) {
    if (k >= end) continue;
    const per = ms / (end - start);
    const left = (end - k) * per;
    if (elapsed < left) return k + Math.max(0, elapsed) / per;
    elapsed -= left;
    k = end;
  }
  return 80;
}

export function narrative(m, ending, spared) {
  const {phase, k, visual: t} = m;
  if (phase === 'formation') {
    if (t < .10) return ['A faint wind stirs', 'The collective karma of beings sets air moving in space. The first celestial dwellings appear, still empty.'];
    if (t < .18) return ['A foundation of wind', 'The currents gather strength. A disc of wind takes shape below the palaces, firm enough to support a world.'];
    if (t < .36) return ['Rain falls on the wind', 'Clouds gather. Drop by drop, water collects upon the great disc of wind.'];
    if (t < .51) return ['Gold forms on the water', 'The wind churns the water. Its surface sets into gold, like the skin on cooling milk.'];
    if (t < .72) return ['Meru rises', 'Mount Meru and seven ranges rise from the golden ground. Beyond the ranges lie the salt ocean and four continents.'];
    if (t < .79) return ['The first inhabitant', m.previous === 'fire'
      ? 'A being dies in Ābhāsvara and takes birth in the empty palace of Brahmā. Others follow, filling the realms from above.'
      : 'The last realms to lose their inhabitants are the first to receive them again. Beings take birth in successively lower realms.'];
    if (t < .865) return ['Their own light', 'The first humans travel through the air and feed on joy. They shine by their own light.'];
    if (t < .94) return ['The taste of the earth', 'One tastes the essence of the earth, sweet as honey. The others follow. Their bodies grow heavy. As their radiance fades, the sun and moon appear.'];
    return ['The last realms fill', 'The world took one interval to form. Its inhabitants arrive over nineteen. The first birth in the hells marks the end of formation.'];
  }
  if (phase === 'duration') {
    if (k < 21) return ['A life grows shorter', 'In Jambudvīpa the length of a human life dwindles from an immeasurable span to ten years.'];
    if (k < 39) return ['Eighteen rises and falls', 'In each of the next eighteen intervals a human lifespan rises from ten years to 80,000, then falls back to ten.'];
    return ['One last rise', 'In the twentieth interval of duration, a human life lengthens once more, reaching 80,000 years.'];
  }
  if (phase === 'destruction') {
    if (k < 45) return ['The hells empty first', 'No one is born in these hells again. As the beings already there die, they take birth elsewhere.'];
    if (k < 52) return ['The continents fall silent', 'Animals, pretas and humans disappear from this world. The mountains and seas still stand.'];
    if (k < 59) return ['The last departure', 'The lower heavens empty. Nineteen intervals pass before the world itself begins to break apart in the sixtieth.'];
    if (!ending.empty) return [ending.title, ending.copy];
    return ['The last traces vanish', spared];
  }
  return ['The empty interval', spared + ' For twenty intervals there is only space where the lower world stood. Then the winds stir again.'];
}
