import { btn, h, say } from '../lib/ui';
const A: [string, string][] = [['Mathieu Orfila', 'Toxicology'], ['Oscar Amoedo', 'Odontology'], ['Thomas Dwight', 'Anthropology'], ['Alphonse Bertillon', 'Anthropometry'], ['Calvin Goddard', 'Ballistics'], ['Albert Osborn', 'Questioned documents'], ['Rudolf Virchow', 'Pathology'], ['Alec Jeffreys', 'DNA']];
export default function (el: HTMLElement) {
  const s = say(), a = h('div', { class: 'col' }), b = h('div', { class: 'col' }), again = btn('Start again', () => start()); let sel: HTMLButtonElement | null = null, left = 0, miss = 0;
  const tap = (x: HTMLButtonElement) => {
    if (!sel || sel.parentElement === x.parentElement) { const same = sel === x; sel?.setAttribute('aria-pressed', 'false'); sel = same ? null : x; sel?.setAttribute('aria-pressed', 'true'); return; }
    const [p, q] = sel.dataset.side === 'a' ? [sel, x] : [x, sel], ok = p.dataset.i === q.dataset.i; sel.setAttribute('aria-pressed', 'false'); sel = null;
    if (!ok) { miss++; s.textContent = `${p.textContent} is not linked with ${q.textContent}.`; [p, q].forEach((e) => e.animate([{ translate: '0' }, { translate: '-5px' }, { translate: '5px' }, { translate: '0' }], 200)); return; }
    [p, q].forEach((e) => { e.disabled = true; }); left--; s.textContent = left ? `Correct: ${p.textContent}, ${q.textContent}.` : miss ? `Complete, with ${miss} ${miss === 1 ? 'error' : 'errors'}.` : 'Complete, without error.'; again.hidden = !!left;
  };
  const start = () => { left = A.length; miss = 0; sel = null; again.hidden = true; s.textContent = 'Select a person, then a branch.'; ([[a, 0, 'a'], [b, 1, 'b']] as const).forEach(([box, k, side]) => box.replaceChildren(...A.map((x, i) => [x[k], i] as const).sort(() => Math.random() - 0.5).map(([t, i]) => h('button', { type: 'button', 'aria-pressed': 'false', 'data-i': i, 'data-side': side, onclick: (e: Event) => tap(e.currentTarget as HTMLButtonElement) }, t)))); };
  el.append(h('div', { class: 'who' }, s, h('div', { class: 'cols' }, a, b), again)); start();
}
