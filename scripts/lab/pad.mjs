/** Paints the day book page of the case "The locked shop", in the same two pictures as the promissory note. See README.md. */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright-core');
const dir = process.argv[2], font = (f) => readFileSync(`${dir}/${f}.woff2`).toString('base64');
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH }), p = await b.newPage();
await p.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${font('la-belle-aurore')})}@font-face{font-family:B;src:url(data:font/woff2;base64,${font('nothing-you-could-do')})}</style><p style="font-family:A">a</p><p style="font-family:B">b</p>`);
await p.evaluate(() => document.fonts.ready);
const out = await p.evaluate(() => {
  const W = 2048, H = 1320; let seed = 23; const R = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646, near = (v, d) => v + (R() - 0.5) * 2 * d;
  const layer = (draw, blur = 0) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = g.strokeStyle = '#fff'; if (blur) g.filter = `blur(${blur}px)`; draw(g); return g.getImageData(0, 0, W, H).data; };
  const write = (g, t, x, y, s, f = 'B') => { g.font = `${s}px ${f}`; let X = x; for (const ch of t) { g.save(); g.translate(X, near(y, s * 0.02)); g.rotate(near(0, 0.02)); g.scale(near(1, 0.025), near(1, 0.03)); g.fillText(ch, 0, 0); g.restore(); X += g.measureText(ch).width; } };
  const rows = [['Opening cash', '4,200'], ['Counter sales', '18,650'], ['Hinges, 40 pieces', '3,200'], ['Paid to carrier', '900']];
  const first = (g) => rows.forEach(([a, v], i) => { write(g, a, 300, 408 + i * 104, 66); write(g, v, 1560, 408 + i * 104, 66); });
  const second = (g) => { write(g, 'Stock counted, nothing short', 300, 1134, 70, 'A'); };
  const ink1 = layer(first), ink2 = layer(second);
  const print = layer((g) => { g.font = '700 64px "Liberation Sans"'; g.fillText('DAY BOOK', 176, 176); g.font = '36px "Liberation Sans"'; g.fillText('Date', 1430, 172); g.fillText('Particulars', 300, 296); g.fillText('Amount, Rs', 1560, 296); g.globalAlpha = 0.5; g.lineWidth = 2; for (let y = 320; y < 1240; y += 104) { g.beginPath(); g.moveTo(90, y); g.lineTo(W - 90, y); g.stroke(); } g.globalAlpha = 0.75; g.lineWidth = 3; for (const x of [260, 1510]) { g.beginPath(); g.moveTo(x, 240); g.lineTo(x, 1256); g.stroke(); } g.globalAlpha = 1; for (let x = 120; x < W; x += 84) { g.beginPath(); g.arc(x, 44, 13, 0, 7); g.fill(); } });
  const date = layer((g) => write(g, '11 Dec', 1540, 172, 70));
  /* the sheet that lay on top */
  const above = layer((g) => { g.translate(330, 852); g.rotate(-0.03); write(g, 'Short by 3,40,000.', 0, 0, 84, 'B'); write(g, 'Settle it by 8 tonight', 0, 92, 84, 'B'); write(g, 'or I go to the police.', 0, 184, 84, 'B'); }, 1.2);
  const pressed = layer((g) => { first(g); second(g); }, 1.6), n = new Float32Array(W * H); for (let i = 0; i < n.length; i++) n[i] = 0.8 + 0.2 * R();
  const pack = (f) => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), d = g.createImageData(W, H); for (let i = 0; i < W * H; i++) { const v = f(i * 4); d.data.set([v[0], v[1], v[2], 255], i * 4); } g.putImageData(d, 0, 0); return c.toDataURL('image/webp', 0.9); };
  return [pack((i) => [Math.max(ink1[i], date[i]) * n[i / 4], ink2[i] * n[i / 4], print[i]]), pack((i) => [200 - above[i] * 0.55 - pressed[i] * 0.2, 0, 0])];
});
['pad-ink', 'pad-relief'].forEach((n, i) => { const d = Buffer.from(out[i].split(',')[1], 'base64'); writeFileSync(`public/case/${n}.webp`, d); console.log(n, d.length); });
await b.close();
