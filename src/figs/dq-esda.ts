import { btn, h, pick, range, say } from '../lib/ui';
import { int } from '../lib/bench';
import { ink, strokes } from '../lib/pen';
/** A number was written on the top sheet of a pad. The groove weakens on each sheet below. */
export default (el: HTMLElement) => {
  let num = '', mode: 'lamp' | 'esda' = 'lamp', list: ReturnType<typeof strokes>['out'] = []; const s = say(), pic = h('div', { class: 'draw pad8' });
  const D = range('Sheet below the original', 1, 8, 1, 3, (v) => String(v), () => draw()), A = range('Direction of the lamp', 0, 170, 10, 0, (v) => `${v}°`, () => draw()), M = pick<'lamp' | 'esda'>('Method', [['lamp', 'Oblique light'], ['esda', 'ESDA']], 'lamp', (v) => { mode = v; draw(); });
  const box = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 6, 'aria-label': 'The number' }), next = btn('New pad', () => start()), go = btn('Check the number', () => check()); box.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  const draw = () => {
    const deep = mode === 'lamp' ? Math.max(0, 1 - (D.v - 1) / 3) : D.v < 8 ? 1 - (D.v - 1) * 0.12 : 0, t = (A.v * Math.PI) / 180, lx = Math.cos(t), ly = Math.sin(t); let g = '';
    if (mode === 'esda') g = `<path class="tn8" d="${ink(list)}" style="opacity:${deep.toFixed(2)}"/>`;
    else list.forEach(({ p }) => { for (let i = 3; i < p.length; i += 3) { const [ax, ay] = p[i - 3], [bx, by] = p[i], L = Math.hypot(bx - ax, by - ay) || 1, k = Math.abs(((bx - ax) * ly - (by - ay) * lx) / L) ** 1.6 * deep; if (k > 0.04) g += `<path class="dk8" style="opacity:${k.toFixed(2)}" d="M${ax.toFixed(1)} ${ay.toFixed(1)}L${bx.toFixed(1)} ${by.toFixed(1)}"/><path class="lt8" style="opacity:${k.toFixed(2)}" d="M${(ax + lx * 3).toFixed(1)} ${(ay + ly * 3).toFixed(1)}L${(bx + lx * 3).toFixed(1)} ${(by + ly * 3).toFixed(1)}"/>`; } });
    A.el.hidden = mode === 'esda'; pic.dataset.m = mode; pic.innerHTML = `<svg viewBox="0 0 640 190" role="img" aria-label="Sheet ${D.v} of the pad">${mode === 'esda' ? '<path class="sp8" d="' + Array.from({ length: 90 }, (_, i) => `M${(i * 137) % 640} ${(i * 71) % 190}h2`).join('') + '"/>' : ''}${g}</svg>`;
  };
  const check = () => { const v = box.value.replace(/\D/g, ''); if (!v) { s.textContent = 'Enter the number that you can read.'; return; } const ok = v === num; s.replaceChildren(h('strong', {}, ok ? 'Correct. ' : 'Not this. '), ok ? (D.v > 3 ? 'Oblique light finds nothing at this depth. ESDA still does.' : 'A deep groove can be read in oblique light, if the lamp is moved round it.') : 'Turn the lamp, change the sheet, or change the method.'); if (ok) next.hidden = false; };
  const start = () => { num = String(int(100000, 999999)); list = strokes(num, 34, 130, { size: 4.6, vary: 0.8, seed: int(1, 99), slant: 16 }).out; box.value = ''; next.hidden = true; el.dataset.a = num; D.v = 2; s.textContent = 'The top sheet is missing. Read the number from the sheets below.'; draw(); };
  el.append(h('div', { class: 'vary8' }, pic, h('div', { class: 'side' }, D.el, M.el, A.el)), h('div', { class: 'go8' }, h('label', { class: 'fld8' }, 'Number', box), go, next), s); start();
};
