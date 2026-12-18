// Run against the staged Pages app, including the actual Three.js scene.
import assert from 'node:assert/strict';
import { enterWorld } from './fixtures/entry.mjs';
import { chromium } from 'playwright';

const url = process.env.WORLDSYSTEM_URL || 'http://127.0.0.1:4175/';
const browser = await chromium.launch({
  channel: process.env.WORLDSYSTEM_CHANNEL || 'chromium',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});

// A realm is a Group. Its own visible flag can stay true while every mesh
// inside it fades away, so inspect the actual visible geometry.
function observeWorld() {
  const stage = document.querySelector('three-d-stage');
  const groups = stage._scene.children.filter(o => o.name === 'world_ending_presentation');
  const group = groups[0];
  const result = { presentations: groups.length, original: stage._object.visible };
  if (!group) return result;
  const visible = name => {
    const object = group.getObjectByName(name);
    if (!object) throw new Error('Missing scene object ' + name);
    for (let parent = object.parent; parent; parent = parent.parent) {
      if (!parent.visible) return false;
    }
    let drawn = false;
    object.traverseVisible(o => {
      if (o.isMesh && [o.material].flat().some(m => m.visible && m.opacity > .002 &&
          (m.uniforms?.uFade?.value ?? 1) > .002)) drawn = true;
    });
    return drawn;
  };
  result.supports = ['wind_mandala', 'water_mandala', 'golden_ground', 'meru_core'].map(visible);
  result.heavens = ['heaven_parittabha', 'heaven_parittashubha', 'heaven_anabhraka'].map(visible);
  result.effects = group.getObjectByName('cosmic_cycle_effects')?.children.length > 0;
  return result;
}

const survives = {
  fire: [true, true, true],
  water: [false, true, true],
  wind: [false, false, true]
};
async function checkScene(page, populated, boundary) {
  assert.deepEqual(await page.evaluate(observeWorld), {
    presentations: 1, original: false, effects: true,
    supports: Array(4).fill(populated), heavens: survives[boundary]
  });
}
async function checkLayout(panel) {
  const fits = await panel.evaluate(el => {
    const box = el.getBoundingClientRect();
    return box.top >= -1 && box.bottom <= innerHeight + 1 && box.left >= -1 &&
      box.right <= innerWidth + 1 && el.scrollWidth <= el.clientWidth + 1 &&
      document.documentElement.scrollWidth <= innerWidth + 1;
  });
  assert.ok(fits, 'the cycle panel fits the viewport without horizontal clipping');
}
async function check(width) {
  const phone = width === 390;
  const page = await browser.newPage({
    viewport: { width, height: phone ? 844 : 900 }, hasTouch: phone,
    reducedMotion: phone ? 'reduce' : 'no-preference', serviceWorkers: 'block'
  });
  page.setDefaultTimeout(90000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', msg => {
    if (msg.type() === 'error' && /THREE|WebGL|shader/i.test(msg.text())) errors.push(msg.text());
  });
  await page.addInitScript(() => {
    for (const [key, value] of Object.entries({
      'ws-index':'0', 'ws-intro-seen':'1', 'ws-hint':'1', 'ws-sound':'0', 'ws-music':'0'
    })) localStorage.setItem(key, value);
  });
  await page.goto(url);
  await page.waitForFunction(() => window.WorldSystemReady);
  await enterWorld(page);
  await page.locator('[data-menu=options] > summary').click();
  await page.locator('button[data-cosmic-open]').click();
  const panel = page.locator('.world-ending');
  const slider = panel.locator('.world-ending-controls input[type=range]');
  const play = panel.locator('[data-ending=play]');
  const cycles = panel.locator('select[data-cycle-number]');
  const paused = async () => assert.equal(await play.getAttribute('aria-pressed'), 'false');
  const jump = async (phase, value) => {
    await panel.locator('[data-phase-jump=' + phase + ']').click();
    assert.equal(await panel.getAttribute('data-phase'), phase);
    assert.equal(await slider.inputValue(), String(value));
    await paused();
  };
  await panel.waitFor();
  assert.equal(await slider.getAttribute('min'), '0');
  assert.equal(await slider.getAttribute('max'), '80000');
  assert.equal(await cycles.locator('option').count(), 64);
  assert.equal(await cycles.inputValue(), '2');
  await checkLayout(panel);

  if (phone) {
    await paused();
    assert.equal(await slider.inputValue(), '0');
    await checkScene(page, false, 'fire');
    // Scrub the first intermediate kalpa in both directions. The visual
    // effects must follow the new position even without a playback frame.
    for (const [value, effect] of [[0, 'wind'], [590, 'gold'], [370, 'rain'], [14000, 'lights']]) {
      if (value) await slider.fill(String(value));
      const active = await page.evaluate(id => {
        const scene = document.querySelector('three-d-stage')._scene;
        return scene.getObjectByName('cosmic_cycle_effects').getObjectByName('cycle_' + id).visible;
      }, effect);
      assert.ok(active, effect + ' is visible at ' + value);
    }
    await jump('duration', 20000);
    await checkScene(page, true, 'fire');
    assert.ok(await panel.locator('.cycle-life').isVisible());
    await slider.press('ArrowRight');
    assert.equal(await slider.inputValue(), '21000');
    await slider.press('ArrowLeft');
    assert.equal(await slider.inputValue(), '20000');
    await jump('destruction', 40000);
    assert.ok(await panel.locator('.cycle-life').isHidden());
    await slider.fill('59770');
    assert.equal(await panel.getAttribute('data-suns'), '7');
    await jump('emptiness', 60000);
    assert.equal(await panel.getAttribute('data-empty'), 'true');
    await checkScene(page, false, 'fire');
    await jump('formation', 0);

    // The opening inherits the previous catastrophe, not the one selected
    // for the end. In particular, cycle 1 follows cycle 64.
    for (const [n, kind, prior] of [[8,'water','fire'], [9,'fire','water'], [1,'fire','wind']]) {
      await cycles.selectOption(String(n));
      assert.equal(await panel.getAttribute('data-ending'), kind);
      assert.equal(await slider.inputValue(), '0');
      await checkScene(page, false, prior);
    }
    await slider.fill('31750');
    await cycles.selectOption('64');
    assert.equal(await panel.getAttribute('data-ending'), 'wind');
    const english = 'The Life and Death of a Universe';
    for (const [lang, title] of [['pl', 'Życie i śmierć wszechświata'], ['en', english]]) {
      await page.locator('.app-language > summary').click();
      await page.locator('.app-language [data-ui-lang=' + lang + ']').click();
      await page.waitForFunction(l => document.documentElement.lang === l, lang);
      assert.equal((await panel.locator('h2').textContent()).trim().replace(/\s+/g, ' '), title);
      assert.equal(await cycles.inputValue(), '64');
      assert.equal(await slider.inputValue(), '31750');
      assert.equal(await panel.getAttribute('data-phase'), 'duration');
      assert.match(await panel.locator('.world-ending-stage').textContent(),
        lang === 'pl' ? /Osiemnaście/ : /Eighteen/);
      await checkLayout(panel);
    }
    await slider.press('End');
    assert.equal(await slider.inputValue(), '80000');
    await checkScene(page, false, 'wind');
    await panel.locator('[data-next-cycle]').click();
    assert.equal(await cycles.inputValue(), '1');
    assert.equal(await slider.inputValue(), '0');
    await paused();
    await checkScene(page, false, 'wind');
    await panel.locator('[data-ending=water]').click();
    assert.equal(await slider.inputValue(), '59000');
    await slider.press('Shift+ArrowRight');
    assert.ok(Number(await slider.inputValue()) > 59000 && Number(await slider.inputValue()) < 60000,
      'detailed keyboard navigation steps within a catastrophe');
    await slider.fill('60000');
    await checkScene(page, false, 'water');
    await panel.locator('[data-ending=close]').click();
  } else {
    await page.waitForFunction(() => document.querySelector('.world-ending-controls input').valueAsNumber > 0);
    assert.equal(await play.getAttribute('aria-pressed'), 'true');
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { value:true, configurable:true });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await paused();
    const position = await slider.inputValue();
    await page.evaluate(() => {
      delete document.hidden;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    await paused();
    assert.equal(await slider.inputValue(), position, 'returning to a tab preserves the exact frame');
    await play.click();
    await page.waitForFunction(p => document.querySelector('.world-ending-controls input').valueAsNumber > p, Number(position));
    await jump('duration', 20000);
    await page.keyboard.press('Escape');
  }
  await panel.waitFor({ state:'hidden' });
  assert.deepEqual(await page.evaluate(observeWorld), { presentations:0, original:true });
  assert.deepEqual(errors, []);
  console.log('PASS cosmic cycle, ' + width + ' px: ' + (phone
    ? 'four phases, previous and current boundaries, reduced motion, seeking, language, wraparound.'
    : 'autoplay, tab hiding, manual resume, chapter pause and Escape.'));
  await page.close();
}

try {
  await check(390);
  await check(1280);
} finally { await browser.close(); }
