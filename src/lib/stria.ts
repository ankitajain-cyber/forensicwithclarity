/** Fine parallel marks on a fired bullet, drawn as bands that repeat every `P` units. */
export const P = 720;
const rnd = (s: number) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
export function stria(seed: number, x: number, w: number, own = 0) {
  const r = rnd(seed), o = rnd(seed + 991), out: string[] = []; let y = 0;
  while (y < P) { const t = 3 + r() ** 2.6 * 34, c = Math.floor(r() * 6), slip = own ? (o() - 0.5) * own : 0; for (const k of [0, P, 2 * P]) out.push(`<rect x="${x}" y="${(y + k + slip).toFixed(1)}" width="${w}" height="${(Math.min(t, P - y) + 0.6).toFixed(1)}" class="k${c}"/>`); y += t; }
  return out.join('');
}
