import { E, TREE, entryFor, entryFacts, VERSE, OFFERING_CREDIT } from './world-catalogue.js';
import { SQUARE_ART, cellBackground } from './rebirth-icons.js';
import { OFFERING_ART, offeringBackground } from './mandala-offerings.js';
import { MANSION_BY_ID, glyphUrl } from './lunar-mansions.js';
import { createInterpretation } from './interpretation-ui.js';
import { mansionSearchText } from './mansion-search.js';
import { searchText } from './search-text.js';

// The world and the text view use one index, the same search and the same
// entries. Only navigating to an entry depends on the active view.
export function createReader({ onSelect, onFollow = onSelect, textMode = false }) {
  const sheet = document.querySelector('.sheet');
  const sEyebrow = sheet.querySelector('.eyebrow');
  const sTitle = sheet.querySelector('h2');
  const sSub = sheet.querySelector('.sub');
  const sList = sheet.querySelector('dl');
  const sBodies = sheet.querySelector('.bodies');
  const sMore = sheet.querySelector('.more');
  const sRel = sheet.querySelector('.rel');
  const sRelRow = sRel.querySelector('div');
  const sSrc = sheet.querySelector('.src');
  const sScroll = sheet.querySelector('.sheet-scroll');
  const zoomBtn = sheet.querySelector('.zoom');
  const prevBtn = sheet.querySelector('.prev');
  const nextBtn = sheet.querySelector('.next');
  const indexEl = document.querySelector('.index');

  const entryArt = sheet.querySelector('.entry-art');
  const order = [];

  /* A write-up is a run of blocks. Most of them are paragraphs and are wrapped as
     one; a list or a quotation comes through as its own element and is set down
     as it stands. */
  const bodyBlock = (p) => (/^<(?:ul|ol|blockquote)\b/.test(p) ? p : '<p class="body">' + p + '</p>');
  function renderFacts(e, game) {
    const rows = entryFacts(e, game, window.WorldSystemLocale?.language);
    sList.innerHTML = rows.map(([label, value]) => '<dt>' + label + '</dt><dd>' + value + '</dd>').join('');
    sList.hidden = !rows.length;
  }
  function renderEntry(e, { reveal = false, game = null } = {}) {
    const { id } = e;
    sEyebrow.textContent = e.meta || '';
    sTitle.textContent = e.t;
    const bits = [];
    // Tibetan script is set larger and upright; a Wylie transliteration stays italic
    if (e.tib) bits.push(/[\u0F00-\u0FFF]/.test(e.tib)
      ? '<i class="bo" lang="bo">' + e.tib + '</i>' : '<i>' + e.tib + '</i>');
    if (e.en) bits.push(e.en);
    sSub.innerHTML = bits.join(' &middot; ');
    sSub.hidden = !bits.length;
    sList.dataset.localeContext = /^wl_/.test(id) ? 'wheel' : '';
    renderFacts(e, game);
    sBodies.innerHTML = [].concat(e.b || []).map(bodyBlock).join('');
    if (id === 'about' && !textMode) {
      const tour = document.createElement('button');
      tour.type = 'button'; tour.className = 'btn'; tour.dataset.startTour = '';
      tour.textContent = 'Start a guided tour'; sBodies.append(tour);
    }
    if (MANSION_BY_ID.has(id)) sBodies.append(createInterpretation({ id }));
    const more = [].concat(e.more || []);
    sMore.hidden = !more.length;
    sMore.open = false;
    if (more.length) {
      sMore.querySelector('summary').textContent = e.moreLabel || 'The full entry';
      sMore.querySelector('.more-body').innerHTML = more.map(bodyBlock).join('');
    }
    const rel = (e.rel || []).filter((r) => E[r]);
    sRelRow.innerHTML = '';
    rel.forEach((r) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = E[r].t;
      b.addEventListener('click', () => onFollow(r));
      sRelRow.appendChild(b);
    });
    sRel.hidden = !rel.length;
    // Source entries are authored with the app, including linked text and licence credits.
    sSrc.innerHTML = e.src || '';
    sSrc.hidden = !e.src;
    sScroll.scrollTop = 0;
    const art = OFFERING_ART.get(id);
    const square = /^rebirth_sq_(\d+)$/.exec(id);
    const field = square ? SQUARE_ART.get(Number(square[1])) : null;
    const glyph = MANSION_BY_ID.get(id);
    entryArt.hidden = !art && !field && !glyph;
    entryArt.classList.toggle('field', !!field || !!glyph);
    if (glyph) {
      const image = entryArt.querySelector('div');
      image.style.backgroundImage = 'url("' + glyphUrl(id) + '")';
      image.style.backgroundPosition = 'center';
      image.style.backgroundSize = 'contain';
      image.style.aspectRatio = '';
      image.setAttribute('aria-label', glyph.form.en);
      entryArt.querySelector('figcaption').textContent = 'Modern drawing of the textual form';
    } else if (art || field) {
      const image = entryArt.querySelector('div');
      const where = field ? cellBackground(field) : offeringBackground(art);
      image.style.backgroundImage = 'url("' + (field ? field.sheet : art.url) + '")';
      image.style.backgroundPosition = where.position;
      image.style.backgroundSize = where.size;
      image.style.aspectRatio = field ? '' : where.aspectRatio;
      image.setAttribute('aria-label', field ? field.attribute : art.attribute);
      entryArt.querySelector('figcaption').textContent = field
        ? 'The field this square is drawn as on the board'
        : 'Modern painted interpretation';
    }
    const pos = order.indexOf(id);
    prevBtn.disabled = pos <= 0;
    nextBtn.disabled = pos < 0 || pos >= order.length - 1;
    let row = null;
    document.querySelectorAll('.index .row').forEach((r) => {
      if (r.dataset.id === id) { r.setAttribute('aria-current', 'true'); row = r; }
      else r.removeAttribute('aria-current');
    });
    if (row && reveal) {
      row.closest('.grp').classList.remove('closed');
      indexEl.scrollTop = Math.max(0, row.offsetTop - 150);
    }
  }

  /* A write-up may point at another square. The link opens that square's entry
     and takes the view with it, as the related-entry buttons below it do. */
  sheet.addEventListener('click', (ev) => {
    const link = ev.target.closest && ev.target.closest('a[data-sq]');
    if (!link) return;
    ev.preventDefault();
    const id = 'rebirth_sq_' + link.dataset.sq;
    if (E[id]) onFollow(id);
  });

  /* ── build the index ─────────────────────────────────────────────────── */
  const rowsEl = document.querySelector('.index .rows');
  const emptyEl = document.querySelector('.index .empty');
  TREE.forEach(([group, rows]) => {
    const wrap = document.createElement('div');
    wrap.className = 'grp';
    const head = document.createElement('button');
    head.type = 'button';
    head.className = 'grp-head';
    const body = document.createElement('div');
    body.className = 'grp-rows';
    let n = 0;
    rows.forEach(([id, label]) => {
      if (id === '—') {
        const h4 = document.createElement('h4');
        h4.textContent = label;
        body.appendChild(h4);
        return;
      }
      const e = entryFor(id);
      if (!e) return;
      n++;
      if (order.indexOf(e.id) < 0) order.push(e.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'row';
      b.dataset.id = e.id;
      b.innerHTML = '<span class="n">' + (label || e.t) + '</span><span class="k">' + (e.k || '') + '</span>';
      const mansion = MANSION_BY_ID.get(e.id);
      if (mansion) {
        b.classList.add('mansion-result');
        b.innerHTML = '<span class="n" data-no-localize><span lang="bo">' + mansion.tibetan + '</span><i>' + mansion.wylie + '</i></span><span class="k" data-no-localize>' + mansion.sanskrit + '</span>';
      }
      b.dataset.search = (mansion ? mansionSearchText(mansion) + ' ' : '') + searchText((label || '') + ' ' + e.t + ' ' + (e.en || '') + ' ' +
        (e.tib || '') + ' ' + (e.meta || '') + ' ' + group);
      b.addEventListener('click', () => onSelect(e.id));
      body.appendChild(b);
    });
    head.innerHTML = '<span>' + group + '</span><span class="c">' + n + ' <b>&#9662;</b></span>';
    head.addEventListener('click', () => wrap.classList.toggle('closed'));
    wrap.appendChild(head);
    wrap.appendChild(body);
    rowsEl.appendChild(wrap);
  });

  const search = document.querySelector('.index input');
  function filterIndex() {
    const q = searchText(search.value);
    let total = 0;
    [...rowsEl.children].forEach((grp) => {
      let shown = 0, lastH4 = null, h4Shown = false;
      [...grp.querySelector('.grp-rows').children].forEach((el) => {
        if (el.tagName === 'H4') { lastH4 = el; el.hidden = true; h4Shown = false; return; }
        const match = !q || (el.dataset.search + ' ' + searchText(el.textContent)).includes(q);
        el.hidden = !match;
        if (match) {
          shown++;
          if (lastH4 && !h4Shown) { lastH4.hidden = false; h4Shown = true; }
        }
      });
      grp.hidden = shown === 0;
      grp.classList.toggle('closed', false);
      grp.querySelector('.grp-head .c').textContent = shown;
      total += shown;
    });
    emptyEl.hidden = total > 0;
  }
  search.addEventListener('input', filterIndex);
  window.addEventListener('ws-language-change', () => { if (search.value) filterIndex(); });

  return { sheet, sTitle, sMore, zoomBtn, prevBtn, nextBtn, indexEl, search, order, renderEntry, renderFacts };
}

// No scene, camera, scheduler or game is created in this path. Keep the two
// independent lunar panels, the language switch and type sizing available.
export function openTextMode({ mansionUI, openCalculator, closeLunarPanels }) {
  const locale = window.WorldSystemLocale;
  locale.add({
    '3D is unavailable. You can still read and search every entry.':
      'Widok 3D jest niedostępny. Nadal możesz czytać i przeszukiwać wszystkie hasła.',
    'Retry 3D': 'Ponów próbę 3D', 'Back to index': 'Wróć do indeksu',
    'Open catalogue entry': 'Otwórz hasło w katalogu'
  });
  document.body.classList.add('text-mode');
  const controls = document.querySelector('.controls');
  const dock = document.querySelector('.panel-dock');
  const reader = createReader({ onSelect: read, textMode: true });
  const { sheet, sTitle, zoomBtn, prevBtn, nextBtn, indexEl, search, order } = reader;
  const notice = document.querySelector('.glnote');
  notice.querySelector('span').textContent = '3D is unavailable. You can still read and search every entry.';
  const retry = notice.querySelector('button');
  retry.textContent = 'Retry 3D';
  retry.addEventListener('click', () => location.reload());
  notice.hidden = false;
  dock.before(notice);
  controls.innerHTML = '<button type="button" class="btn" data-act="index">Search</button>' +
    '<button type="button" class="btn" data-reader="lunar">28 Lunar Mansions</button>' +
    '<button type="button" class="btn" data-reader="calculator">Jyotiṣa calculator</button>';
  const indexButton = controls.querySelector('[data-act=index]');
  indexEl.querySelector('[data-act=close-index]').hidden = true;
  zoomBtn.hidden = true;
  const back = sheet.querySelector('[data-sheet=back]');
  back.textContent = 'Back to index';
  back.hidden = false;
  let selected = null, origin = null;
  function showPanel(panel) {
    closeLunarPanels();
    indexEl.hidden = panel !== indexEl;
    sheet.hidden = panel !== sheet;
    dock.hidden = false;
    indexButton.setAttribute('aria-pressed', String(panel === indexEl));
  }
  function showIndex(focusSearch = false) {
    showPanel(indexEl);
    if (focusSearch) search.focus();
    else if (origin && origin.getClientRects().length) origin.focus();
    else indexEl.querySelector('.title').focus();
  }
  function read(id) {
    if (!E[id]) return;
    if (!indexEl.hidden) origin = document.activeElement;
    selected = id;
    showPanel(sheet);
    reader.renderEntry(E[id]);
    if (id === 'about_mandala') {
      const verse = document.createElement('details');
      verse.className = 'reader-verse';
      verse.innerHTML = '<summary>Full verse</summary>' + VERSE.map(([bo, ph, en]) =>
        '<div class="vl"><p class="tib" lang="bo" data-no-localize>' + bo +
        '</p><p class="ph" data-no-localize>' + ph + '</p><p class="en">' + en + '</p></div>'
      ).join('') + '<p class="off-credit">' + OFFERING_CREDIT + '</p>';
      sheet.querySelector('.bodies').prepend(verse);
    }
    sTitle.focus({preventScroll:true});
  }
  function lunar(calculator) {
    showPanel(null);
    if (calculator) openCalculator();
    else mansionUI.setOpen(true);
    const heading = dock.querySelector((calculator ? '.jy-panel' : '.lm-panel') + ' h2');
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
  }
  controls.querySelector('[data-reader=lunar]').addEventListener('click', () => lunar(false));
  controls.querySelector('[data-reader=calculator]').addEventListener('click', () => lunar(true));
  mansionUI.panel.querySelector('[data-lm=layer]').hidden = true;
  const calculatorLink = dock.querySelector('[data-jy=show]');
  calculatorLink.textContent = 'Open catalogue entry';
  mansionUI.on('select', (id, source) => {
    if (source === 'show' && id) {
      lunar(false);
      const item = mansionUI.panel.querySelector('[data-id="' + id + '"]');
      item.querySelector('.lm-more').open = true;
      item.querySelector('button').focus();
    }
  });
  dock.addEventListener('click', event => {
    if (event.target.closest('[data-lm=close],[data-jy=close]')) showIndex();
  });
  document.addEventListener('ws-about-open', () => read('about'));
  indexEl.querySelector('.title').addEventListener('click', () => read('about'));
  indexButton.addEventListener('click', () => showIndex(true));
  for (const button of [sheet.querySelector('.x'), back]) button.addEventListener('click', () => showIndex());
  prevBtn.addEventListener('click', () => read(order[order.indexOf(selected) - 1]));
  nextBtn.addEventListener('click', () => read(order[order.indexOf(selected) + 1]));
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented && indexEl.hidden
        && !event.target.closest('input,select,textarea')) showIndex();
  });
  window.addEventListener('ws-language-change', () => {
    if (!sheet.hidden && E[selected]?.boardSquare) reader.renderFacts(E[selected], null);
  });
  showPanel(indexEl);
  locale.apply();
  window.dispatchEvent(new CustomEvent('ws-reader-ready'));
}
