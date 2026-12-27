import { btn, h, say } from '../lib/ui';
import { RANKS, strap } from '../lib/badges';
export default function (el: HTMLElement) {
  const s = say(), row = h('div', { class: 'ranks' }), again = btn('Six more', () => start()); let want: number[] = [], miss = 0, n = 0;
  const start = () => {
    const set = RANKS.map((_, i) => i).slice(1).sort(() => Math.random() - 0.5).slice(0, 6); want = [...set].sort((a, b) => b - a); miss = n = 0; again.hidden = true; s.textContent = 'Select the most senior officer first.';
    row.replaceChildren(...set.map((i, k) => h('button', { type: 'button', 'data-r': i, 'aria-label': `Badge ${k + 1}`, html: strap(i) + '<span></span>', onclick: (e: Event) => {
      const b = e.currentTarget as HTMLButtonElement; if (i !== want[n]) { miss++; s.textContent = 'Another officer still on the list is senior to this one.'; b.animate([{ translate: '0' }, { translate: '-5px' }, { translate: '5px' }, { translate: '0' }], 200); return; }
      n++; b.disabled = true; b.setAttribute('aria-label', RANKS[i][0]); b.querySelector('span')!.textContent = `${n}. ${RANKS[i][0]}`; const end = n === 6; again.hidden = !end; s.textContent = end ? (miss ? `Complete, with ${miss} ${miss === 1 ? 'error' : 'errors'}.` : 'Complete, without error.') : `Correct: ${RANKS[i][0]}. Who is next?`;
    } })));
  };
  el.append(h('div', { class: 'rankgame' }, s, row, again)); start();
}
