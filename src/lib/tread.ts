/** Soles, bare feet and wheel tracks, all drawn around 0,0 and pointing up. */
export type Sole = 'bare' | 'bars' | 'waves' | 'studs' | 'smooth';
const OUT = 'M2 -92C24 -94 36 -72 34 -42C32 -18 24 -8 24 12C25 32 30 44 27 66C24 86 12 94 0 94C-14 94 -24 84 -26 64C-28 42 -22 34 -25 12C-28 -8 -35 -22 -34 -46C-32 -74 -18 -91 2 -92Z';
/** A left foot. The great toe lies on the right. */
export const TOES = [[20, -78, 12, 15], [2, -82, 7.5, 10], [-11, -77, 6.8, 9], [-22, -68, 6.2, 8], [-31, -56, 5.8, 7.4]];
export const toes = TOES.map(([x, y, a, b]) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}"/>`).join('');
export const BALL = 'M22 -58C34 -50 34 -26 24 -16C10 -6 -14 -6 -28 -14C-38 -24 -36 -44 -26 -50C-10 -58 8 -64 22 -58Z', HEEL = 'M0 42C16 42 25 54 24 70C23 86 12 95 -2 95C-16 95 -25 85 -25 69C-25 53 -15 42 0 42Z';
export const ARCH = { normal: 'M-34 -28C-32 -4 -30 20 -25 62L2 50C-10 34 -14 6 -8 -14Z', flat: 'M-35 -28C-32 0 -30 30 -25 66L23 64C20 34 22 6 30 -26Z', high: '' };
export const bare = (a: keyof typeof ARCH = 'normal') => `${toes}<path d="${BALL}"/><path d="${ARCH[a]}"/><path d="${HEEL}"/>`;
let n = 0;
export function sole(k: Sole, extra = '') {
  if (k === 'bare') return `<g class="ft9">${bare()}</g>`;
  const id = `so${n++}`, t = k === 'bars' ? Array.from({ length: 15 }, (_, i) => (i > 7 && i < 10 ? '' : `M-40 ${-86 + i * 13}H40`)).join('') : k === 'waves' ? Array.from({ length: 15 }, (_, i) => `M-44 ${-88 + i * 13}q11 -11 22 0t22 0 22 0 22 0`).join('') : k === 'studs' ? Array.from({ length: 60 }, (_, i) => `M${-32 + (i % 5) * 16} ${-82 + Math.floor(i / 5) * 15}h.1`).join('') : '';
  return `<clipPath id="${id}"><path d="${OUT}"/></clipPath><path class="ft9" d="${OUT}"/><g clip-path="url(#${id})"><path class="td9 ${k}" d="${t}"/>${extra}</g>`;
}
export const outline = OUT;
