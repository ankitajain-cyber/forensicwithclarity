import { btn, h, say, svg } from '../lib/ui';
import { BODY, LINES } from '../lib/bodymap';
const P: Record<string, [string, number, number, number]> = { eyes: ['Eyes', 100, 38, 13], mouth: ['Nose and mouth', 100, 58, 9], neck: ['Neck', 100, 86, 12], chest: ['Chest', 100, 150, 20], arm: ['Bend of the elbow', 44, 190, 12], hand: ['Hand', 178, 268, 14], groin: ['Genital region', 100, 262, 13], foot: ['Foot', 124, 498, 14] };
const Q: [string, string, string][] = [
  ['Did the person try to ward off a knife?', 'hand', 'Defence wounds are found on the palms, the fingers and the outer side of the forearms.'],
  ['Was a ligature used?', 'neck', 'The course and slope of the mark help to separate hanging from strangulation.'],
  ['Are there small haemorrhages that suggest asphyxia?', 'eyes', 'Petechiae are looked for on the lids and the conjunctiva. They are not specific to asphyxia.'],
  ['Did a drug user inject?', 'arm', 'Needle marks follow the veins. The skin around a fresh mark is kept as a sample.'],
  ['Is there fine froth that suggests drowning?', 'mouth', 'Fine, white, lasting froth is a strong sign of drowning in a fresh body.'],
  ['Where did a current that entered the hand leave the body?', 'foot', 'The exit is often at the point in contact with the earth.'],
  ['Which part is swabbed when a sexual offence is suspected?', 'groin', 'Swabs are taken before washing. The mouth and other parts may also be swabbed.'],
  ['Which side was the surgeon’s electrode placed on?', 'chest', 'Marks of treatment are recorded, so that they are not mistaken for injuries.'],
];
export default (el: HTMLElement) => {
  const art = svg('0 0 200 520', 'Outline of the body, front view. Select a part.', `<path class="bm" d="${BODY}"/><path class="bl" d="${LINES}"/>${Object.entries(P).map(([k, [n, x, y, r]]) => `<g class="hot" data-k="${k}" tabindex="0" role="button" aria-label="${n}"><circle cx="${x}" cy="${y}" r="${r}"/></g>`).join('')}`, 'bodymap');
  const q = h('p', { class: 'big' }), s = say(), left = h('p', { class: 'left' }), next = btn('Next question', () => ask()); let i = -1, right = 0, open = false, pile: typeof Q = [];
  const mark = (k: string, c: string) => art.querySelector(`[data-k="${k}"]`)!.classList.add(c);
  const ask = () => { i++; if (i >= pile.length) { if (pile.length) { q.textContent = `${right} of ${pile.length} correct`; s.textContent = ''; left.textContent = ''; next.textContent = 'Start again'; pile = []; i = -1; clear(); open = false; return; } pile = [...Q].sort(() => Math.random() - 0.5); i = 0; right = 0; } clear(); open = true; q.textContent = pile[i][0]; s.textContent = 'Select a circle on the diagram.'; left.textContent = `${i + 1} of ${pile.length}`; next.hidden = true; next.textContent = 'Next question'; };
  const clear = () => art.querySelectorAll('.hot').forEach((g) => g.classList.remove('yes', 'no'));
  const tap = (k: string) => { if (!open) { s.textContent = P[k][0]; return; } open = false; const ok = k === pile[i][1]; if (ok) right++; else mark(k, 'no'); mark(pile[i][1], 'yes'); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${P[pile[i][1]][0]}. `), pile[i][2]); next.hidden = false; next.focus({ preventScroll: true }); };
  art.querySelectorAll<SVGElement>('.hot').forEach((g) => { g.addEventListener('click', () => tap(g.dataset.k!)); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(g.dataset.k!); } }); });
  el.append(h('div', { class: 'two fig-body' }, art, h('div', { class: 'side' }, left, q, s, next))); ask();
};
