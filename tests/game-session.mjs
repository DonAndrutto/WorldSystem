import assert from 'node:assert/strict';
import { createGame, throwDie, emptyTally } from '../rebirth-game.js';
import { makeSession, restoreSession, possibleThrows, squareThrowFacts, gameLogText } from '../game-session.js';
import { MOVES, FACES, TRAP_QUOTA, TRAP_QUOTA_NOTE64, BY_N } from '../rebirth-board.js';
import { PLAYER_SKINS, PLAYER_CULTURES } from '../game-players.js';
const options = { players: 4, names: ['One', 'Two', 'Three', 'Four'],
  skins: ['tibetan-female', 'indian-female', 'thai-male', 'western-male'], colours: [3, 2, 1, 0] };
for (const quotas of [TRAP_QUOTA, TRAP_QUOTA_NOTE64]) {
  const game = createGame({ ...options, quotas });
  const session = makeSession(game);
  for (let i = 0; i < 180 && !(game.over && game.stupa !== null); i++) {
    const face = 1 + (i * 7 + Math.floor(i / 6)) % 6;
    session.pending = face;
    const recovered = restoreSession(JSON.stringify(session));
    throwDie(game, face);
    assert.deepEqual(recovered.game, game, 'reload during animation completes exactly the sampled die');
    session.rolls.push(face); session.pending = null;
    assert.deepEqual(restoreSession(JSON.stringify(session)).game, game, 'completed rolls replay identically');
    assert.deepEqual(restoreSession(JSON.stringify(recovered.session)).game, game, 'reloading the recovery does not double count');
  }
}
for (let square = 1; square <= 104; square++) {
  const game = createGame(); game.players[0].pos = square;
  if (square === 1 || square === 48) game.players[0].trap = emptyTally();
  if (square === 104) { game.over = true; game.winner = 0; }
  const before = JSON.stringify(game), preview = possibleThrows(game);
  const live = Object.fromEntries(squareThrowFacts(square, game));
  const general = Object.fromEntries(squareThrowFacts(square));
  assert.equal(JSON.stringify(game), before, 'preview must not mutate game');
  for (let face = 1; face <= 6; face++) {
    const expected = throwDie(JSON.parse(before), face);
    assert.equal(preview[face - 1].kind, expected.kind);
    assert.equal(preview[face - 1].target, expected.to ?? expected.square ?? null);
    if (square === 1 || square === 48) {
      assert.equal(general[face], 'Throws required · ' + face);
      assert.equal(live[face], '0/' + face + ' · Count it · throw again');
    } else if (square === 104) {
      assert.equal(live[face], face <= 2 ? 'Place relics' : 'Victory stands');
      assert.equal(live[face], general[face]);
    } else {
      assert.equal(live[face], expected.to ? expected.to + '. ' + BY_N.get(expected.to).name : 'Stay here · pass');
      assert.equal(live[face], general[face]);
    }
  }
}
// Walk an actual route into a trap, collect every quota, and resume after each face.
function routeTo(target) {
  const queue = [[24, []]], seen = new Set([24]);
  for (const [at, route] of queue) {
    if (at === target) return route;
    for (let i = 0; i < 6; i++) {
      const next = MOVES[at]?.[FACES[i]];
      if (next && !seen.has(next)) { seen.add(next); queue.push([next, [...route, i + 1]]); }
    }
  }
  throw new Error('No route');
}
for (const square of [1, 48]) {
  const game = createGame({players: 1}), session = makeSession(game);
  const rolls = [...routeTo(square), ...FACES.flatMap((f, i) => Array(TRAP_QUOTA[f]).fill(i + 1))];
  for (const face of rolls) { throwDie(game, face); session.rolls.push(face); assert.deepEqual(restoreSession(JSON.stringify(session)).game, game); }
  assert.equal(game.players[0].trap, null);
  assert.equal(game.players[0].pos, square === 1 ? 9 : 52);
}
// A sheet can be opened before arriving, after every throw and on reload.
for (const square of [1, 48]) {
  const game = createGame({ players: 1, quotas: TRAP_QUOTA_NOTE64 });
  const session = makeSession(game);
  const events = [];
  function roll(face) {
    events.push(throwDie(game, face));
    session.rolls.push(face);
  }
  const info = lang => Object.fromEntries(squareThrowFacts(square, game, lang));
  const exit = square === 1 ? 9 : 52;
  assert.match(info().Trap, new RegExp('Note 64 .*square ' + exit + '$'));
  assert.equal(info()[3], 'Throws required · 6');
  assert.equal(info('pl')[6], 'Wymagana liczba rzutów · 4');
  routeTo(square).forEach(roll);
  roll(1);
  assert.match(info()['Current turn'], /20 left/);
  assert.match(info('pl')['Bieżąca tura'], /pozostało 20/);
  assert.match(info()[1], /^1\/1 · Already counted/);
  assert.match(info('pl')[1], /^1\/1 · Już zebrane/);
  roll(1); // duplicated, so the die passes and the same tally remains
  for (const f of [2,3,4,5,6]) {
    for (let i = 0; i < TRAP_QUOTA_NOTE64[FACES[f - 1]]; i++) {
      if (f === 6 && i === 3) assert.equal(info()[6], '3/4 · Leave for square ' + exit);
      roll(f);
    }
  }
  assert.equal(game.players[0].pos, exit);
  const replay = restoreSession(JSON.stringify(session));
  const history = (list, lang) => list.map(e => gameLogText(e, game.players[e.player].name, lang));
  for (const lang of ['en', 'pl']) assert.deepEqual(history(replay.events, lang), history(events, lang));
  const polish = history(replay.events, 'pl').join('\n');
  assert.match(polish, /Gracz 1 · zaliczono na polu .*pozostało 20/);
  assert.match(polish, /wynik już zebrany na polu/);
  assert.match(polish, /wyjście z pułapki/);
  assert.doesNotMatch(polish, /trap|pass|counted|Player|left/);
}
for (const face of [1, 6]) {
  const before = makeSession(createGame({ players: 1, names: ['Tara'] }));
  before.rolls = routeTo(104);
  before.pending = face;
  const { game, events, session } = restoreSession(JSON.stringify(before));
  assert.equal(possibleThrows(game).length, 0, 'there is only one stupa throw');
  assert.equal(squareThrowFacts(104, game).length, 1, 'a completed rite offers no further throws');
  const [victory, rite] = events.slice(-2);
  assert.match(gameLogText(victory, 'Tara', 'pl'), /→ 104 · zwycięstwo/);
  assert.match(gameLogText(rite, 'Tara', 'pl'), face === 1 ? /relikwie złożone/ : /bez złożenia relikwii/);
  assert.deepEqual(restoreSession(JSON.stringify(session)).events, events);
}
for (const bad of ['not json', '{}', '{"version":2}', JSON.stringify({...makeSession(createGame()), pending: 9}),
  JSON.stringify({...makeSession(createGame()), rolls:[0]}), JSON.stringify({...makeSession(createGame()), names:[]})]) {
  assert.equal(restoreSession(bad), null, 'invalid saves are rejected');
}
assert.equal(PLAYER_SKINS.length, 14);
assert.equal(createGame({skins:['missing'], colours:[99]}).players[0].skin, PLAYER_SKINS[0].id);
console.log('PASS: bilingual history, pending roll recovery, both quotas and exits, 624 entry and preview outcomes, invalid saves and appearance defaults.');

for (const culture of PLAYER_CULTURES) {
  assert.deepEqual(PLAYER_SKINS.filter(s => s.culture === culture).map(s => s.gender), ['male', 'female']);
}
const legacy = {version:1, names:['A', 'B'], skins:['ochre', 'teal'], colours:[0,1], note64:false, rolls:[1,2], pending:null};
const migrated = restoreSession(JSON.stringify(legacy));
assert.deepEqual(migrated.game.players.map(p => p.skin), ['bhutanese-male', 'tibetan-female']);
assert.deepEqual(migrated.session.rolls, [1,2], 'appearance migration preserves played dice');
assert.deepEqual(restoreSession(JSON.stringify(migrated.session)).game, migrated.game);
