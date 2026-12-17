import { createGame, throwDie, emptyTally, outstanding } from './rebirth-game.js';
import { TRAP_QUOTA, TRAP_QUOTA_NOTE64, FACES, SPECIAL, BY_N } from './rebirth-board.js';
export const SESSION_KEY = 'ws-game-session-v1';
// Persist the starting choices and the dice, then replay the actual rules.
// A pending die is durable before animation starts, so reload cannot reroll it.
export function makeSession(game) {
  return { version: 1, names: game.players.map(p => p.name), skins: game.players.map(p => p.skin),
    colours: game.players.map(p => p.colour), note64: game.quotas.six === TRAP_QUOTA_NOTE64.six,
    rolls: [], pending: null };
}
export function restoreSession(raw) {
  try {
    const s = JSON.parse(raw);
    if (s?.version !== 1 || !Array.isArray(s.names) || s.names.length < 1 || s.names.length > 4
      || !s.names.every(n => typeof n === 'string' && n.length <= 24)
      || !Array.isArray(s.rolls) || s.rolls.length > 100000
      || !s.rolls.every(validFace) || !(s.pending === null || validFace(s.pending))) return null;
    const game = createGame({ players: s.names.length, names: s.names, skins: s.skins, colours: s.colours,
      quotas: s.note64 ? TRAP_QUOTA_NOTE64 : TRAP_QUOTA });
    const rolls = s.pending === null ? s.rolls : [...s.rolls, s.pending];
    const events = [];
    for (const face of rolls) {
      if (game.over && game.stupa !== null) return null;
      events.push(throwDie(game, face));
    }
    return { game, session: { ...makeSession(game), rolls, pending: null }, events,
      recovered: s.pending !== null };
  } catch { return null; }
}
const validFace = f => Number.isInteger(f) && f >= 1 && f <= 6;
export function possibleThrows(game, lang = 'en') {
  const pl = lang === 'pl';
  if (game.over && game.stupa !== null) return [];
  return FACES.map((face, i) => {
    const copy = { ...game, players: game.players.map(p => ({ ...p, history: [], trap: p.trap ? { ...p.trap } : null })) };
    const event = throwDie(copy, i + 1);
    let label = '';
    switch (event.kind) {
      case 'stupa':
        label = event.placed ? (pl ? 'Złóż relikwie' : 'Place relics')
          : (pl ? 'Zwycięstwo pozostaje' : 'Victory stands');
        break;
      case 'trap-progress': label = pl ? 'Zalicz wynik · rzuć ponownie' : 'Count it · throw again'; break;
      case 'trap-blocked': label = pl ? 'Już zebrane · oddaj kostkę' : 'Already counted · pass'; break;
      case 'dead': label = pl ? 'Zostań tutaj · oddaj kostkę' : 'Stay here · pass'; break;
      case 'trap-complete': label = (pl ? 'Wyjście na pole ' : 'Leave for square ') + event.to; break;
    }
    return { ...event, target: event.to ?? event.square ?? null, label };
  });
}

// Inspecting another square starts from a fresh tally under the same rules.
// Only the player holding the die can supply a live tally for this entry.
export function squareThrowFacts(n, game = null, lang = 'en') {
  const pl = lang === 'pl';
  const special = SPECIAL[n];
  const live = game?.players[game.turn].pos === n;
  const preview = live ? game : createGame({ players: 1, quotas: game?.quotas });
  if (!live) {
    preview.players[0].pos = n;
    if (special?.kind === 'tally') preview.players[0].trap = emptyTally();
    if (special?.kind === 'terminal') { preview.over = true; preview.winner = 0; }
  }
  const rows = [];
  const tally = preview.players[preview.turn].trap;
  if (tally) {
    const note = preview.quotas.six === TRAP_QUOTA_NOTE64.six ? (pl ? 'Przypis 64 · ' : 'Note 64 · ') : '';
    rows.push([pl ? 'Pułapka' : 'Trap', note + (pl ? 'Po zebraniu wszystkich wyników przejdź na pole ' :
      'Collect all required throws to leave for square ') + special.exit_to]);
    if (live) {
      const left = outstanding(tally, preview.quotas);
      rows.push([pl ? 'Bieżąca tura' : 'Current turn', pl ? 'Zebrane / wymagane · pozostało ' + left
        : 'Counted / required · ' + left + ' left']);
    }
  }
  if (preview.over && preview.stupa !== null) {
    return [[pl ? 'Rzut stupy' : 'Stupa throw', preview.stupa
      ? (pl ? 'Relikwie złożone. Gra zakończona.' : 'Relics placed. Game over.')
      : (pl ? 'Bez złożenia relikwii. Gra zakończona.' : 'No relics placed. Game over.')]];
  }
  for (const [i, option] of possibleThrows(preview, lang).entries()) {
    let result = option.label || (option.target + '. ' + BY_N.get(option.target).name);
    if (tally) {
      const required = preview.quotas[option.face];
      result = live ? tally[option.face] + '/' + required + ' · ' + result
        : (pl ? 'Wymagana liczba rzutów · ' : 'Throws required · ') + required;
    }
    rows.push([String(i + 1), result]);
  }
  return rows;
}

// Both the live log and replay render the same engine event in the current
// language. Keep names as plain text, never as markup or translation keys.
export function gameLogText(event, name, lang = 'en') {
  const pl = lang === 'pl';
  const who = pl && name === 'Player ' + (event.player + 1) ? 'Gracz ' + (event.player + 1) : name;
  const route = event.from + ' → ' + event.to;
  let action;
  switch (event.kind) {
    case 'move': action = route; break;
    case 'trapped': action = route + (pl ? ' · pułapka' : ' · trapped'); break;
    case 'dead': action = (pl ? 'brak ruchu na polu ' : 'no move at ') + event.square; break;
    case 'trap-progress':
      action = (pl ? 'zaliczono na polu ' : 'counted at ') + event.square
        + (pl ? ' · pozostało ' + event.left : ' · ' + event.left + ' left');
      break;
    case 'trap-blocked':
      action = (pl ? 'wynik już zebrany na polu ' : 'already counted at ') + event.square
        + (pl ? ' · koniec tury' : ' · pass');
      break;
    case 'trap-complete': action = route + (pl ? ' · wyjście z pułapki' : ' · out of the trap'); break;
    case 'victory': action = route + (pl ? ' · zwycięstwo' : ' · victory'); break;
    case 'stupa':
      action = event.placed ? (pl ? 'rzut stupy · relikwie złożone' : 'stupa throw · relics placed')
        : (pl ? 'rzut stupy · bez złożenia relikwii' : 'stupa throw · no relics placed');
      break;
  }
  return who + ' · ' + action;
}
