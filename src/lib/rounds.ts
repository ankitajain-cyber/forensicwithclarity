import { btn, h, say } from './ui'; import { mix } from './bench';
/** One question after another, each with a few answers as buttons. The figure draws the item, and may refuse an answer that comes too early. */
export function rounds<T>(el: HTMLElement, all: T[], o: { word: string; ask: string; opts: string[] | ((x: T) => string[]); ans: (x: T) => string; why: (x: T) => string; show: (x: T, done: boolean) => void; early?: () => string; cls?: string }) {
  let list = mix(all), i = 0, good = 0; const n = h('span', { class: 'left' }), s = say(), row = h('div', { class: `opts10 ${o.cls ?? 'four'}` }), next = btn(`Next ${o.word}`, () => { i++; if (i === list.length) { i = good = 0; list = mix(all); } open(); });
  const open = () => {
    const x = list[i], a = o.ans(x); el.dataset.a = a; n.textContent = `${o.word[0].toUpperCase()}${o.word.slice(1)} ${i + 1} of ${list.length}`; next.hidden = true; s.textContent = o.ask; o.show(x, false);
    row.replaceChildren(...(typeof o.opts === 'function' ? o.opts(x) : o.opts).map((t) => h('button', { type: 'button', onclick: (e: Event) => {
      const no = o.early?.(); if (no) { s.textContent = no; return; } const ok = t === a, end = i === list.length - 1; if (ok) good++;
      row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === a) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no');
      o.show(x, true); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${a}. `), o.why(x), end ? ` ${good} of ${list.length} correct.` : ''); next.textContent = end ? 'Start again' : `Next ${o.word}`; next.hidden = false; next.focus({ preventScroll: true });
    } }, t)));
  };
  return { n, s, row, next, open, get x() { return list[i]; } };
}
