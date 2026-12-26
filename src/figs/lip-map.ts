import { h, say, svg, btn } from '../lib/ui';
import { region } from '../lib/lips';
const PARTS: Record<string, [string, string]> = {
  philtrum: ['Philtrum', 'The shallow vertical groove above the centre of the upper lip'], ridge: ['Philtral ridge', 'One of two raised lines that bound that groove'], border: ['Vermilion border', 'The line at which the red of the lip meets the skin of the face'],
  upper: ['Upper lip vermilion', 'The red part that is usually the thinner of the two'], lower: ['Lower lip vermilion', 'The red part that is usually the wider of the two'], sulcus: ['Mentolabial sulcus', 'The groove between the lower lip and the chin'],
};
export default function (el: HTMLElement) {
  const g = (k: string, inner: string) => `<g class="hot part" data-k="${k}" tabindex="0" role="button" aria-label="${{ philtrum: 'Area above the upper lip', ridge: 'Raised line beside the centre', border: 'Edge of the red part', upper: 'Upper red part', lower: 'Lower red part', sulcus: 'Hollow above the chin' }[k]}">${inner}</g>`;
  const art = svg('150 0 700 760', 'The lower part of a face, from the nose to the chin', `<rect x="150" width="700" height="760" fill="#e9b795"/><path d="M150 0H850V40Q700 70 640 60Q610 118 556 104Q528 128 500 128T444 104Q390 118 360 60Q300 70 150 40Z" fill="#d99f7c"/><path d="M436 92q22-14 40 6M564 92q-22-14-40 6" stroke="#7a4630" stroke-width="9" fill="none" stroke-linecap="round"/>
    ${g('philtrum', '<path class="z" d="M474 134Q500 146 526 134L540 268Q500 300 460 268Z" fill="#d99f7c"/>')}${g('ridge', '<path d="M468 134L450 262M532 134L550 262" stroke="transparent" stroke-width="30"/><path class="s" d="M468 134L450 262M532 134L550 262" stroke="#f8d5bb" stroke-width="11" stroke-linecap="round" fill="none"/>')}
    <g transform="translate(170 212) scale(.66)">${g('border', `<path d="${region('u')}${region('l')}" fill="none" stroke="transparent" stroke-width="48"/><path class="s" d="${region('u')}${region('l')}" fill="none" stroke="#f6d0b8" stroke-width="20" stroke-linejoin="round"/>`)}${g('upper', `<path class="z" d="${region('u')}" fill="#b8435a"/>`)}${g('lower', `<path class="z" d="${region('l')}" fill="#cb5a6d"/>`)}</g>
    ${g('sulcus', '<path d="M390 588Q500 622 610 588" stroke="transparent" stroke-width="54" fill="none"/><path class="s" d="M390 588Q500 622 610 588" stroke="#c48a68" stroke-width="16" stroke-linecap="round" fill="none"/>')}`, 'tall lipmap');
  const q = h('p', { class: 'big' }), s = say(), left = h('span', { class: 'left' }), again = btn('Start again', () => start()); let ask: string[] = [], n = 0, miss = 0;
  const show = () => { const end = n === ask.length; again.hidden = !end; left.textContent = end ? '' : `${n + 1} of ${ask.length}`; q.textContent = end ? (miss ? `All six named, with ${miss} ${miss === 1 ? 'error' : 'errors'}` : 'All six named without error') : `${PARTS[ask[n]][1]}.`; };
  const start = () => { ask = Object.keys(PARTS).sort(() => Math.random() - 0.5); n = miss = 0; s.textContent = ''; art.querySelectorAll('.part').forEach((p) => p.classList.remove('done')); show(); };
  const hit = (p: Element) => { if (n === ask.length) return; const k = (p as SVGElement).dataset.k!; if (k === ask[n]) { p.classList.add('done'); s.replaceChildren(h('strong', {}, `${PARTS[k][0]}. `), 'Correct.'); n++; show(); } else { miss++; s.replaceChildren(h('strong', {}, `That is the ${PARTS[k][0].toLowerCase()}. `), 'Look again.'); } };
  art.querySelectorAll('.part').forEach((p) => { p.addEventListener('click', () => hit(p)); p.addEventListener('keydown', (e) => { const x = (e as KeyboardEvent).key; if (x === 'Enter' || x === ' ') { hit(p); e.preventDefault(); } }); });
  el.append(h('div', { class: 'two' }, art, h('div', { class: 'side' }, left, q, s, again))); start();
}
