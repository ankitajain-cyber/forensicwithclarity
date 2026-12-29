import { h, range, say, svg } from '../lib/ui';
/** A camera obscura 300 mm deep. Blur joins the width of the hole and the spread by diffraction. */
const house = '<path d="M-46 70V-6L0-54L46-6V70Z" fill="#c9b18a"/><path d="M-58 0L0-62L58 0" fill="none" stroke="#7b3b22" stroke-width="12"/><path d="M-14 70V26H14V70Z" fill="#33261b"/><path d="M-34 4H-14V22H-34ZM14 4H34V22H14Z" fill="#6fa3c4"/><path d="M78 70V20" stroke="#5a4028" stroke-width="9"/><circle cx="78" cy="6" r="25" fill="#4d7f45"/>';
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say();
  const d = svg('0 0 760 330', 'A house outside a dark box. Light enters by a hole and forms an upside-down image on the far wall', `<defs><filter id="ph-b" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur/></filter></defs><rect width="760" height="330" fill="#9fc3d6"/><path d="M0 238H760V330H0Z" fill="#8a9468"/><g transform="translate(120 168)">${house}</g><path d="M330 40H740V290H330Z" fill="#0b0b0c"/><path class="wl" d="M330 40V290" stroke="#4b3626" stroke-width="16"/><path class="gap" d="M330 160V170" stroke="#fff" stroke-width="16"/><path d="M716 60V270" stroke="#e9e5da" stroke-width="10"/><g transform="translate(610 165)"><rect x="-146" y="-106" width="244" height="212" fill="#17181a" stroke="#6b6b6b" stroke-width="2"/><g class="im"><g filter="url(#ph-b)"><g transform="translate(0 -4) rotate(180) scale(1.333)">${house}</g></g></g></g><path d="M120 106L610 243.7M120 238L610 67.6" stroke="#ffcd1a" stroke-width="2.5"/>`, 'wide9');
  const bl = d.querySelector('feGaussianBlur')!, im = d.querySelector<SVGGElement>('.im')!, gap = d.querySelector('.gap')!;
  const a = range('Width of the hole', 0.1, 6, 0.1, 3, (v) => `${v.toFixed(1)} mm`, () => draw());
  const draw = () => {
    const spread = (2.44 * 0.00055 * 300) / a.v, blur = Math.hypot(a.v, spread), g = 2 + a.v * 4; bl.setAttribute('stdDeviation', (blur * 1.15).toFixed(2)); im.style.filter = `brightness(${(0.16 + 0.95 * (a.v / 6) ** 0.7).toFixed(2)})`; gap.setAttribute('d', `M330 ${165 - g / 2}V${165 + g / 2}`);
    q.textContent = `Each point becomes a disc of ${blur.toFixed(1)} mm`; const t = (6 / a.v) ** 2;
    s.textContent = a.v < 0.5 ? `Diffraction now spreads the light. The image is dim and soft, and needs ${Math.round(t)} times the exposure of a 6 mm hole.` : a.v <= 1 ? `About the best size for this box. The image is as sharp as a hole can make it, but it needs ${Math.round(t)} times the exposure of a 6 mm hole.` : a.v < 3.5 ? 'A smaller hole would be sharper and darker.' : 'Bright, but each point overlaps its neighbours. Only a lens can be both bright and sharp.';
  };
  el.append(d, h('div', { class: 'ctl' }, a.el), q, s); draw();
};
