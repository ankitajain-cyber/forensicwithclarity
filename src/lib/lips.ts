/** A drawn lip print. Points are given by position along the lip (t, -1 to 1) and from the mouth line to the outer edge (s, 0 to 1). */
export type Lip = 'u' | 'l';
export type Type = 'I' | "I'" | 'II' | 'III' | 'IV' | 'V';
export type Area = { id: string; name: string; lip: Lip; a: number; b: number };
export type Groove = { lip: Lip; t: number; type: Type; d: string; w: number };
export const TYPES: Type[] = ['I', "I'", 'II', 'III', 'IV', 'V'];
export const VIEW = '0 0 1000 560';
const T = 1 / 3;
export const AREAS: Area[] = [
  { id: 'UL', name: 'Upper left', lip: 'u', a: -1, b: -T }, { id: 'UM', name: 'Upper middle', lip: 'u', a: -T, b: T }, { id: 'UR', name: 'Upper right', lip: 'u', a: T, b: 1 },
  { id: 'LL', name: 'Lower left', lip: 'l', a: -1, b: -T }, { id: 'LM', name: 'Lower middle', lip: 'l', a: -T, b: T }, { id: 'LR', name: 'Lower right', lip: 'l', a: T, b: 1 },
];
export const rng = (seed: number) => () => { seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
const bump = (t: number, w: number) => Math.exp(-((t / w) ** 2)), arch = (t: number, p: number, q: number) => Math.max(0, 1 - Math.abs(t) ** p) ** q;
const seam = (t: number) => 252 + 20 * bump(t, 0.2) - 12 * arch(t, 2, 1);
export function at(lip: Lip, t: number, s: number): [number, number] {
  const mouth = lip === 'u' ? seam(t) : seam(t) + 16 * arch(t, 6, 1), edge = lip === 'u' ? 252 - 206 * arch(t, 1.55, 1.05) + 46 * bump(t, 0.12) : 258 + 232 * arch(t, 2.2, 0.92);
  return [500 + 470 * t * (0.965 + 0.035 * s), mouth + (edge - mouth) * s];
}
const f = (n: number) => n.toFixed(1), join = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'}${f(p[0])} ${f(p[1])}`).join('');
/** The outline of part of a lip. */
export function region(lip: Lip, a = -1, b = 1) {
  const n = Math.round(44 * (b - a)) + 2, k = Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
  return `${join([...k.map((t) => at(lip, t, 1)), ...k.reverse().map((t) => at(lip, t, 0))])}Z`;
}
/** A line through (t, s) points, with the small irregularities of skin. */
function line(lip: Lip, pts: [number, number][], r: () => number, rough = 1) {
  const out: [number, number][] = [];
  for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]], n = Math.max(2, Math.ceil(Math.hypot((a[0] - b[0]) * 470, (a[1] - b[1]) * 200) / 26)); for (let j = i === 1 ? 0 : 1; j <= n; j++) { const q = j / n, p = at(lip, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q); out.push([p[0] + (r() - 0.5) * 4.4 * rough, p[1] + (r() - 0.5) * 2 * rough]); } }
  return join(out);
}
/** One groove of the given type, as SVG path data. */
export function groove(type: Type, lip: Lip, t: number, r: () => number, size = 1): string {
  const L = (...p: [number, number][]) => line(lip, p, r), k = 0.03 * size, tilt = (r() - 0.5) * 0.02;
  if (type === 'I') return L([t, -0.02], [t + tilt, 1.02]);
  if (type === "I'") { const a = 0.12 + r() * 0.3, b = a + 0.3 + r() * 0.12; return L([t, a], [t + tilt, b]); }
  if (type === 'II') { const m = 0.36 + r() * 0.14, up = r() > 0.3; return up ? L([t, -0.02], [t, m], [t - k, 0.98]) + L([t, m], [t + k, 0.96]) : L([t, 1.02], [t, m], [t - k, 0.04]) + L([t, m], [t + k, 0.04]); }
  if (type === 'III') return L([t - k, 0.1], [t + k, 0.9]) + L([t + k, 0.14], [t - k, 0.86]);
  if (type === 'IV') { let d = ''; const w = 0.052 * size, c = 0.024 * size; for (let i = -2; i <= 2; i++) d += L([t + i * c, 0.12], [t + i * c + tilt, 0.88]); for (let i = 0; i < 5; i++) { const s = 0.2 + i * 0.15; d += L([t - w, s], [t + w, s + (r() - 0.5) * 0.05]); } return d; }
  let d = ''; for (let i = 0; i < 9; i++) { const p = at(lip, t + (r() - 0.5) * 0.075 * size, 0.12 + r() * 0.76), a = r() * 6.3, n = r() > 0.5 ? 0.1 : 9 + r() * 8; d += `M${f(p[0])} ${f(p[1])}q${f(Math.cos(a) * n)} ${f(Math.sin(a) * n - 5 * (n > 1 ? 1 : 0))} ${f(Math.cos(a) * n * 1.6)} ${f(Math.sin(a) * n * 1.6)}`; } return d;
}
export type Print = { seed: number; main: Record<string, Type>; grooves: Groove[] };
/** A whole print. `main` gives the predominant type in each of the six areas. */
export function makePrint(seed: number, main?: Record<string, Type>): Print {
  const r = rng(seed), any = () => TYPES[Math.floor(r() * 6)], m = main ?? Object.fromEntries(AREAS.map((a) => [a.id, any()])), grooves: Groove[] = [];
  for (const a of AREAS) {
    const wide = m[a.id] === 'IV' || m[a.id] === 'V' ? 0.115 : m[a.id] === 'II' || m[a.id] === 'III' ? 0.078 : 0.05, lo = Math.max(a.a, -0.93), hi = Math.min(a.b, 0.93), n = Math.round((hi - lo) / wide);
    for (let i = 0; i < n; i++) { const odd = n > 5 && r() < 0.14, type = odd ? (r() > 0.5 ? "I'" : 'I') : m[a.id], t = lo + ((i + 0.5 + (r() - 0.5) * 0.24) * (hi - lo)) / n; grooves.push({ lip: a.lip, t, type, d: groove(type, a.lip, t, r), w: 2.6 + r() * 2.6 }); }
  }
  return { seed, main: m, grooves };
}
/** Paints a print on a canvas whose context is already scaled to the 1000 by 560 drawing. */
export function paintPrint(c: CanvasRenderingContext2D, p: Print, colour: string, alpha = 1) {
  const o = document.createElement('canvas'); o.width = 1000; o.height = 560; const g = o.getContext('2d')!, r = rng(p.seed + 9);
  g.fillStyle = colour; for (const l of ['u', 'l'] as Lip[]) g.fill(new Path2D(region(l)));
  g.globalCompositeOperation = 'destination-out'; g.lineCap = g.lineJoin = 'round'; for (const v of p.grooves) { g.lineWidth = v.w; g.stroke(new Path2D(v.d)); }
  for (let i = 0; i < 700; i++) { const q = at(r() > 0.5 ? 'u' : 'l', r() * 2 - 1, r() ** 0.6); g.globalAlpha = 0.25 + r() * 0.5; g.beginPath(); g.arc(q[0], q[1], r() * 2.3, 0, 7); g.fill(); }
  c.save(); c.globalAlpha = alpha; c.drawImage(o, 0, 0); c.restore();
}

/** Draws the prints on the subject and note pages, and links each area to its note. */
export function mountLips() {
  const ctx = (cv: HTMLCanvasElement) => { const c = cv.getContext('2d')!; c.setTransform(cv.width / 1000, 0, 0, cv.width / 1000, 0, 0); c.clearRect(0, 0, 1000, 560); return c; };
  const dark = () => document.documentElement.dataset.theme === 'dark';
  document.querySelectorAll<HTMLCanvasElement>('canvas[data-lip]:not([data-on])').forEach((cv) => {
    cv.dataset.on = ''; const n = +cv.dataset.lip!, box = cv.closest<HTMLElement>('[data-lips]'); let seed = 11;
    const draw = () => { const c = ctx(cv), p = makePrint(n ? 40 + n : seed, !n && seed === 11 ? { UL: 'II', UM: 'I', UR: 'III', LL: 'IV', LM: 'II', LR: "I'" } : undefined);
      if (n) { const a = AREAS[n - 1]; if (a) { c.fillStyle = '#ffcd1a'; c.fill(new Path2D(region(a.lip, a.a, a.b))); } paintPrint(c, p, dark() ? '#c22a62' : '#c4124f'); }
      else { paintPrint(c, p, '#c4124f'); c.save(); c.globalCompositeOperation = 'destination-out'; c.lineWidth = 7; for (const l of ['u', 'l'] as Lip[]) for (const t of [-T, T]) c.stroke(new Path2D(join([at(l, t, -0.1), at(l, t, 1.1)]))); c.restore(); } };
    draw(); if (n) new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    if (!box) return;
    const light = (i?: string) => box.querySelectorAll('.under path, li a').forEach((e) => e.classList.toggle('on', (e as HTMLElement).dataset.i === i));
    box.querySelectorAll<HTMLElement>('a[data-i]').forEach((a) => { a.addEventListener('pointerenter', () => light(a.dataset.i)); a.addEventListener('pointerleave', () => light()); a.addEventListener('focus', () => light(a.dataset.i)); a.addEventListener('blur', () => light()); });
    box.querySelector('.again')!.addEventListener('click', () => { seed += 1 + Math.floor(Math.random() * 9999); draw(); cv.style.animation = 'none'; void cv.offsetWidth; cv.style.animation = ''; });
  });
}
