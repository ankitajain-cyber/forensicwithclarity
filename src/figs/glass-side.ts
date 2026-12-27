import { btn, h, say, svg } from '../lib/ui';
import { ribs } from '../lib/glass';
export default function (el: HTMLElement) {
  let radial = true, right = true, n = 0, ok = 0;
  const d = svg('0 0 420 420', 'The broken edge of a pane, with rib marks between its outer and inner faces', '<rect class="gl" x="120" y="20" width="180" height="380"/><path class="rib" data-r/><path d="M120 20v380M300 20v380" class="face"/><text x="102" y="216" text-anchor="end">Outside</text><text x="318" y="216">Inside</text><path data-a class="arrow"/>', 'tall'), $ = (k: string) => d.querySelector(`[data-${k}]`)!;
  const big = h('p', { class: 'big' }), s = say(), score = h('p', { class: 'left' }), bins = h('div', { class: 'bins' }), next = btn('Next edge', () => ask());
  const ask = () => { radial = Math.random() < 0.65; right = Math.random() < 0.5; $('r').setAttribute('d', ribs(120, 20, 180, 380, right ? 'r' : 'l')); $('a').setAttribute('d', ''); big.textContent = `This is a ${radial ? 'radial' : 'concentric'} crack. From which side did the force come?`; s.textContent = ''; next.hidden = true;
    bins.replaceChildren(...([['out', 'Outside'], ['in', 'Inside']] as const).map(([k, t]) => h('button', { type: 'button', 'data-k': k, onclick: () => tell(k) }, t))); };
  const tell = (k: 'in' | 'out') => { const start = right ? 'in' : 'out', force = radial ? (start === 'in' ? 'out' : 'in') : start, good = k === force; n++; if (good) ok++; bins.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.dataset.k === force) b.classList.add('yes'); else if (b.dataset.k === k) b.classList.add('no'); });
    const side = start === 'in' ? 'inside' : 'outside'; s.replaceChildren(h('strong', {}, good ? 'Correct. ' : 'Look again. '), `The marks meet the ${side} face at a right angle, so the crack began there. ${radial ? 'A radial crack begins opposite the force' : 'A concentric crack begins on the side of the force'}, which therefore came from the ${force === 'in' ? 'inside' : 'outside'}.`);
    $('a').setAttribute('d', force === 'out' ? 'M30 260h70m-16-13l16 13-16 13' : 'M390 260h-70m16-13l-16 13 16 13'); score.textContent = `${ok} of ${n} correct`; next.hidden = false; };
  el.append(h('div', { class: 'two fig-body' }, d, h('div', { class: 'side' }, big, bins, s, next, score))); ask();
}
