/** Nine aperture blades around an opening of radius r. The outer ring has radius 200. */
export const iris = (r: number) => {
  const n = 9, P = (R: number, a: number) => [Math.cos(a) * R, Math.sin(a) * R], step = (2 * Math.PI) / n, turn = 0.3 + r / 300;
  const v = Array.from({ length: n }, (_, i) => P(r / Math.cos(step / 2), i * step + turn)), f = (p: number[]) => p.map((x) => x.toFixed(1)).join(' ');
  const out = v.map((p, i) => { const q = v[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l, b = p[0] * ux + p[1] * uy, t = -b + Math.sqrt(b * b - (p[0] ** 2 + p[1] ** 2 - 188 * 188)); return [p[0] + ux * t, p[1] + uy * t]; });
  return `<circle r="200" class="rim"/>${v.map((p, i) => { const j = (i + n - 1) % n; return `<path class="b${i % 3}" d="M${f(p)}L${f(out[i])}A188 188 0 0 0 ${f(out[j])}L${f(p)}Z"/>`; }).join('')}<path class="hole" d="M${v.map(f).join('L')}Z"/>`;
};
