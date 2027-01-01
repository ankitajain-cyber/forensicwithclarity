import { name } from '../lib/marks';
const col = (n: number) => (n < 440 ? '#7a3cff' : n < 480 ? '#3c6bff' : n < 510 ? '#19c8d8' : n < 570 ? '#3ddc4a' : n < 592 ? '#ffe14a' : n < 620 ? '#ff9a1f' : '#ff3b30'), X = (n: number) => 30 + ((n - 400) / 380) * 540;
const art = (L: [number, number][]) => `<rect width="600" height="380" fill="#0b0814"/>${L.map(([n, w]) => `<rect x="${(X(n) - w / 2).toFixed(1)}" y="40" width="${w}" height="240" fill="${col(n)}"/>`).join('')}${[400, 500, 600, 700].map((n) => `<path d="M${X(n)} 292v16" stroke="#fff" stroke-width="3"/><text x="${X(n)}" y="340" text-anchor="middle" style="fill:#fff;font-size:26px;font-weight:640">${n}</text>`).join('')}<text x="590" y="340" text-anchor="end" style="fill:#fff;font-size:26px">nm</text>`;
export default (el: HTMLElement) => name(el, 'Bright lines on a dark ground, with a scale of wavelength', 'lines11', [
  { name: 'Sodium', art: art([[589, 8]]), why: 'One strong yellow line, at 589 nm. In a better instrument it is seen to be a pair.' },
  { name: 'Lithium', art: art([[671, 8], [610, 3]]), why: 'A strong red line at 671 nm, and a weak orange one at 610 nm.' },
  { name: 'Hydrogen', art: art([[410, 2], [434, 3], [486, 5], [656, 8]]), why: 'The Balmer lines at 656, 486, 434 and 410 nm. They come closer together towards the violet.' },
  { name: 'Mercury', art: art([[405, 4], [436, 7], [546, 8], [578, 6]]), why: 'Violet, blue, green and yellow lines. They are seen in the light of a fluorescent tube.' },
  { name: 'Thallium', art: art([[535, 8]]), why: 'One bright green line at 535 nm. The element is named after the Greek for a green shoot.' },
  { name: 'Potassium', art: art([[404, 4], [767, 8]]), why: 'Lines at the two ends, in the far red and the violet. Together the eye sees lilac.' },
], 'Which element gives these lines?');
