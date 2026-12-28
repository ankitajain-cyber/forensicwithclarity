import { btn, h, pick, range, say } from '../lib/ui';
import { src } from '../lib/ten';
import { int } from '../lib/bench';
export default (el: HTMLElement) => {
  const s = say(), plane = h('div', { class: 'plane9' }, h('i', { style: `--p:url(${src('n-whorl')})` }), h('b', {}, '0', h('span', {}, '1'), h('span', {}, '2 cm'))), view = h('div', { class: 'cam9', role: 'img', 'aria-label': 'View through the camera: a developed print and a scale' }, plane);
  const X = range('Tilt, up and down', -40, 40, 1, 24, (v) => `${v}°`, () => draw()), Y = range('Tilt, left and right', -40, 40, 1, -30, (v) => `${v}°`, () => draw());
  const S = pick('Scale', [['no', 'None'], ['far', 'On another level'], ['ok', 'Beside the print']], 'no', () => draw());
  const draw = () => { view.style.setProperty('--x', `${X.v}deg`); view.style.setProperty('--y', `${Y.v}deg`); view.dataset.scale = S.v; s.textContent = 'Set the camera parallel to the surface, and choose the place of the scale.'; };
  const take = btn('Take the photograph', () => { const t = Math.max(Math.abs(X.v), Math.abs(Y.v)), lost = Math.round((1 - Math.cos((t * Math.PI) / 180)) * 100), ok = t <= 3 && S.v === 'ok'; el.dataset.ok = ok ? '1' : ''; s.replaceChildren(h('strong', {}, ok ? 'Suitable for comparison. ' : 'Not suitable. '), ok ? 'The distances are true, and the image can be printed at life size.' : t > 3 ? `The camera is tilted by ${t}°, so distances in that direction are about ${lost || 1} per cent too short.` : S.v === 'no' ? 'Without a scale the image cannot be brought to life size.' : 'The scale is nearer to the camera than the print, so it gives a false size.'); });
  const again = btn('New position', () => { X.v = int(12, 38) * (Math.random() < 0.5 ? 1 : -1); Y.v = int(12, 38) * (Math.random() < 0.5 ? 1 : -1); S.v = 'no'; draw(); });
  el.append(h('div', { class: 'two' }, view, h('div', { class: 'side' }, X.el, Y.el, S.el, s, h('div', { class: 'go8' }, take, again)))); draw();
};
