import { btn, h, say } from '../lib/ui';
import { int, mix, one } from '../lib/bench';
import { finger } from '../lib/ten';
/** The code is written finger by finger. */
const two = (n: number) => String(n).padStart(2, '0'), TR: [string, string][] = [['inner', 'I'], ['outer', 'O'], ['meeting', 'M']], WH: [string, string][] = [['Plain whorl', 'P'], ['Central pocket whorl', 'C'], ['Double loop whorl', 'd'], ['Accidental whorl', 'X']];
const make = (): [string, string, string[], string] => {
  const r = Math.random();
  if (r < 0.28) { const n = int(4, 24); return [`Ulnar loop, ${n} ridges`, two(n), [two(n + 50), `U${n % 10}`, two(n + 10)], 'An ulnar loop is written as its ridge count.']; }
  if (r < 0.5) { const n = int(4, 24); return [`Radial loop, ${n} ridges`, two(n + 50), [two(n), `R${n % 10}`, two(n + 40)], `Fifty is added for a radial loop: ${n} + 50.`]; }
  if (r < 0.58) return ['Plain arch', 'AA', ['TT', 'PA', 'XX'], 'A plain arch is AA.']; if (r < 0.68) return ['Tented arch', 'TT', ['AA', 'TA', 'XX'], 'A tented arch is TT.'];
  if (r < 0.74) return ['Amputated finger', 'XX', ['SR', 'XO', 'AA'], 'XX means a missing or amputated finger.']; if (r < 0.79) return ['Completely scarred', 'SR', ['XX', 'XI', 'SS'], 'SR means complete scarring or mutilation.'];
  const w = one(WH), t = one(TR); return [`${w[0]}, ${t[0]} tracing`, w[1] + t[1], [w[1] + one(TR.filter((x) => x !== t))[1], one(WH.filter((x) => x !== w))[1] + t[1], t[1] + w[1].toUpperCase()], 'The first letter gives the type, and the second gives the tracing.'];
};
export default (el: HTMLElement) => {
  let i = 0, good = 0, F: ReturnType<typeof make>[] = []; const q = h('p', { class: 'big' }), n = h('span', { class: 'left' }), s = say(), row = h('div', { class: 'opts6' }), code = h('ol', { class: 'code7', 'aria-label': 'The code so far' }), next = btn('Next finger', () => { i++; if (i === 10) start(); else ask(); });
  const paint = (seen: number) => code.replaceChildren(...F.map((f, k) => h('li', { class: k === i ? 'now' : '' }, k < seen ? f[1] : '\u00a0\u00a0')));
  const ask = () => { const f = F[i]; n.textContent = `Finger ${i + 1} of 10: ${finger(i).toLowerCase()}`; q.textContent = f[0]; s.textContent = 'Which code is written?'; next.hidden = true; paint(i); el.dataset.a = f[1]; row.replaceChildren(...mix([f[1], ...f[2]]).map((o) => h('button', { type: 'button', onclick: (e: Event) => { const ok = o === f[1]; if (ok) good++; row.querySelectorAll('button').forEach((b) => { b.disabled = true; if (b.textContent === f[1]) b.classList.add('yes'); }); if (!ok) (e.currentTarget as HTMLElement).classList.add('no'); paint(i + 1); s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : `${f[1]}. `), f[3], i === 9 ? ` The code is complete: ${good} of 10 correct.` : ''); next.textContent = i === 9 ? 'Next person' : 'Next finger'; next.hidden = false; next.focus({ preventScroll: true }); } }, o))); };
  const start = () => { i = good = 0; F = Array.from({ length: 10 }, make); ask(); }; el.append(h('div', { class: 'ncic7' }, code, n, q, s, row, next)); start();
};
