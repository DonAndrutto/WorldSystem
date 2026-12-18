import { PHASES, endingOf, narrative } from './cosmic-cycle.js';
import { CYCLE_PL } from './cycle-pl.js';

const labels = { fire: 'Fire', water: 'Water', wind: 'Wind' };
const write = (el, value) => { if (el.textContent !== value) el.textContent = value; };
const attr = (el, key, value) => { if (el.getAttribute(key) !== String(value)) el.setAttribute(key, value); };
const button = (action, text) => '<button type="button" class="btn" '+action+'>'+text+'</button>';

// The short visual events in kalpas 1 and 60 would be nearly impossible
// to select with a thumb on an eighty-interval ruler. Give each its own stop.
export function eventStop(k, kind, direction) {
  const stops = [0, .145, .255, .505, .71, 1, 5.8, 10.9, 16, 20,
    ...Array.from({length:19}, (_,i) => 21+i), 40,45,52,59];
  if (kind === 'fire') {
    for (let i=1; i<=6; i++) stops.push(59 + Math.ceil(1000*i/9)/1000);
  } else stops.push(59.181, 59.701);
  stops.push(60,80);
  return direction > 0 ? (stops.find(v => v > k+.0001) ?? 80)
    : (stops.findLast(v => v < k-.0001) ?? 0);
}

function lifespanGraph() {
  // Equal *intervals*. The ordinate and the slopes are symbolic.
  let line = 'M0,1 L20,31';
  for (let x=20; x<380; x+=20) line += ' L'+(x+10)+',5 L'+(x+20)+',31';
  line += ' L400,5';
  return '<svg viewBox="0 -3 400 38" preserveAspectRatio="none" aria-hidden="true">'+
    '<path d="'+line+'" fill="none" stroke="currentColor" stroke-width="1.5"/>'+
    '<circle r="4" fill="currentColor"/></svg>';
}

export function createCyclePanel({ seek, toggle, close, choose, next }) {
  const locale = window.WorldSystemLocale;
  locale?.add(CYCLE_PL);
  const translate = text => locale?.language === 'pl' ? (CYCLE_PL[text] || locale.translate(text)) : text;
  const panel = document.createElement('aside');
  panel.className = 'world-ending card';
  panel.hidden = true;
  panel.setAttribute('aria-labelledby','cycle-title');
  panel.innerHTML = `
    <div class="world-ending-head"><h2 id="cycle-title">The Life and Death of a Universe</h2>
      <button class="btn" type="button" data-ending="close" aria-label="Close cosmic cycle">×</button></div>
    <div class="cycle-phases" role="group" aria-label="Jump to a phase">
      ${PHASES.map(([id,name],i)=>button('data-phase-jump="'+id+'"','<span>'+name+'</span><small>'+(1+20*i)+'–'+(20+20*i)+'</small>')).join('')}
    </div>
    <div class="cycle-caption">
      <div class="cycle-meta"><span class="mono"><span>Kalpa</span> <b data-interval></b> / 80</span><span class="bo" lang="bo" data-no-localize></span></div>
      <p class="world-ending-stage" role="status" aria-live="polite" aria-atomic="true" data-no-localize></p>
      <p class="world-ending-copy" data-no-localize></p>
      <div class="cycle-life" hidden>
        <div class="cycle-meta"><span>Human lifespan in Jambudvīpa</span><b data-life-label data-no-localize></b></div>
        ${lifespanGraph()}
      </div>
    </div>
    <div class="world-ending-controls">
      <input type="range" min="0" max="80000" step="1" value="0" aria-label="Intermediate kalpa">
      <div class="cycle-transport">
        ${button('data-event="-1" aria-label="Previous event"', '‹')}
        ${button('data-ending="play" data-no-localize', 'Play')}
        ${button('data-event="1" aria-label="Next event"', '›')}
        ${button('data-ending="restart"', 'Restart')}
        ${button('data-next-cycle hidden', 'Next cycle')}
      </div>
    </div>
    <div class="cycle-config">
      <label><span>Cycle</span> <select aria-label="Great kalpa in the sequence of 64" data-cycle-number data-no-localize></select></label>
      <div class="world-ending-types" role="group" aria-label="Jump to a catastrophe">
        ${button('data-ending="fire"','Seven suns')}${button('data-ending="water"','Water')}${button('data-ending="wind"','Wind')}
      </div>
    </div>
    <details class="world-ending-source">
      <summary>How to read the timeline</summary>
      <p>Each quarter spans twenty intermediate kalpas. Playback slows down in the first and sixtieth to show the physical world forming and dissolving.</p>
      <p>Seven groups of seven fires and a flood, then seven fires and a wind. The next cycle starts with the heavens the last one spared.</p>
      <div class="cycle-map" aria-hidden="true"></div>
      <div class="cycle-legend"><span>56 <span>Fire</span></span><span>7 <span>Water</span></span><span>1 <span>Wind</span></span></div>
      <p>Abhidharmakośa III.45–50, 90–93, 97–102 · <a href="https://suttacentral.net/an7.66/en/sujato" target="_blank" rel="noopener noreferrer">Seven Suns, AN 7.66</a></p>
    </details>`;
  document.querySelector('.overlay').append(panel);
  const get = s => panel.querySelector(s);
  const slider = get('input'), play = get('[data-ending=play]'), select = get('select');
  const title = get('.world-ending-stage'), body = get('.world-ending-copy'), interval = get('[data-interval]');
  const life = get('.cycle-life'), dot = get('circle'), detail = get('[data-life-label]');
  const tibetan = get('[lang=bo]'), phases = panel.querySelectorAll('[data-phase-jump]');
  const types = panel.querySelectorAll('.world-ending-types button');
  const map = get('.cycle-map');
  const prev = get('[data-event="-1"]'), forward = get('[data-event="1"]');
  const restart = get('[data-ending=restart]'), following = get('[data-next-cycle]');
  for (let i=1; i<=64; i++) {
    const option = document.createElement('option');
    option.value = String(i);
    select.append(option);
    const mark = document.createElement('i');
    mark.dataset.kind = endingOf(i);
    map.append(mark);
  }
  function options() {
    attr(select, 'aria-label', translate('Great kalpa in the sequence of 64'));
    for (const option of select.options) {
      const number = Number(option.value);
      write(option, number+' · '+translate(labels[endingOf(number)]));
    }
  }
  options();
  let current, cacheKey = '';
  function update(m, ending, spared, playing) {
    current = m;
    const value = Math.round(m.k * 1000);
    if (slider.valueAsNumber !== value) slider.value = String(value);
    const key = [m.cycle, m.interval, m.quarter, ending.title, m.lifespan?.rising, playing,
      m.k===0, m.k===80, locale?.language].join('/');
    const [headline, caption] = narrative(m, ending, spared);
    if (key !== cacheKey || title.dataset.source !== headline) {
      cacheKey = key;
      attr(panel,'data-phase',m.phase);
      attr(panel,'data-ending',m.kind);
      attr(panel,'data-suns',m.catastrophe ? ending.suns : 0);
      attr(panel,'data-empty',m.phase==='emptiness');
      write(interval, String(m.interval));
      write(tibetan, PHASES[m.quarter][2]);
      phases.forEach((b,i)=>attr(b, 'aria-pressed',i===m.quarter));
      types.forEach(b=>attr(b,'aria-pressed',b.dataset.ending===m.kind));
      select.value = String(m.cycle);
      for (let i=0; i<64; i++) map.children[i].classList.toggle('current',m.cycle===i+1);
      title.dataset.source = headline;
      write(title,translate(headline));
      write(body,translate(caption));
      write(play, translate(playing ? 'Pause' : 'Play'));
      attr(play,'aria-pressed',playing);
      attr(slider,'aria-valuetext',translate(PHASES[m.quarter][1])+', '+translate('Intermediate kalpa')+' '+m.interval+' / 80, '+translate(headline));
      prev.disabled = m.k===0;
      forward.disabled = m.k===80;
      restart.hidden = m.k===80;
      following.hidden = !restart.hidden;
      life.hidden = !m.lifespan;
    }
    if (m.lifespan) {
      const l = m.lifespan;
      const direction = l.interval===1 ? 'First decline' : l.interval===20 ? 'Final rise' : l.rising ? 'Rising' : 'Falling';
      write(detail, translate(direction)+' · '+l.interval+'/20');
      attr(dot, 'cx', 400*m.t);
      attr(dot, 'cy', 31-(l.interval===1 ? 30 : 26)*(l.rising ? l.fraction : 1-l.fraction));
    }
  }
  slider.addEventListener('input',()=>seek(slider.valueAsNumber / 1000));
  slider.addEventListener('keydown',e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const direction = {ArrowLeft:-1, ArrowDown:-1, ArrowRight:1, ArrowUp:1}[e.key];
    if (!direction) return;
    e.preventDefault();
    // Arrow keys move an interval, Shift+arrow steps through details.
    seek(e.shiftKey ? eventStop(current.k,current.kind,direction) : Math.max(0,Math.min(80,Math.floor(current.k)+direction)));
  });
  select.addEventListener('change',()=>choose(Number(select.value)));
  panel.addEventListener('click', e=>{
    const btn = e.target.closest('button');
    if (!btn) return;
    const {ending,phaseJump,event} = btn.dataset;
    if (phaseJump) seek(PHASES.findIndex(([id])=>id===phaseJump)*20);
    else if (event) seek(eventStop(current.k,current.kind,Number(event)));
    else if (btn.hasAttribute('data-next-cycle')) next();
    else if (ending==='close') close();
    else if (ending==='play') toggle();
    else if (ending==='restart') seek(0);
    else if (Object.hasOwn(labels,ending)) {
      const representative = { fire:2, water:8, wind:64 }[ending];
      choose(current.kind === ending ? current.cycle : representative,59);
    }
  });
  window.addEventListener('ws-language-change',()=>{
    cacheKey = '';
    options();
    if (current && !panel.hidden) seek(current.k, true);
  });
  return {panel, play, update};
}
