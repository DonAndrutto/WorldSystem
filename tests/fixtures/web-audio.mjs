// Playwright init script. A mode score fades in from zero on its own output
// bus. The effects synth opens a separate context on the first audible press.
// Track only gains connected directly to the speakers, never note envelopes.
export function instrumentWebAudio() {
  const NativeContext = window.AudioContext || window.webkitAudioContext;
  const contexts = [];
  window.__audio = {
    contexts,
    get music() { return contexts.filter(c => c.buses.length); },
    get effects() { return contexts.filter(c => !c.buses.length); },
    get notes() { return this.music.reduce((n, c) => n + c.oscillators, 0); },
    get volume() { return Math.max(0, ...this.music.flatMap(c => c.buses.map(bus => bus.gain.value))); }
  };
  window.AudioContext = class extends NativeContext {
    constructor(...args) {
      super(...args);
      this.testAudio = {ctx:this, buses:[], oscillators:0, sources:0};
      contexts.push(this.testAudio);
    }
    createGain() {
      const gain = super.createGain();
      const connect = gain.connect.bind(gain);
      gain.connect = (target, ...args) => {
        if (target === this.destination && gain.gain.value === 0) this.testAudio.buses.push(gain);
        return connect(target, ...args);
      };
      return gain;
    }
    createOscillator() { this.testAudio.oscillators++; return super.createOscillator(); }
    createBufferSource() { this.testAudio.sources++; return super.createBufferSource(); }
  };
  if (window.webkitAudioContext) window.webkitAudioContext = window.AudioContext;
}
