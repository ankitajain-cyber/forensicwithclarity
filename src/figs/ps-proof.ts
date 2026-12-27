import { btn, h, say } from '../lib/ui';
/** Statements made in police custody, cut into parts. The reader marks the parts that the proviso to section 23 allows. */
const S: [string, [string, boolean][], string][] = [
  ['The police dig at the place and find a knife.', [['I killed him', false], ['with a knife.', false], ['I buried a knife behind the pump house', true], ['because I was afraid.', false]], 'Only the words that led to the discovery may be proved: the knife, and the knowledge of the place.'],
  ['The police go to the shop and recover a gold chain.', [['I broke into the house on Monday.', false], ['I took a gold chain.', false], ['I left it with the owner of the corner shop.', true], ['My friend kept watch.', false]], 'These words lead the police to the chain. The theft itself may not be proved by the statement.'],
  ['The police find nothing at the place.', [['I threw the pistol', false], ['into the canal near the bridge.', false], ['I had fired twice.', false]], 'No fact was discovered, so the proviso does not apply and no part may be proved.'],
];
export default (el: HTMLElement) => {
  let at = 0, right = 0; const n = h('span', { class: 'left' }), f = h('p', { class: 'big' }), s = say(), box = h('div', { class: 'told', role: 'group', 'aria-label': 'Parts of the statement' }), go = btn('Check', () => tap()); let done = false;
  const show = () => { done = false; n.textContent = `Statement ${at + 1} of ${S.length}`; f.textContent = S[at][0]; s.textContent = 'Mark the words that may be proved. If there are none, select Check.'; go.textContent = 'Check'; box.replaceChildren(...S[at][1].map(([t]) => h('button', { type: 'button', 'aria-pressed': 'false', onclick: (e: Event) => { const b = e.currentTarget as HTMLElement; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); } }, t))); };
  const tap = () => {
    if (at >= S.length) { at = right = 0; return show(); }
    if (!done) { done = true; const bs = [...box.querySelectorAll('button')], ok = bs.every((b, i) => (b.getAttribute('aria-pressed') === 'true') === S[at][1][i][1]); if (ok) right++; bs.forEach((b, i) => { b.disabled = true; b.classList.add(S[at][1][i][1] ? 'in' : 'out'); }); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'Not quite. '), S[at][2]); go.textContent = at === S.length - 1 ? 'Finish' : 'Next statement'; return; }
    at++; if (at < S.length) return show(); n.textContent = ''; f.textContent = `${right} of ${S.length} correct`; box.replaceChildren(); s.textContent = ''; go.textContent = 'Start again';
  };
  el.append(h('div', { class: 'proof' }, n, f, box, s, go)); show();
};
