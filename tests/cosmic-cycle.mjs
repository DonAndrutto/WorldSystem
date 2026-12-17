// Pure chronology, independent of the rendering loop, WebGL and browser timers.
import assert from 'node:assert/strict';
import { PHASES, advance, endingOf, lifespanAt, momentAt, narrative, nextOf, previousOf } from '../cosmic-cycle.js';
import { ENDINGS, endingState } from '../world-ending.js';
import { eventStop } from '../cycle-panel.js';

const near = (actual, expected) =>
  assert.ok(Math.abs(actual - expected) < 1e-9, `Expected ${expected}, got ${actual}`);
function reading(k, cycle = 2) {
  const m = momentAt(k, cycle);
  const [title, text] = narrative(m, endingState(m.kind, m.progress), ENDINGS[m.kind].spared);
  assert.ok(title.trim() && text.trim(), `Missing narrative in cycle ${cycle} at ${k}`);
  return [title, text];
}

// III.102 ends the eighth group with wind. A new formation inherits the
// boundary of the previous ending, which can differ from its own ending.
const fires = Array(7).fill('fire');
const order = [...Array(7).fill([...fires, 'water']).flat(), ...fires, 'wind'];
for (const invalid of [0, 65, 1.5, NaN, '8']) assert.throws(() => endingOf(invalid), RangeError);
const phases = ['formation', 'duration', 'destruction', 'emptiness'];
assert.deepEqual(PHASES.map(([phase]) => phase), phases);
let cycle = 1;
for (const [i, kind] of order.entries()) {
  assert.equal(cycle, i + 1);
  assert.equal(endingOf(cycle), kind);
  assert.equal(previousOf(cycle), i || 64);
  const previous = order.at(i - 1);
  assert.equal(reading(1, cycle)[1].includes('Ābhāsvara'), previous === 'fire');
  for (let k = 0; k < 80; k++) {
    const m = momentAt(k, cycle);
    const quarter = Math.floor(k / 20);
    assert.equal(m.cycle, cycle);
    assert.equal(m.kind, kind);
    assert.equal(m.previous, previous);
    assert.equal(m.interval, k + 1);
    assert.equal(m.quarter, quarter);
    assert.equal(m.phase, phases[quarter]);
    assert.equal(m.t, (k % 20) / 20);
    assert.equal(m.catastrophe, k === 59);
    assert.equal(m.progress, k < 60 ? 0 : 1);
    assert.equal(m.lifespan?.interval ?? null, quarter === 1 ? k - 19 : null);
    const late = momentAt(k + .9999, cycle);
    assert.equal(late.interval, k + 1);
    assert.equal(late.catastrophe, k === 59);
    assert.ok(m.visual >= 0 && m.visual < late.visual && late.visual <= 1);
    reading(k, cycle);
  }
  cycle = nextOf(cycle);
}
assert.equal(cycle, 1);
assert.equal(momentAt(-5, 1).interval, 1);
assert.equal(momentAt(80, 1).interval, 80);
assert.equal(momentAt(81, 1).k, 80);
assert.equal(momentAt(80, 1).t, 1);

// III.91–93. The outer two intervals have one slope each. The other eighteen
// rise and fall in that same time. A null upper bound means immeasurable.
for (let i = 0; i < 20; i++) {
  for (const u of [0, .25, .5, .75]) {
    const life = momentAt(20 + i + u, 2).lifespan;
    assert.equal(life.interval, i + 1);
    const slope = [life.rising, life.from, life.to];
    if (i === 0) assert.deepEqual(slope, [false, null, 10]);
    else if (i === 19 || u < .5) assert.deepEqual(slope, [true, 10, 80000]);
    else assert.deepEqual(slope, [false, 80000, 10]);
    near(life.fraction, i === 0 || i === 19 ? u : (2 * u) % 1);
  }
}
assert.deepEqual(lifespanAt(1), { interval: 20, rising: true, from: 10, to: 80000, fraction: 1 });

// Only interval 1 builds the vessel. The next nineteen populate it.
const formation = [0, .2, .4, .6, .9, 1, 7, 12, 18].map(k => reading(k)[0]);
assert.equal(new Set(formation).size, 9);
assert.match(reading(.9999)[0], /Meru/);
assert.match(reading(1)[0], /inhabitant/);
assert.match(reading(19.99)[1], /hells/);
assert.match(reading(20)[1], /immeasurable/);
assert.match(reading(21)[1], /eighteen/);
assert.match(reading(39)[0], /last rise/);
assert.match(reading(40)[0], /hells/);
assert.match(reading(45)[0], /continents/);
assert.match(reading(58.9999)[0], /departure/);

for (const [n, boundary, firstSpared] of [
  [2, 'heaven_parittabha', 'second'],
  [8, 'heaven_parittashubha', 'third'],
  [64, 'heaven_anabhraka', 'fourth']
]) {
  const kind = endingOf(n);
  const { duration, spared } = ENDINGS[kind];
  assert.equal(ENDINGS[kind].boundary, boundary);
  assert.ok(spared.includes(firstSpared));
  for (const p of [0, .15, .25, .38, .5, .61, .74, .95]) {
    const state = endingState(kind, p);
    near(momentAt(59 + p, n).progress, p);
    assert.deepEqual(reading(59 + p, n), [state.title, state.copy]);
  }
  assert.equal(reading(59.99, n)[1], spared);
  assert.ok(reading(60, n)[1].includes(spared));
  assert.deepEqual(reading(80, n), reading(60, n));

  // The event controls should expose each short scene in either direction,
  // even though the ruler gives the physical catastrophe only 1/80 of its width.
  const stops = [0];
  while (stops.at(-1) < 80) {
    const k = stops.at(-1);
    const next = eventStop(k, kind, 1);
    assert.ok(next > k && next <= 80 && stops.length < 80);
    assert.equal(eventStop(next, kind, -1), k);
    stops.push(next);
  }
  assert.deepEqual(stops.filter(k => k < 20).map(k => reading(k, n)[0]), formation);
  const disasters = stops.filter(k => k >= 59 && k < 60).map(k => reading(k, n)[0]);
  assert.equal(new Set(disasters).size, kind === 'fire' ? 7 : 3);
  assert.equal(eventStop(0, kind, -1), 0);
  assert.equal(eventStop(80, kind, 1), 80);

  // Film time is intentionally unequal. Check every cut, then straddle it
  // in a single frame so its remainder must use the new time scale.
  const cuts = [[0, 0], [34000, 1], [60000, 20], [96000, 40],
    [115000, 59], [115000 + duration, 60], [129000 + duration, 80]];
  for (const [i, [ms, k]] of cuts.entries()) {
    assert.equal(advance(0, ms, duration), k);
    if (!i || k === 80) continue;
    const [before, a] = cuts[i - 1], [after, b] = cuts[i + 1];
    const start = k - 10 * (k - a) / (ms - before);
    near(advance(start, 35, duration), k + 25 * (b - k) / (after - ms));
  }
  near(advance(40, 19000 + duration / 2, duration), 59.5);
  assert.equal(advance(59, -100, duration), 59);
  assert.equal(advance(0, 999999, duration), 80);
}
console.log('PASS: 64 great kalpas × 80 intervals, lifespan changes, narrative, three boundaries and film timing.');
