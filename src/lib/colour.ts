/** The colour of light of a given wavelength in nm, near enough for a screen. */
export function hue(w: number): [number, number, number] {
  const [r, g, b] = w < 440 ? [(440 - w) / 60, 0, 1] : w < 490 ? [0, (w - 440) / 50, 1] : w < 510 ? [0, 1, (510 - w) / 20] : w < 580 ? [(w - 510) / 70, 1, 0] : w < 645 ? [1, (645 - w) / 65, 0] : [1, 0, 0];
  const k = w < 380 || w > 740 ? 0 : 1; return [r, g, b].map((v) => Math.round(255 * Math.pow(Math.max(0, Math.min(1, v)) * k, 0.8))) as [number, number, number];
}
export const rgb = (w: number, a = 1) => `rgb(${hue(w).join(' ')} / ${a})`;
