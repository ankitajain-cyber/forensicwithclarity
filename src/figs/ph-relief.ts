import { h, range, say, svg } from '../lib/ui';
/** Relief displacement d = r h / H, with r measured to the top of the tower on the photograph. */
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say();
  const d = svg('0 0 640 420', 'An aerial photograph with a chimney that leans away from the centre', '<rect width="640" height="420" fill="#8f9a6a"/><path d="M0 0H250V150H0ZM420 0H640V120H420Z" fill="#a9a270"/><path d="M0 300H640V420H0Z" fill="#77885a"/><path d="M0 210H640" stroke="#c9c3b2" stroke-width="20"/><path d="M320 0V420" stroke="#c9c3b2" stroke-width="14"/><path class="shade" /><path class="tw" stroke-linecap="butt"/><circle class="bs" r="15"/><circle class="tp" r="13"/><circle class="tp2" r="7"/><path d="M306 210H334M320 196V224" stroke="#d6200f" stroke-width="4"/><path class="dm"/><text class="dt" text-anchor="middle"></text>', 'rel9'), $ = (k: string) => d.querySelector(k)!;
  const r = range('Distance of the top from the centre', 0, 100, 1, 70, (v) => `${v} mm`, () => draw()), t = range('Height of the chimney', 10, 150, 5, 100, (v) => `${v} m`, () => draw()), H = range('Flying height', 400, 3000, 100, 600, (v) => `${v.toLocaleString('en-IN')} m`, () => draw());
  const draw = () => {
    const dd = (r.v * t.v) / H.v, a = -0.42, K = 2.9, P = (v: number) => [320 + Math.cos(a) * v * K, 210 + Math.sin(a) * v * K], T = P(r.v), B = P(r.v - dd), f = (p: number[]) => p.map((x) => x.toFixed(1)).join(' ');
    $('.tw').setAttribute('d', `M${f(B)}L${f(T)}`); [['.bs', B], ['.tp', T], ['.tp2', T]].forEach(([k, p]) => { $(k as string).setAttribute('cx', String((p as number[])[0])); $(k as string).setAttribute('cy', String((p as number[])[1])); });
    const n = [Math.sin(a) * -34, Math.cos(a) * 34], off = (p: number[]) => [p[0] + n[0], p[1] + n[1]]; $('.dm').setAttribute('d', dd > 0.5 ? `M${f(off(B))}L${f(off(T))}` : ''); const m = off([(B[0] + T[0]) / 2, (B[1] + T[1]) / 2]), x = $('.dt'); x.setAttribute('x', String(m[0] + 14)); x.setAttribute('y', String(m[1] + 30)); x.textContent = dd > 0.5 ? `d = ${dd.toFixed(1)} mm` : '';
    q.textContent = `d = ${r.v} × ${t.v} ÷ ${H.v.toLocaleString('en-IN')} = ${dd.toFixed(1)} mm`; s.textContent = r.v < 3 ? 'At the centre the camera looks straight down, and only the top is seen. There is no displacement, and so no measure of height.' : `The top has moved ${dd.toFixed(1)} mm outwards from the base. Working backwards, ${dd.toFixed(1)} × ${H.v.toLocaleString('en-IN')} ÷ ${r.v} gives the height of the chimney, about ${Math.round((+dd.toFixed(1) * H.v) / r.v)} m.`;
  };
  el.append(h('div', { class: 'two' }, d, h('div', { class: 'side' }, r.el, t.el, H.el, q, s))); draw();
};
