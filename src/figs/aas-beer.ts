import { h, pick, range, say, svg } from '../lib/ui';
const K = 0.011; // absorbance for 1 ppm and 1 cm
export default function (el: HTMLElement) {
  let len = 10; const art = svg('0 0 720 260', 'Light passing through atoms above a burner', '<g data-g></g>', 'dark beer'), g = art.querySelector('[data-g]')!, tb = h('div', { class: 'tbl3' }), s = say();
  const draw = () => {
    const c = r.v, A = K * c * len, T = 10 ** -A, w = len * 36, x0 = 360 - w / 2; let o = `<rect class="slot" x="${x0}" y="196" width="${w}" height="40"/>`; const N = 24; for (let i = 0; i < N; i++) { const t = 10 ** (-A * ((i + 0.5) / N)); o += `<rect class="ray" x="${x0 + (i * w) / N}" y="108" width="${w / N + 0.6}" height="30" opacity="${t.toFixed(3)}"/>`; }
    o += `<rect class="ray" x="0" y="108" width="${x0}" height="30"/><rect class="ray" x="${x0 + w}" y="108" width="${720 - x0 - w}" height="30" opacity="${T.toFixed(3)}"/>`; const q = Math.round(c * len * 0.9); for (let i = 0; i < q; i++) { const a = Math.sin(i * 12.9898) * 43758.5453, b = Math.sin(i * 78.233 + 2) * 12543.123; o += `<circle cx="${(x0 + 6 + (a - Math.floor(a)) * (w - 12)).toFixed(1)}" cy="${(54 + (b - Math.floor(b)) * 134).toFixed(1)}" r="4.4"/>`; }
    g.innerHTML = o; tb.replaceChildren(...[['Light transmitted', `${(T * 100).toFixed(0)}%`], ['Absorbance', A.toFixed(2)], ['Path', `${len} cm`]].map(([a, b]) => h('div', {}, h('span', {}, a), h('strong', {}, b))));
    s.textContent = c === 0 ? 'With no metal in the flame, all the light passes and the absorbance is zero.' : A > 0.8 ? 'Very little light remains. Real graphs bend at this level, so the sample would be diluted.' : 'Double the concentration and the absorbance doubles. The light transmitted does not halve in step, which is why absorbance is used.';
  };
  const r = range('Concentration', 0, 10, 0.5, 3, (v) => `${v.toFixed(1)} ppm`, draw), p = pick('Length of burner slot', [['5', '5 cm'], ['10', '10 cm']], '10', (v) => { len = +v; draw(); }); el.append(art, tb, h('div', { class: 'ctl' }, r.el, p.el), s); draw();
}
