import { btn, calm, h, say, svg } from '../lib/ui';
const PARTS: Record<string, [string, string, [string, number][]]> = {
  plasma: ['Plasma, about 55%', 'A straw-coloured liquid. It carries the proteins, electrolytes, nutrients, gases, hormones and waste products.', [['Water', 91.5], ['Plasma proteins', 7], ['Other solutes', 1.5]]],
  white: ['White cells and platelets', 'Together these make up only 1% of the cells, and settle as a thin pale layer between plasma and red cells.', [['White cells and platelets', 1], ['Red cells', 99]]],
  red: ['Red cells', 'Red cells number about 5 × 10⁶ per µL and make up 99% of the cellular fraction. All cells together occupy about 45% of the blood.', [['Red cells', 99], ['White cells and platelets', 1]]],
};
export default function (el: HTMLElement) {
  const art = svg('0 0 260 470', 'A tube of blood', '<defs><clipPath id="tube"><path d="M70 40V370a60 60 0 0 0 120 0V40Z"/></clipPath></defs><g data-tube><g clip-path="url(#tube)"><rect x="70" y="40" width="120" height="400" fill="#fff" fill-opacity=".5"/><rect data-l="plasma" x="70" y="80" width="120" height="200" fill="#efc765"/><rect data-l="white" x="70" y="276" width="120" height="8" fill="#fff5ee"/><rect data-l="red" x="70" y="284" width="120" height="160" fill="#a30d16"/><rect data-mix x="70" y="80" width="120" height="364" fill="#b3131d"/></g><path d="M70 40V370a60 60 0 0 0 120 0V40" fill="none" stroke="currentColor" stroke-width="5"/><rect x="58" y="18" width="144" height="30" fill="#5b3a86"/><path d="M178 120h12M178 180h12M178 240h12M178 300h12M178 360h12" stroke="currentColor" stroke-width="3"/></g>', 'tall');
  const out = h('p', { class: 'big', role: 'status' }, 'Whole blood'), s = say(), bars = h('div', { class: 'shares' }); s.textContent = 'Cells and plasma are evenly mixed. Spin the tube to separate them by density.';
  const mix = art.querySelector<SVGElement>('[data-mix]')!, tube = art.querySelector<SVGElement>('[data-tube]')!, layers = h('div', { class: 'pick', hidden: true }, h('div', {}, ([['plasma', 'Plasma'], ['white', 'White cells and platelets'], ['red', 'Red cells']] as const).map(([k, t]) => h('button', { type: 'button', 'data-k': k, onclick: () => show(k) }, t))));
  const show = (k: string) => { const [n, t, sh] = PARTS[k]; out.textContent = n; s.textContent = t; bars.replaceChildren(...sh.map(([a, v]) => h('div', {}, h('span', {}, a, h('b', {}, `${v}%`)), h('i', { style: `--v:${v / 100}` })))); layers.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === k))); };
  let spun = false;
  const go = btn('Spin the tube', () => {
    if (spun) { spun = false; mix.style.opacity = '1'; layers.hidden = true; bars.replaceChildren(); go.textContent = 'Spin the tube'; out.textContent = 'Whole blood'; s.textContent = 'The sample is mixed again.'; return; }
    go.disabled = true; const ms = calm() ? 1 : 2600; tube.style.transformOrigin = '130px 235px'; tube.animate([{ transform: 'rotate(0) scale(1)' }, { transform: 'rotate(720deg) scale(.62)', offset: 0.3 }, { transform: 'rotate(2520deg) scale(.62)', offset: 0.75 }, { transform: 'rotate(2880deg) scale(1)' }], { duration: ms, easing: 'ease-in-out' });
    setTimeout(() => { mix.style.opacity = '0'; }, ms * 0.5); setTimeout(() => { spun = true; go.disabled = false; go.textContent = 'Mix again'; layers.hidden = false; show('plasma'); }, ms);
  });
  art.querySelectorAll<SVGElement>('[data-l]').forEach((r) => r.addEventListener('click', () => spun && show(r.dataset.l!)));
  el.append(h('div', { class: 'two fig-body' }, art, h('div', { class: 'side' }, go, layers, out, s, bars)));
}
