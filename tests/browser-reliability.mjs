// Exercise the complete application, both with a working stage and with no GPU.
import assert from 'node:assert/strict';
import { enterWorld } from './fixtures/entry.mjs';
import { chromium } from 'playwright';
import { E } from '../world-catalogue.js';
import { MANSIONS } from '../lunar-mansions.js';

const url = process.env.WORLDSYSTEM_URL || 'http://127.0.0.1:4175/';
const browser = await chromium.launch({
  channel: process.env.WORLDSYSTEM_CHANNEL || 'chromium',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});
async function open(width) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, serviceWorkers: 'block' });
  page.setDefaultTimeout(90000);
  await page.addInitScript(() => {
    localStorage.setItem('ws-intro-seen','1');
    localStorage.setItem('ws-motion','0');
    localStorage.setItem('ws-music','0');
    localStorage.setItem('ws-hint','1');
  });
  const errors = [];
  page.on('pageerror', err => { errors.push(err.message); console.error(err); });
  return { page, errors };
}
try {
  for (const reason of ['library', 'context']) {
    const {page, errors} = await open(reason === 'context' ? 390 : 1280);
    if (reason === 'library') await page.route('**/three.module.min.js', route => route.abort());
    else await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function(kind, ...args) {
        return /webgl/i.test(kind) ? null : original.call(this, kind, ...args);
      };
    });
    await page.goto(url);
    await page.locator('.text-mode .index').waitFor();
    await enterWorld(page);
    assert.equal(await page.locator('.app-intro').isVisible(), false);
    const ids = await page.locator('.index .row').evaluateAll(rows => rows.map(row => row.dataset.id));
    assert.deepEqual(new Set(ids), new Set(Object.keys(E)));
    const input = page.locator('#world-search');
    const back = page.locator('.sheet [data-sheet=back]');
    const row = id => page.locator('.index .row[data-id="' + id + '"]').first();
    await input.fill('ri rab lhun po');
    await row('meru_core').click();
    assert.ok((await page.locator('.sheet .bodies').innerText()).length > 100);
    await page.locator('.sheet .rel button').first().click();
    assert.notEqual(await page.locator('.sheet h2').textContent(), E.meru_core.t);
    await back.click();
    assert.equal(await input.inputValue(), 'ri rab lhun po');
    await input.fill('');
    await row('about_mandala').click();
    await page.locator('.reader-verse summary').click();
    assert.equal(await page.locator('.reader-verse .vl').count(), 27);
    await back.click();
    await row('rebirth_sq_1').click();
    assert.match(await page.locator('.sheet dl').textContent(), /leave for square 9/);
    await page.locator('.sheet .more summary').click();
    assert.ok((await page.locator('.more-body').innerText()).length > 100);
    await page.locator('.app-language summary').click();
    await page.locator('.app-language [data-ui-lang=pl]').click();
    await page.waitForFunction(() => document.documentElement.lang === 'pl');
    assert.match(await page.locator('.sheet dl').textContent(), /Pułapka/);
    await back.click();
    await row('wl_yama').click();
    assert.equal(await page.locator('.sheet dl').getAttribute('data-locale-context'), 'wheel');
    await back.click();
    for (const m of MANSIONS.filter(m => m.form.opening)) {
      await input.fill(m.form.opening);
      await row(m.id).click();
      assert.equal(await page.locator('.sheet .lm-opening').textContent(), m.form.opening);
      assert.equal(await page.locator('.sheet .more').evaluate(el => el.open), false);
      await back.click();
    }
    await page.locator('[data-reader=lunar]').click();
    assert.equal(await page.locator('.lm-panel .lm-opening').count(), 4);
    await page.locator('[data-reader=calculator]').click();
    await page.locator('#jy-date').fill('2000-07-01');
    await page.locator('[data-jy=close]').click();
    assert.ok(await input.isVisible());
    assert.equal(await page.evaluate(() => localStorage.getItem('ws-game-session-v1')), null);
    assert.deepEqual(errors, []);
    console.log('PASS: full reader after failed ' + reason + ' initialization, including PL, lunar catalogue and game stories.');
    await page.close();
  }
  const {page, errors} = await open(1280);
  await page.goto(url);
  await page.waitForFunction(() => window.WorldSystemReady);
  await enterWorld(page);
  await page.keyboard.press('m');
  await page.locator('[data-p=play]').waitFor();
  // Start within a verse shared by multiple heaps. A verse-only resume loses the position.
  await page.evaluate(() => {
    const next = document.querySelector('[data-p=next]');
    for (let i=0; i<50 && document.querySelector('.off-player .count').textContent !== '7 / 37'; i++) next.click();
    document.querySelector('[data-p=play]').click();
    Object.defineProperty(document, 'hidden', { value:true, configurable:true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  const count = page.locator('.off-player .count');
  const play = page.locator('[data-p=play]');
  const tibetan = page.locator('.off-now .tib');
  const line = await tibetan.textContent();
  assert.equal(await play.getAttribute('aria-pressed'), 'false');
  await page.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event('visibilitychange')); });
  await page.waitForTimeout(1600);
  assert.equal(await count.textContent(), '7 / 37');
  await play.click();
  await page.waitForFunction(() => document.querySelector('.off-player .count').textContent === '8 / 37');
  await page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  assert.equal(await play.getAttribute('aria-pressed'), 'false');
  assert.equal(await tibetan.textContent(), line);
  assert.deepEqual(errors, []);
  console.log('PASS: recitation waits for explicit resume and preserves both the verse and the offering.');
} finally { await browser.close(); }
