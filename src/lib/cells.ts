/** Blood moving through a vessel. Red cells give way to the pointer. A white cell passes now and then. */
import { run } from './street';
type Cell = { x: number; y: number; r: number; a: number; s: number; v: number; k: 'red' | 'white' | 'plate'; tilt: number; d: number };
export function mountCells(root: ParentNode = document) {
  root.querySelectorAll<HTMLCanvasElement>('canvas[data-cells]').forEach((el) => {
    let cells: Cell[] = [], w = 0, h = 0, k = 1, px = -999, py = -999;
    const seed = () => { const r = el.getBoundingClientRect(); k = Math.min(1.5, devicePixelRatio || 1); if (w === r.width && h === r.height && cells.length) return; w = r.width; h = r.height; el.width = w * k; el.height = h * k; const n = Math.min(230, Math.round((w * h) / 4200)); cells = Array.from({ length: n }, (_, i) => { const d = i / n, kind = i === n - 8 ? 'white' : i % 41 === 7 ? 'plate' : 'red'; return { x: kind === 'white' ? w * 0.86 : Math.random() * w * 1.1, y: Math.random() * h, r: (kind === 'white' ? 46 : kind === 'plate' ? 9 : 27) * (0.55 + d * 0.75), a: Math.random() * 6.3, s: (Math.random() - 0.5) * 0.5, v: 16 + d * 40 + Math.random() * 14, k: kind, tilt: 0.35 + Math.random() * 0.65, d }; }); };
    el.parentElement!.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; }); el.parentElement!.addEventListener('pointerleave', () => (px = -999));
    let last = 0;
    run(el, (t) => {
      seed(); const c = el.getContext('2d')!, dt = Math.min(0.08, t - last); last = t; c.setTransform(k, 0, 0, k, 0, 0); c.fillStyle = '#7d0a11'; c.fillRect(0, 0, w, h);
      for (const o of cells) {
        const mid = 1 - Math.abs(o.y / h - 0.5) * 1.1; o.x += o.v * mid * dt; o.a += o.s * dt; const dx = o.x - px, dy = o.y - py, q = Math.hypot(dx, dy); if (q < 130) { o.x += (dx / q) * (130 - q) * dt * 3.4; o.y += (dy / q) * (130 - q) * dt * 3.4; } o.y += Math.sin(t * 0.7 + o.a) * dt * 5; if (o.x > w + 60 && o.k === 'white') { o.x = w * 0.72; o.y = -70; o.v = 16; }
        if (o.x > w + 60) { o.x = -60; o.y = Math.random() * h; } o.y = o.k === 'white' ? Math.min(h * 0.4, o.y + 14 * dt) : Math.max(-10, Math.min(h + 10, o.y));
        c.save(); c.translate(o.x, o.y); c.rotate(o.a * 0.4);
        if (o.k === 'red') { const v = (n: number) => Math.round(n * (0.62 + o.d * 0.38)); c.scale(1, o.tilt); c.fillStyle = `rgb(${v(222)},${v(30)},${v(40)})`; c.beginPath(); c.arc(0, 0, o.r, 0, 7); c.fill(); c.fillStyle = `rgb(${v(176)},${v(14)},${v(24)})`; c.beginPath(); c.arc(0, 0, o.r * 0.56, 0, 7); c.fill(); c.fillStyle = `rgb(${v(240)},${v(64)},${v(70)})`; c.beginPath(); c.arc(-o.r * 0.1, -o.r * 0.1, o.r * 0.92, 3.4, 4.7); c.arc(0, 0, o.r * 0.74, 4.7, 3.4, true); c.fill(); }
        else if (o.k === 'white') { c.fillStyle = '#f3dfe6'; c.beginPath(); c.arc(0, 0, o.r, 0, 7); c.fill(); c.fillStyle = '#6b3a86'; [[-0.32, -0.2], [0.05, -0.38], [0.34, -0.02], [0.02, 0.34]].forEach(([a, b]) => { c.beginPath(); c.arc(a * o.r, b * o.r, o.r * 0.29, 0, 7); c.fill(); }); }
        else { c.fillStyle = '#e9c9da'; c.beginPath(); c.ellipse(0, 0, o.r, o.r * 0.7, 0.4, 0, 7); c.fill(); }
        c.restore();
      }
    }, 30);
  });
}
