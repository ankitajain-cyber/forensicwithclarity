import { btn, h, say } from '../lib/ui';
import { finger, primary, slip, VALUE, type Pat } from '../lib/ten';
/** A ten-print slip is given, and the reader works out its primary. */
export default (el: HTMLElement) => {
  let p: Pat[] = [], done = 0, good = 0; const s = say(), hold = h('div', { class: 'hold7' }), tab = h('div', { class: 'sum7' }), run = h('span', { class: 'left' });
  const box = (l: string) => h('input', { type: 'number', min: 1, max: 32, inputmode: 'numeric', required: true, 'aria-label': l }), a = box('Numerator'), b = box('Denominator'), go = h('button', { class: 'fwc-btn' }, 'Check the fraction'), form = h('form', { class: 'frac7 ask7' }, h('div', {}, a, b), go), next = btn('Next person', () => ask());
  const ask = () => { do p = Array.from({ length: 10 }, () => { const r = Math.random(); return r < 0.36 ? 'whorl' : r < 0.92 ? 'loop' : 'arch'; }) as Pat[]; while (p.filter((x) => x === 'whorl').length < 2); hold.replaceChildren(slip(p)); tab.replaceChildren(); form.reset(); [a, b].forEach((i) => (i.disabled = false)); go.hidden = false; next.hidden = true; s.textContent = 'Find the whorls, add their values, and add one to each part.'; el.dataset.a = primary(p).join('/'); };
  form.addEventListener('submit', (e) => {
    e.preventDefault(); const [n, m] = primary(p), ok = +a.value === n && +b.value === m; done++; if (ok) good++; [a, b].forEach((i) => (i.disabled = true)); go.hidden = true; next.hidden = false;
    const part = (odd: number) => p.flatMap((x, i) => (x === 'whorl' && i % 2 === odd ? [`${VALUE(i)}`] : [])), swap = +a.value === m && +b.value === n && !ok; hold.querySelectorAll<HTMLElement>('[data-f]').forEach((f) => { const i = +f.dataset.f!; if (p[i] === 'whorl') { f.classList.add('on'); f.append(h('em', {}, String(VALUE(i)))); f.title = finger(i); } });
    s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `The primary is ${n}/${m}. `), swap ? 'The two parts were exchanged. Even fingers form the numerator.' : 'Even fingers form the numerator and odd fingers the denominator.'); run.textContent = `${good} of ${done} correct`;
    tab.replaceChildren(h('p', {}, `Numerator: ${['1', ...part(1)].join(' + ')} = ${n}`), h('p', {}, `Denominator: ${['1', ...part(0)].join(' + ')} = ${m}`)); next.focus({ preventScroll: true });
  });
  el.append(h('div', { class: 'prim7' }, hold, h('div', { class: 'side' }, run, form, s, tab, next))); ask();
};
