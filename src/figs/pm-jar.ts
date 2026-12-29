import { btn, h, pick, range, say, svg } from '../lib/ui';
type P = 'salt' | 'spirit' | 'fluoride' | 'formalin';
const N: Record<P, string> = { salt: 'Saturated salt solution', spirit: 'Rectified spirit', fluoride: 'Fluoride with oxalate', formalin: 'Formalin' };
const CASE: [string, string, P[], string][] = [
  ['Stomach and contents. Pesticide suspected.', 'Stomach', ['salt', 'spirit'], 'Common salt solution serves in most cases. Rectified spirit is also acceptable here.'],
  ['Liver and kidney. Sulphuric acid suspected.', 'Liver, kidney', ['spirit'], 'Salt solution is avoided with corrosive mineral acids.'],
  ['Viscera. Death after drinking illicit liquor.', 'Liver', ['salt'], 'Rectified spirit is itself alcohol, and would ruin the analysis.'],
  ['Femoral blood. A driver, alcohol suspected.', 'Blood', ['fluoride'], 'Fluoride stops the bacteria that make or consume alcohol. Oxalate prevents clotting.'],
  ['Heart muscle for the microscope.', 'Heart muscle', ['formalin'], 'Formalin fixes tissue for histology. It is never used for chemical analysis.'],
  ['Viscera. Phosphorus suspected.', 'Liver, stomach', ['salt'], 'Phosphorus dissolves in spirit, so salt solution is used.'],
];
export default (el: HTMLElement) => {
  let i = 0; const art = svg('0 0 240 330', 'A sample bottle', '<path class="stop" d="M84 14H156V52H84Z"/><path class="wax" d="M72 40Q82 62 92 50Q104 70 118 52Q134 72 146 50Q158 62 168 40Z"/><clipPath id="jarin"><path d="M40 92Q40 74 74 68H166Q200 74 200 92V304Q200 318 186 318H54Q40 318 40 304Z"/></clipPath><g clip-path="url(#jarin)"><rect class="liq" x="40" width="160" height="260"/></g><path class="glassline" d="M80 52V66Q40 72 40 92V304Q40 318 54 318H186Q200 318 200 304V92Q200 72 160 66V52"/><rect class="tag" x="58" y="176" width="124" height="78"/><text x="120" y="208" text-anchor="middle" data-a></text><text x="120" y="234" text-anchor="middle" data-b></text>', 'jar');
  const q = h('p', { class: 'big' }), s = say(), liq = art.querySelector('.liq')!, next = btn('Next case', () => { i = (i + 1) % CASE.length; open(); });
  const fill = range('Filled to', 30, 100, 1, 90, (v) => `${v}%`, () => { off(); paint(); });
  const p = pick<P>('Preservative', (Object.keys(N) as P[]).map((k) => [k, N[k]]), 'salt', () => { off(); paint(); });
  const off = () => { art.classList.remove('sealed', 'burst'); s.textContent = ''; next.hidden = true; };
  const paint = () => { liq.setAttribute('y', String(318 - fill.v * 2.5)); art.dataset.p = p.v; art.querySelector('[data-a]')!.textContent = CASE[i][1]; art.querySelector('[data-b]')!.textContent = { salt: 'Salt solution', spirit: 'Spirit', fluoride: 'Fluoride', formalin: 'Formalin' }[p.v]; };
  const seal = btn('Seal the bottle', () => { const right = CASE[i][2].includes(p.v), full = fill.v > 67, low = fill.v < 45; art.classList.toggle('sealed', right && !full && !low); s.replaceChildren(h('strong', {}, right && !full && !low ? 'Accepted. ' : 'Returned by the laboratory. '), right ? CASE[i][3] : `Wrong preservative. ${CASE[i][3]}`, full ? ' The bottle is more than two thirds full, and gas could burst it.' : low ? ' There is too little fluid to cover the tissue.' : ''); next.hidden = !(right && !full && !low); });
  const open = () => { q.textContent = CASE[i][0]; off(); fill.v = 90; paint(); };
  el.append(h('div', { class: 'two fig-body' }, art, h('div', { class: 'side' }, q, p.el, fill.el, seal, s, next))); open();
};
