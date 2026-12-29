import { h, range, say, svg } from '../lib/ui';
/** Depth of field from the usual formulae, with a circle of confusion of 0.03 mm. */
const N = [2.8, 4, 5.6, 8, 11, 16, 22], F = [24, 35, 50, 70, 100], AT = [1, 1.5, 2.5, 4, 7], C = 0.03;
const X = (m: number) => 40 + (Math.log(Math.max(0.5, Math.min(20, m)) / 0.5) / Math.log(40)) * 620;
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say();
  const d = svg('0 0 700 330', 'Five numbered markers at different distances, with the depth of field shown below them', `<defs>${AT.map((_, i) => `<filter id="ph-d${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur/></filter>`).join('')}</defs><rect width="700" height="196" fill="#6f6a60"/><rect width="700" height="70" fill="#b8b2a2"/>${AT.map((m, i) => `<g filter="url(#ph-d${i})"><path d="M${X(m) - 35} 170L${X(m) - 21} 74H${X(m) + 21}L${X(m) + 35} 170Z" fill="#ffcd1a"/><text x="${X(m)}" y="146" text-anchor="middle" style="font-size:54px;font-weight:780;fill:#14110a">${i + 1}</text></g>`).join('')}<rect class="zone" y="222" height="34"/><path class="ax9" d="M40 256H660"/>${[0.5, 1, 1.5, 2.5, 4, 7, 20].map((m) => `<path class="ax9" d="M${X(m)} 256V268"/><text x="${X(m)}" y="296" text-anchor="middle">${m}</text>`).join('')}<text x="660" y="322" text-anchor="end">metres from the camera</text><path class="foc"/>`, 'dof9');
  const a = range('Aperture', 0, 6, 1, 0, (v) => `f/${N[v]}`, () => draw()), f = range('Focal length', 0, 4, 1, 2, (v) => `${F[v]} mm`, () => draw()), g = range('Focused at', 0.8, 10, 0.1, 2.5, (v) => `${v.toFixed(1)} m`, () => draw());
  const draw = () => {
    const n = N[a.v], fl = F[f.v], u = g.v * 1000, H = (fl * fl) / (n * C) + fl, near = (u * (H - fl)) / (H + u - 2 * fl), far = u >= H ? Infinity : (u * (H - fl)) / (H - u); let sharp = 0;
    AT.forEach((m, i) => { const x = m * 1000, c = ((fl * fl) / (n * (u - fl))) * (Math.abs(x - u) / x); if (c <= C) sharp++; d.querySelector(`#ph-d${i} feGaussianBlur`)!.setAttribute('stdDeviation', c <= C ? '0' : Math.min(16, 1 + (c / C) * 0.8).toFixed(2)); });
    const z = d.querySelector('.zone')!, x0 = X(near / 1000), x1 = X(far / 1000); z.setAttribute('x', x0.toFixed(1)); z.setAttribute('width', (x1 - x0).toFixed(1)); d.querySelector('.foc')!.setAttribute('d', `M${X(g.v)} 212V256`);
    q.textContent = `Sharp from ${(near / 1000).toFixed(2)} m to ${far === Infinity ? 'infinity' : `${(far / 1000).toFixed(2)} m`}`;
    s.textContent = `${sharp} of 5 markers ${sharp === 1 ? 'is' : 'are'} sharp. The hyperfocal distance is ${(H / 1000).toFixed(1)} m${sharp === 5 ? '. The whole row can be used as evidence' : u >= H ? ', and the focus is at or beyond it' : ''}.`;
  };
  el.append(d, h('div', { class: 'ctl' }, a.el, f.el, g.el), q, s); draw();
};
