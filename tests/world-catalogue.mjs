import assert from 'node:assert/strict';
import { E, TREE, entryFor, entryFacts, HEAPS, VERSE } from '../world-catalogue.js';
import { MANSIONS } from '../lunar-mansions.js';

const ids = TREE.flatMap(([,rows]) => rows.filter(([id]) => id !== '—').map(([id]) => {
  const entry = entryFor(id);
  assert.ok(entry?.t, 'index target ' + id);
  return entry.id;
}));
assert.deepEqual(new Set(ids), new Set(Object.keys(E)), 'every entry is reachable without 3D');
assert.equal(new Set(ids).size, 354);
assert.equal(HEAPS.length, 37);
// The two wall heights have different witnesses. Both belong in the entry.
assert.match(E.sudarshana_city.f.find(([name]) => name === 'Walls')[1], /1½.*Kongtrul.*2½.*Chim/);
assert.match(E.golden_ground.b.join(' '), /four times the height of Meru/);
assert.deepEqual(VERSE.flatMap(v => v[3]), HEAPS.map(([n]) => n));
assert.equal(ids.filter(id => id.startsWith('wl_')).length, 92);
assert.equal(ids.filter(id => id.startsWith('rebirth_sq_')).length, 104);
for (const m of MANSIONS) {
  assert.ok(ids.includes(m.id));
  if (m.form.opening) assert.ok(E[m.id].b[0].includes(m.form.opening));
}
for (const id of ['rebirth_sq_1','rebirth_sq_48','rebirth_sq_104']) {
  assert.doesNotMatch(JSON.stringify(entryFacts(E[id])), /dead — stay and pass/);
}
console.log('PASS: all 354 entries are available without graphics, including all 37 offerings, 104 squares and 28 mansions.');
