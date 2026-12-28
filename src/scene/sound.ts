/** Every sound is made here, so nothing has to be downloaded. */
export class Sound {
  ctx?: AudioContext; out?: GainNode; rain?: GainNode; fan?: GainNode; on = true; ring?: number;
  start() {
    if (this.ctx) return; try { this.ctx = new AudioContext(); } catch { return; }
    const c = this.ctx, b = c.createBuffer(1, c.sampleRate * 3, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = 0.6 * l + 0.4 * w; d[i] = l; }
    this.out = c.createGain(); this.out.gain.value = this.on ? 0.8 : 0; this.out.connect(c.destination);
    const loop = (type: BiquadFilterType, f: number, g: number, rate = 1) => { const s = c.createBufferSource(), q = c.createBiquadFilter(), v = c.createGain(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; q.type = type; q.frequency.value = f; v.gain.value = g; s.connect(q).connect(v).connect(this.out!); s.start(); return v; };
    this.rain = loop('highpass', 1700, 0.05); loop('lowpass', 260, 0.05, 0.5); this.fan = loop('bandpass', 170, 0.16, 0.4);
    const h = c.createOscillator(), hg = c.createGain(); h.frequency.value = 100; hg.gain.value = 0.006; h.connect(hg).connect(this.out); h.start();
  }
  set(on: boolean) { this.on = on; if (this.out) this.out.gain.value = on ? 0.8 : 0; }
  burst(f: number, len: number, g: number, type: BiquadFilterType = 'lowpass', when = 0) { const c = this.ctx; if (!c || !this.out) return; const n = Math.floor(c.sampleRate * len), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2; const s = c.createBufferSource(), q = c.createBiquadFilter(), v = c.createGain(); s.buffer = b; q.type = type; q.frequency.value = f; v.gain.value = g; s.connect(q).connect(v).connect(this.out); s.start(c.currentTime + when); }
  tone(f: number, len: number, g: number, when = 0) { const c = this.ctx; if (!c || !this.out) return; const o = c.createOscillator(), v = c.createGain(), t = c.currentTime + when; o.type = 'triangle'; o.frequency.value = f; v.gain.setValueAtTime(g, t); v.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(v).connect(this.out); o.start(t); o.stop(t + len); }
  step(soft: boolean) { this.burst(soft ? 420 : 750, 0.13, soft ? 0.16 : 0.24); }
  crunch() { this.burst(5200, 0.09, 0.2, 'highpass'); this.burst(3800, 0.06, 0.15, 'highpass', 0.05); }
  shutter() { this.burst(2600, 0.035, 0.5, 'bandpass'); this.burst(1700, 0.05, 0.4, 'bandpass', 0.07); }
  click() { this.burst(1900, 0.025, 0.35, 'bandpass'); }
  paper() { this.burst(4300, 0.25, 0.12, 'bandpass'); this.burst(3100, 0.2, 0.1, 'bandpass', 0.12); }
  good() { [523, 659, 988].forEach((f, i) => this.tone(f, 0.5, 0.05, i * 0.09)); }
  soft() { this.burst(900, 0.16, 0.06, 'bandpass'); }
  buzz() { for (let i = 0; i < 2; i++) { this.tone(145, 0.42, 0.11, i * 0.62); this.tone(97, 0.42, 0.08, i * 0.62); } }
  stop() { this.ctx?.close(); this.ctx = undefined; }
}
