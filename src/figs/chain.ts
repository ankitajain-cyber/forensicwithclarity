import { canvas, h, say } from '../lib/ui';
import { clock, fit, H, label, noise, run, scene, W } from '../lib/street';
const ST: [string, string, string, string][] = [['capture', 'Capture', 'Lens out of focus', 'The detail was never recorded. No later stage can restore it.'], ['process', 'Processing', 'Compression too strong', 'Fine detail was discarded before the video left the camera.'], ['send', 'Transmission', 'Poor link', 'Frames were dropped, so the recording is incomplete.'], ['record', 'Recording', 'Overwritten', 'The recorder has reused the space. The camera worked, but nothing remains for that period.'], ['view', 'Viewing', 'Wrong export', 'The picture is sound, but the export covers another period. The recorder must be examined again.']];
export default function (el: HTMLElement) {
  const cv = canvas(640, 360, 'The picture that reaches the examiner'), s = say(), bad = new Set<string>(), small = document.createElement('canvas'); let hold: HTMLCanvasElement | null = null, heldAt = 0;
  const row = h('div', { class: 'chain' }, ST.map(([k, n, f]) => h('button', { type: 'button', 'aria-pressed': 'false', onclick: (e: Event) => { bad.has(k) ? bad.delete(k) : bad.add(k); const b = e.currentTarget as HTMLElement; b.setAttribute('aria-pressed', String(bad.has(k))); b.querySelector('span')!.textContent = bad.has(k) ? f : 'Working'; tell(); } }, h('strong', {}, n), h('span', {}, 'Working'))));
  const tell = () => { s.textContent = bad.size ? ST.filter(([k]) => bad.has(k)).map((x) => `${x[1]}: ${x[3]}`).join(' ') : 'Every stage is working. Select a stage to introduce a fault.'; };
  const soft = (c: CanvasRenderingContext2D, w: number, smooth: boolean) => { small.width = w; small.height = Math.round((w * 9) / 16); const x = small.getContext('2d')!; x.imageSmoothingEnabled = true; x.drawImage(cv, 0, 0, small.width, small.height); c.imageSmoothingEnabled = smooth; c.drawImage(small, 0, 0, W, H); c.imageSmoothingEnabled = true; };
  run(cv, (t) => {
    const c = fit(cv, W, H); if (bad.has('record')) { c.fillStyle = '#0a0b0c'; c.fillRect(0, 0, W, H); label(c, 'No recording for this period', W / 2, H / 2, 28, 'center'); return; }
    if (bad.has('send') && hold && t - heldAt < 1.6) { c.drawImage(hold, 0, 0, W, H); label(c, 'Signal interrupted', W / 2, 330, 22, 'center'); return; }
    const shift = bad.has('view') ? 19 : 0; scene(c, t + 5 + shift); if (bad.has('capture')) { soft(c, 46, true); soft(c, 40, true); } if (bad.has('process')) soft(c, 92, false); noise(c, W, H, 0.12); label(c, clock(22 * 3600 + 2400 + t + (bad.has('view') ? 3600 : 0)), 620, 36, 24, 'right');
    if (bad.has('send') && t - heldAt > 2.6) { hold ||= document.createElement('canvas'); hold.width = cv.width; hold.height = cv.height; hold.getContext('2d')!.drawImage(cv, 0, 0); heldAt = t; }
  });
  el.append(row, cv, s); tell();
}
