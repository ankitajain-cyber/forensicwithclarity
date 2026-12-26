import { btn, canvas, clamp, h, range, say } from '../lib/ui';
import { actors, clock, fit, H, label, noise, run, scene, W } from '../lib/street';
const Z = 2.5, VW = W / Z, VH = H / Z, FROM = 0.6, TO = 27.4, TOP = 158;
export default function (el: HTMLElement) {
  const cv = canvas(640, 360, 'The view of the PTZ camera. Move the pointer, or use the slider, to steer.'), out = h('p', { class: 'big', role: 'status' }, 'Ready'), s = say(); let on = false, begun = 0, T = 0, held = 0, all = 0, x = 0, want = 0, last = 0, over = false;
  s.textContent = 'A person will enter from the left and cross the street. Keep them in view until they leave.';
  const steer = range('Pan', 0, 100, 1, 0, (v) => `${Math.round(v * 1.8)}°`, () => { want = (steer.v / 100) * (W - VW); }); const point = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); want = clamp((e.clientX - r.left) / r.width) * (W - VW); steer.v = Math.round((want / (W - VW)) * 100); }; cv.addEventListener('pointermove', point); cv.addEventListener('pointerdown', point);
  const go = btn('Start', () => { on = true; over = false; begun = T; held = all = 0; want = x = 0; steer.v = 0; go.textContent = 'Restart'; out.textContent = 'Tracking'; s.textContent = 'Keep the walking figure in frame.'; });
  const draw = (t: number) => {
    const dt = Math.min(0.2, t - last); last = T = t; const c = fit(cv, W, H);
    if (over) { scene(c, 10.4); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, 0, W, H); const b = actors(10.4).find((a) => a.id === 'bag')!; c.strokeStyle = '#ffcd1a'; c.lineWidth = 4; c.strokeRect(b.x - 12, b.y - 12, b.w + 24, b.h + 22); label(c, 'Fixed overview camera, same evening', 20, 336, 22); return; }
    const time = on ? FROM + t - begun : FROM; x += clamp(want - x, -150 * dt, 150 * dt); c.save(); c.scale(Z, Z); c.translate(-x, -TOP); const b = scene(c, time); c.restore(); noise(c, W, H); label(c, 'PTZ 01', 20, 36, 24); label(c, clock(22 * 3600 + time), 620, 36, 24, 'right'); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(20, 338, 600, 5); c.fillStyle = '#ffcd1a'; c.fillRect(20 + (x / W) * 600, 335, (VW / W) * 600, 11);
    if (!on) return; const p = b.find((a) => a.id === 'walker'); if (p) { const m = p.x + p.w / 2, inside = m > x + 6 && m < x + VW - 6; all += dt; if (inside) held += dt; c.strokeStyle = inside ? '#ffcd1a' : '#ff3b30'; c.lineWidth = 3; if (inside) c.strokeRect((p.x - x) * Z, (p.y - TOP) * Z, p.w * Z, p.h * Z); else label(c, 'Target lost', W / 2, 190, 30, 'center'); out.textContent = `In frame for ${Math.round((held / Math.max(0.1, all)) * 100)}% of the time`; }
    if (time > TO) { on = false; over = true; s.textContent = 'Meanwhile, near the ATM, someone put down a bag and walked away. While the camera followed one person it could not record the rest of the street, which is why a PTZ camera is paired with a fixed overview camera.'; go.textContent = 'Follow again'; }
  };
  el.append(cv, h('div', { class: 'ctl' }, steer.el, go), out, s); run(cv, draw, 24);
}
