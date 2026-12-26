import { btn, h, onTheme, say } from '../lib/ui';
import { region } from '../lib/lips';
type P = [number, number];
/** Straight, curved, angled or sine-shaped, from how far the line leaves its chord and where it turns. */
export function kind(raw: P[]): 'straight' | 'curved' | 'angled' | 'sine' | null {
  const seg = raw.slice(1).map((p, i) => Math.hypot(p[0] - raw[i][0], p[1] - raw[i][1])), len = seg.reduce((a, b) => a + b, 0); if (len < 60) return null;
  const N = 40, pts: P[] = []; let i = 0, run = 0; for (let k = 0; k <= N; k++) { const want = (len * k) / N; while (i < seg.length - 1 && run + seg[i] < want) run += seg[i++]; const q = seg[i] ? Math.min(1, (want - run) / seg[i]) : 0; pts.push([raw[i][0] + (raw[i + 1][0] - raw[i][0]) * q, raw[i][1] + (raw[i + 1][1] - raw[i][1]) * q]); }
  const sm = pts.map((_, j) => { const w = pts.slice(Math.max(0, j - 1), j + 2); return [w.reduce((a, p) => a + p[0], 0) / w.length, w.reduce((a, p) => a + p[1], 0) / w.length] as P; });
  const [a, b] = [sm[0], sm[N]], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, off = sm.map((p) => ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])) / L), up = Math.max(...off), down = -Math.min(...off), big = Math.max(up, down), small = Math.min(up, down);
  if (big / len < 0.045) return 'straight'; if (small / big > 0.3) return 'sine';
  // An angle is two straight parts that meet. A curve follows an arc. The better fit decides.
  const dev = (i0: number, i1: number) => { let e = 0; const [p, q] = [sm[i0], sm[i1]], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; for (let j = i0; j <= i1; j++) e += (((q[0] - p[0]) * (sm[j][1] - p[1]) - (q[1] - p[1]) * (sm[j][0] - p[0])) / l) ** 2; return e; };
  let two = Infinity; for (let j = 6; j <= N - 6; j++) two = Math.min(two, dev(0, j) + dev(j, N));
  const u = sm.map((p) => ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (L * L)), f = u.map((v) => v * (1 - v)), k = f.reduce((x, v, j) => x + v * off[j], 0) / f.reduce((x, v) => x + v * v, 0), arc = off.reduce((x, o, j) => x + (o - k * f[j]) ** 2, 0);
  return two < arc * 0.8 ? 'angled' : 'curved';
}
const SAY = { straight: ['Straight line', 'The groove keeps close to the direct path between its ends.'], curved: ['Curved line', 'It bends to one side, and the bend is spread along its length.'], angled: ['Angled line', 'It bends to one side, and nearly all of the bend is at one point.'], sine: ['Sine-shaped line', 'It bends first to one side of the direct path and then to the other.'] };
export default function (el: HTMLElement) {
  const cv = h('canvas', { width: 1000, height: 560, role: 'img', 'aria-label': 'A lip on which a groove can be drawn', class: 'live lipcv', style: 'touch-action:none' }), c = cv.getContext('2d')!, out = h('p', { class: 'big', role: 'status' }, 'Draw a line across the lip'), s = say(); let pts: P[] = [], on = false;
  const paint = () => { const dark = document.documentElement.dataset.theme === 'dark'; c.clearRect(0, 0, 1000, 560); c.fillStyle = dark ? '#c22a62' : '#d93a70'; for (const l of ['u', 'l'] as const) c.fill(new Path2D(region(l))); if (pts.length < 2) return; c.lineJoin = c.lineCap = 'round'; for (const [w, k] of [[17, '#fff'], [9, '#2b0714']] as const) { c.lineWidth = w; c.strokeStyle = k; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(...p) : c.moveTo(...p))); c.stroke(); } };
  const pos = (e: PointerEvent): P => { const r = cv.getBoundingClientRect(); return [((e.clientX - r.left) / r.width) * 1000, ((e.clientY - r.top) / r.height) * 560]; };
  const judge = () => { const k = kind(pts); out.textContent = k ? SAY[k][0] : 'Draw a longer line'; s.textContent = k ? SAY[k][1] : ''; };
  cv.addEventListener('pointerdown', (e) => { on = true; pts = [pos(e)]; cv.setPointerCapture(e.pointerId); }); cv.addEventListener('pointermove', (e) => { if (!on) return; const p = pos(e), q = pts.at(-1)!; if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 3) { pts.push(p); paint(); } });
  const end = () => { if (!on) return; on = false; if (pts.length > 1) judge(); else pts = []; }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
  const demo: Record<string, (t: number) => number> = { Straight: () => 0, Curved: (t) => Math.sin(t * Math.PI) * 66, Angled: (t) => (0.5 - Math.abs(t - 0.5)) * 150, Sine: (t) => Math.sin(t * Math.PI * 2) * 42 };
  el.append(cv, out, s, h('div', { class: 'pool' }, Object.entries(demo).map(([n, f]) => btn(n === 'Sine' ? 'Show a sine-shaped line' : `Show ${n === 'Angled' ? 'an' : 'a'} ${n.toLowerCase()} line`, () => { pts = Array.from({ length: 41 }, (_, i) => [470 + f(i / 40), 285 + (i / 40) * 190] as P); paint(); judge(); }, '')))); paint(); onTheme(paint);
}
