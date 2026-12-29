/** The cooling curve: the examiner sets weight, air and hour of death until one curve passes through both readings. Times are hours after noon on the day before. */
import { btn, h, hold, shell, wheel, type Job } from '../instruments/shell';
import { FONT, chart, clock } from './chart';
export type Cool = { at: number; kg: number; air: number };
/** Henssge's two-part curve for an unclothed body in still air. */
export const temp = (t: number, kg: number, air: number) => { if (t <= 0) return 37.2; const B = -1.2815 * kg ** -0.625 + 0.0284, [a, b, n] = air <= 23.2 ? [1.25, 0.25, 5] : [1.11, 0.11, 10]; return air + (37.2 - air) * (a * Math.exp(B * t) - b * Math.exp(n * B * t)); };
export const DEATH = 8, READ: [number, number][] = [20, 22].map((t) => [t, Math.round(temp(t - DEATH, 70, 20) * 10) / 10]);
export function open(base: string, job: Job<Cool>, old?: Cool) {
  const s = shell('cool', 'Cooling curve', base, 'Graph paper with two temperature readings and a cooling curve that can be moved.'); let at = old?.at ?? 13, kg = old?.kg ?? 50, air = old?.air ?? 28; const X0 = 2, X1 = 23, Y0 = 16, Y1 = 39;
  const box = (w: number, hh: number) => ({ l: w < 600 ? 40 : 64, r: w - (w < 600 ? 14 : 40), t: 66, b: hh - 38 });
  const c = chart(s.canvas, (g, w, hh) => {
    const b = box(w, hh), X = (t: number) => b.l + ((t - X0) / (X1 - X0)) * (b.r - b.l), Y = (v: number) => b.b - ((v - Y0) / (Y1 - Y0)) * (b.b - b.t); g.fillStyle = '#f3efdf'; g.fillRect(0, 0, w, hh);
    const u = (b.r - b.l) / (X1 - X0) / 5; for (let i = 0, x = b.l; x <= b.r + 0.5; x += u, i++) { g.strokeStyle = i % 5 ? '#d9834a2e' : '#c96a2e80'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, b.t); g.lineTo(x, b.b); g.stroke(); } for (let v = Y0; v <= Y1; v += 0.5) { g.strokeStyle = v % 2 ? '#d9834a2e' : '#c96a2e80'; g.beginPath(); g.moveTo(b.l, Y(v)); g.lineTo(b.r, Y(v)); g.stroke(); }
    g.fillStyle = '#4a2a14'; g.font = `600 ${w < 600 ? 13 : 15}px ${FONT}`; g.textAlign = 'center'; for (let t = 4; t <= 22; t += w < 600 ? 6 : 3) g.fillText(clock(t), X(t), b.b + 22); g.textAlign = 'right'; for (let v = 18; v <= 38; v += 4) g.fillText(`${v}°`, b.l - 7, Y(v) + 5);
    g.fillStyle = '#1b3f8b1c'; g.fillRect(X(Math.max(X0, at - 2.8)), b.t, X(at + 2.8) - X(Math.max(X0, at - 2.8)), b.b - b.t); g.setLineDash([7, 6]); g.strokeStyle = '#1b3f8b'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X(at), b.t); g.lineTo(X(at), b.b); g.stroke(); g.setLineDash([]);
    g.strokeStyle = '#1b3f8b'; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); for (let t = X0; t <= X1; t += 0.1) { const y = Y(temp(t - at, kg, air)); t === X0 ? g.moveTo(X(t), y) : g.lineTo(X(t), y); } g.stroke();
    for (const [t, v] of READ) { g.strokeStyle = '#a3141a'; g.lineWidth = 2.6; g.beginPath(); g.arc(X(t), Y(v), 9, 0, 7); g.moveTo(X(t) - 4, Y(v)); g.lineTo(X(t) + 4, Y(v)); g.moveTo(X(t), Y(v) - 4); g.lineTo(X(t), Y(v) + 4); g.stroke(); g.fillStyle = '#a3141a'; g.textAlign = 'right'; g.fillText(`${v.toFixed(1)}°`, X(t) - 14, Y(v) + 18); }
    g.fillStyle = '#1b3f8b'; g.font = `700 ${w < 600 ? 14 : 17}px ${FONT}`; g.textAlign = at > 13 ? 'right' : 'left'; g.fillText(`Death at ${clock(at)}`, X(at) + (at > 13 ? -10 : 10), b.b - 14);
  }); s.off.push(c.end);
  const off = () => Math.max(...READ.map(([t, v]) => Math.abs(temp(t - at, kg, air) - v)));
  const clampAt = (d: number) => { at = Math.min(19, Math.max(3, at + d)); upd(); }, upd = () => { c.go(); next(); };
  hold(s.canvas, { drag: (dx) => { const b = box(s.canvas.clientWidth, 100); clampAt((dx / (b.r - b.l)) * (X1 - X0)); wt.show(); } }); s.canvas.addEventListener('keydown', (e) => { const d = ({ ArrowLeft: -0.1, ArrowRight: 0.1 } as Record<string, number>)[e.key]; if (d) { clampAt(d); wt.show(); e.preventDefault(); } });
  const ww = wheel('Body weight', (p) => { kg = Math.min(120, Math.max(30, kg + p * 0.1)); upd(); }, { read: () => `${Math.round(kg)} kg` }), wa = wheel('Air of the room', (p) => { air = Math.min(35, Math.max(8, air + p * 0.04)); upd(); }, { read: () => `${air.toFixed(1)} °C` }), wt = wheel('Hour of death', (p) => { clampAt(p * 0.015); }, { read: () => clock(at) });
  s.panel.append(ww.el, wa.el, wt.el); s.tools.append(btn('Mortuary sheet', sheet), btn('How it works', help), btn('Leave', s.leave));
  function next() { s.now(off() > 0.35 ? 'Set the weight and the air from the mortuary sheet. Then slide the hour of death until the blue curve passes through both red readings.' : 'The curve passes through both readings. Check your settings against the sheet, then record the hour.', off() <= 0.35 && btn('Record this curve', () => { job.done({ at, kg: Math.round(kg), air }); s.leave(); }, 'main')); }
  function sheet() { s.paper([h('h2', {}, 'Mortuary sheet'), mortuary(), h('div', { class: 'ix-row' }, btn('Back to the graph', s.hide, 'main'))]); }
  function help() { s.paper([h('h2', {}, 'How it works'), h('p', {}, 'A body cools slowly at first, then faster, then slowly again as it nears the air around it. A heavy body cools more slowly than a light one.'), h('p', {}, 'The shaded band is 2.8 hours on each side of the curve. Even with good readings, the true hour can lie anywhere inside it. Clothing, wind and wet need corrections that are left out here.'), h('p', {}, s.link(['Cooling of the body', 'forensic-medicine/algor-mortis'])), h('div', { class: 'ix-row' }, btn('Back to the graph', s.hide, 'main'))]); }
  next(); s.paper([...job.intro, mortuary(), h('div', { class: 'ix-row' }, btn('Go to the graph', s.hide, 'main'))]);
  return s;
}
export const mortuary = () => h('table', {}, h('tbody', {}, ...[['Body', 'Man, about 55 years, 70 kg, lightly dressed'], ['Room', '20 °C, windows shut except the broken pane, still air'], ['Reading at 08:00', `${READ[0][1].toFixed(1)} °C, taken internally`], ['Reading at 10:00', `${READ[1][1].toFixed(1)} °C`], ['Stiffness at 08:00', 'Complete in the whole body'], ['Staining at 08:00', 'On the back, fixed'], ['Cause of death', 'One blow to the head with a heavy object']].map(([a, b]) => h('tr', {}, h('th', { scope: 'row' }, a), h('td', {}, b)))));
