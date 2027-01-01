import { btn, h, range, say, svg } from '../lib/ui'; import { mix } from '../lib/bench';
type S = 'wide' | 'narrow';
const A: [string, S, string][] = [
  ['Seeds of dhatura were mixed with food.', 'wide', 'Atropine and its relatives block the parasympathetic nerve to the iris.'],
  ['An organophosphate pesticide was swallowed.', 'narrow', 'Acetylcholine is not broken down, so the parasympathetic action goes on.'],
  ['An overdose of morphine.', 'narrow', 'Opiates give the pin-point pupil.'],
  ['The person is in sudden fear.', 'wide', 'The sympathetic system prepares the body for fight or flight.'],
  ['Atropine drops were used in an eye clinic.', 'wide', 'The drug is used for exactly this effect.'],
  ['The person rests in bright light.', 'narrow', 'This is the normal parasympathetic reflex.'],
];
export default (el: HTMLElement) => {
  let list = mix(A), i = 0, good = 0; const d = svg('0 0 600 330', 'An eye, with the pupil as set', `<clipPath id="eye10"><path d="M40 170Q170 40 310 44T560 180Q440 288 300 290T40 170Z"/></clipPath><g clip-path="url(#eye10)"><path class="wh" d="M0 0H600V330H0Z"/><circle class="ir" cx="302" cy="164" r="112"/><path class="if" d="${Array.from({ length: 60 }, (_, k) => { const a = (k * Math.PI) / 30; return `M${302 + Math.cos(a) * 30} ${164 + Math.sin(a) * 30}L${302 + Math.cos(a + 0.05) * 106} ${164 + Math.sin(a + 0.05) * 106}`; }).join('')}"/><circle class="pu" cx="302" cy="164" r="40"/><circle class="gl" cx="338" cy="122" r="15"/></g><path class="ld" d="M40 170Q170 40 310 44T560 180Q440 288 300 290T40 170Z"/><path class="ld" d="M60 120Q180 6 330 12T560 120"/>`, 'eye10');
  const q = h('p', { class: 'big' }), n = h('span', { class: 'left' }), s = say(), r = range('Pupil', 1, 9, 0.5, 4, (v) => `${v} mm`, () => { d.querySelector('.pu')!.setAttribute('r', String(r.v * 11)); });
  const check = btn('Check', () => { const [, k, why] = list[i], ok = k === 'wide' ? r.v >= 6 : r.v <= 2.5; if (ok) good++; r.v = k === 'wide' ? 8 : 1.5; d.querySelector('.pu')!.setAttribute('r', String(r.v * 11)); const end = i === list.length - 1; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `The pupil is ${k}. `), why, end ? ` ${good} of ${list.length} correct.` : ''); check.hidden = true; next.textContent = end ? 'Start again' : 'Next'; next.hidden = false; });
  const next = btn('Next', () => { i++; if (i === list.length) { i = good = 0; list = mix(A); } ask(); });
  const ask = () => { n.textContent = `${i + 1} of ${list.length}`; q.textContent = list[i][0]; el.dataset.a = list[i][1]; r.v = 4; d.querySelector('.pu')!.setAttribute('r', '44'); s.textContent = 'Set the pupil that you would expect to find.'; check.hidden = false; next.hidden = true; };
  el.append(h('div', { class: 'two fig-body' }, d, h('div', { class: 'side' }, n, q, r.el, s, check, next))); ask();
};
