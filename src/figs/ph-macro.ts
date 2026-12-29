import { h, pick, range, say, svg } from '../lib/ui';
/** The object is drawn at its true size on a 36 × 24 mm sensor of 6000 × 4000 pixels. */
const M: [string, number][] = [['1:20', 0.05], ['1:10', 0.1], ['1:5', 0.2], ['1:4', 0.25], ['1:3', 1 / 3], ['1:2', 0.5], ['1:1.5', 2 / 3], ['1:1', 1], ['2:1', 2], ['5:1', 5], ['10:1', 10], ['20:1', 20]];
const O: Record<string, [string, number, number]> = { print: ['Fingerprint, 25 mm', 18, 25], mark: ['Tool mark, 6 mm', 8, 6], fibre: ['Fibre, 1 mm', 1.4, 1] };
export default (el: HTMLElement) => {
  let o = 'print'; const q = h('p', { class: 'big' }), s = say(), u = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}prints/b-loop.webp`;
  const d = svg('0 0 720 480', 'The image as it falls on the sensor', `<defs><clipPath id="ph-m"><path d="M0 0H720V480H0Z"/></clipPath></defs><rect width="720" height="480" fill="#e6e1d4"/><g clip-path="url(#ph-m)"><g class="ob"></g></g><path d="M0 0H720V480H0Z" fill="none" stroke="#111" stroke-width="6"/>`, 'mac9'), g = d.querySelector<SVGGElement>('.ob')!;
  const art: Record<string, string> = { print: `<image href="${u}" x="-12.5" y="-12.5" width="25" height="25" preserveAspectRatio="xMidYMid meet"/>`, mark: `<rect x="-4" y="-3" width="8" height="6" fill="#8f979b"/>${Array.from({ length: 30 }, (_, i) => `<path d="M-4 ${(-2.9 + i * 0.2).toFixed(2)}H4" stroke="${i % 3 ? '#5d666b' : '#dfe5e7'}" stroke-width="${(0.03 + ((i * 7) % 5) * 0.022).toFixed(3)}"/>`).join('')}`, fibre: '<path d="M-.7 .3C-.4 -.6 -.1 .6 .2 -.2S.5 -.4 .7 .1" fill="none" stroke="#a11d2b" stroke-width=".05"/><path d="M-.7 .3C-.4 -.6 -.1 .6 .2 -.2S.5 -.4 .7 .1" fill="none" stroke="#e98a93" stroke-width=".012"/>' };
  const a = range('Magnification on the sensor', 0, M.length - 1, 1, 1, (v) => M[v][0], () => draw()), p = pick('Subject', Object.entries(O).map(([k, v]) => [k, v[0]]), 'print', (v) => { o = v; g.innerHTML = art[o]; draw(); });
  const draw = () => {
    const [n, m] = M[a.v], [, w, hh] = O[o]; g.setAttribute('transform', `translate(360 240) scale(${20 * m})`); const fill = Math.max((w * m) / 36, (hh * m) / 24), ppi = Math.round((6000 / 36) * 25.4 * m), cover = `${(36 / m).toPrecision(3).replace(/\.0+$/, '')} × ${(24 / m).toPrecision(3).replace(/\.0+$/, '')} mm`;
    q.textContent = `${n} covers ${cover}`; const kind = m < 0.1 ? 'General photography' : m <= 1 ? 'Macro photography' : m < 20 ? 'Photomacrography' : 'Photomicrography, through a microscope';
    s.textContent = `${kind}. ${fill > 1.02 ? 'Part of the subject is outside the frame.' : fill > 0.5 ? 'The subject fills the frame.' : fill > 0.15 ? 'The subject is small in the frame. Move closer.' : 'The subject is lost in the frame.'} With 24 megapixels this gives ${ppi.toLocaleString('en-IN')} pixels per inch${o === 'print' ? (ppi >= 1000 ? ', above the 1000 needed for a latent print' : ', below the 1000 needed for a latent print') : ''}.`;
  };
  g.innerHTML = art[o]; el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, a.el, p.el, q, s))); draw();
};
