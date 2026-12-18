/* ── the world, kept ───────────────────────────────────────────────────────
   The page is a drawing with no server behind it: one HTML file, a handful of
   modules, three.js vendored beside them, two typefaces and the painted
   sheets. All of it fits in a cache, so this worker takes the whole thing on
   the first visit and afterwards the network is only ever asked whether there
   is a newer world — never for the one already on the shelf.

   Versioning. Everything below the marker is written by
   `node scripts/build-sw.cjs`: VERSION is a digest of this file's own logic
   together with the contents of every file in SHELL, so it moves when, and
   only when, something the installed app holds has actually changed. The cache
   is named after it, which makes each version a separate shelf: the running
   app keeps reading the old one until the new one is complete, and a half
   finished download can never be mistaken for a world.

   Updating. A new worker installs its shelf in the background and then waits.
   It does not push itself in front of a page that is already running, because
   that page is holding modules and textures from the old version in memory and
   would end up half in each. The page is told instead, and offers a reload;
   taking it sends SKIP_WAITING back here. Declining costs nothing — the next
   launch from a cold start gets the new version anyway, which for a
   home-screen app is usually the same evening.

   Sweeping. Activation deletes every world-system cache that is not the
   current shelf or the runtime one, so old versions do not accumulate. */

/* ── written by scripts/build-sw.cjs — do not edit below ─────────────── */
const VERSION = 'a43d8d4915ca4536';
const SHELL = [
  "app-chrome.css",
  "app-chrome.js",
  "apple-touch-icon.png",
  "assets/entry/meru.mp4",
  "assets/entry/meru.webp",
  "assets/fonts/eb-garamond-400-italic-latin-ext.woff2",
  "assets/fonts/eb-garamond-400-italic-latin.woff2",
  "assets/fonts/eb-garamond-400-normal-latin-ext.woff2",
  "assets/fonts/eb-garamond-400-normal-latin.woff2",
  "assets/fonts/fonts.css",
  "assets/fonts/ibm-plex-mono-400-normal-latin-ext.woff2",
  "assets/fonts/ibm-plex-mono-400-normal-latin.woff2",
  "assets/fonts/ibm-plex-mono-500-normal-latin-ext.woff2",
  "assets/fonts/ibm-plex-mono-500-normal-latin.woff2",
  "assets/mansions/lm_bra_nye.webp",
  "assets/mansions/lm_byi_bzhin.webp",
  "assets/mansions/lm_chu_smad.webp",
  "assets/mansions/lm_chu_stod.webp",
  "assets/mansions/lm_dbo.webp",
  "assets/mansions/lm_gre.webp",
  "assets/mansions/lm_gro_bzhin.webp",
  "assets/mansions/lm_khrums_smad.webp",
  "assets/mansions/lm_khrums_stod.webp",
  "assets/mansions/lm_lag.webp",
  "assets/mansions/lm_lha_mtshams.webp",
  "assets/mansions/lm_mchu.webp",
  "assets/mansions/lm_me_bzhi.webp",
  "assets/mansions/lm_mgo.webp",
  "assets/mansions/lm_mon_dre.webp",
  "assets/mansions/lm_mon_gru.webp",
  "assets/mansions/lm_nabs_so.webp",
  "assets/mansions/lm_nag_pa.webp",
  "assets/mansions/lm_nam_gru.webp",
  "assets/mansions/lm_rgyal.webp",
  "assets/mansions/lm_sa_ga.webp",
  "assets/mansions/lm_sa_ri.webp",
  "assets/mansions/lm_skag.webp",
  "assets/mansions/lm_smin_drug.webp",
  "assets/mansions/lm_snar_ma.webp",
  "assets/mansions/lm_snon.webp",
  "assets/mansions/lm_snubs.webp",
  "assets/mansions/lm_tha_skar.webp",
  "assets/modes/astrology.webp",
  "assets/modes/explore.webp",
  "assets/modes/game.webp",
  "assets/modes/mandala.webp",
  "assets/modes/wheel.webp",
  "assets/modes/worlds.webp",
  "assets/offerings/goddess-atlas.webp",
  "assets/offerings/royal-atlas.webp",
  "assets/offerings/treasure-atlas.webp",
  "assets/rebirth/liberation.webp",
  "assets/rebirth/monastics.webp",
  "assets/rebirth/squares-1.webp",
  "assets/rebirth/squares-2.webp",
  "assets/rebirth/squares-3.webp",
  "assets/rebirth/squares-4.webp",
  "assets/rebirth/travelers.webp",
  "assets/wheel/beyond.webp",
  "assets/wheel/body.webp",
  "assets/wheel/foot-l.webp",
  "assets/wheel/foot-r.webp",
  "assets/wheel/frame.webp",
  "assets/wheel/hand-l.webp",
  "assets/wheel/hand-r.webp",
  "assets/wheel/head.webp",
  "assets/wheel/wall.webp",
  "assets/wheel/wheel-hub-karma.webp",
  "assets/wheel/wheel-humans.webp",
  "assets/wheel/wheel-pretas-cold-hells.webp",
  "assets/wheel/wheel-yama-gods.webp",
  "assets/wheel/wheel.webp",
  "continent-models.js",
  "cosmic-cycle.js",
  "cycle-effects.js",
  "cycle-panel.js",
  "cycle-pl.js",
  "docs/NAKSHATRA-ENGINE.md",
  "ending-sound.js",
  "entry-screen.css",
  "entry-screen.js",
  "favicon-32.png",
  "favicon.ico",
  "game-camera.js",
  "game-display.js",
  "game-players.js",
  "game-session.js",
  "game-soundtrack.js",
  "game-ui.css",
  "game-walkthrough.js",
  "human-figure.js",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "index.html",
  "interpretation-data.js",
  "interpretation-ui.js",
  "interpretation.css",
  "jyotisha-engine.js",
  "jyotisha-interpret.js",
  "jyotisha-panel.js",
  "jyotisha.js",
  "locales/pl-texts.js",
  "locales/pl.js",
  "lunar-mansions.js",
  "lunar-panels.js",
  "mandala-offerings.js",
  "mandala-tour.js",
  "manifest.webmanifest",
  "mansion-layer.js",
  "mansion-search.js",
  "mansion-ui.js",
  "mode-scores.js",
  "mode-soundtrack.js",
  "nirvana-finale.js",
  "palace-architecture.js",
  "panel-layout.js",
  "places-data.js",
  "player-moods.js",
  "presentation-locales.js",
  "presentation-tours.css",
  "presentation-tours.js",
  "reader.css",
  "reader.js",
  "realm-atmospheres.js",
  "rebirth-board.js",
  "rebirth-game.js",
  "rebirth-icons.js",
  "rebirth-notes.js",
  "rebirth-sound.js",
  "sculpture-anatomy-data.js",
  "sculpture-robe-data.js",
  "search-text.js",
  "seated-sculpture.js",
  "sky-clouds.js",
  "square-models.js",
  "summit-detail.js",
  "synth.js",
  "thousand-worlds.js",
  "three-d-stage.js",
  "ui-sound.js",
  "vendor/astronomy-engine@2.1.19/astronomy.js",
  "vendor/three@0.184.0/build/three.core.min.js",
  "vendor/three@0.184.0/build/three.module.min.js",
  "vendor/three@0.184.0/examples/jsm/controls/OrbitControls.js",
  "viewport-gestures.js",
  "wheel-art.js",
  "wheel-mode.js",
  "wheel-notes.js",
  "wheel-parts.js",
  "wheel-relief.js",
  "wheel-view.js",
  "white-beryl-rules.js",
  "world-catalogue.js",
  "world-ending.js",
  "world-experience.css",
  "world-surfaces.js"
];
/* ── end of the written part ─────────────────────────────────────────── */

const CACHE = 'world-system-' + VERSION;
const RUNTIME = 'world-system-runtime';
const RUNTIME_MAX = 64;
const INDEX = 'index.html';

// Six at a time: enough to fill a connection, few enough that a phone on a
// thin signal is not asked to hold forty sockets open at once.
async function precache(cache, urls, { width = 6, mode = 'reload' } = {}) {
  const queue = urls.slice();
  const take = async () => {
    for (let url = queue.shift(); url !== undefined; url = queue.shift()) {
      const response = await fetch(url, { cache: mode, credentials: 'same-origin' });
      if (!response.ok) throw new Error(url + ' — ' + response.status + ' ' + response.statusText);
      await cache.put(url, response);
    }
  };
  await Promise.all(Array.from({ length: Math.min(width, urls.length) }, take));
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    // On a first-ever install, reuse the browser HTTP cache for files just
    // fetched to boot the page; on upgrades, force `reload` so nothing stale slips in.
    const existing = (await caches.keys()).some(name => name.startsWith('world-system-') && name !== RUNTIME);
    const cache = await caches.open(CACHE);
    try {
      await precache(cache, SHELL, { mode: existing ? 'reload' : 'default' });
    } catch (err) {
      await caches.delete(CACHE);
      throw err;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('world-system-') && name !== CACHE && name !== RUNTIME) {
        await caches.delete(name);
      }
    }
    // The first install has no controller; claiming means this very visit is
    // already covered, so going offline and reloading works straight away.
    await self.clients.claim();
  })());
});

// Root navigations are answered from the cached index.html; navigations to
// other same-origin documents (such as docs/NAKSHATRA-ENGINE.md) serve that
// document rather than hijacking it with index.html.
async function page(request) {
  const cache = await caches.open(CACHE);
  const url = new URL(request.url);
  const scopePath = new URL('./', self.registration.scope).pathname;
  const isRoot = url.pathname === scopePath || url.pathname === scopePath + INDEX;
  const held = await cache.match(isRoot ? INDEX : request, { ignoreSearch: true });
  if (held) return held;
  try {
    return await fetch(request);
  } catch (err) {
    return new Response(
      '<!DOCTYPE html><meta charset="utf-8"><title>The World System</title>'
      + '<body style="font:16px/1.6 Georgia,serif;margin:12vh auto;max-width:34em;padding:0 1.5em">'
      + '<p>The world has not been put by yet. Open this page once with a network,'
      + ' and it will be here without one.</p>',
      { status: 503, headers: { 'content-type': 'text/html; charset=utf-8' } }
    );
  }
}

// Everything in SHELL is immutable for this version, so it is read straight
// off the shelf. `ignoreSearch` is what lets the page keep asking for
// `icon-192.png?v=2` and the like and still be answered.
// Media players may request just the next bytes, including when a track loops.
// The shelf holds the complete file; return the requested slice while offline.
async function ranged(response, request) {
  const range = request.headers.get('range');
  if (!range) return response;
  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return response;
  const data = await response.arrayBuffer(), size = data.byteLength;
  const start = match[1] ? Number(match[1]) : Math.max(0,size-Number(match[2]));
  const end = match[1] && match[2] ? Math.min(size-1,Number(match[2])) : size-1;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start>=size || end<start) {
    return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  }
  const headers = new Headers(response.headers);
  headers.set('Content-Range','bytes '+start+'-'+end+'/'+size);
  headers.set('Content-Length',String(end-start+1));
  headers.set('Accept-Ranges','bytes');
  headers.delete('Content-Encoding');
  return new Response(data.slice(start,end+1),{status:206,headers});
}

async function storeRuntime(runtime, key, response) {
  try {
    await runtime.put(key, response);
    const keys = await runtime.keys();
    if (keys.length > RUNTIME_MAX) {
      await Promise.all(keys.slice(0, keys.length - RUNTIME_MAX).map(k => runtime.delete(k)));
    }
  } catch {}
}

async function asset(event) {
  const cache = await caches.open(CACHE);
  const held = await cache.match(event.request, { ignoreSearch: true });
  if (held) return ranged(held, event.request);

  // Anything else of ours — a file added after this version was built — is
  // cached under its query-stripped URL and bounded to RUNTIME_MAX entries.
  const runtime = await caches.open(RUNTIME);
  const cleanUrl = new URL(event.request.url);
  cleanUrl.search = '';
  const key = cleanUrl.href;
  const stored = await runtime.match(key);
  const fresh = fetch(event.request).then(async response => {
    if (response.status === 200 && response.type === 'basic') {
      await storeRuntime(runtime, key, response.clone());
    }
    return response;
  });
  if (!stored) {
    try { return await fresh; }
    catch { return new Response('Offline', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } }); }
  }
  event.waitUntil(fresh.catch(() => {}));
  return ranged(stored, event.request);
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  // Nothing of this page's lives on another origin any more; if something one
  // day does, it is that origin's business, not the shelf's.
  if (new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(request.mode === 'navigate' ? page(request) : asset(event));
});

self.addEventListener('message', event => {
  if (event.origin && event.origin !== self.location.origin) return;
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') self.skipWaiting();
  if (data.type === 'VERSION' && event.ports && event.ports[0]) {
    event.ports[0].postMessage({ version: VERSION, files: SHELL.length });
  }
});
