import { btn, h, say } from '../lib/ui';
const A: [number, string][] = [[1247, 'Song Ci writes The Washing Away of Wrongs'], [1686, 'Malpighi describes fingerprint ridges'], [1814, 'Orfila publishes his book on poisons'], [1836, 'Marsh publishes his test for arsenic'], [1879, 'Bertillon develops anthropometry'], [1892, 'Galton publishes Finger Prints'], [1910, 'Locard opens a laboratory in Lyon'], [1984, 'Jeffreys develops DNA fingerprinting']];
export default function (el: HTMLElement) {
  const q = h('p', { class: 'big' }), s = say(), list = h('ol', { class: 'line' }), again = btn('Start again', () => start()); let pool: typeof A = [], put: typeof A = [], miss = 0;
  const draw = (fresh?: number) => {
    const end = !pool.length, now = pool[0]; again.hidden = !end; q.textContent = end ? (miss ? `Complete, with ${miss} ${miss === 1 ? 'error' : 'errors'}` : 'Complete, without error') : `${now[1]}.`; list.classList.toggle('done', end);
    const slot = (i: number) => h('li', { class: 'slot' }, h('button', { type: 'button', 'data-at': i, 'aria-label': i === 0 ? `Before ${put[0][0]}` : i === put.length ? `After ${put[i - 1][0]}` : `Between ${put[i - 1][0]} and ${put[i][0]}`, onclick: () => { const right = put.filter((x) => x[0] < now[0]).length; if (i !== right) miss++; s.replaceChildren(h('strong', {}, i === right ? 'Correct. ' : 'Not there. '), `${now[1]}: ${now[0]}.`); pool.shift(); put.splice(right, 0, now); draw(now[0]); } }, 'Place here'));
    list.replaceChildren(...put.flatMap((x, i) => [end ? null : slot(i), h('li', { class: x[0] === fresh ? 'new' : '' }, h('b', {}, String(x[0])), h('span', {}, x[1]))]).concat(end ? [] : [slot(put.length)]).filter((x): x is HTMLLIElement => !!x));
  };
  const start = () => { const a = [...A].sort(() => Math.random() - 0.5), mid = a.findIndex((x) => x[0] > 1700 && x[0] < 1900); put = a.splice(mid, 1); pool = a; miss = 0; s.textContent = 'Where does this event belong?'; draw(); };
  el.append(h('div', { class: 'two' }, h('div', { class: 'side' }, s, q, again), list)); start();
}
