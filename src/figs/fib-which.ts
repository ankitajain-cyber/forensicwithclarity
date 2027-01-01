import { btn, h, say } from '../lib/ui'; import { mix } from '../lib/bench';
const T = ['Crossed polars', 'Burn a tuft', 'Acetone', 'Formic acid'], F: [string, string[]][] = [
  ['Cotton', ['Bright, with a twisted outline.', 'Burns readily. Smell of burning paper, and soft grey ash.', 'No change.', 'No change.']],
  ['Wool', ['Only weakly bright. Scales on the surface.', 'Curls from the flame. Smell of burning hair, and a black bead that crushes.', 'No change.', 'No change.']],
  ['Nylon', ['Bright, with a smooth outline.', 'Shrinks and melts. A hard, round, light bead.', 'No change.', 'It dissolves.']],
  ['Polyester', ['Extremely bright, with a smooth outline.', 'Shrinks and melts, with black smoke. A hard, round, dark bead.', 'No change.', 'No change.']],
  ['Acetate', ['Very faint, with a smooth outline.', 'Burns and melts. A dark bead that breaks.', 'It dissolves.', 'It dissolves.']],
  ['Glass', ['Dark at every angle.', 'Does not burn.', 'No change.', 'No change.']] ];
export default (el: HTMLElement) => {
  let list = mix(F), i = 0, good = 0, used = 0; const n = h('span', { class: 'left' }), s = say(), log = h('dl', { class: 'res10' }), act = h('div', { class: 'opts10 four' }), ans = h('div', { class: 'opts10 six' }), next = btn('Next fibre', () => { i++; if (i === F.length) { i = good = 0; list = mix(F); } open(); });
  const open = () => { used = 0; el.dataset.a = list[i][0]; n.textContent = `Fibre ${i + 1} of ${F.length}`; log.replaceChildren(h('dt', {}, 'Bench'), h('dd', {}, 'No test has been done.')); next.hidden = true; s.textContent = 'Choose a test. Name the fibre with as few tests as you can.';
    act.replaceChildren(...T.map((t, k) => h('button', { type: 'button', onclick: (e: Event) => { if (!used) log.replaceChildren(); used++; (e.currentTarget as HTMLButtonElement).disabled = true; log.append(h('dt', {}, t), h('dd', {}, list[i][1][k])); } }, t)));
    ans.replaceChildren(...F.map(([o]) => h('button', { type: 'button', onclick: (e: Event) => { if (!used) { s.textContent = 'Do at least one test first.'; return; } const a = list[i][0], ok = o === a; if (ok) good++; [...act.children].forEach((b) => ((b as HTMLButtonElement).disabled = true)); ans.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === a) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); const end = i === F.length - 1; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${a}. `), `${used} ${used === 1 ? 'test was' : 'tests were'} used.`, end ? ` ${good} of ${F.length} correct.` : ''); next.textContent = end ? 'Start again' : 'Next fibre'; next.hidden = false; } }, o))); };
  el.append(h('div', { class: 'two fig-body' }, h('div', { class: 'side' }, n, h('p', { class: 'cap10' }, 'Tests'), act, log), h('div', { class: 'side' }, h('p', { class: 'cap10' }, 'The fibre is'), ans, s, next))); open();
};
