import { btn, canvas, h, range, say } from '../lib/ui';
import { fit, H, label, noise, scene, W } from '../lib/street';
const M = 37.5, A = 500, B = 125, FPS = 25;
export default function (el: HTMLElement) {
  const cv = canvas(640, 360, 'A car crossing two marks on the road, ten metres apart'), out = h('p', { class: 'big', role: 'status' }), s = say(); let v = 16.7, lead = 0, one = -1, two = -1;
  const x = (n: number) => 640 - lead - (v * M * n) / FPS;
  const draw = () => {
    const c = fit(cv, W, H), n = frame.v; scene(c, 20 + ((670 - x(n)) / 840) * 8, { only: ['car'] }); noise(c, W, H); for (const [p, t] of [[A, 'First mark'], [B, 'Second mark']] as const) { c.strokeStyle = '#ffcd1a'; c.lineWidth = 3; c.beginPath(); c.moveTo(p, 268); c.lineTo(p, 352); c.stroke(); label(c, t, p + (p > 300 ? 8 : -8), 262, 19, p > 300 ? 'left' : 'right'); } label(c, `Frame ${n}`, 620, 34, 24, 'right');
    const f = two - one; if (one < 0 || two < 0) { out.textContent = one < 0 ? 'Find the frame at the first mark' : 'Now find the second mark'; s.textContent = 'Move one frame at a time until the front of the car reaches the mark, then record it.'; return; }
    if (f <= 1) { out.textContent = 'Check the marks'; s.textContent = 'The car travels from right to left, so the second mark must be reached in a later frame.'; return; }
    const k = (q: number) => (10 / (q / FPS)) * 3.6, real = v * 3.6, lo = k(f + 1), hi = k(f - 1); out.textContent = `${Math.round(k(f))} km/h`; s.textContent = `10 m in ${f} frames is 10 ÷ ${(f / FPS).toFixed(2)} s. An error of one frame either way gives a range of ${Math.round(lo)} to ${Math.round(hi)} km/h. The true speed was ${Math.round(real)} km/h, ${real >= lo - 0.5 && real <= hi + 0.5 ? 'which lies within that range.' : 'which lies outside that range. One of the marks was taken at the wrong frame.'}`;
  };
  const frame = range('Frame', 0, 60, 1, 0, (q) => `${q}`, () => draw()), step = (d: number) => { frame.v = Math.max(0, Math.min(60, frame.v + d)); draw(); }, fresh = () => { v = 9 + Math.random() * 13; lead = Math.random() * 40; one = two = -1; frame.v = 0; draw(); };
  el.append(cv, h('div', { class: 'row' }, btn('Back one', () => step(-1)), btn('Forward one', () => step(1)), btn('Front at first mark', () => { one = frame.v; draw(); }), btn('Front at second mark', () => { two = frame.v; draw(); }), btn('Another car', fresh)), frame.el, out, s, h('p', { class: 'note' }, 'The recording runs at 25 frames per second with even spacing. The car and the distances are invented.')); draw(); new ResizeObserver(draw).observe(cv);
}
