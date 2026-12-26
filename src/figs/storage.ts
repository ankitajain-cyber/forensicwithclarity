import { h, range, say } from '../lib/ui';
export default function (el: HTMLElement) {
  const out = h('p', { class: 'big', role: 'status' }), s = say(), strip = h('div', { class: 'days', 'aria-hidden': 'true' });
  const draw = () => {
    const day = (cams.v * rate.v * 1e6 * hours.v * 3600) / 8, keep = (disk.v * 1e12) / day, gone = ago.v > keep; out.textContent = gone ? 'Overwritten' : 'Still on the recorder';
    s.textContent = `${cams.v} × ${rate.v} Mb/s for ${hours.v} h is ${(day / 1e9).toFixed(1)} GB per day. A ${disk.v} TB disk holds about ${keep < 10 ? keep.toFixed(1) : Math.floor(keep)} days before recording over itself. ${gone ? `The incident lies about ${Math.ceil(ago.v - keep)} ${Math.ceil(ago.v - keep) === 1 ? 'day' : 'days'} beyond that.` : `There ${Math.floor(keep - ago.v) === 1 ? 'is' : 'are'} about ${Math.floor(keep - ago.v)} ${Math.floor(keep - ago.v) === 1 ? 'day' : 'days'} left in which to preserve it.`}`;
    strip.replaceChildren(...Array.from({ length: 60 }, (_, i) => h('i', { class: `${60 - i <= keep ? 'has' : ''} ${60 - i === ago.v ? 'inc' : ''}` })));
  };
  const cams = range('Cameras', 1, 64, 1, 4, (v) => `${v}`, () => draw()), rate = range('Average bitrate per camera', 1, 12, 0.5, 2, (v) => `${v} Mb/s`, () => draw()), hours = range('Hours recorded each day', 1, 24, 1, 24, (v) => `${v} h`, () => draw()), disk = range('Disk', 1, 16, 1, 2, (v) => `${v} TB`, () => draw()), ago = range('Incident', 1, 60, 1, 18, (v) => `${v} ${v === 1 ? 'day' : 'days'} ago`, () => draw());
  el.append(out, strip, h('div', { class: 'legend' }, h('span', {}, '60 days ago'), h('span', {}, 'Today')), s, h('div', { class: 'ctl' }, ago.el, cams.el, rate.el, hours.el, disk.el), h('p', { class: 'note' }, 'Overhead and variation in bitrate are not included, so the real period is likely to be shorter.')); draw();
}
