// Run before the 3D module graph. A tap can arrive before the first frame.
(() => {
  const screen = document.getElementById('entry-screen');
  const button = document.getElementById('entry-button');
  const prompt = screen.querySelector('.entry-prompt');
  const retry = document.getElementById('entry-retry');
  const film = document.getElementById('entry-orbit');
  if (typeof screen.showModal !== 'function') { screen.remove(); return; }
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = {signal: events.signal};
  let polish = false;
  try { polish = localStorage.getItem('ws-language') === 'pl'; } catch {}
  const say = (en, pl) => polish ? pl : en;
  const enterText = say('Tap to enter', 'Dotknij, aby wejść');
  if (polish) {
    screen.lang = 'pl';
    screen.querySelector('.entry-overline').textContent = 'Kosmologia buddyjska w 3D';
    screen.querySelector('#entry-title').textContent = 'System Świata';
    retry.textContent = 'Odśwież';
  }
  prompt.textContent = enterText;
  screen.showModal();
  const safetyTimer = setTimeout(showRetry, 18000);

  let tapped = false, ready = false, leaving = false, slow = false, fallback;
  function media() {
    if (motion.matches || document.hidden) {
      film.pause();
      film.classList.remove('playing');
      return;
    }
    if (!film.canPlayType('video/mp4; codecs="avc1.64001f"')) return;
    if (!film.hasAttribute('src')) film.src = 'assets/entry/meru.mp4';
    film.muted = true;
    // Low Power Mode and codec restrictions leave the poster in place.
    film.play().catch(() => film.classList.remove('playing'));
  }
  film.addEventListener('playing', () => film.classList.add('playing'), options);
  film.addEventListener('error', () => film.classList.remove('playing'), options);
  motion.addEventListener('change', media, options);
  document.addEventListener('visibilitychange', media, options);
  media();

  function finish() {
    if (!screen.isConnected) return;
    clearTimeout(safetyTimer);
    clearTimeout(fallback);
    events.abort();
    film.pause();
    film.removeAttribute('src');
    film.load();
    screen.close();
    screen.remove();
    window.dispatchEvent(new Event('ws-entered'));
  }
  function dissolve() {
    if (!tapped || !ready || leaving) return;
    leaving = true;
    if (motion.matches) { finish(); return; }
    screen.addEventListener('transitionend', event => {
      if (event.target === screen && event.propertyName === 'opacity') finish();
    }, options);
    screen.classList.add('leaving');
    fallback = setTimeout(finish, 1050);
  }
  function enter() {
    tapped = true;
    if (slow) ready = true;
    if (!ready) prompt.textContent = say('Preparing the world…', 'Przygotowywanie świata…');
    dissolve();
  }
  button.addEventListener('click', enter, options);
  retry.addEventListener('click', () => location.reload(), options);
  screen.addEventListener('cancel', event => { event.preventDefault(); enter(); }, options);
  window.addEventListener('keydown', event => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    // Keep scene shortcuts out of both the opening and the crossfade.
    event.stopImmediatePropagation();
    if (event.key === 'Escape' ||
        (event.target !== retry && (event.key === 'Enter' || event.key === ' '))) {
      event.preventDefault();
      if (!event.repeat) enter();
    }
  }, {...options, capture: true});

  function revealWhenPainted() {
    clearTimeout(safetyTimer);
    // Let the first WebGL frame (or the text reader) paint under the dialog.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (leaving || !screen.isConnected) return;
      ready = true;
      slow = false;
      retry.hidden = true;
      screen.classList.remove('slow');
      prompt.textContent = enterText;
      dissolve();
    }));
  }
  window.addEventListener('ws-app-ready', revealWhenPainted, options);
  window.addEventListener('ws-reader-ready', revealWhenPainted, options);
  function showRetry() {
    if (ready || leaving) return;
    slow = true;
    screen.classList.add('slow');
    prompt.textContent = say('Still loading. Tap to continue or reload.', 'Wciąż trwa ładowanie. Dotknij, aby przejść dalej, lub odśwież.');
    retry.hidden = false;
  }
  window.addEventListener('ws-entry-delayed', showRetry, options);
})();
