import { h, range, say } from '../lib/ui';
import { plate } from '../lib/street';
export default function (el: HTMLElement) {
  const cv = h('canvas', { width: 720, height: 240, role: 'img', 'aria-label': 'A number plate as the camera recorded it', class: 'px' }), out = h('p', { class: 'big', role: 'status' }), s = say(), big = document.createElement('canvas'), small = document.createElement('canvas'); big.width = 1440; big.height = 480;
  const draw = () => {
    const px = Math.round(1500 / dist.v), b = big.getContext('2d')!; b.fillStyle = '#4b4f52'; b.fillRect(0, 0, 1440, 480); const steps = 24, sh = blur.v * 2.6; for (let i = 0; i < steps; i++) { b.globalAlpha = 1 / (i + 1); b.fillStyle = '#4b4f52'; b.fillRect(0, 0, 1440, 480); plate(b, 200 + (i / steps - 0.5) * sh * 4, 130, 1040, 220); } b.globalAlpha = 1;
    small.width = Math.max(4, Math.round((px * 1440) / 1040)); small.height = Math.max(2, Math.round(small.width / 3)); const q = small.getContext('2d')!; q.imageSmoothingQuality = 'high'; q.drawImage(big, 0, 0, small.width, small.height); const c = cv.getContext('2d')!; c.imageSmoothingEnabled = false; c.drawImage(small, 0, 0, 720, 240);
    const each = px / 13, ok = each > 7 && blur.v < 14, maybe = each > 4.5 && blur.v < 28; out.textContent = ok ? 'Readable' : maybe ? 'Uncertain: some characters could be mistaken' : 'Not readable'; s.textContent = `The plate is ${px} pixels wide, which leaves about ${each.toFixed(1)} pixels for each character. ${ok ? 'OCR has enough to work with, though the result must still be checked against the image.' : maybe ? 'OCR may still return a confident answer. Similar characters are easily confused at this size.' : 'The characters were never recorded separately, and enhancement cannot supply them.'}`;
  };
  const dist = range('Distance to the vehicle', 5, 60, 1, 34, (v) => `${v} m`, () => draw()), blur = range('Motion blur', 0, 50, 1, 12, (v) => `${v}`, () => draw()); el.append(cv, h('div', { class: 'ctl' }, dist.el, blur.el), out, s, h('p', { class: 'note' }, 'The plate and the camera are invented. Real limits depend on the lens, sensor, compression and light.')); document.fonts.ready.then(draw); draw();
}
