import { canvas, h, pick, say, svg } from '../lib/ui';
import { clock, fit, H, label, noise, run, scene, W } from '../lib/street';
export default function (el: HTMLElement) {
  const cv = canvas(640, 360, 'The monitor'), s = say(), out = h('p', { class: 'big', role: 'status' }); let ok = false;
  const line = svg('0 0 720 130', 'Camera, recorder and monitor joined by cables', '<path data-a d="M130 65H300" class="wire"/><path data-b d="M430 65H590" class="wire"/><g class="dev"><rect x="20" y="32" width="112" height="66"/><rect x="298" y="32" width="134" height="66"/><rect x="588" y="32" width="112" height="66"/></g><g class="devt" text-anchor="middle"><text data-c x="76" y="72"></text><text data-r x="365" y="72"></text><text x="644" y="72">Monitor</text></g>', 'wires');
  const $ = (k: string) => line.querySelector(`[data-${k}]`)!;
  const check = () => {
    const why: string[] = []; const ip = cam.v === 'ip';
    if (ip && rec.v === 'dvr') why.push('A DVR expects a direct video connection from an analogue or analogue HD camera. An IP camera sends a network stream, which an NVR records.'); if (!ip && rec.v === 'nvr') why.push('An NVR records digital streams that arrive over a network. An analogue camera does not produce one.');
    const goodA = ip ? ['eth', 'fibre'].includes(one.v) : one.v === 'coax'; if (!goodA) why.push(one.v === 'hdmi' ? 'HDMI is a display cable. It joins the recorder to a monitor.' : ip ? 'An IP camera connects by Ethernet, or by fibre over long distances.' : 'An analogue camera is normally connected by coaxial cable with BNC connectors.');
    const goodB = two.v !== 'usb'; if (!goodB) why.push('USB is mainly for exporting footage to a storage device. The monitor needs HDMI or VGA.');
    const feed = goodA && (ip ? rec.v === 'nvr' : rec.v === 'dvr'); ok = !why.length; $('a').setAttribute('class', `wire ${feed ? 'on' : 'off'}`); $('b').setAttribute('class', `wire ${ok ? 'on' : goodB ? '' : 'off'}`); $('c').textContent = ip ? 'IP camera' : 'Analogue'; $('r').textContent = rec.v.toUpperCase();
    out.textContent = ok ? 'The picture reaches the monitor' : 'No signal'; s.textContent = ok ? (ip ? `The camera encodes the video, and the NVR stores the stream. ${one.v === 'fibre' ? 'Fibre adds distance and immunity to interference, but needs optical equipment.' : 'With PoE, the same cable can also power the camera.'}` : 'The DVR digitises and encodes the signal. Its clock, channel mapping and export format are the points to verify.') : why.join(' ');
  };
  const cam = pick('Camera', [['an', 'Analogue'], ['ip', 'IP']], 'ip', () => check()), one = pick('Camera to recorder', [['coax', 'Coaxial'], ['eth', 'Cat6'], ['fibre', 'Fibre'], ['hdmi', 'HDMI']], 'coax', () => check()), rec = pick('Recorder', [['dvr', 'DVR'], ['nvr', 'NVR']], 'dvr', () => check()), two = pick('Recorder to monitor', [['hdmi', 'HDMI'], ['vga', 'VGA'], ['usb', 'USB']], 'usb', () => check());
  run(cv, (t) => { const c = fit(cv, W, H); if (ok) { scene(c, t + 6); noise(c, W, H); label(c, clock(82800 + t), 620, 36, 24, 'right'); } else { c.fillStyle = '#0d1f6b'; c.fillRect(0, 0, W, H); label(c, 'No signal', W / 2, H / 2 + 10, 34, 'center'); } });
  el.append(line, h('div', { class: 'two' }, cv, h('div', { class: 'side' }, cam.el, one.el, rec.el, two.el)), out, s); check();
}
