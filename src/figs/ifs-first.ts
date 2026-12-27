import { btn, h, say } from '../lib/ui';
const A: [number, string][] = [[1849, 'First chemical examiner’s laboratory, Madras'], [1897, 'Fingerprint Bureau, Calcutta'], [1906, 'Examiner of Questioned Documents, Shimla'], [1910, 'Serologist to the Government of India'], [1952, 'First State laboratory, Calcutta'], [1957, 'First central laboratory, Calcutta'], [1968, 'CFSL New Delhi'], [1970, 'BPR&D'], [1978, 'CFSL Chandigarh'], [1986, 'National Crime Records Bureau'], [2002, 'Directorate of Forensic Science'], [2020, 'National Forensic Sciences University']];
export default function (el: HTMLElement) {
  const s = say(), run = h('p', { class: 'left' }), row = h('div', { class: 'duel' }), next = btn('Next pair', () => ask()); let streak = 0, best = 0, last = '';
  const ask = () => {
    let a = 0, b = 0; do { a = Math.floor(Math.random() * A.length); b = a + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3)); } while (b < 0 || b >= A.length || last === [a, b].sort().join()); last = [a, b].sort().join();
    next.hidden = true; s.textContent = ''; const first = Math.min(a, b);
    row.replaceChildren(...[a, b].map((i) => h('button', { type: 'button', 'data-first': i === first, onclick: (e: Event) => { const ok = i === first; streak = ok ? streak + 1 : 0; best = Math.max(best, streak); row.querySelectorAll('button').forEach((x, k) => { x.disabled = true; x.append(h('b', {}, String(A[[a, b][k]][0]))); x.classList.toggle('yes', [a, b][k] === first); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'The other came first. '), `${Math.abs(A[a][0] - A[b][0])} years apart.`); tell(); next.hidden = false; next.focus({ preventScroll: true }); } }, h('span', {}, A[i][1]))));
  };
  const tell = () => { run.textContent = `In a row: ${streak}. Best: ${best}.`; }; el.append(h('div', { class: 'first' }, run, row, s, next)); tell(); ask();
}
