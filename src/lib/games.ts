import { btn, h, say } from './ui';
/** Games shared by several figures. Each takes its own list. */
export function line(el: HTMLElement, A: [number, string][]) {
  const q = h('p', { class: 'big' }), s = say(), list = h('ol', { class: 'line' }), again = btn('Start again', () => start()); let pool: typeof A = [], put: typeof A = [], miss = 0;
  const draw = (fresh?: number) => {
    const end = !pool.length, now = pool[0]; again.hidden = !end; q.textContent = end ? (miss ? `Complete, with ${miss} ${miss === 1 ? 'error' : 'errors'}` : 'Complete, without error') : `${now[1]}.`; list.classList.toggle('done', end);
    const slot = (i: number) => h('li', { class: 'slot' }, h('button', { type: 'button', 'data-at': i, 'aria-label': i === 0 ? `Before ${put[0][0]}` : i === put.length ? `After ${put[i - 1][0]}` : `Between ${put[i - 1][0]} and ${put[i][0]}`, onclick: () => { const right = put.filter((x) => x[0] < now[0]).length; if (i !== right) miss++; s.replaceChildren(h('strong', {}, i === right ? 'Correct. ' : 'Not there. '), `${now[1]}: ${now[0]}.`); pool.shift(); put.splice(right, 0, now); draw(now[0]); } }, 'Place here'));
    list.replaceChildren(...put.flatMap((x, i) => [end ? null : slot(i), h('li', { class: x[0] === fresh ? 'new' : '' }, h('b', {}, String(x[0])), h('span', {}, x[1]))]).concat(end ? [] : [slot(put.length)]).filter((x): x is HTMLLIElement => !!x));
  };
  const start = () => { const a = [...A].sort(() => Math.random() - 0.5), mid = a.indexOf([...a].sort((x, y) => x[0] - y[0])[Math.floor(a.length / 2)]); put = a.splice(mid, 1); pool = a; miss = 0; s.textContent = 'Where does this event belong?'; draw(); };
  el.append(h('div', { class: 'two' }, h('div', { class: 'side' }, s, q, again), list)); start();
}
export function pairs(el: HTMLElement, A: [string, string][], ask = 'Select a person, then a branch.') {
  const s = say(), a = h('div', { class: 'col' }), b = h('div', { class: 'col' }), again = btn('Start again', () => start()); let sel: HTMLButtonElement | null = null, left = 0, miss = 0;
  const tap = (x: HTMLButtonElement) => {
    if (!sel || sel.parentElement === x.parentElement) { const same = sel === x; sel?.setAttribute('aria-pressed', 'false'); sel = same ? null : x; sel?.setAttribute('aria-pressed', 'true'); return; }
    const [p, q] = sel.dataset.side === 'a' ? [sel, x] : [x, sel], ok = p.dataset.i === q.dataset.i; sel.setAttribute('aria-pressed', 'false'); sel = null;
    if (!ok) { miss++; s.textContent = `${p.textContent} is not linked with ${q.textContent}.`; [p, q].forEach((e) => e.animate([{ translate: '0' }, { translate: '-5px' }, { translate: '5px' }, { translate: '0' }], 200)); return; }
    [p, q].forEach((e) => { e.disabled = true; }); left--; s.textContent = left ? `Correct: ${p.textContent}, ${q.textContent}.` : miss ? `Complete, with ${miss} ${miss === 1 ? 'error' : 'errors'}.` : 'Complete, without error.'; again.hidden = !!left;
  };
  const start = () => { left = A.length; miss = 0; sel = null; again.hidden = true; s.textContent = ask; ([[a, 0, 'a'], [b, 1, 'b']] as const).forEach(([box, k, side]) => box.replaceChildren(...A.map((x, i) => [x[k], i] as const).sort(() => Math.random() - 0.5).map(([t, i]) => h('button', { type: 'button', 'aria-pressed': 'false', 'data-i': i, 'data-side': side, onclick: (e: Event) => tap(e.currentTarget as HTMLButtonElement) }, t)))); };
  el.append(h('div', { class: 'who' }, s, h('div', { class: 'cols' }, a, b), again)); start();
}
export function duel(el: HTMLElement, A: [number, string][]) {
  const s = say(), run = h('p', { class: 'left' }), row = h('div', { class: 'duel' }), next = btn('Next pair', () => ask()); let streak = 0, best = 0, last = '';
  const ask = () => {
    let a = 0, b = 0; do { a = Math.floor(Math.random() * A.length); b = a + (Math.random() < 0.5 ? -1 : 1) * (1 + Math.floor(Math.random() * 3)); } while (b < 0 || b >= A.length || last === [a, b].sort().join()); last = [a, b].sort().join();
    next.hidden = true; s.textContent = ''; const first = Math.min(a, b);
    row.replaceChildren(...[a, b].map((i) => h('button', { type: 'button', 'data-first': i === first, onclick: (e: Event) => { const ok = i === first; streak = ok ? streak + 1 : 0; best = Math.max(best, streak); row.querySelectorAll('button').forEach((x, k) => { x.disabled = true; x.append(h('b', {}, String(A[[a, b][k]][0]))); x.classList.toggle('yes', [a, b][k] === first); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'The other came first. '), `${Math.abs(A[a][0] - A[b][0])} years apart.`); tell(); next.hidden = false; next.focus({ preventScroll: true }); } }, h('span', {}, A[i][1]))));
  };
  const tell = () => { run.textContent = `In a row: ${streak}. Best: ${best}.`; }; el.append(h('div', { class: 'first' }, run, row, s, next)); tell(); ask();
}
/** Steps are chosen in sequence. A wrong choice is refused with a hint. */
export function order(el: HTMLElement, S: [string, string][], ask = 'Which step comes first?', w = { no: (p: string) => (p ? `Not yet. ${p} has just been completed.` : 'Not yet. Nothing has been done so far.'), next: 'Which step follows?', slip: 'out of sequence', good: 'Complete, with every step in sequence.' }) {
  const done = h('ol', { class: 'steps' }), pool = h('div', { class: 'pool' }), s = say(); let at = 0, slips = 0;
  const start = () => { at = slips = 0; done.replaceChildren(); s.textContent = ask; again.hidden = true; pool.replaceChildren(...S.map((x, i) => [x, i] as const).sort(() => Math.random() - 0.5).map(([x, i]) => h('button', { type: 'button', onclick: (e: Event) => {
    const b = e.currentTarget as HTMLButtonElement;
    if (i !== at) { slips++; b.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], 220); s.textContent = w.no(at ? S[at - 1][0] : ''); return; }
    at++; done.append(h('li', {}, h('strong', {}, x[0]), h('span', {}, x[1]))); b.remove(); s.textContent = at < S.length ? w.next : slips ? `Complete, with ${slips} ${w.slip}.` : w.good; again.hidden = at < S.length;
  } }, x[0]))); };
  const again = btn('Start again', start); el.append(h('div', { class: 'two' }, h('div', { class: 'side' }, s, pool, again), done)); start();
}
