import S from '../data/strokes.json';
import { seed } from './marks';
/** Writes words as real pen strokes, so that slant, pressure, tremor and natural variation can each be changed. Letter forms: the Hershey script, by A. V. Hershey. */
export type Hand = { size?: number; slant?: number; space?: number; tall?: number; slope?: number; shake?: number; vary?: number; heavy?: number; blunt?: boolean; seed?: number };
const G = S as unknown as Record<string, [number, number[][]]>;
export function strokes(text: string, x: number, y: number, o: Hand = {}) {
  const { size = 3, slant = 18, space = 0, tall = 1, slope = 0, shake = 0, vary = 0, heavy = 1, blunt = false, seed: sd = 7 } = o, r = seed(sd * 7919 + 11), n = () => (r() - 0.5) * 2, out: { p: [number, number][]; w: number[] }[] = [], boxes: [number, number][] = [];
  const k = Math.tan((slant * Math.PI) / 180) - 0.32, up = Math.tan((slope * Math.PI) / 180); let at = 0;
  for (const c of text) {
    if (c === ' ') { at += 7 + space * 2 + n() * vary * 3; continue; }
    const [w, ss] = G[c], sx = 1 + n() * vary * 0.14, sy = 1 + n() * vary * 0.12, dy = n() * vary * 0.9, lean = n() * vary * 0.09, from = at; let a = n() * 6, b = n() * 6, e1 = 0, e2 = 0;
    for (const s of ss) {
      const q: [number, number][] = []; for (let i = 0; i < s.length; i += 2) q.push([s[i], s[i + 1]]);
      const p: [number, number][] = [], ws: number[] = [], m = Math.max(1, q.length - 1) * 5;
      for (let i = 0; i <= m; i++) {
        const j = Math.min(q.length - 2, Math.floor(i / 5)), t = i / 5 - j, P = (z: number) => q[Math.max(0, Math.min(q.length - 1, z))], [A, B, C, D] = [P(j - 1), P(j), P(j + 1), P(j + 2)];
        const f = (u: number) => 0.5 * (2 * B[u] + (C[u] - A[u]) * t + (2 * A[u] - 5 * B[u] + 4 * C[u] - D[u]) * t * t + (3 * B[u] - A[u] - 3 * C[u] + D[u]) * t * t * t);
        a = a * 0.93 + n() * 0.5; b = b * 0.93 + n() * 0.5; e1 = e1 * 0.62 + n() * 0.5; e2 = e2 * 0.62 + n() * 0.5; let X = f(0) * sx, Y = (f(1) - 9) * sy; if (Y < -9) Y = -9 + (Y + 9) * tall; if (Y > 0) Y *= tall;
        X += a * vary * 0.09 + e1 * shake; Y += b * vary * 0.09 + dy + e2 * shake; X = at + X - Y * (k + lean); p.push([x + X * size, y + (Y - X * up) * size]);
        const down = C[1] - B[1], e = blunt ? 1 : Math.min(1, 0.35 + Math.min(i, m - i) / 5); ws.push(size * 0.36 * heavy * e * (1 + (blunt ? 0.12 : 0.55) * Math.max(-0.7, Math.min(1, down / 4))));
      }
      out.push({ p, w: ws });
    }
    at += w * sx + space + n() * vary * 0.8; boxes.push([x + from * size, x + at * size]);
  }
  return { out, boxes, width: at * size };
}
/** One closed outline for each stroke, ready for an SVG path. */
export const ink = (list: { p: [number, number][]; w: number[] }[]) => list.map(({ p, w }) => {
  const L: string[] = [], R: string[] = []; p.forEach(([x, y], i) => { const [ax, ay] = p[Math.max(0, i - 1)], [bx, by] = p[Math.min(p.length - 1, i + 1)], d = Math.hypot(bx - ax, by - ay) || 1, u = (-(by - ay) / d) * w[i], v = ((bx - ax) / d) * w[i]; L.push(`${(x + u).toFixed(1)} ${(y + v).toFixed(1)}`); R.unshift(`${(x - u).toFixed(1)} ${(y - v).toFixed(1)}`); }); return `M${[...L, ...R].join('L')}Z`; }).join('');
/** The largest size, up to the one asked for, at which the words fit the space. */
export const fit = (text: string, max: number, o: Hand = {}) => { const s = o.size ?? 3; return { ...o, size: Math.min(s, (s * max) / strokes(text, 0, 0, { ...o, vary: 0 }).width) }; };
export const write = (text: string, x: number, y: number, o: Hand = {}) => ink(strokes(text, x, y, o).out);
