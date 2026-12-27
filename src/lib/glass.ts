/** Broken glass, drawn from a point of impact: radial cracks, the arcs between them, and the pieces they enclose. */
import { rng } from './lips';
export type P = [number, number];
const f = (n: number) => n.toFixed(1), line = (p: P[]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');
export type Break = { rays: P[][]; shards: string[]; mids: P[]; radial: string; rings: string };
export function shatter(seed: number, cx: number, cy: number, W: number, H: number, n = 7, bend = 0.05): Break {
  const r = rng(seed), off = r() * 6.28, as = Array.from({ length: n }, (_, i) => off + ((i + (r() - 0.5) * 0.45) / n) * Math.PI * 2);
  const edge = (a: number): P => { const c = Math.cos(a), s = Math.sin(a), t = Math.min(c > 0 ? (W - cx) / c : c < 0 ? -cx / c : 1e9, s > 0 ? (H - cy) / s : s < 0 ? -cy / s : 1e9); return [cx + c * t, cy + s * t]; };
  const rays = as.map((a) => { const [ex, ey] = edge(a), dx = ex - cx, dy = ey - cy; return [0, 0.22, 0.5, 0.78, 1].map((t): P => { const j = t === 0 || t === 1 ? 0 : (r() - 0.5) * 2 * bend; return [cx + dx * t - dy * j, cy + dy * t + dx * j]; }); });
  const ang = (x: number, y: number, from: number) => { let a = Math.atan2(y - cy, x - cx) - from; while (a < 0) a += Math.PI * 2; return a % (Math.PI * 2); };
  const corners: P[] = [[0, 0], [W, 0], [W, H], [0, H]], mids: P[] = [];
  const shards = rays.map((ray, i) => { const nx = rays[(i + 1) % n], gap = ang(...(nx[4] as P), as[i]), cs = corners.filter((c) => ang(...c, as[i]) < gap).sort((a, b) => ang(...a, as[i]) - ang(...b, as[i])), pts = [...ray, ...cs, ...[...nx].reverse()], out = [...ray.slice(2), ...cs, ...nx.slice(2)]; mids.push([out.reduce((s, p) => s + p[0], 0) / out.length, out.reduce((s, p) => s + p[1], 0) / out.length]); return `${line(pts)}Z`; });
  const at = (ray: P[], R: number): P | null => { for (let i = 1; i < ray.length; i++) { const a = Math.hypot(ray[i - 1][0] - cx, ray[i - 1][1] - cy), b = Math.hypot(ray[i][0] - cx, ray[i][1] - cy); if (R <= b) { const t = (R - a) / (b - a); return [ray[i - 1][0] + (ray[i][0] - ray[i - 1][0]) * t, ray[i - 1][1] + (ray[i][1] - ray[i - 1][1]) * t]; } } return null; };
  const m = Math.min(W, H); let rings = '';
  for (const R of [0.13, 0.27, 0.45]) rays.forEach((ray, i) => { const k = m * R * (0.88 + r() * 0.24), a = at(ray, k), b = at(rays[(i + 1) % n], k * (0.94 + r() * 0.12)); if (a && b && r() > R * 0.7) rings += line([a, [(a[0] + b[0]) / 2 * 1.0 + (((a[0] + b[0]) / 2) - cx) * 0.06, (a[1] + b[1]) / 2 + (((a[1] + b[1]) / 2) - cy) * 0.06], b]); });
  return { rays, shards, mids, radial: rays.map(line).join(''), rings };
}
/** Ends a crack where it first meets any of the given cracks. Returns the crack and whether it was stopped. */
export function stopAt(ray: P[], by: P[][]): [P[], boolean] {
  const out: P[] = [ray[0]];
  for (let i = 1; i < ray.length; i++) { const [a, b] = [ray[i - 1], ray[i]]; let best = 2, hit: P = b; for (const o of by) for (let k = 1; k < o.length; k++) { const [c, d] = [o[k - 1], o[k]], q = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0]); if (!q) continue; const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / q, u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / q; if (t >= 0 && t <= 1 && u >= 0 && u <= 1 && t < best) { best = t; hit = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; } } out.push(hit); if (best <= 1) return [out, true]; }
  return [out, false];
}
export const path = line;
/** Rib marks on the edge of a crack: square to the face where the crack began, sweeping towards the other. */
export const ribs = (x: number, y: number, w: number, hh: number, start: 'l' | 'r', n = 9) => { const a = start === 'l' ? x : x + w, d = start === 'l' ? 1 : -1; let s = ''; for (let i = 0; i < n; i++) { const t = y + ((i + 0.35) * hh) / n; s += `M${f(a)} ${f(t)}C${f(a + d * w * 0.5)} ${f(t)} ${f(a + d * w * 0.86)} ${f(t + hh * 0.06)} ${f(a + d * w * 0.985)} ${f(Math.min(y + hh, t + hh * 0.2))}`; } return s; };
