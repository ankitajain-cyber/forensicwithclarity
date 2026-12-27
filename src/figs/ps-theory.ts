import { btn, h, say } from '../lib/ui';
/** One suspect looks obvious. Each new fact may exclude somebody, or nobody. */
const WHO = [['The guard', 'Has a key. Was seen near the store at 8 pm. Right-handed. Shoe size 9.'], ['The clerk', 'Owes money. Has a key. Left-handed. Shoe size 7.'], ['The driver', 'Has a key. Left work at 7 pm. Left-handed. Shoe size 9.']];
const FACTS: [string, number, string][] = [
  ['The door was opened with a key.', -1, 'All three have a key. The fact excludes nobody.'],
  ['The guard was seen near the store at 8 pm.', -1, 'It draws attention to the guard, but the guard works there. It excludes nobody.'],
  ['A clear shoe print, size 9, lies beside the open drawer.', 1, 'The clerk wears size 7.'],
  ['The driver owes no money.', -1, 'A person without a known debt may still steal. It excludes nobody.'],
  ['CCTV shows one person open the drawer at 9.15 pm. The guard is on another camera at that minute.', 0, 'The guard had looked like the obvious suspect.'],
];
export default (el: HTMLElement) => {
  const s = say(), fact = h('p', { class: 'big' }), n = h('span', { class: 'left' }), next = btn('Next fact', () => step()), box = h('div', { class: 'lineup' }), none = btn('Nobody', () => tap(-1), 'nobody'); let at = -1, out: number[] = [], right = 0;
  const cards = WHO.map(([t, d], i) => h('button', { type: 'button', onclick: () => tap(i) }, h('strong', {}, t), h('span', {}, d))); box.append(...cards, none);
  const lock = (v: boolean) => { cards.forEach((c, i) => { c.disabled = v || out.includes(i); c.classList.toggle('gone', out.includes(i)); }); none.disabled = v; };
  const tap = (i: number) => { const [, a, why] = FACTS[at], ok = a === i; if (ok) right++; if (a >= 0) out.push(a); lock(true); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : a < 0 ? 'Nobody is excluded. ' : `${WHO[a][0]} is excluded. `), why); next.hidden = false; next.textContent = at === FACTS.length - 1 ? 'Finish' : 'Next fact'; next.focus({ preventScroll: true }); };
  const step = () => { if (at === FACTS.length - 1) { fact.textContent = 'The driver has not been excluded.'; n.textContent = `${right} of ${FACTS.length} correct`; s.textContent = 'This is not yet proof. The next step is to compare the driver’s shoes with the print.'; next.textContent = 'Start again'; at = FACTS.length; return; } if (at >= FACTS.length) { at = -1; out = []; right = 0; } at++; n.textContent = `Fact ${at + 1} of ${FACTS.length}`; fact.textContent = FACTS[at][0]; s.textContent = 'Whom does this fact exclude?'; next.hidden = true; lock(false); };
  el.append(h('div', { class: 'theory' }, n, fact, s, box, next)); step();
};
