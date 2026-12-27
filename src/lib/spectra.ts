/** Electron ionisation spectra used by the figures: m/z and approximate relative height, base peak 100. */
export type Peak = [number, number];
export const SPECTRA: Record<string, { name: string; mw: number; peaks: Peak[] }> = {
  acetone: { name: 'Acetone', mw: 58, peaks: [[15, 20], [27, 6], [42, 7], [43, 100], [58, 45]] },
  ethanol: { name: 'Ethanol', mw: 46, peaks: [[27, 20], [29, 28], [31, 100], [43, 9], [45, 48], [46, 20]] },
  methanol: { name: 'Methanol', mw: 32, peaks: [[15, 12], [29, 42], [30, 6], [31, 100], [32, 68]] },
  toluene: { name: 'Toluene', mw: 92, peaks: [[39, 11], [51, 6], [63, 6], [65, 12], [91, 100], [92, 72]] },
};
/** Two peaks one unit apart would hide each other's labels, so each label moves to its free side. */
export const label = (p: number[][], i: number, x: number, gap = 8) => p[i + 1]?.[0] - p[i][0] <= 1 ? { x: x - gap, a: 'end', beside: true } : p[i][0] - p[i - 1]?.[0] <= 1 ? { x: x + gap, a: 'start', beside: true } : { x, a: 'middle', beside: false };
/** The strokes behind a note title. The stroke of the note being read stands tallest. */
export const titleSticks = (at: number, of: number) => {
  let s = at * 7919 + 17, o = ''; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 74; i++) { const x = 14 + i * 13.3, own = i === 44 + Math.round(((at - 1) / Math.max(1, of - 1)) * 26), y = own ? 400 : 6 + r() ** 5 * 210; o += `<path class="${own ? 'own' : ''}" d="M${x.toFixed(1)} 420V${(420 - y).toFixed(1)}"/>`; }
  return o;
};
