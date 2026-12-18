// Real saved throws, current tally, UI language changes and a full reload.
import assert from 'node:assert/strict';
import { enterWorld } from './fixtures/entry.mjs';
import { chromium } from 'playwright';
import { createGame } from '../rebirth-game.js';
import { TRAP_QUOTA_NOTE64 } from '../rebirth-board.js';
import { makeSession, SESSION_KEY } from '../game-session.js';
import { WALKTHROUGH_KEY } from '../game-walkthrough.js';

const browser = await chromium.launch({
  channel: process.env.WORLDSYSTEM_CHANNEL || 'chromium',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});
try {
  const game = createGame({ players: 1, names: ['<b>Tara</b>'], quotas: TRAP_QUOTA_NOTE64 });
  // 24 → 17 → 25 → 33, followed by enough dead faces to fill a log page.
  const seed = { ...makeSession(game), rolls: [2, 2, 2, ...Array(57).fill(3)] };
  const page = await browser.newPage({ serviceWorkers: 'block', reducedMotion: 'reduce' });
  page.setDefaultTimeout(60000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(settings => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    for (const [k, v] of Object.entries(settings)) localStorage.setItem(k, v);
  }, {
    [SESSION_KEY]: JSON.stringify(seed), [WALKTHROUGH_KEY]: 'dismissed',
    'ws-game-onboarded': '1', 'ws-game-view': 'board', 'ws-game-pace': 'instant',
    'ws-index': '0', 'ws-hint': '1', 'ws-sound': '0', 'ws-music': '0'
  });
  const log = () => page.locator('.feed li').allTextContents();
  const saved = () => page.evaluate(key => JSON.parse(localStorage.getItem(key)), SESSION_KEY);
  const roll = face => page.evaluate(value => {
    const random = Math.random;
    Math.random = () => (value - .5) / 6;
    try { document.querySelector('[data-game=throw]').click(); }
    finally { Math.random = random; }
  }, face);
  await page.goto(process.env.WORLDSYSTEM_URL || 'http://127.0.0.1:4175/');
  await page.waitForFunction(() => window.WorldSystemReady);
  await enterWorld(page);
  await page.locator('[data-menu=mode]>summary').click();
  await page.locator('[data-mode=game]').click();
  await roll(3); // no destination on 33
  await roll(6); // enter Vajra Hell
  await page.locator('[data-game=card-entry]').click();
  const facts = page.locator('.sheet dl');
  assert.match(await facts.textContent(), /Note 64 .*square 9/);
  assert.match(await facts.textContent(), /0\/6 · Count it/);
  await roll(1);
  assert.match(await facts.textContent(), /1\/1 · Already counted/);
  await roll(1);
  const english = await log();
  assert.match(english[0], /already counted at 1/);
  assert.match(english[1], /counted at 1 · 20 left/);
  assert.match(english[2], /33 → 1 · trapped/);
  assert.match(english[3], /no move at 33/);
  assert.equal(await page.locator('.feed li b').count(), 0);
  const state = await saved();
  await page.evaluate(() => window.WorldSystemLocale.setLanguage('pl'));
  await page.waitForFunction(() => document.querySelector('.feed li')?.textContent.includes('koniec tury'));
  const polish = await log();
  assert.match(polish[1], /<b>Tara<\/b> · zaliczono na polu 1 · pozostało 20/);
  assert.match(polish[3], /brak ruchu na polu 33/);
  assert.match(await facts.textContent(), /1\/1 · Już zebrane/);
  await page.reload();
  await page.waitForFunction(() => window.WorldSystemReady && document.querySelector('.feed li')?.textContent.includes('koniec tury'));
  await enterWorld(page);
  assert.deepEqual(await saved(), state, 'a page reload never advances a completed throw');
  assert.deepEqual(await log(), polish, 'the restored feed matches live throws in Polish');
  assert.equal(polish.length, 60);
  await page.locator('[data-log=earlier]').evaluate(button => button.click());
  const earlier = await log();
  assert.equal(earlier.length, 4, 'only one page is held at a time');
  assert.match(earlier.at(-1), /24 → 17$/);
  assert.match(await page.locator('[data-log=later]').textContent(), /Późniejsze rzuty/);
  await page.locator('[data-log=later]').evaluate(button => button.click());
  assert.deepEqual(await log(), polish, 'the latest 60 throws are still there');
  assert.deepEqual(await saved(), state, 'reading older throws does not change the game');
  assert.deepEqual(errors, []);
  console.log('PASS: live and restored game history, Note 64 counters and Polish localization.');
} finally { await browser.close(); }
