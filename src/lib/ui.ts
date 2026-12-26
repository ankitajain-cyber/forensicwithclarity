/** Small building blocks shared by the interactive figures. */
type Kid = Node | string | null | undefined | false;
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, props: Record<string, any> = {}, ...kids: (Kid | Kid[])[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) { if (v === undefined || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'html') e.innerHTML = v; else e.setAttribute(k, v === true ? '' : String(v)); }
  e.append(...(kids.flat().filter((x) => x !== null && x !== undefined && x !== false) as (Node | string)[])); return e;
}
export function range(label: string, min: number, max: number, step: number, value: number, fmt: (v: number) => string, on: () => void) {
  const out = h('output', {}, fmt(value)), i = h('input', { type: 'range', min, max, step, value, 'aria-label': label });
  const show = () => { out.textContent = fmt(+i.value); i.setAttribute('aria-valuetext', fmt(+i.value)); }; i.addEventListener('input', () => { show(); on(); }); show();
  const box = h('label', { class: 'range' }, h('span', {}, label, out), i);
  return { el: box, get v() { return +i.value; }, set v(n: number) { i.value = String(n); show(); }, input: i };
}
export function pick<T extends string>(label: string, options: [T, string][], first: T, on: (v: T) => void) {
  let v = first; const bs = options.map(([k, t]) => h('button', { type: 'button', 'aria-pressed': String(k === first), onclick: () => { v = k; paint(); on(k); } }, t));
  const paint = () => bs.forEach((b, i) => b.setAttribute('aria-pressed', String(options[i][0] === v)));
  return { el: h('div', { class: 'pick', role: 'group', 'aria-label': label }, h('span', {}, label), h('div', {}, bs)), get v() { return v; }, set v(n: T) { v = n; paint(); } };
}
export const say = (cls = 'say') => h('p', { class: cls, role: 'status' });
export const btn = (t: string, on: () => void, cls = 'fwc-btn') => h('button', { type: 'button', class: cls, onclick: on }, t);
export const svg = (vb: string, label: string, inner: string, cls = '') => { const d = h('div', { class: `draw ${cls}`, html: `<svg viewBox="${vb}" role="${inner.includes('class="hot') || cls === 'smear' || cls === 'net' ? 'group' : 'img'}" aria-label="${label}">${inner}</svg>` }); return d; };
export const canvas = (w: number, hh: number, label: string) => h('canvas', { width: w, height: hh, role: 'img', 'aria-label': label, style: `aspect-ratio:${w}/${hh}` });
export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
/** Repaints a figure when the reader changes between light and dark. */
export const onTheme = (f: () => void) => new MutationObserver(f).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** One item at a time is assigned to a group, with the reason shown at once. */
export function sorter(root: HTMLElement, bins: [string, string][], items: [string, string, string][]) {
  let pile: typeof items = [], right = 0, done = 0;
  const q = h('p', { class: 'big' }), s = say(), left = h('span', { class: 'left' }), row = h('div', { class: 'bins' }), next = btn('Next', () => ask());
  const ask = () => {
    if (done === items.length) { q.textContent = `${right} of ${items.length} correct`; s.textContent = ''; row.hidden = true; next.hidden = false; next.textContent = 'Start again'; left.textContent = ''; done = -1; return; }
    if (done < 0 || !pile.length) { pile = [...items].sort(() => Math.random() - 0.5); right = done = 0; }
    const it = pile[done]; q.textContent = it[0]; s.textContent = ''; left.textContent = `${done + 1} of ${items.length}`; next.hidden = true; next.textContent = 'Next'; row.hidden = false;
    row.replaceChildren(...bins.map(([k, t]) => h('button', { type: 'button', 'data-k': k, onclick: (e: Event) => { const ok = k === it[1]; if (ok) right++; done++; row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.k === it[1]) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${bins.find((b) => b[0] === it[1])![1]}. `), it[2]); next.hidden = false; next.focus({ preventScroll: true }); } }, t)));
  };
  root.append(h('div', { class: 'sorter' }, left, q, row, s, next)); done = -1; ask();
}
