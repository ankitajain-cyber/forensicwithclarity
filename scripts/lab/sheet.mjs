/** Paints the promissory note, one property to a colour channel. See README.md. */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright-core');
const dir = process.argv[2], font = (f) => readFileSync(`${dir}/${f}.woff2`).toString('base64');
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH }), p = await b.newPage();
await p.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${font('la-belle-aurore')})}@font-face{font-family:B;src:url(data:font/woff2;base64,${font('nothing-you-could-do')})}</style><p style="font-family:A">a</p><p style="font-family:B">b</p>`);
await p.evaluate(() => document.fonts.ready);
const out = await p.evaluate(() => {
  const W = 2048, H = 1320; let seed = 7; const R = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646, near = (v, d) => v + (R() - 0.5) * 2 * d;
  const layer = (draw, blur = 0) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = g.strokeStyle = '#fff'; if (blur) g.filter = `blur(${blur}px)`; draw(g); return g.getImageData(0, 0, W, H).data; };
  /** Writes letter by letter, with the small changes of a hand. */
  const write = (g, t, x, y, s, f = 'A', gap = 0) => { g.font = `${s}px ${f}`; let X = x; for (const ch of t) { g.save(); g.translate(X, near(y, s * 0.018)); g.rotate(near(0, 0.02)); const k = near(1, 0.025); g.scale(k, near(1, 0.03)); g.fillText(ch, 0, 0); g.restore(); X += g.measureText(ch).width + gap; } return X; };
  const first = (g) => { write(g, '20,000', 1392, 398, 96); write(g, 'twenty thousand', 560, 556, 92); write(g, 'Flat 14', 330, 902, 78); write(g, '4 June 202', 330, 1010, 78);
    g.lineWidth = 4.6; g.lineCap = 'round'; g.beginPath(); g.moveTo(1290, 985); g.bezierCurveTo(1310, 850, 1400, 830, 1372, 940); g.bezierCurveTo(1350, 1030, 1280, 1040, 1300, 985); g.bezierCurveTo(1330, 900, 1430, 930, 1440, 965); g.bezierCurveTo(1450, 1000, 1470, 925, 1490, 958); g.bezierCurveTo(1505, 990, 1520, 925, 1545, 955); g.bezierCurveTo(1560, 985, 1580, 860, 1608, 850); g.bezierCurveTo(1625, 850, 1580, 980, 1602, 978); g.bezierCurveTo(1640, 970, 1700, 930, 1800, 938); g.stroke(); g.lineWidth = 3.6; g.beginPath(); g.moveTo(1330, 1022); g.bezierCurveTo(1480, 1000, 1640, 1010, 1770, 990); g.stroke(); };
  const second = (g) => { write(g, '1,', 1338, 399, 94); write(g, 'One lakh', 240, 558, 88); write(g, '3', 722, 1011, 80); };
  const ink1 = layer(first), ink2 = layer(second), old = layer((g) => write(g, '5', 720, 1010, 78), 0.8);
  const print = layer((g) => { g.textAlign = 'center'; g.font = '700 74px "Liberation Serif"'; g.letterSpacing = '9px'; g.fillText('PROMISSORY NOTE', W / 2, 178); g.letterSpacing = '0px'; g.textAlign = 'left'; g.font = '40px "Liberation Serif"'; g.fillText('No. 17', 176, 262);
    g.fillText('On demand I promise to pay to the holder of this note the sum of', 176, 390); g.fillText('Rs', 1282, 390); g.fillText('(rupees', 120, 548); g.fillText('only)', 1420, 548); g.fillText('for value received, with interest at the rate agreed between us.', 176, 668); g.fillText('Place', 176, 894); g.fillText('Date', 176, 1002); g.fillText('Signature', 1430, 1086);
    g.lineWidth = 2; g.setLineDash([3, 7]); for (const [x, X, y] of [[1330, 1880, 412], [250, 1405, 570], [300, 820, 914], [300, 820, 1022], [1240, 1880, 1040]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(X, y); g.stroke(); } g.setLineDash([]); g.lineWidth = 5; g.strokeRect(74, 74, W - 148, H - 148); g.lineWidth = 1.5; g.strokeRect(88, 88, W - 176, H - 176); });
  /* the page that lay on top: a short account */
  const above = layer((g) => { g.translate(1010, 742); g.rotate(-0.055); let y = 0; for (const [a, v] of [['Given 4 June', '20,000'], ['Interest', '1,800'], ['Due', '21,800']]) { write(g, a, 0, y, 62, 'B'); write(g, v, 470, y, 62, 'B'); y += 82; } g.lineWidth = 4; g.beginPath(); g.moveTo(460, 104); g.lineTo(690, 100); g.stroke(); }, 1.1);
  const mark = layer((g) => { g.textAlign = 'center'; g.font = '700 128px "Liberation Sans"'; g.letterSpacing = '18px'; g.fillText('KAVERI', 540, 762); g.font = '700 76px "Liberation Sans"'; g.fillText('BOND 2025', 540, 846); }, 2.6);
  const pressed = layer((g) => { first(g); second(g); }, 1.6);
  const pack = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), d = g.createImageData(W, H); for (let i = 0; i < W * H; i++) { const v = f(i * 4); d.data[i * 4] = v[0]; d.data[i * 4 + 1] = v[1]; d.data[i * 4 + 2] = v[2]; d.data[i * 4 + 3] = 255; } g.putImageData(d, 0, 0); return c.toDataURL('image/webp', 0.9); };
  /* a ballpoint line is uneven: thin the ink a little at random */
  const n = new Float32Array(W * H); for (let i = 0; i < n.length; i++) n[i] = 0.8 + 0.2 * R();
  return [pack((i) => [ink1[i] * n[i / 4], ink2[i] * n[i / 4], print[i]]), pack((i) => [200 - above[i] * 0.55 - pressed[i] * 0.2, old[i], mark[i]])];
});
['ink', 'relief'].forEach((n, i) => { const d = Buffer.from(out[i].split(',')[1], 'base64'); writeFileSync(`public/lab/${n}.webp`, d); console.log(n, d.length); });
await b.close();
