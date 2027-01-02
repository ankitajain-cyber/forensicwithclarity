import { btn, h, say } from './ui';
type Slider = { el: HTMLElement; v: number };
/** The reader sets one or more sliders to answer a question. The drawing follows the sliders, and the reason comes after the check. */
export function target<T>(el: HTMLElement, sl: Slider[], art: HTMLElement, o: { word: string; make: (n: number) => T; ask: (x: T) => string; ans: (x: T) => number[]; near: number[]; ok?: (x: T) => boolean; miss: (x: T) => string; why: (x: T) => string; draw: (x: T, done: boolean) => void; more?: Node[] }) {
  let x: T, i = 0, bad = 0, done = false; const s = say(), check = btn('Check', () => test()), show = btn('Show the answer', () => { o.ans(x).forEach((v, k) => { sl[k].v = v; }); end('Answer: '); }), next = btn(`Next ${o.word}`, () => { i++; open(); });
  const end = (t: string) => { done = true; o.draw(x, true); s.replaceChildren(h('strong', {}, t), o.why(x)); check.hidden = show.hidden = true; next.hidden = false; next.focus({ preventScroll: true }); };
  const test = () => { if (o.ok ? o.ok(x) : o.ans(x).every((v, k) => Math.abs(sl[k].v - v) <= o.near[k] + 1e-6)) { end('Correct. '); return; } bad++; show.hidden = bad < 2; s.textContent = o.miss(x); };
  const open = () => { x = o.make(i); bad = 0; done = false; el.dataset.a = o.ans(x).join(','); s.textContent = o.ask(x); check.hidden = false; show.hidden = next.hidden = true; o.draw(x, false); };
  el.append(h('div', { class: 'two fig-body' }, art, h('div', { class: 'side' }, s, ...sl.map((k) => k.el), ...(o.more ?? []), h('div', { class: 'act14' }, check, show, next)))); open();
  return { draw: () => { if (!done) o.draw(x, false); } };
}
/** The layout for a figure that is drawn and answered with buttons. */
export const beside = (art: HTMLElement, r: { n: HTMLElement; s: HTMLElement; row: HTMLElement; next: HTMLElement }, ...more: Node[]) => h('div', { class: 'two fig-body' }, art, h('div', { class: 'side' }, r.n, r.s, ...more, r.row, r.next));
export const pan = (label: string, hh = 380) => { const d = h('div', { class: 'draw pan14', html: `<svg viewBox="0 0 600 ${hh}" role="img" aria-label="${label}"></svg>` }); return { el: d, set: (t: string) => { d.querySelector('svg')!.innerHTML = `<rect class="bk" width="600" height="${hh}"/>${t}`; } }; };
export const tx = (x: number, y: number, t: string | number, c = '', a = 'middle') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${t}</text>`;
