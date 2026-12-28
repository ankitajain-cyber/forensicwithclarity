import { seed } from './marks';
/** Draws a patch of friction ridges from a short list of ridge characteristics. */
export type Kind = 'end' | 'fork' | 'lake' | 'dot' | 'short' | 'spur' | 'bridge';
export type Min = { r: number; x: number; k: Kind };
const S = 15, soft = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
/** `split` is how far a ridge has divided at x, and `gone` how far it has stopped. */
const split = (m: Min, x: number) => m.k === 'fork' ? soft((x - m.x) / 46) : m.k === 'lake' ? soft((x - m.x + 44) / 34) * soft((m.x + 44 - x) / 34) : 0;
const gap = (m: Min, x: number) => m.k === 'end' ? soft((x - m.x + 6) / 60) : m.k === 'dot' ? -0.5 * soft((x - m.x + 30) / 26) * soft((m.x + 30 - x) / 26) : m.k === 'short' ? -0.6 * soft((x - m.x + 62) / 34) * soft((m.x + 62 - x) / 34) : m.k === 'spur' ? -0.45 * soft((x - m.x) / 26) * soft((m.x + 70 - x) / 30) : 0;
export function ridges(ms: Min[], w: number, h: number, o: { bend?: number; seed?: number } = {}) {
  const { bend = 60, seed: sd = 3 } = o, r = seed(sd * 911 + 5), ph = Array.from({ length: 6 }, () => r() * 6.3), rows = Math.ceil((h + bend) / S) + 5;
  const hill = (x: number, row: number) => -bend * Math.exp(-(((x - w / 2) / (w * 0.33)) ** 2)) * (0.45 + 0.55 * Math.min(1, row / rows + 0.3)) + 2.4 * Math.sin(x / 47 + ph[0] + row * 0.21) + 1.5 * Math.sin(x / 23 + ph[1] - row * 0.33);
  const base = (row: number, x: number) => { let y = row * S + hill(x, row); for (const m of ms) { const d = row - m.r, near = Math.exp(-Math.abs(d) / 3.6), mid = m.k === 'dot' || m.k === 'short' || m.k === 'spur'; if (mid) { const e = row - (m.r + 0.5); y -= Math.sign(e) * gap(m, x) * S * 0.75 * Math.exp(-(Math.abs(e) - 0.5) / 3.6); } else if (d) { y -= Math.sign(d) * gap(m, x) * S * 0.42 * near * 1.3; y += Math.sign(d) * split(m, x) * S * 0.4 * near * 1.2; } } return y; };
  const at = (m: Min): [number, number] => { const mid = m.k === 'dot' || m.k === 'short' || m.k === 'spur' || m.k === 'bridge'; return [m.x, mid ? (base(m.r, m.x) + base(m.r + 1, m.x)) / 2 : base(m.r, m.x)]; };
  let d = ''; const go = (f: (x: number) => number, a: number, b: number) => { let p = ''; for (let x = a; x <= b; x += 7) p += `${p ? 'L' : 'M'}${x.toFixed(0)} ${f(x).toFixed(1)}`; return p; };
  for (let row = -2; row < rows; row++) {
    const mine = ms.filter((m) => m.r === row && (m.k === 'end' || m.k === 'fork' || m.k === 'lake')).sort((a, b) => a.x - b.x), stop = mine.find((m) => m.k === 'end'), to = stop ? stop.x : w + 8, f = mine.find((m) => m.k !== 'end');
    if (!f) d += go((x) => base(row, x), -8, to);
    else if (f.k === 'fork') d += go((x) => base(row, x), -8, f.x) + go((x) => base(row, x) - split(f, x) * S * 0.52, f.x - 7, to) + go((x) => base(row, x) + split(f, x) * S * 0.52, f.x - 7, to);
    else d += go((x) => base(row, x) - split(f, x) * S * 0.6, -8, to) + go((x) => base(row, x) + split(f, x) * S * 0.6, f.x - 46, f.x + 46);
  }
  for (const m of ms) {
    const mid = (x: number) => (base(m.r, x) + base(m.r + 1, x)) / 2;
    if (m.k === 'dot') d += `M${m.x - 1} ${mid(m.x)}h2`; if (m.k === 'short') d += go(mid, m.x - 34, m.x + 34);
    if (m.k === 'spur') d += go((x) => base(m.r, x) + soft((x - m.x) / 26) * (mid(x) - base(m.r, x)), m.x, m.x + 48);
    if (m.k === 'bridge') d += `M${m.x - 15} ${base(m.r, m.x - 15).toFixed(1)}L${m.x + 15} ${base(m.r + 1, m.x + 15).toFixed(1)}`;
  }
  return { d, at };
}
