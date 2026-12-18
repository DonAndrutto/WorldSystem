// Exercise the opening screen against the production HTML, media and live scene.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const url = process.env.WORLDSYSTEM_URL || 'http://127.0.0.1:4175/';
const browser = await chromium.launch({
  channel: process.env.WORLDSYSTEM_CHANNEL || 'chromium',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']
});

async function check({ phone = false, reduced = false, blockVideo = false, key }) {
  const page = await browser.newPage({
    serviceWorkers: 'block', isMobile: phone, hasTouch: phone,
    viewport: phone ? {width: 390, height: 844} : {width: 1366, height: 768},
    reducedMotion: reduced ? 'reduce' : 'no-preference'
  });
  page.setDefaultTimeout(90000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.addInitScript(polish => {
    localStorage.setItem('ws-music', '0');
    localStorage.setItem('ws-sound', '0');
    if (polish) localStorage.setItem('ws-language', 'pl');
  }, reduced);
  if (blockVideo) await page.route('**/assets/entry/*.mp4', route => route.abort());

  // A tap on a slow connection should be remembered until Meru is drawn.
  const gate = Promise.withResolvers();
  if (phone) await page.route('**/three.module.min.js', async route => {
    await gate.promise;
    await route.continue();
  });
  const screen = page.locator('#entry-screen');
  const button = page.locator('#entry-button');
  const orbit = page.locator('#entry-orbit');
  const poster = page.locator('#entry-poster');
  try {
    await page.goto(url, {waitUntil: 'commit'});
    await button.waitFor();
    assert.ok(await screen.evaluate(el => el.matches(':modal')));
    await poster.evaluate(img => img.decode());
    assert.ok(await poster.evaluate(img => img.naturalWidth > 0));
    assert.ok(await screen.evaluate(el => el.scrollWidth <= el.clientWidth + 1 &&
      el.scrollHeight <= el.clientHeight + 1), 'entry fits the viewport');
    const dissolves = await screen.evaluate(el => {
      const css = getComputedStyle(el);
      return css.transitionProperty.includes('opacity') && parseFloat(css.transitionDuration) > 0;
    });
    assert.equal(dissolves, !reduced, 'the dissolve follows the motion preference');
    if (phone) {
      assert.equal(await page.evaluate(() => !!window.WorldSystemReady), false);
      await button.tap();
      await page.waitForFunction(() => document.getElementById('entry-prompt')?.textContent.includes('Preparing'));
      assert.ok(await screen.isVisible(), 'early tap holds the screen until the scene is ready');
      gate.resolve();
    } else {
      await page.waitForFunction(() => window.WorldSystemReady);
      assert.equal((await page.locator('#entry-title').textContent()).trim(),
        reduced ? 'System Świata' : 'The World System');
      assert.match(await screen.locator('.entry-prompt').textContent(),
        reduced ? /Dotknij, aby wejść/i : /Tap to enter/i);
      if (reduced) {
        assert.equal(await orbit.getAttribute('src'), null, 'reduced motion uses just the still');
      } else {
        assert.ok(await orbit.evaluate(v => v.loop && v.muted && v.playsInline));
        if (blockVideo) {
          assert.ok(await poster.isVisible(), 'the still remains available when video fails');
          assert.equal(await orbit.evaluate(v => getComputedStyle(v).opacity), '0');
        } else if (await orbit.evaluate(v => !!v.canPlayType('video/mp4; codecs="avc1.64001f"'))) {
          await page.waitForFunction(() => document.getElementById('entry-orbit').currentTime > 0);
        }
      }
      await page.keyboard.press('m');
      assert.ok(await screen.isVisible(), 'a scene shortcut leaves the entry screen open');
      await page.keyboard.press(key);
    }
    await screen.waitFor({state: 'detached'});
    await page.waitForFunction(() => window.WorldSystemReady);
    assert.ok(await page.locator('.app-intro').isHidden(), 'no second introduction');
    assert.equal(await page.locator('[data-mode=explore]').getAttribute('aria-pressed'), 'true');
    assert.ok(await page.locator('three-d-stage').evaluate(stage =>
      stage._object.visible && stage._object.getObjectByName('meru_core')?.visible &&
      stage._renderer.info.render.calls > 0), 'the live world is drawn');
    await page.locator('[data-menu=mode] > summary').click();
    assert.ok(await page.locator('[data-mode=explore]').isVisible(), 'the menu receives input');
    assert.deepEqual(errors, []);
  } finally {
    gate.resolve();
    await page.close();
  }
}

try {
  await check({phone: true});
  await check({key: 'Enter'});
  await check({reduced: true, key: 'Space'});
  await check({blockVideo: true, key: 'Escape'});
  console.log('PASS opening orbit, early tap, keyboard, Polish still, video fallback and live Meru.');
} finally { await browser.close(); }
