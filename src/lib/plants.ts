import { seed } from './marks';
/** Plants laid on the paper: white shapes, as in a cyanotype. Every drawing is centred on 0 0 and about 300 units high. */
const f = (v: number) => v.toFixed(1), rad = (d: number) => (d * Math.PI) / 180;
export function fern() {
  let s = '<path class="pl" d="M0 168C6 90-8 10 10-150" style="fill:none"/>';
  for (let i = 0; i < 12; i++) { const t = i / 12, y = 112 - i * 22, L = 158 * Math.sin(Math.PI * (0.24 + t * 0.72)) * (1 - t * 0.2);
    for (const k of [-1, 1]) { const q = Math.max(4, Math.round(L / 11)); let d = `M0-1.2L${f(L)}-0.4V0.4L0 1.2Z`; for (let j = 0; j < q; j++) { const x = (j + 0.35) * (L / q), w = 12.5 * Math.pow(1 - j / (q + 1), 0.7); for (const m of [-1, 1]) d += `M${f(x)} 0C${f(x - 1)} ${f(m * w * 0.6)} ${f(x + 2)} ${f(m * w)} ${f(x + 6)} ${f(m * w * 1.02)}C${f(x + 8)} ${f(m * w * 0.6)} ${f(x + 7.6)} ${f(m * w * 0.3)} ${f(x + 7)} 0Z`; } s += `<path class="pf" transform="translate(${f(Math.sin(t * 2.6) * 4)} ${y}) scale(${k} 1) rotate(${f(-16 - t * 26)})" d="${d}"/>`; } }
  return s;
}
export function rings(n = 15, sd = 5) {
  const R = seed(sd * 431 + 7), wob = Array.from({ length: 5 }, () => [R() * 6.3, R()]); let r = 5, s = '';
  const ring = (q: number) => Array.from({ length: 73 }, (_, i) => { const a = rad(i * 5), k = 1 + 0.035 * Math.sin(a * 2 + wob[0][0]) + 0.025 * Math.sin(a * 3 + wob[1][0]) + 0.012 * Math.sin(a * 7 + wob[2][0]); return `${i ? 'L' : 'M'}${f(Math.cos(a) * q * k)} ${f(Math.sin(a) * q * k * 0.97)}`; }).join('') + 'Z';
  for (let i = 0; i < n; i++) { r += 4 + R() * 11; s += `<path d="${ring(r)}" style="fill:none;stroke-width:${f(1.6 + R() * 4)}" class="pl"/>`; }
  s += `<path d="${ring(r + 13)}" class="pl" style="fill:none;stroke-width:15;stroke-dasharray:22 3 34 4"/>`;
  for (let i = 0; i < 46; i++) { const a = R() * 6.3, b = 20 + R() * r * 0.5, e = b + 20 + R() * (r - b - 20); s += `<path class="pl" style="stroke-width:1.1" d="M${f(Math.cos(a) * b)} ${f(Math.sin(a) * b)}L${f(Math.cos(a) * e)} ${f(Math.sin(a) * e)}"/>`; }
  return s + `<path class="pl" style="stroke-width:4;fill:none" d="M14 6L${f(r * 0.72)} ${f(r * 0.4)}L${f(r + 18)} ${f(r * 0.5)}"/>`;
}
/** Five diatoms. 0 Navicula, 1 Cyclotella, 2 Nitzschia, 3 Pinnularia, 4 Cymbella. */
export const DIATOM = ['Navicula', 'Cyclotella', 'Nitzschia', 'Pinnularia', 'Cymbella'];
export function diatom(k: number, s = 1) {
  const ribs = (L: number, w: (x: number) => number, st: number, lean = 0) => { let d = ''; for (let x = -L + st; x < L; x += st) { const h = w(x); if (h < 3) continue; d += `M${f(x)} ${f(-h * 0.86)}L${f(x + lean)} ${f(-h * 0.28)}M${f(x)} ${f(h * 0.86)}L${f(x + lean)} ${f(h * 0.28)}`; } return d; };
  const g = k === 0 ? `<path class="pw" d="M-60 0Q-30-20 0-20T60 0Q30 20 0 20T-60 0Z"/><path class="pr" d="M-50 0H50${ribs(60, (x) => 20 * (1 - (x / 62) ** 2), 6)}"/>`
    : k === 1 ? `<circle class="pw" r="34"/><path class="pr" d="${Array.from({ length: 36 }, (_, i) => { const a = rad(i * 10); return `M${f(Math.cos(a) * 32)} ${f(Math.sin(a) * 32)}L${f(Math.cos(a) * 19)} ${f(Math.sin(a) * 19)}`; }).join('')}"/><circle class="pr" r="14" style="fill:none"/>`
    : k === 2 ? `<path class="pw" d="M-80 0Q-50-9 0-9T80 0Q50 9 0 9T-80 0Z"/><path class="pr" d="${Array.from({ length: 25 }, (_, i) => `M${-60 + i * 5} 6V${i % 2 ? -6 : 0}`).join('')}"/>`
    : k === 3 ? `<rect class="pw" x="-70" y="-17" width="140" height="34" rx="17"/><path class="pr" style="stroke-width:3.4" d="M-58 0H58${ribs(66, () => 17, 10, 4)}"/>`
    : `<path class="pw" d="M-52 12Q-34-26 0-26T52 12Q26 20 0 18T-52 12Z"/><path class="pr" d="M-44 8Q0-4 44 8${Array.from({ length: 13 }, (_, i) => { const x = -36 + i * 6, h = 24 * (1 - (x / 52) ** 2); return `M${x} ${f(-h * 0.88)}L${x} ${f(-h * 0.2)}`; }).join('')}"/>`;
  return s === 1 ? g : `<g transform="scale(${s})">${g}</g>`;
}
export const diatoms = () => [[0, -66, -106, 24, 1.15], [1, 62, -92, 0, 1.25], [2, 20, -20, -38, 1.2], [3, -50, 56, 66, 1.05], [4, 76, 62, -18, 1.15], [1, -96, -22, 0, 0.72], [0, 30, 126, 8, 0.95], [2, 104, -8, 80, 0.6], [1, 0, 72, 0, 0.5]].map(([k, x, y, a, s]) => `<g transform="translate(${x} ${y}) rotate(${a})">${diatom(k, s)}</g>`).join('');
export type Grain = 'grass' | 'pine' | 'hibiscus' | 'sunflower' | 'mustard' | 'acacia';
/** One pollen grain, about 200 units across. */
export function grain(k: Grain) {
  const ring = (n: number, g: (a: number, i: number) => string) => Array.from({ length: n }, (_, i) => g((i * 2 * Math.PI) / n, i)).join(''), R = seed(91);
  const dots = (n: number, r: number, g: (x: number, y: number, i: number) => string) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, q = r * Math.sqrt((i + 0.5) / n); return g(Math.cos(a) * q, Math.sin(a) * q, i); }).join('');
  if (k === 'grass') return `<circle class="pw" r="92"/><circle class="pr" r="85" style="fill:none"/><g class="pr">${dots(70, 78, (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.4"/>`)}</g><circle class="pd" cx="26" cy="-34" r="13"/><circle class="pr" cx="26" cy="-34" r="20" style="fill:none;stroke-width:5"/>`;
  if (k === 'pine') return `<g>${[-1, 1].map((s) => `<ellipse class="pw" cx="${s * 82}" cy="34" rx="56" ry="50"/><path class="pr" style="fill:none" d="${Array.from({ length: 7 }, (_, i) => `M${s * 82 - 46} ${4 + i * 10}Q${s * 82} ${-4 + i * 12} ${s * 82 + 46} ${4 + i * 10}`).join('')}${Array.from({ length: 7 }, (_, i) => `M${s * 82 - 36 + i * 12} ${-4}Q${s * 82 - 40 + i * 14} 34 ${s * 82 - 36 + i * 12} 74`).join('')}"/>`).join('')}<ellipse class="pw" cx="0" cy="-16" rx="74" ry="58"/><path class="pr" style="fill:none;stroke-width:5" d="M-64-22Q0-84 64-22"/></g>`;
  if (k === 'hibiscus') return ring(26, (a) => `<path class="pw" transform="rotate(${f((a * 180) / Math.PI)})" d="M78-8L112-3.5Q116 0 112 3.5L78 8Z"/>`) + `<circle class="pw" r="86"/><g class="pd">${dots(40, 76, (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="5.5"/>`)}</g>`;
  if (k === 'sunflower') return ring(20, (a) => `<path class="pw" transform="rotate(${f((a * 180) / Math.PI)})" d="M52-9L80 0L52 9Z"/>`) + `<circle class="pw" r="58"/><path class="pd" d="M-6-48Q-16 0-6 48Q6 52 6 0T-6-48Z"/><path class="pr" style="fill:none;stroke-width:4" d="M34-40Q50 0 34 40M-40-34Q-52 0-40 34"/>`;
  if (k === 'mustard') return `<ellipse class="pw" rx="62" ry="88"/><clipPath id="mu-c"><ellipse rx="60" ry="86"/></clipPath><g clip-path="url(#mu-c)"><path class="pr" style="fill:none;stroke-width:2.6" d="${Array.from({ length: 15 }, (_, j) => Array.from({ length: 12 }, (_, i) => { const x = -72 + i * 13 + (j % 2) * 6.5 + R() * 3, y = -92 + j * 13 + R() * 3; return `M${f(x)} ${f(y)}l6.5-4l6.5 4l0 7l-6.5 4l-6.5-4Z`; }).join('')).join('')}"/></g><path class="pd" d="M-16-82Q-26 0-16 82Q-4 0-16-82ZM26-78Q36 0 26 78Q14 0 26-78Z"/>`;
  return `<g>${[[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1], [0.5, 2], [-0.5, 2], [0.5, -2], [-0.5, -2], [2, 0.5], [2, -0.5], [-2, 0.5], [-2, -0.5]].map(([x, y]) => `<rect class="pw pj" x="${x * 42 - 21}" y="${y * 42 - 21}" width="42" height="42" rx="13"/>`).join('')}</g>`;
}
export const pollen = () => ([['pine', -44, -92, -12, 0.62], ['hibiscus', 48, 22, 0, 0.82], ['grass', -84, 28, 0, 0.5], ['sunflower', 74, -104, 20, 0.5], ['mustard', -40, 122, 62, 0.46], ['acacia', 84, 138, 24, 0.34]] as const).map(([k, x, y, a, s]) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${grain(k)}</g>`).join('');
export const SHEET = [fern, () => rings(), diatoms, pollen];
