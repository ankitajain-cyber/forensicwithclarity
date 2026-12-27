import { btn, h, pick, say, svg } from '../lib/ui';
type K = 'none' | 'few' | 'many';
export default function (el: HTMLElement) {
  let k: K = 'none', shot = false; const art = svg('0 0 720 400', 'A sample spot on a metal plate', '<g data-g></g>', 'laser'), g = art.querySelector('[data-g]')!, out = h('p', { class: 'big', role: 'status' }), s = say();
  const T: Record<K, [string, string, string]> = { none: ['The protein absorbs the light', 'It breaks into pieces, and the molecular weight is lost. This is laser desorption without a matrix.', 'The protein lies on the bare plate.'], few: ['Clusters leave the plate', 'There is too little matrix to keep the protein molecules apart, so some leave in clumps and some are damaged.', 'A little matrix lies between the protein molecules.'], many: ['Intact ions leave the plate', 'The matrix absorbs the energy, carries the protein into the plume and gives it a proton. The ion is [M+H]⁺.', 'Each protein molecule is held apart in crystals of matrix.'] };
  const big = (x: number, y: number, c = '') => `<path class="an ${c}" d="M${x - 26} ${y + 6}c-6-26 18-30 26-18c10-14 34-4 26 14c10 16-14 26-24 14c-10 12-30 6-28-10z"/>`;
  const draw = () => {
    const mx = k === 'none' ? 0 : k === 'few' ? 9 : 44, an = k === 'few' ? [300, 340, 382, 420] : [270, 360, 450]; let o = '<rect class="plate" x="120" y="340" width="480" height="40"/>';
    const rnd = (i: number) => { const q = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return q - Math.floor(q); };
    for (let i = 0; i < mx; i++) { const x = 232 + rnd(i) * 256, y = 336 - rnd(i + 50) * 46, up = shot ? 60 + rnd(i + 9) * 220 : 0, sx = shot ? (x - 360) * (0.3 + rnd(i + 200)) : 0; o += `<rect class="mx" x="${x - 7}" y="${y - 7}" width="14" height="14" transform="translate(${sx} ${-up}) rotate(45 ${x} ${y})"/>`; }
    an.forEach((x, i) => { const y = 318; if (!shot) o += big(x, y); else if (k === 'none') o += [0, 1, 2, 3].map((j) => `<circle class="an" cx="${x + (j - 1.5) * 34}" cy="${240 - ((i * 53 + j * 71) % 170)}" r="9"/>`).join(''); else if (k === 'few') o += big(300 + (i % 2) * 38 + (i > 1 ? 80 : 0), 150 + (i > 1 ? 50 : 0) + (i % 2) * 16); else { const X = 180 + i * 180, Yy = 90 + (i % 2) * 50; o += big(X, Yy) + `<path class="pl" d="M${X + 34} ${Yy - 22}h18M${X + 43} ${Yy - 31}v18"/>`; } });
    if (shot) o += '<path class="beam" d="M700 60L400 320"/>'; g.innerHTML = o; out.textContent = shot ? T[k][0] : 'Ready to fire'; s.textContent = shot ? T[k][1] : T[k][2]; fire.textContent = shot ? 'Prepare again' : 'Fire';
  };
  const p = pick<K>('Matrix', [['none', 'None'], ['few', 'Too little'], ['many', 'Large excess']], 'none', (v) => { k = v; shot = false; draw(); }), fire = btn('Fire', () => { shot = !shot; draw(); }); el.append(p.el, out, art, s, fire); draw();
}
