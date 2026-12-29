import { canvas, h, range, say, svg } from '../lib/ui';
/** A camera 300 m above the ground with a view 40 degrees high. Every pixel is traced to the ground. */
const W = 480, H = 320, UP = 300, HALF = (20 * Math.PI) / 180;
const FIELD: [number, number, number][] = [[126, 142, 72], [158, 150, 84], [98, 124, 62], [176, 160, 104], [112, 134, 78]];
const hash = (a: number, b: number) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5; return v - Math.floor(v); };
const ground = (x: number, y: number): [number, number, number] => {
  const r = 190 + 60 * Math.sin(y / 260) + 25 * Math.sin(y / 90); if (Math.abs(x - r) < 24) return [74, 104, 118]; if (Math.abs(x + 40) < 7 || Math.abs(y - 60) < 6) return [196, 190, 176];
  const bx = Math.floor((x + 40) / 34), by = Math.floor((y - 60) / 34), fx = (x + 40) / 34 - bx, fy = (y - 60) / 34 - by; if (bx >= -4 && bx < 4 && by >= -3 && by < 3 && fx > 0.3 && fx < 0.8 && fy > 0.3 && fy < 0.8 && hash(bx, by) > 0.25) return hash(by, bx) > 0.5 ? [176, 84, 62] : [214, 206, 190];
  const f = FIELD[Math.floor(hash(Math.floor(x / 110), Math.floor(y / 90)) * 5)], e = ((x / 110) % 1 + 1) % 1 < 0.03 || ((y / 90) % 1 + 1) % 1 < 0.035; return e ? [82, 98, 56] : f;
};
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say(), c = canvas(W, H, 'The ground as the camera records it'), g = c.getContext('2d')!, im = g.createImageData(W, H);
  const d = svg('0 0 480 200', 'The camera and the ground it covers, from the side', '<path d="M0 170H480" stroke="currentColor" stroke-width="4"/><path class="cone" /><path class="axl" stroke-dasharray="8 7"/><path d="M90 40V170" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 6"/><circle cx="90" cy="36" r="10" fill="currentColor"/>', 'aer9');
  const a = range('Tilt from the vertical', 0, 85, 1, 0, (v) => `${v}°`, () => draw());
  const draw = () => {
    const t = (a.v * Math.PI) / 180, st = Math.sin(t), ct = Math.cos(t), k = Math.tan(HALF) / (H / 2);
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      const u = (i - W / 2) * k, v = (H / 2 - j) * k, y = st + v * ct, z = -ct + v * st, o = (j * W + i) * 4; let p: [number, number, number];
      if (z > -0.004) { const m = Math.min(1, z * 2.4); p = [206 - m * 60, 220 - m * 40, 228 - m * 14]; } else { const n = UP / -z, G = ground(u * n, y * n), m = Math.min(0.86, Math.max(0, n * 0.00012)); p = [G[0] + (206 - G[0]) * m, G[1] + (220 - G[1]) * m, G[2] + (228 - G[2]) * m]; }
      im.data[o] = p[0]; im.data[o + 1] = p[1]; im.data[o + 2] = p[2]; im.data[o + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    const end = (w: number) => { const x = w >= 1.5 ? 1e4 : Math.tan(w) * 134; return x > 390 || w >= Math.PI / 2 - 0.02 ? [480, w >= Math.PI / 2 ? 36 - (w - Math.PI / 2) * 390 : 36 + 390 / Math.tan(w)] : [90 + x, 170]; }, A = end(t - HALF), B = end(t + HALF), X = end(t);
    d.querySelector('.cone')!.setAttribute('d', `M90 36L${A.join(' ')}${A[1] === 170 && B[1] !== 170 ? 'L480 170' : ''}L${B.join(' ')}Z`); d.querySelector('.axl')!.setAttribute('d', `M90 36L${X.join(' ')}`);
    const top = a.v + 20; q.textContent = a.v <= 3 ? 'Vertical photograph' : top < 90 ? 'Low oblique photograph' : 'High oblique photograph'; const near = UP * Math.tan(t - HALF), far = UP * Math.tan(t + HALF);
    s.textContent = a.v <= 3 ? 'The scale is nearly the same everywhere, so distances can be measured as on a map.' : top < 90 ? `The horizon is not seen. From 300 m up, the view covers ${Math.round(far - near).toLocaleString('en-IN')} m of ground from front to back, and far fields look smaller than near ones.` : 'The horizon is in the picture. A very large area is seen, but detail is poor in the distance.';
  };
  el.append(h('div', { class: 'two' }, c, h('div', { class: 'side' }, a.el, d, q, s))); draw();
};
