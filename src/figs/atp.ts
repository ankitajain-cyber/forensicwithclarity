import { calm, h, pick, range, say } from '../lib/ui';
import { fit, run } from '../lib/street';
export default function (el: HTMLElement) {
  const c = h('canvas', { class: 'clear', role: 'img', 'aria-label': 'Myosin heads and actin filaments', style: 'aspect-ratio:760/250' }), out = h('p', { class: 'big', role: 'status' }), s = say(); let v = 100, late = false, T = 0;
  const locked = () => (late ? 0 : v >= 85 ? 0 : v <= 15 ? 1 : (85 - v) / 70);
  const draw = (t: number) => {
    T = t; const x = fit(c, 760, 250), css = getComputedStyle(el), ink = css.getPropertyValue('--ink'), acc = css.getPropertyValue('--accent'), k = locked(); x.clearRect(0, 0, 760, 250); const rows = [44, 206], n = 14, slip = v >= 85 && !late ? Math.sin(t * 1.6) * 11 : 0;
    rows.forEach((y, r) => { for (let i = 0; i < 38; i++) { if (late && (i * 7 + r * 3) % 5 === 0) continue; x.fillStyle = i % 2 ? '#7fa7cf' : '#5c86b3'; x.beginPath(); x.arc(12 + i * 20 + (r ? -slip : slip), y + (late ? Math.sin(i * 9) * 7 : 0), 11.5, 0, 7); x.fill(); } });
    x.fillStyle = acc; x.globalAlpha = late ? 0.45 : 1; x.fillRect(40, 116, 680, 18); x.globalAlpha = 1;
    for (let i = 0; i < n * 2; i++) { const up = i % 2 === 0, bx = 62 + i * 24.6, bound = ((i * 37) % 28) / 28 < k, cyc = Math.sin(t * 3 + i * 1.7), reach = late ? 0.35 : bound ? 1 : v > 15 ? 0.45 + Math.max(0, cyc) * 0.55 * Math.min(1, v / 60) : 0.4, ty = up ? 125 - reach * 62 : 125 + reach * 62, tx = bx + (bound ? 12 : cyc * 9 * (v / 100)); x.strokeStyle = acc; x.lineWidth = 5; x.beginPath(); x.moveTo(bx, 125); x.lineTo(tx, ty); x.stroke(); x.fillStyle = bound ? '#ffcd1a' : acc; x.strokeStyle = ink; x.lineWidth = bound ? 2.5 : 0.01; x.beginPath(); x.ellipse(tx, ty, 9, 7, 0.4, 0, 7); x.fill(); x.stroke(); }
  };
  const tell = () => { const k = locked(); out.textContent = late ? 'Secondary flaccidity' : k === 0 ? 'Primary flaccidity' : k === 1 ? 'Rigor is complete' : 'Rigor is developing'; s.textContent = late ? 'The proteins have broken down. Nothing holds the filaments together, and the muscle is soft again.' : k === 0 ? 'ATP is available, so each myosin head that binds to actin can also let go.' : k === 1 ? 'At about 15% there is too little ATP to release the heads. Actin and myosin remain locked together.' : `At ${v}% of the normal level, a growing share of the heads can no longer detach. Locked heads are marked in yellow.`; if (calm()) draw(T); };
  const atp = range('ATP, share of the normal level', 0, 100, 1, 100, (n) => `${n}%`, () => { v = atp.v; tell(); }), stage = pick('Muscle proteins', [['no', 'Intact'], ['yes', 'Broken down']], 'no', (x) => { late = x === 'yes'; tell(); });
  el.append(out, c, h('div', { class: 'ctl' }, atp.el, stage.el), s); tell(); run(c, draw, 30);
}
