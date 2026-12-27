import { btn, h, say } from '../lib/ui';
// positive control, negative control, reagent blank, exhibit
const Q: [boolean, boolean, boolean, boolean, string][] = [[true, false, false, true, 'All three controls behaved as expected. The exhibit may be reported as positive.'], [true, false, true, true, 'The blank has no sample, yet it is positive. The reagents or equipment are contaminated, so the positive exhibit means nothing.'], [false, false, false, false, 'The test failed to detect a substance that was certainly present. It could have missed the exhibit in the same way.'], [true, false, false, false, 'The test can detect the substance, and it did not find it here. A negative result is also a result and is reported.'], [true, true, false, true, 'The test reacts even when the substance is absent. A positive exhibit cannot be trusted.']];
export default function (el: HTMLElement) {
  let n = 0, right = 0; const tb = h('div', { class: 'ctrls' }), s = say(), head = h('p', { class: 'left' }), row = h('div', { class: 'bins' }), next = btn('Next', () => { n = (n + 1) % Q.length; if (!n) right = 0; draw(); });
  const cell = (t: string, v: boolean, cls = '') => h('div', { class: cls }, h('span', {}, t), h('strong', { class: v ? 'pos' : 'neg' }, v ? 'Positive' : 'Negative'));
  const draw = () => {
    const [p, m, b, x, why] = Q[n], fine = p && !m && !b; head.textContent = `${n + 1} of ${Q.length}`; s.textContent = ''; next.hidden = true;
    tb.replaceChildren(cell('Positive control', p), cell('Negative control', m), cell('Reagent blank', b), cell('Exhibit', x, 'ex'));
    row.replaceChildren(...([['Report it', true], ['Repeat the test', false]] as const).map(([t, v]) => h('button', { type: 'button', onclick: (e: Event) => { const ok = v === fine; if (ok) right++; row.querySelectorAll('button').forEach((k, i) => { k.disabled = true; if ((i === 0) === fine) k.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'Incorrect. '), why, n === Q.length - 1 ? ` You judged ${right} of ${Q.length} correctly.` : ''); next.textContent = n === Q.length - 1 ? 'Start again' : 'Next'; next.hidden = false; next.focus({ preventScroll: true }); } }, t)));
  };
  el.append(head, tb, h('div', { class: 'sorter' }, row, s, next)); draw();
}
