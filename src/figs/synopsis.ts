import { canvas, h, onTheme, range, say } from '../lib/ui';
import { actors, fit, label, noise, run, scene, W, H } from '../lib/street';
// Nine separate events in ten hours: start (hours from 20:00), which figure, and how long it takes to cross (seconds of the scene).
const EV: [number, string, number, number][] = [[0.4, 'walker', 0, 28], [1.5, 'auto', 6, 7], [2.3, 'woman', 14, 23], [3.6, 'dog', 28, 13], [4.4, 'walker', 0, 28], [5.7, 'car', 20, 8], [6.6, 'taker', 25, 16], [7.9, 'auto', 6, 7], [9.1, 'woman', 14, 23]];
const COL = ['#e0492d', '#2e6f95', '#8c6bb1', '#6b8f3a', '#f0a03c', '#1c8f86', '#b5377d', '#5a6b78', '#a8651f'], DUR = 60, at = (hr: number) => { const m = Math.round(hr * 60) + 1200, x = m % 1440; return `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`; };
export default function (el: HTMLElement) {
  const cv = canvas(640, 360, 'The street, showing the events present at this moment'), map = canvas(640, 170, 'Each event drawn as a tube along the time axis'), s = say(), out = h('p', { class: 'big', role: 'status' }); let begun = 0, T = 0;
  const len = () => 36000 * (DUR / 36000) ** (sq.v / 100); // from ten hours to one minute
  const place = (i: number) => { const p = sq.v / 100, real = EV[i][0] * 3600, tight = (i % 5) * 7.5 + Math.floor(i / 5) * 15; return real * (len() / 36000) * (1 - p) + tight * p; };
  const draw = (t: number) => {
    T = t; const L = len(), now = sq.v > 97 ? (t - begun) % DUR : (((t - begun) % 30) / 30) * L, c = fit(cv, W, H); scene(c, 0, { empty: true }); let live = 0;
    EV.forEach(([hr, id, from, dur], i) => { const q = now - place(i); if (q >= 0 && q < Math.max(dur, 0)) { const a = actors(from + q).find((x) => x.id === id); if (a) { a.draw(c); live++; label(c, at(hr), a.x + a.w / 2, a.y - 8, 17, 'center'); } } }); noise(c, W, H); if (!live) label(c, 'No activity', W / 2, 330, 20, 'center');
    const m = fit(map, 640, 170), ink = getComputedStyle(el).getPropertyValue('--ink'); m.clearRect(0, 0, 640, 170); EV.forEach(([, , , dur], i) => { const x = (place(i) / L) * 640, w = Math.max(5, (dur / L) * 640), y = 8 + i * 16; m.fillStyle = COL[i]; m.beginPath(); m.roundRect(x, y, Math.min(w, 640 - x), 12, 6); m.fill(); }); m.fillStyle = ink; m.fillRect((now / L) * 640 - 1, 0, 2, 156); m.font = "600 14px 'Anek Latin Variable'"; m.textAlign = 'left'; m.fillText('0', 0, 168); m.textAlign = 'right'; m.fillText(L > 5400 ? `${(L / 3600).toFixed(1)} hours` : L > 90 ? `${Math.round(L / 60)} minutes` : '1 minute', 640, 168);
  };
  const tell = () => { out.textContent = sq.v < 5 ? 'The full recording: ten hours' : sq.v > 97 ? 'The synopsis: one minute' : 'Closing the gaps'; s.textContent = sq.v > 97 ? 'Events from different hours now appear together, each carrying its original time. Two people who seem to meet here may have passed hours apart.' : sq.v < 5 ? 'Nine events are separated by long stretches in which nothing moves. Each bar is one of them.' : 'Empty time is being removed and the bars slide towards one another.'; };
  const sq = range('Compression', 0, 100, 1, 0, (v) => (v < 5 ? 'None' : v > 97 ? 'Full' : `${v}%`), () => { begun = T; tell(); }); map.classList.add('clear'); el.append(cv, sq.el, map, out, s); tell(); run(cv, draw, 18); onTheme(() => draw(T));
}
