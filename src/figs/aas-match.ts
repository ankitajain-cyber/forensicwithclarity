import { h, range, say, svg } from '../lib/ui';
const hue = (n: number) => `hsl(${Math.max(20, 60 - (n - 560) * 0.62)} 95% 52%)`;
export default function (el: HTMLElement) {
  const art = svg('0 0 720 330', 'A photon meets a sodium atom with two energy levels', '<path class="lv" d="M250 264H560M250 84H560"/><text x="574" y="270">ground state</text><text x="574" y="90">excited state</text><g data-g></g>', 'dark levels'), g = art.querySelector('[data-g]')!, out = h('p', { class: 'big', role: 'status' }), s = say();
  const draw = () => {
    const n = r.v, d = n - 589, hit = Math.abs(d) < 0.3, top = 264 - 180 * (589 / n) ** 3.2; let w = 'M20 174'; const wl = 16 + (n - 560) * 0.35; for (let x = 0; x <= (hit ? 210 : 670); x += 3) w += `L${20 + x} ${(174 + 17 * Math.sin((x / wl) * 6.283)).toFixed(1)}`;
    g.innerHTML = `<path d="${w}" style="stroke:${hue(n)}" class="wv"/><path class="jump" d="M400 264V${(hit ? 98 : top).toFixed(1)}"/><circle cx="400" cy="${hit ? 84 : 264}" r="15"/>`;
    out.textContent = hit ? 'Absorbed at 589.0 nm' : 'The light passes through'; s.textContent = hit ? 'The energy of the photon equals the gap exactly. The electron moves to the excited state, and this light is missing from the beam.' : d > 0 ? 'The photon carries slightly too little energy to reach the upper level.' : 'The photon carries slightly too much energy. An atom cannot accept part of a photon.';
  };
  const r = range('Wavelength', 570, 610, 0.5, 602, (v) => `${v.toFixed(1)} nm`, draw); el.append(out, art, h('div', { class: 'ctl wide' }, r.el), s, h('p', { class: 'note' }, 'The mismatch is enlarged so that it can be seen.')); draw();
}
