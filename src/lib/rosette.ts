/** Security-print rosettes: one lobed line, turned many times. Each number gives a different figure. */
const lobe = (R: number, a: number, n: number, m: number, b: number) => { const N = 220; let d = ''; for (let i = 0; i < N; i++) { const t = (i / N) * Math.PI * 2, r = R * (1 + a * Math.cos(n * t) + b * Math.cos(m * t)); d += `${i ? 'L' : 'M'}${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`; } return d + 'Z'; };
export function rosette(k: number, id: string, R = 100) {
  const n = 5 + ((k * 3) % 8), turns = 7, a = 0.2 + ((k * 7) % 5) * 0.03;
  const ring = (j: string, r: number, x: number, p: number, q: number, b: number) => `<path id="${id}${j}" d="${lobe(r, x, p, q, b)}"/>${Array.from({ length: turns - 1 }, (_, i) => `<use href="#${id}${j}" transform="rotate(${(((i + 1) * 360) / p / turns).toFixed(2)})"/>`).join('')}`;
  return `<g class="ra">${ring('a', R * 0.78, a, n, n * 2, 0.05)}</g><g class="rb">${ring('b', R * 0.42, 0.42, n - 1, 2 * n - 2, 0.1)}</g>`;
}
/** Wavy bands for the background of a page or a form. */
export const waves = (w: number, h: number, gap = 9, k = 1) => Array.from({ length: Math.ceil(h / gap) + 4 }, (_, i) => { const y = i * gap - gap; let d = `M0 ${y.toFixed(1)}`; for (let x = 0; x < w; x += 60) d += `q15 ${(14 * Math.sin(i * 0.35 * k + x / 170)).toFixed(1)} 30 0t30 0`; return d; }).join('');
