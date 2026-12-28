import { btn, h, say } from '../lib/ui';
import { int, mix } from '../lib/bench';
import { fit, write } from '../lib/pen';
/** Six signatures of one name. Two are exactly alike, which natural writing never is. */
export default (el: HTMLElement) => {
  const s = say(), grid = h('div', { class: 'six8' }), over = h('div', { class: 'draw over8' }), next = btn('New set', () => start()); let sel: number[] = [], art: string[] = [], twin: number[] = [], tries = 0;
  const NAMES = ['Asha Rao', 'R Verma', 'Leela Das', 'K Menon', 'Farah Ali'];
  const start = () => {
    const name = NAMES[int(0, 4)], base = int(1, 90), order = mix([0, 0, 1, 2, 3, 4]); sel = []; tries = 0; next.hidden = true; twin = order.flatMap((v, i) => (v === 0 ? [i] : []));
    art = order.map((v) => write(name, 24, 84, { ...fit(name, 300, { size: 2.9 }), vary: 0.9, slant: 20, seed: base * 10 + v })); s.textContent = 'One signature was traced from another. Select two, and compare the overlay.'; el.dataset.a = twin.join();
    grid.replaceChildren(...art.map((d, i) => h('button', { type: 'button', 'aria-label': `Signature ${i + 1}`, 'aria-pressed': 'false', onclick: () => tap(i), html: `<svg viewBox="0 0 360 130" aria-hidden="true"><path d="${d}"/></svg><b>${i + 1}</b>` }))); draw();
  };
  const draw = () => { grid.querySelectorAll('button').forEach((b, i) => { b.setAttribute('aria-pressed', String(sel.includes(i))); b.classList.toggle('yes', !next.hidden && twin.includes(i)); }); over.innerHTML = `<svg viewBox="0 0 360 130" role="img" aria-label="${sel.length ? `Overlay of ${sel.map((x) => x + 1).join(' and ')}` : 'Empty overlay'}">${sel.map((i, k) => `<path class="o${k}" d="${art[i]}"/>`).join('')}</svg>`; };
  const tap = (i: number) => {
    if (!next.hidden) return; sel = sel.includes(i) ? sel.filter((x) => x !== i) : sel.length === 2 ? [i] : [...sel, i];
    if (sel.length === 2) { tries++; const ok = sel.every((x) => twin.includes(x)); next.hidden = !ok; s.replaceChildren(h('strong', {}, ok ? 'They coincide in every part. ' : 'Natural variation. '), ok ? `One was traced from the other, or both from a third. Comparisons made: ${tries}.` : 'The two lines separate at several places.'); } else s.textContent = 'Select a second signature.'; draw();
  };
  el.append(h('div', { class: 'vary8' }, grid, h('div', { class: 'side' }, over, s, next))); start();
};
