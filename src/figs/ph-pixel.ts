import { canvas, h, range, say } from '../lib/ui';
/** Part of a print, 8 mm wide, sampled again at the chosen resolution and number of tones. */
const P = [50, 100, 200, 300, 500, 1000], B = [1, 2, 4, 8];
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say(), c = canvas(640, 640, 'A fingerprint at the chosen resolution'), g = c.getContext('2d')!, im = new Image(), t = document.createElement('canvas'), k = t.getContext('2d', { willReadFrequently: true })!; let ok = false;
  const a = range('Resolution', 0, P.length - 1, 1, 1, (v) => `${P[v]} pixels per inch`, () => draw()), b = range('Bit depth', 0, B.length - 1, 1, 3, (v) => `${B[v]} ${B[v] === 1 ? 'bit' : 'bits'}, ${2 ** B[v]} tones`, () => draw());
  const draw = () => {
    const n = Math.round((P[a.v] * 8) / 25.4), m = 2 ** B[b.v] - 1;
    if (ok) {
      const z = Math.min(n, 640); t.width = t.height = z; k.fillStyle = '#e9e5da'; k.fillRect(0, 0, z, z); k.imageSmoothingQuality = 'high'; const r = Math.min(im.width, im.height) * 0.62; k.drawImage(im, (im.width - r) / 2, (im.height - r) / 2, r, r, 0, 0, z, z);
      const d = k.getImageData(0, 0, z, z); for (let i = 0; i < d.data.length; i += 4) { const v = (d.data[i] * 0.3 + d.data[i + 1] * 0.59 + d.data[i + 2] * 0.11) / 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = (Math.round(v * m) / m) * 255; } k.putImageData(d, 0, 0);
      g.imageSmoothingEnabled = false; g.drawImage(t, 0, 0, 640, 640);
    }
    q.textContent = `${n} × ${n} pixels, about ${Math.max(1, Math.round((n * n * B[b.v]) / 8192)).toLocaleString('en-IN')} KB`; const p = P[a.v];
    s.textContent = B[b.v] === 1 ? 'Every pixel is only black or white. Faint ridges have disappeared.' : p < 200 ? 'A ridge is about half a millimetre wide. At this resolution it covers two pixels at most, and its details are lost.' : p < 500 ? 'The pattern can be read. Endings and bifurcations are not yet reliable.' : p < 1000 ? 'The usual minimum for ten-print records.' : 'The usual minimum for latent prints. Pores and ridge edges can be studied if the original photograph recorded them.';
  };
  im.onload = () => { ok = true; draw(); }; im.src = `${import.meta.env.BASE_URL.replace(/\/?$/, '/')}prints/b-loop.webp`;
  el.append(h('div', { class: 'two' }, c, h('div', { class: 'side' }, a.el, b.el, q, s))); draw();
};
