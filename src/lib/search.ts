import { calm, h, pick, say, svg } from './ui';
/** A yard of 18 by 10 metres, drawn at 40 units to the metre. A searcher sees 0.625 m to each side of the path. */
const W = 720, H = 400, SEE = 25;
type P = [number, number];
export const METHODS: [string, string][] = [['line', 'Line'], ['grid', 'Grid'], ['zone', 'Zone'], ['spiral', 'Spiral'], ['wheel', 'Wheel']];
const rows = (x0: number, y0: number, w: number, hh: number): P[] => Array.from({ length: hh / 50 }, (_, i) => { const y = y0 + 25 + i * 50; return (i % 2 ? [[x0 + w, y], [x0, y]] : [[x0, y], [x0 + w, y]]) as P[]; }).flat();
/** Each method is a list of strokes. The searcher lifts off between strokes. */
export const route = (m: string): P[][] => {
  if (m === 'line') return [rows(0, 0, W, H)];
  if (m === 'grid') return [rows(0, 0, W, H), Array.from({ length: 15 }, (_, i) => { const x = Math.min(W - 20, 25 + i * 48.2); return (i % 2 ? [[x, H], [x, 0]] : [[x, 0], [x, H]]) as P[]; }).flat()];
  if (m === 'zone') return [0, 1].flatMap((r) => [0, 1, 2].map((c) => rows(c * 240, r * 200, 240, 200)));
  if (m === 'spiral') { const out: P[] = []; for (let a = 0; a <= 3.5 * 6.2832; a += 0.1) { const b = 175 - (a / 6.2832) * 50; out.push([360 + Math.cos(a) * (b + 160), 200 + Math.sin(a) * b]); } return [out]; }
  return Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 6.2832 + 0.1, c = Math.cos(a), s = Math.sin(a), r = Math.min(360 / Math.abs(c), 200 / Math.abs(s)); return [[360, 200], [360 + c * r, 200 + s * r]] as P[]; });
};
// The sixth thing lies behind a low ridge, so it is seen only when the searcher crosses the ridge.
export const THINGS: { at: P; name: string; ridge?: boolean }[] = [{ at: [36, 30], name: 'cartridge case' }, { at: [214, 118], name: 'button' }, { at: [330, 222], name: 'knife' }, { at: [480, 82], name: 'torn paper' }, { at: [566, 292], name: 'cigarette end' }, { at: [268, 324], name: 'shoeprint', ridge: true }, { at: [96, 236], name: 'paint flake' }, { at: [692, 368], name: 'key' }];
const near = (p: P, a: P, b: P) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l)); return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); };
export function survey(m: string) {
  const segs = route(m).flatMap((s) => s.slice(1).map((b, i) => [s[i], b] as [P, P])), len = segs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1])), total = len.reduce((x, y) => x + y, 0);
  let seen = 0, all = 0; for (let x = 5; x < W; x += 10) for (let y = 5; y < H; y += 10) { all++; if (segs.some(([a, b]) => near([x, y], a, b) <= SEE)) seen++; }
  const found = THINGS.map((t) => { let d = 0; for (let i = 0; i < segs.length; i++) { const [a, b] = segs[i]; if (near(t.at, a, b) <= SEE && (!t.ridge || Math.abs(b[1] - a[1]) > Math.abs(b[0] - a[0]) && len[i] > 60)) return (d + len[i] / 2) / total; d += len[i]; } return -1; });
  return { seen: Math.round((seen / all) * 100), metres: Math.round(total / 40), found, n: found.filter((f) => f >= 0).length };
}
const TELL: Record<string, string> = {
  line: 'The whole yard was covered, but from one direction only. A shoeprint behind a low ridge was missed.', grid: 'The yard was crossed in two directions. The shoeprint behind the ridge was seen on the second pass, at about twice the distance.',
  zone: 'Six searchers can work at the same time, each responsible for one zone. Here every zone was searched in one direction.', spiral: 'One searcher can manage alone. The corners were never reached.', wheel: 'The centre was searched many times. The gaps between the rays widen towards the edge.',
};
export function mountSearch(el: HTMLElement, table = true) {
  let run = 0; const done = new Map<string, ReturnType<typeof survey>>();
  const d = svg(`0 0 ${W} ${H}`, 'A yard seen from above, with the path of the searcher', `<rect class="yd" width="${W}" height="${H}"/><path class="ridge" d="M236 346q32 12 66 0"/><g data-path></g><g data-zones></g><g data-tags></g>`, 'yard'), $ = (k: string) => d.querySelector(`[data-${k}]`)!, s = say(), list = h('div', { class: 'tally' });
  const tag = (i: number, k: number) => { const [x, y] = THINGS[i].at; return `<g transform="translate(${Math.min(690, Math.max(30, x))} ${Math.min(372, Math.max(30, y))})"><path d="M-22 24L-15-24H15L22 24Z"/><text y="13" text-anchor="middle">${k}</text></g>`; };
  const go = (m: string) => {
    const me = ++run, r = survey(m), strokes = route(m), order = r.found.map((f, i) => [f, i]).filter(([f]) => f >= 0).sort((a, b) => a[0] - b[0]);
    const line = strokes.map((x) => `M${x.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}`).join('');
    $('path').innerHTML = `<path class="seen" d="${line}"/><path class="walk" d="${line}"/>`; $('zones').innerHTML = m === 'zone' ? '<path class="zn" d="M240 0V400M480 0V400M0 200H720"/>' : ''; $('tags').innerHTML = '';
    const ps = [...$('path').querySelectorAll('path')] as SVGPathElement[], L = ps[1].getTotalLength(); s.textContent = 'Searching.';
    const at = (t: number) => { ps.forEach((p) => { p.style.strokeDasharray = `${L * t} ${L}`; }); $('tags').innerHTML = order.filter(([f]) => f <= t).map(([, i], k) => tag(i, k + 1)).join(''); };
    const end = () => { ps.forEach((p) => { p.style.strokeDasharray = ''; }); at(1); ps.forEach((p) => { p.style.strokeDasharray = ''; }); done.set(m, r); s.replaceChildren(h('strong', {}, `${r.n} of ${THINGS.length} items found. `), TELL[m]); if (table) list.replaceChildren(h('div', { class: 'hd' }, h('span', {}, 'Method'), h('span', {}, 'Ground seen'), h('span', {}, 'Walked')), ...METHODS.filter(([k]) => done.has(k)).map(([k, t]) => { const q = done.get(k)!; return h('div', { class: k === m ? 'now' : '' }, h('strong', {}, t), h('span', {}, `${q.seen}%`), h('span', {}, `${q.metres} m`)); })); };
    if (calm()) return end(); let t0 = 0; const ms = 3600; const f = (now: number) => { if (me !== run) return; t0 ||= now; const t = Math.min(1, (now - t0) / ms); if (t >= 1) return end(); at(t); requestAnimationFrame(f); }; requestAnimationFrame(f);
  };
  const p = pick('Method', METHODS as [string, string][], '' as string, go); el.append(p.el, d, s, ...(table ? [list] : [])); s.textContent = 'Eight items lie in this yard. Choose a method and see which of them it finds.';
}
