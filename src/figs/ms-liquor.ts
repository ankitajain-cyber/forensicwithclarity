import { SPECTRA, label } from '../lib/spectra';
import { btn, h, pick, say, svg } from '../lib/ui';
const X = (m: number) => 60 + (m - 10) * 12.6, NOISE = [0.94, 1.05, 1, 1.07, 0.96, 1.04];
type R = 'methanol' | 'ethanol' | 'acetone';
export default function (el: HTMLElement) {
  const U = [{ k: 'ethanol' as R, name: 'Component A' }, { k: 'methanol' as R, name: 'Component B' }]; let u = 0, ref: R = 'acetone'; const found = new Set<string>();
  const place = h('div'), out = h('p', { class: 'big', role: 'status' }), s = say();
  const draw = () => {
    const a = SPECTRA[U[u].k].peaks, b = SPECTRA[ref].peaks, st = (p: number[][], up: number, c: string) => p.map(([m, v], i) => { const L = label(p, i, X(m)), top = 190 - up * v * 1.5; return `<path class="st ${c}" d="M${X(m)} 190V${top}"/>${v > 24 || i === p.length - 1 ? `<text x="${L.x}" y="${up > 0 ? (L.beside ? top + 16 : top - 8) : (L.beside ? top : top + 20)}" text-anchor="${L.a}">${m}</text>` : ''}`; }).join('');
    place.replaceChildren(svg('0 0 760 390', `${U[u].name} above, ${SPECTRA[ref].name.toLowerCase()} below`, `<g class="grid"><path d="M50 190H745"/><text x="745" y="30" text-anchor="end">${U[u].name}</text><text x="745" y="376" text-anchor="end">${SPECTRA[ref].name}, reference</text></g>${st(a.map(([m, v], i) => [m, v === 100 ? 100 : Math.round(v * NOISE[i])]), 1, 'mol')}${st(b, -1, '')}`, 'chart sticks')); out.textContent = `Is component ${u ? 'B' : 'A'} ${SPECTRA[ref].name.toLowerCase()}?`; s.textContent = 'Compare the base peak first, then the peak at the highest mass.';
  };
  const ans = (yes: boolean) => { const is = U[u].k === ref, ok = yes === is; if (ok && is) found.add(U[u].k); const why = is ? `Every main peak agrees, and the molecular ion is at ${SPECTRA[ref].mw}.` : ref === 'acetone' ? 'The base peak of acetone is at 43. The unknown has its base peak at 31.' : `Both have a base peak at 31, but the molecular ion of ${ref} is at ${SPECTRA[ref].mw}, and that of the unknown is at ${SPECTRA[U[u].k].mw}.`; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'Look again. '), why, found.size === 2 ? ' The liquor contains methanol, a poison, as well as ethanol. The retention times must also agree with the standards before this is reported.' : ''); };
  const p1 = pick('Unknown', [['0', 'A'], ['1', 'B']], '0', (v) => { u = +v; draw(); }), p2 = pick<R>('Reference', [['acetone', 'Acetone'], ['ethanol', 'Ethanol'], ['methanol', 'Methanol']], 'acetone', (v) => { ref = v; draw(); });
  el.append(h('div', { class: 'ctl' }, p1.el, p2.el), out, place, h('div', { class: 'two-btn' }, btn('Match', () => ans(true)), btn('No match', () => ans(false))), s, h('p', { class: 'note' }, 'An invented sample. Peak heights are approximate.')); draw();
}
