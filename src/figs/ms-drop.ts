import { btn, calm, h, range, say, svg } from '../lib/ui';
const Q = 26, LIM = 0.42; // the radius, as a share of the first, at which repulsion overcomes surface tension
export default function (el: HTMLElement) {
  const art = svg('0 0 720 400', 'A charged droplet in warm nitrogen', '<g data-g></g>', 'drop'), g = art.querySelector('[data-g]')!, out = h('p', { class: 'big', role: 'status' }), s = say(); let burst = false;
  const plus = (x: number, y: number, r = 9) => `<path class="pl" d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}"/>`;
  const draw = () => {
    const f = 1 - r.v / 100, rad = 165 * f; if (f <= LIM) burst = true; r.input.disabled = burst; again.hidden = !burst;
    if (burst) {
      g.innerHTML = Array.from({ length: 13 }, (_, i) => { const a = i * 2.4 + 0.4, d = i ? 82 + (i % 3) * 38 : 0, x = 360 + Math.cos(a) * d * 1.7, y = 200 + Math.sin(a) * d, q = i ? 17 : 40; return `<g class="bit" style="--x:${360 - x}px;--y:${200 - y}px"><circle cx="${x}" cy="${y}" r="${q}"/>${i ? plus(x, y, 7) : plus(x - 14, y) + plus(x + 14, y)}</g>`; }).join(''); if (calm()) g.querySelectorAll('.bit').forEach((b) => b.classList.add('still'));
      out.textContent = 'Coulomb fission'; s.textContent = 'The repulsion exceeded the surface tension at the Rayleigh limit. Each small droplet now dries and divides in turn, until free ions are released.';
    } else {
      g.innerHTML = `<circle class="was" cx="360" cy="200" r="165"/><circle cx="360" cy="200" r="${rad}"/>${Array.from({ length: Q }, (_, i) => { const a = (i / Q) * Math.PI * 2; return plus(360 + Math.cos(a) * (rad - 13), 200 + Math.sin(a) * (rad - 13), Math.min(9, rad * 0.09)); }).join('')}`;
      const d = 1 / (f * f); out.textContent = `Charge density: ${d.toFixed(1)} times the start`; s.textContent = f > 0.97 ? 'The charge is spread over a large surface.' : f > 0.6 ? 'Only the solvent leaves. The charge stays, so it is crowded on a smaller surface.' : 'The charges are close together and repel strongly. The droplet is near its limit.';
    }
  };
  const r = range('Solvent evaporated, as loss of radius', 0, 70, 1, 0, (v) => `${v}%`, draw), again = btn('New droplet', () => { burst = false; r.v = 0; r.input.disabled = false; draw(); r.input.focus(); }); el.append(out, art, h('div', { class: 'ctl wide' }, r.el), s, again); draw();
}
