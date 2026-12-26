import { h, range, say, svg } from '../lib/ui';
const X = (t: number) => 60 + t * 15.6, Y = (c: number) => 20 + (41 - c) * 16.5;
export default function (el: HTMLElement) {
  const art = svg('0 0 760 370', 'Body temperature against hours since death, with the possible interval shaded', `<g class="grid">${[20, 25, 30, 35, 40].map((c) => `<path d="M60 ${Y(c)}H740"/><text x="50" y="${Y(c) + 6}" text-anchor="end">${c}°</text>`).join('')}${[0, 6, 12, 18, 24, 30, 36, 42].map((t) => `<text x="${X(t)}" y="${Y(20) + 27}" text-anchor="middle">${t}</text>`).join('')}</g><path data-fan class="fan"/><path data-fast class="l"/><path data-slow class="l"/><rect data-band class="band" y="20" height="${Y(20) - 20}"/><path data-read class="read"/><circle data-a r="7" class="dot"/><circle data-b r="7" class="dot"/><text x="740" y="${Y(20) + 27}" text-anchor="end">hours</text>`, 'chart');
  const $ = (k: string) => art.querySelector(`[data-${k}]`)!, out = h('p', { class: 'big', role: 'status' }), s = say();
  const set = (k: string, a: Record<string, number | string>) => { for (const x in a) $(k).setAttribute(x, String(a[x])); };
  const draw = () => {
    if (read.v > start.v) read.v = start.v; const d = start.v - read.v, a = d / 0.7, b = d / 0.4, end = 43.5, line = (r: number) => { const t = Math.min(end, (start.v - 20) / r); return [t, start.v - r * t]; }, [t1, c1] = line(0.7), [t2, c2] = line(0.4);
    set('fast', { d: `M${X(0)} ${Y(start.v)}L${X(t1)} ${Y(c1)}` }); set('slow', { d: `M${X(0)} ${Y(start.v)}L${X(t2)} ${Y(c2)}` }); set('fan', { d: `M${X(0)} ${Y(start.v)}L${X(t1)} ${Y(c1)}L${X(t2)} ${Y(20)}L${X(t2)} ${Y(c2)}Z` });
    set('read', { d: `M60 ${Y(read.v)}H740` }); set('band', { x: X(Math.min(a, end)), width: Math.max(2, X(Math.min(b, end)) - X(Math.min(a, end))) }); set('a', { cx: X(Math.min(a, end)), cy: Y(read.v) }); set('b', { cx: X(Math.min(b, end)), cy: Y(read.v) });
    out.textContent = d < 0.05 ? 'No fall has occurred' : `${a.toFixed(1)} to ${b.toFixed(1)} hours`;
    s.textContent = `${start.v.toFixed(1)} − ${read.v.toFixed(1)} = ${d.toFixed(1)} °C. Divided by 0.7 this gives ${a.toFixed(1)} h, and by 0.4 it gives ${b.toFixed(1)} h.${start.v > 37.4 ? ' A raised temperature at death lengthens the estimate. If it went unnoticed, the interval would be understated.' : start.v < 36.6 ? ' A lowered temperature at death shortens the estimate. If it went unnoticed, the interval would be overstated.' : ' The plateau is ignored by this formula, which is one reason the result is approximate.'}`;
  };
  const read = range('Rectal temperature', 25, 40, 0.1, 30, (v) => `${v.toFixed(1)} °C`, () => draw()), start = range('Temperature at death', 35, 40, 0.1, 37, (v) => `${v.toFixed(1)} °C`, () => draw());
  el.append(out, art, h('div', { class: 'ctl' }, read.el, start.el), s); draw();
}
