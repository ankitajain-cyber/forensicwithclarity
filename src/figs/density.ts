import { h, pick, range, say } from '../lib/ui';
/** An invented face and shoulders, 0.6 m across, drawn once at 1500 pixels per metre. */
const M = 0.6, FULL = 900;
function portrait() {
  const c = document.createElement('canvas'); c.width = c.height = FULL; const x = c.getContext('2d')!, k = FULL / 600; x.scale(k, k);
  const e = (a: number, b: number, r: number, q: number, f: string, t = 0) => { x.fillStyle = f; x.beginPath(); x.ellipse(a, b, r, q, t, 0, 7); x.fill(); }, line = (p: number[], w: number, s: string) => { x.strokeStyle = s; x.lineWidth = w; x.lineCap = 'round'; x.beginPath(); x.moveTo(p[0], p[1]); x.quadraticCurveTo(p[2], p[3], p[4], p[5]); x.stroke(); };
  x.fillStyle = '#77807f'; x.fillRect(0, 0, 600, 600); x.fillStyle = '#6a7271'; for (let i = 0; i < 6; i++) x.fillRect(i * 110 + 20, 0, 5, 600);
  x.fillStyle = '#2f4a63'; x.beginPath(); x.moveTo(60, 600); x.quadraticCurveTo(70, 440, 200, 415); x.lineTo(400, 415); x.quadraticCurveTo(530, 440, 540, 600); x.fill(); x.fillStyle = '#8a5a3c'; x.fillRect(252, 340, 96, 92); x.fillStyle = '#e9e4d6'; x.beginPath(); x.moveTo(236, 410); x.lineTo(300, 480); x.lineTo(364, 410); x.lineTo(384, 432); x.lineTo(300, 540); x.lineTo(216, 432); x.fill();
  e(300, 236, 92, 124, '#a06d4a'); e(206, 246, 13, 26, '#94613f'); e(394, 246, 13, 26, '#94613f'); e(262, 290, 30, 34, '#a87552'); e(338, 290, 30, 34, '#a87552');
  x.fillStyle = '#1b1615'; x.beginPath(); x.moveTo(204, 236); x.quadraticCurveTo(190, 96, 306, 92); x.quadraticCurveTo(414, 92, 397, 236); x.quadraticCurveTo(388, 170, 352, 158); x.quadraticCurveTo(290, 178, 232, 160); x.quadraticCurveTo(212, 186, 204, 236); x.fill();
  line([232, 208, 256, 194, 282, 207], 8, '#201816'); line([318, 207, 344, 194, 368, 208], 8, '#201816'); for (const a of [258, 342]) { e(a, 232, 19, 10, '#efe9e0'); e(a, 232, 9, 9.5, '#2b1a12'); e(a + 3, 229, 2.5, 2.5, '#fff'); x.strokeStyle = '#16181a'; x.lineWidth = 5; x.beginPath(); x.roundRect(a - 33, 210, 66, 44, 12); x.stroke(); } line([291, 226, 300, 220, 309, 226], 5, '#16181a');
  line([300, 236, 288, 280, 284, 290], 4, '#7d5033'); line([284, 290, 300, 304, 318, 290], 5, '#7d5033'); x.fillStyle = '#241a17'; x.beginPath(); x.moveTo(256, 324); x.quadraticCurveTo(300, 296, 344, 324); x.quadraticCurveTo(300, 316, 256, 324); x.fill(); line([270, 334, 300, 344, 330, 334], 8, '#7c3f33'); e(300, 346, 22, 5, '#94584a'); line([356, 262, 366, 282, 360, 306], 5, '#d9b094'); e(246, 318, 4.5, 4.5, '#3a2317');
  return c;
}
const CAMS = [['1280', '720p'], ['1920', '1080p'], ['2560', '4 MP'], ['3840', '4K']] as [string, string][];
export default function (el: HTMLElement) {
  const src = portrait(), a = h('canvas', { width: 600, height: 600, role: 'img', 'aria-label': 'The person as this camera would record them', class: 'px' }), out = h('p', { class: 'big', role: 'status' }), s = say(), ladder = h('div', { class: 'dori', 'aria-hidden': 'true' });
  const small = document.createElement('canvas'), sx = small.getContext('2d')!, L: [string, number][] = [['Detection', 25], ['Observation', 62], ['Recognition', 125], ['Identification', 250]];
  const draw = () => {
    const d = +cam.v / width.v, n = Math.max(3, Math.round(d * M)); small.width = small.height = n; sx.imageSmoothingQuality = 'high';
    // Step down by halves so that every source pixel contributes to the average.
    let from: HTMLCanvasElement = src; while (from.width > n * 2) { const t = document.createElement('canvas'); t.width = t.height = Math.max(n, Math.round(from.width / 2)); t.getContext('2d')!.drawImage(from, 0, 0, t.width, t.height); from = t; } sx.drawImage(from, 0, 0, n, n);
    const g = a.getContext('2d')!; g.imageSmoothingEnabled = false; g.drawImage(small, 0, 0, 600, 600);
    const got = L.filter((l) => d >= l[1]).pop(); out.textContent = `${Math.round(d)} pixels per metre`; ladder.replaceChildren(...L.map(([t, v]) => h('span', { class: d >= v ? 'on' : '' }, h('b', {}, t), `${v}`)));
    s.textContent = `${(+cam.v).toLocaleString('en-IN')} pixels ÷ ${width.v} m. The face, about 16 cm wide, is ${Math.round(d * 0.16)} pixels across. ${!got ? 'This falls below the level for detection.' : got[0] === 'Detection' ? 'It can be seen that a person is present.' : got[0] === 'Observation' ? 'Clothing and movement can be described. The face cannot.' : got[0] === 'Recognition' ? 'Someone who knows the person might recognise them.' : 'The level set for identification in the 2014 edition is reached, if light, focus and compression are also good.'}`;
  };
  const cam = pick('Camera', CAMS, '1920', () => draw()), width = range('Width of the scene at the person', 2, 60, 1, 10, (v) => `${v} m`, () => draw());
  el.append(h('div', { class: 'two' }, a, h('div', { class: 'side' }, out, ladder, cam.el, width.el, s)), h('p', { class: 'note' }, 'The face is a drawing. Real footage also loses detail to compression, blur and poor light.')); draw();
}
