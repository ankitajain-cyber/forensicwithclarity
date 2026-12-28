import { btn, h, range, say } from '../lib/ui';
import { src } from '../lib/ten';
/** A model of a fuming chamber: the print grows with time and moisture, and then drowns. */
export default (el: HTMLElement) => {
  let done = false; const box = h('div', { class: 'fume9', role: 'img', 'aria-label': 'A dark plastic sheet in a fuming chamber' }, h('i', { class: 'pr', style: `--p:url(${src('n-loop')})` }), h('i', { class: 'fog' })), s = say();
  const T = range('Time in the chamber', 0, 30, 1, 0, (v) => `${v} min`, () => draw()), H = range('Relative humidity', 20, 95, 5, 40, (v) => `${v}%`, () => { T.v = 0; draw(); });
  const stop = btn('Stop and examine', () => { done = !done; draw(); });
  const draw = () => {
    const k = H.v < 50 ? 0.028 : H.v < 60 ? 0.05 : H.v <= 80 ? 0.085 : 0.12, x = T.v * k, on = Math.min(1, x) * (H.v < 50 ? 0.6 : H.v < 60 ? 0.85 : 1), fog = Math.max(0, x - 1.15) * 0.7 + (H.v > 80 ? Math.min(0.28, x * 0.25) : 0);
    box.style.setProperty('--on', on.toFixed(2)); box.style.setProperty('--fog', Math.min(0.96, fog).toFixed(2)); T.input.disabled = H.input.disabled = done; stop.textContent = done ? 'Try again' : 'Stop and examine';
    const r = fog > 0.45 ? 'over' : on > 0.8 && fog < 0.16 ? 'good' : fog >= 0.16 ? 'grey' : 'weak'; el.dataset.a = r;
    s.replaceChildren(...(done ? [h('strong', {}, r === 'good' ? 'Clear ridges. ' : r === 'weak' ? 'Too weak. ' : r === 'over' ? 'Overfumed. ' : 'The background is grey. '), r === 'good' ? 'The print can now be photographed, and then dyed.' : r === 'weak' ? (H.v < 60 ? 'The air was too dry for the polymer to grow well.' : 'More time was needed.') : r === 'over' ? 'Polymer has filled the furrows. This cannot be undone.' : 'Too much moisture or time has coated the background.'] : ['Set the humidity, then let the time run. Stop when the ridges are clear.']));
    if (done && r !== 'good') return; };
  el.append(h('div', { class: 'two' }, box, h('div', { class: 'side' }, H.el, T.el, s, stop))); draw();
  stop.addEventListener('click', () => { if (!done) { T.v = 0; draw(); } });
};
