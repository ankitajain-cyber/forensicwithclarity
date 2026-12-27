/** Shoulder badges of the police, from Constable to Director General. The State emblem is shown only as a plain disc. */
export const RANKS: [string, string, string][] = [
  ['Constable', '', ''], ['Head Constable', 'c', ''], ['Assistant Sub-Inspector', 's', 'r'], ['Sub-Inspector', 'ss', 'r'], ['Inspector', 'sss', 'r'], ['Deputy Superintendent', 'sss', ''],
  ['Additional Superintendent', 'e', ''], ['Superintendent', 'es', ''], ['Senior Superintendent', 'ess', ''], ['Deputy Inspector General', 'esss', ''], ['Inspector General', 'sx', ''], ['Director General', 'ex', ''],
];
const star = (x: number, y: number, r = 13) => `<path class="bs" d="M${Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.45 : r; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L')}Z"/>`;
const disc = (y: number) => `<circle class="bs" cx="50" cy="${y}" r="15"/><circle class="bd" cx="50" cy="${y}" r="8"/>`;
/** One shoulder strap in a 100 by 190 box. */
export function badge(i: number) {
  const [, m, r] = RANKS[i]; let out = '<path class="bk" d="M8 186V44L50 6L92 44V186Z"/><circle class="bb" cx="50" cy="34" r="6"/>', y = 72;
  if (m === 'c') out += [96, 118, 140].map((v) => `<path class="bc" d="M22 ${v}L50 ${v + 18}L78 ${v}"/>`).join('');
  else if (m === 'esss') out += disc(74) + star(50, 112) + star(32, 142) + star(68, 142);
  else for (const k of m) { if (k === 'x') { out += '<path class="bc" d="M22 116L78 170M78 116L22 170"/>'; } else { out += k === 'e' ? disc(y + 4) : star(50, y); y += k === 'e' ? 38 : 31; } }
  if (r) out += '<path class="b1" d="M8 166H92V186H8Z"/><path class="b2" d="M50 166H92V186H42Z"/>';
  return out;
}
export const strap = (i: number) => `<svg class="strap" viewBox="0 0 100 190" aria-hidden="true">${badge(i)}</svg>`;
