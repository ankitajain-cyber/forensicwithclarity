import { btn, h, say } from '../lib/ui';
import { int, mix, one } from '../lib/bench';
import { fit, write } from '../lib/pen';
/** The genuine signature is above. The questioned one is genuine, simulated, traced or written without a model. */
const K = [['genuine', 'Genuine', 'The form varies slightly, and the line is free and tapered.'], ['simulated', 'Simulated by eye', 'The form is close. The line is slow, with tremor, even pressure and blunt ends.'], ['traced', 'Traced', 'The outline coincides with the model, but the line is drawn, and a guide line remains beside it.'], ['none', 'Without a model', 'The name is the same. The slant, the proportions and the spacing belong to another writer.']] as const;
export default (el: HTMLElement) => {
  const NAMES = ['Asha Rao', 'R Verma', 'Leela Das', 'K Menon', 'Farah Ali', 'N Pillai']; let at = 0, good = 0, bag: number[] = [], last = '';
  const pic = h('div', { class: 'draw fake8' }), s = say(), n = h('span', { class: 'left' }), row = h('div', { class: 'opts6' }), next = btn('Next', () => { at++; if (at === 8) at = good = 0; ask(); });
  const ask = () => {
    if (!at) bag = mix([0, 1, 2, 3, 0, 1, 2, 3]); const k = bag[at], nm = one(NAMES.filter((x) => x !== last)), sd = int(1, 900), o = { size: fit(nm, 480, { size: 3.5 }).size, slant: 22, vary: 0.8, heavy: 1.05 }; last = nm;
    const model = write(nm, 40, 130, { ...o, seed: sd }), q = k === 0 ? write(nm, 40, 310, { ...o, seed: sd + 1 }) : k === 1 ? write(nm, 40, 310, { ...o, seed: sd + 2, shake: 0.3, blunt: true, heavy: 1.15, vary: 0.95 }) : k === 2 ? write(nm, 40, 310, { ...o, seed: sd, shake: 0.16, blunt: true, heavy: 1.2 }) : write(nm, 40, 310, { ...o, seed: sd + 3, slant: one([-12, -4]), tall: 0.78, space: 2.5, vary: 0.6 });
    const guide = k === 2 ? `<path class="guide8" transform="translate(4 3)" d="${write(nm, 40, 310, { ...o, seed: sd, heavy: 0.35, blunt: true })}"/>` : '';
    pic.innerHTML = `<svg viewBox="0 0 600 380" role="img" aria-label="A genuine signature above a questioned signature"><path class="rl8" d="M20 134H580M20 314H580"/><text x="20" y="30">Genuine</text><text x="20" y="212">Questioned</text><path class="q8" d="${model}"/>${guide}<path class="q8" d="${q}"/></svg>`;
    n.textContent = `${at + 1} of 8`; s.textContent = 'Compare the form first, then the line.'; next.hidden = true; el.dataset.a = K[k][1];
    row.replaceChildren(...K.map(([, t], i) => h('button', { type: 'button', onclick: (e: Event) => { const ok = i === k; if (ok) good++; row.querySelectorAll('button').forEach((b, j) => { b.disabled = true; if (j === k) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${K[k][1]}. `), K[k][2], at === 7 ? ` ${good} of 8 correct.` : ''); next.textContent = at === 7 ? 'Start again' : 'Next'; next.hidden = false; next.focus({ preventScroll: true }); } }, t)));
  };
  el.append(h('div', { class: 'name6' }, pic, h('div', { class: 'side' }, n, s, row, next))); ask();
};
