import { btn, h, say } from '../lib/ui';
const STEPS: [string, string][] = [['Arrival', 'Identify the first responding officer and the lead investigator.'], ['Scene safety', 'Assess hazards before going further. The injured are attended to first.'], ['Confirmation of death', 'Pulse, respiration and reflexes are examined and documented.'], ['Scene control', 'A perimeter and an entry log protect what is inside.'], ['Initial survey', 'Look without disturbing. Note time, weather, odours and sounds.'], ['Documentation and collection', 'Photographs come before anything is moved.'], ['Interviews', 'Witnesses are identified and their statements recorded.'], ['Final walk-through', 'The scene is released only when nothing has been overlooked.']];
export default function (el: HTMLElement) {
  const done = h('ol', { class: 'steps' }), pool = h('div', { class: 'pool' }), s = say(); let at = 0, slips = 0;
  const start = () => { at = slips = 0; done.replaceChildren(); s.textContent = 'Which step comes first?'; again.hidden = true; pool.replaceChildren(...STEPS.map((x, i) => [x, i] as const).sort(() => Math.random() - 0.5).map(([x, i]) => h('button', { type: 'button', onclick: (e: Event) => {
    const b = e.currentTarget as HTMLButtonElement;
    if (i !== at) { slips++; b.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '0' }], 220); s.textContent = `Not yet. ${at ? `${STEPS[at - 1][0]} has just been completed.` : 'Nothing has been done at the scene so far.'}`; return; }
    at++; done.append(h('li', {}, h('strong', {}, x[0]), h('span', {}, x[1]))); b.remove(); s.textContent = at < STEPS.length ? 'Which step follows?' : slips ? `Complete, with ${slips} out of sequence.` : 'Complete, with every step in sequence.'; again.hidden = at < STEPS.length;
  } }, x[0]))); };
  const again = btn('Start again', start); el.append(h('div', { class: 'two' }, h('div', { class: 'side' }, s, pool, again), done)); start();
}
