import { h, pick, say } from '../lib/ui';
/** Tone in black and white = reflected colour multiplied by what the filter passes. */
type C = [number, number, number];
const CASE: Record<string, { name: string; mark: C; back: C }> = {
  note: { name: 'Black powder on a blue label', mark: [28, 28, 32], back: [70, 120, 215] }, tile: { name: 'Blood on a red-brown floor', mark: [110, 16, 14], back: [176, 84, 60] }, wall: { name: 'Blood on a green wall', mark: [120, 18, 16], back: [84, 150, 96] },
};
const FIL: [string, string, C][] = [['none', 'None', [0.33, 0.45, 0.22]], ['red', 'Red', [1, 0.03, 0]], ['yellow', 'Yellow', [0.5, 0.48, 0.02]], ['green', 'Green', [0.04, 0.9, 0.06]], ['blue', 'Blue', [0, 0.06, 0.94]]];
const WHY: Record<string, string> = { note: 'The blue label passes a blue filter and becomes light. Black powder stays dark in every colour.', tile: 'Red would lighten both. Blood absorbs green very strongly, while the floor still reflects some of it.', wall: 'The green wall passes a green filter and becomes light, and the red blood becomes nearly black.' };
export default (el: HTMLElement) => {
  let k = 'note', f = 'none'; const q = h('p', { class: 'big' }), s = say(), A = h('div', { class: 'swatch9' }, h('i')), B = h('div', { class: 'swatch9' }, h('i')), u = `url(${import.meta.env.BASE_URL.replace(/\/?$/, '/')}prints/b-whorl.webp)`;
  [A, B].forEach((x) => (x.firstElementChild as HTMLElement).style.setProperty('--p', u));
  const p1 = pick('Subject', Object.entries(CASE).map(([a, b]) => [a, b.name]), 'note', (v) => { k = v; draw(); }), p2 = pick('Filter on the lens', FIL.map(([a, b]) => [a, b]), 'none', (v) => { f = v; draw(); });
  const tone = (c: C, w: C) => c.reduce((n, v, i) => n + v * w[i], 0), paint = (x: HTMLElement, m: string, b: string) => { x.style.background = b; (x.firstElementChild as HTMLElement).style.background = m; };
  const con = (id: string, w: C) => { const m = tone(CASE[id].mark, w), b = tone(CASE[id].back, w); return { m, b, v: Math.abs(m - b) / (m + b) }; };
  const draw = () => {
    const c = CASE[k], r = con(k, FIL.find((x) => x[0] === f)![2]), g = Math.min(2.2, 205 / Math.max(r.m, r.b)), gr = (v: number) => { const t = Math.round(v * g); return `rgb(${t} ${t} ${t})`; }; paint(A, `rgb(${c.mark})`, `rgb(${c.back})`); paint(B, gr(r.m), gr(r.b));
    const best = Math.max(...FIL.map((x) => con(k, x[2]).v)), good = r.v > best - 0.004; q.textContent = `Contrast ${Math.round(r.v * 100)} per cent`;
    s.textContent = good ? `The best of the five for this subject. ${WHY[k]}` : f === 'none' ? 'Without a filter, all colours contribute to the tone.' : r.b < 45 ? 'This filter blocks the colour of the background, so the background has become dark as well.' : r.v > best - 0.06 ? 'A strong separation, close to the best.' : 'Look for a colour that the mark absorbs and the background reflects.';
  };
  el.append(h('div', { class: 'pair' }, h('div', {}, h('strong', {}, 'As the eye sees it'), A), h('div', {}, h('strong', {}, 'In black and white'), B)), h('div', { class: 'ctl wide' }, p1.el, p2.el), q, s); draw();
};
