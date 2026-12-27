import { btn, clamp, h, range, say, svg } from '../lib/ui';
import { shatter, type Break } from '../lib/glass';
export default function (el: HTMLElement) {
  let x = 300, y = 210, seed = 4, b: Break;
  const front = svg('0 0 600 420', 'The pane seen from the front', '<rect class="gl" width="600" height="420"/><path d="M40 420L260 0M90 420L310 0" stroke="#fff" stroke-width="16" opacity=".3"/><path class="ring" data-g/><path class="crack" data-r/><circle data-c class="hole"/><path data-x class="aimx"/>', 'pane hot'), side = svg('0 0 600 150', 'The pane seen from above, bending under the force', '<path data-s class="slab"/><path data-t class="tens"/><path data-a class="arrow"/><text x="24" y="32">Side of the force</text><text x="24" y="140">Opposite side</text>');
  const big = h('p', { class: 'big', role: 'status' }), s = say(), $ = (e: Element, k: string) => e.querySelector<SVGElement>(`[data-${k}]`)!, force = range('Force', 0, 100, 1, 0, (v) => (v < 30 ? 'Low' : v < 60 ? 'Moderate' : v < 85 ? 'High' : 'Very high'), () => draw());
  const len = 5200;
  const draw = () => {
    const v = force.v, rad = clamp((v - 30) / 28), con = clamp((v - 60) / 24), hole = clamp((v - 85) / 15), bend = v < 30 ? v / 30 : 1 - rad * 0.35;
    $(front, 'r').setAttribute('d', b.radial); $(front, 'r').style.strokeDasharray = `${rad ** 1.6 * len * 0.12} ${len}`; $(front, 'r').style.display = rad ? '' : 'none';
    const rays = $(front, 'r') as unknown as SVGPathElement; rays.style.strokeDasharray = 'none'; rays.setAttribute('d', b.rays.map((r) => { const n = rad * 4; let d = `M${r[0]}`; for (let i = 1; i <= 4; i++) { const t = clamp(n - i + 1); if (t > 0) d += `L${r[i - 1][0] + (r[i][0] - r[i - 1][0]) * t} ${r[i - 1][1] + (r[i][1] - r[i - 1][1]) * t}`; } return d; }).join(''));
    $(front, 'g').setAttribute('d', b.rings); $(front, 'g').style.opacity = String(con); const c = $(front, 'c'); c.setAttribute('cx', String(x)); c.setAttribute('cy', String(y)); c.setAttribute('r', String(hole * 26)); $(front, 'x').setAttribute('d', v < 85 ? `M${x - 14} ${y}h28M${x} ${y - 14}v28` : '');
    const k = bend * 30; $(side, 's').setAttribute('d', `M20 60Q${x} ${60 + k * 2} 580 60V88Q${x} ${88 + k * 2} 20 88Z`); const up = v >= 60; $(side, 't').setAttribute('d', v < 4 ? '' : up ? `M${x - 120} ${64 + k * 0.7}Q${x} ${62 + k * 1.25} ${x + 120} ${64 + k * 0.7}` : `M${x - 120} ${86 + k * 0.75}Q${x} ${88 + k * 1.25} ${x + 120} ${86 + k * 0.75}`); $(side, 'a').setAttribute('d', `M${x} ${10 + k * 0.6}v34m-10-12l10 12 10-12`);
    big.textContent = v < 4 ? 'At rest' : v < 30 ? 'The glass bends' : v < 60 ? 'Radial cracks form first' : v < 85 ? 'Concentric cracks follow' : 'The centre gives way';
    s.textContent = v < 4 ? 'Raise the force to begin.' : v < 30 ? 'It is elastic. If the force is removed now, it returns to its shape. The far side is stretched, as shown in red.' : v < 60 ? 'The far side is in tension, so the cracks begin there, opposite the force.' : v < 85 ? 'The pieces bend inwards, and the tension passes to the near side. These cracks begin on the side of the force.' : 'Glass is pushed out of the far side, so the hole is wider there.';
  };
  const place = (nx: number, ny: number) => { x = clamp(nx, 90, 510); y = clamp(ny, 80, 340); b = shatter(++seed, x, y, 600, 420, 9); draw(); };
  front.querySelector('svg')!.addEventListener('click', (e) => { const v = front.querySelector('svg')!, p = new DOMPoint(e.clientX, e.clientY).matrixTransform(v.getScreenCTM()!.inverse()); place(p.x, p.y); });
  el.append(h('div', { class: 'two' }, front, h('div', { class: 'side' }, force.el, side, big, s, btn('New pane', () => { force.v = 0; place(300, 210); }, 'fwc-btn line')))); place(300, 210);
}
