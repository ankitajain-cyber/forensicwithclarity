import { btn, h, say, svg } from './ui';
import { mix } from './bench';
/** A drawing is shown, and the reader names it from four choices. */
export type Item = { name: string; art: string; why: string };
export function name(el: HTMLElement, label: string, cls: string, items: Item[], ask0 = 'What is this pattern?') {
  let at = 0, good = 0, list = mix(items); const d = svg('0 0 600 380', label, '', cls), n = h('span', { class: 'left' }), s = say(), row = h('div', { class: 'opts6' }), next = btn('Next', () => { at++; if (at === list.length) { at = good = 0; list = mix(items); } ask(); });
  const ask = () => {
    const it = list[at]; d.querySelector('svg')!.innerHTML = it.art; n.textContent = `${at + 1} of ${list.length}`; s.textContent = ask0; next.hidden = true; el.dataset.a = it.name;
    row.replaceChildren(...mix([it, ...mix([...new Map(items.filter((x) => x.name !== it.name).map((x) => [x.name, x])).values()]).slice(0, 3)]).map((o) => h('button', { type: 'button', onclick: (e: Event) => { const ok = o.name === it.name; if (ok) good++; row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === it.name) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); const end = at === list.length - 1; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${it.name}. `), it.why, end ? ` ${good} of ${list.length} correct.` : ''); next.textContent = end ? 'Start again' : 'Next'; next.hidden = false; next.focus({ preventScroll: true }); } }, o.name)));
  };
  el.append(h('div', { class: 'name6' }, d, h('div', { class: 'side' }, n, s, row, next))); ask();
}
/** A small repeatable source of numbers, so that each drawing is always the same. */
export const seed = (r: number) => () => ((r = (r * 16807) % 2147483647) / 2147483647);
