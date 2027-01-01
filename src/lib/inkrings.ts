import { seed } from './marks';
/** A circular paper chromatogram: one ink, drawn outwards from the centre. Radii are shares of the distance the solvent has moved. */
const INK = [['#1747c9', '#e3218c', '#ffb400'], ['#0a8f4d', '#f6c800', '#1a6fe0', '#d11a3a'], ['#7a1fb8', '#ff5a1f', '#18a0d6'], ['#d4145a', '#1d3fbf', '#14a37f', '#ffc400'], ['#0d7f8c', '#ff8a00', '#b0127b'], ['#e8291c', '#2b57d9', '#f2c500', '#6a1fb0'], ['#1f9e3d', '#c9168a', '#1467d6'], ['#ff6a00', '#0f8f86', '#4a2bc2', '#e01f4f']];
export function disc(i: number, n = 0) {
  const R = seed(i * 613 + 29 + n), c = INK[i % 8], ring = (r: number, w: number, j: number) => { const p = R() * 6.3; return Array.from({ length: 73 }, (_, k) => { const a = (k * Math.PI) / 36, q = r * (1 + 0.018 * Math.sin(a * 5 + p) + 0.012 * Math.sin(a * 11 + p * 2 + j)) + w; return `${k ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }).join('') + 'Z'; };
  let s = '', r = 20; c.forEach((x, j) => { const w = 7 + R() * 11; r += (150 - 30) / c.length * (0.72 + R() * 0.4); const q = Math.min(r, 138); s += `<path d="${ring(q, 0, j)}" style="fill:none;stroke:${x};stroke-width:${(w * 1.9).toFixed(1)};opacity:.42"/><path d="${ring(q, w * 0.55, j)}" style="fill:none;stroke:${x};stroke-width:${(w * 0.8).toFixed(1)};opacity:.88"/>`; });
  return `<circle class="pap" r="176"/><g class="ink"><circle r="150" class="wet"/>${s}<circle r="9" style="fill:#14161c"/></g>`;
}
