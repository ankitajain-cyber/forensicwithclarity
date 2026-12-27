import { name, seed } from '../lib/marks';
const tone = (id: string, a: [number, number][]) => `<linearGradient id="${id}">${a.map(([o, k]) => `<stop offset="${o}" stop-color="#0b0b0b" stop-opacity="${k}"/>`).join('')}</linearGradient>`;
const strip = (y: number, id: string, x = 30, w = 540, hh = 46) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="url(#${id})"/>`;
const along = (y: number) => Array.from({ length: 5 }, (_, i) => `<path class="sc6" d="M40 ${y + 7 + i * 8}H560"/>`).join('');
const skid = tone('m1', [[0, 0.15], [0.2, 0.75], [1, 0.95]]) + strip(100, 'm1') + strip(236, 'm1') + along(100) + along(236);
const yaw = (() => { let o = ''; for (const [k, r] of [[0, 520], [1, 400]]) { let d = '', t = ''; for (let i = 0; i <= 60; i++) { const a = -1.72 + (i / 60) * 0.95, w = 20 + i * 0.35, x = 120 + Math.cos(a) * r, y = 600 + Math.sin(a) * r; d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; if (i % 1 === 0) { const c = Math.cos(a + 0.5), s = Math.sin(a + 0.5); t += `M${(x - c * w).toFixed(1)} ${(y - s * w).toFixed(1)}L${(x + c * w).toFixed(1)} ${(y + s * w).toFixed(1)}`; } } o += `<path d="${d}" class="ya6" stroke-width="${k ? 30 : 40}"/><path d="${t}" class="yt6"/>`; } return o; })();
const spin = tone('m2', [[0, 1], [0.25, 0.85], [0.7, 0.3], [1, 0]]) + strip(100, 'm2') + strip(236, 'm2');
const flat = [100, 236].map((y) => `<rect x="30" y="${y}" width="540" height="9" fill="#0b0b0b" opacity=".85"/><rect x="30" y="${y + 37}" width="540" height="9" fill="#0b0b0b" opacity=".85"/><rect x="30" y="${y + 9}" width="540" height="28" fill="#0b0b0b" opacity=".12"/>`).join('');
const gap = tone('m3', [[0, 0.7], [1, 0.95]]) + [100, 236].map((y) => strip(y, 'm3', 30, 215) + strip(y, 'm3', 375, 195)).join('');
const skip = [100, 236].map((y) => Array.from({ length: 9 }, (_, i) => `<rect x="${30 + i * 61}" y="${y}" width="42" height="46" rx="8" fill="#0b0b0b" opacity=".88"/>`).join('')).join('');
const imp = (() => { const r = seed(4); let o = '<rect width="600" height="380" fill="#8a6a45"/>'; for (let i = 0; i < 500; i++) o += `<circle cx="${(r() * 600).toFixed(0)}" cy="${(r() * 380).toFixed(0)}" r="${(0.8 + r() * 2.2).toFixed(1)}" fill="${r() < 0.5 ? '#6d5132' : '#a5845c'}"/>`; o += '<rect x="0" y="118" width="600" height="146" fill="#6f5232"/>'; for (let x = -10; x < 610; x += 34) o += `<path d="M${x} 126l24 0l12 54l-24 0zM${x + 12} 256l24 0l-12 -54l-24 0z" fill="#4c361f"/><path d="M${x} 126l24 0" stroke="#b8966b" stroke-width="3"/>`; return o; })();
export default (el: HTMLElement) => name(el, 'A tyre mark on a road, seen from above. The vehicle moved to the right', 'road6', [
  { name: 'Skid', art: skid, why: 'The mark is straight and dark, with fine lines along it. The wheels were locked.' },
  { name: 'Yaw', art: yaw, why: 'The mark is curved, with fine lines across it. The wheels turned while the vehicle slid sideways.' },
  { name: 'Acceleration scuff', art: spin, why: 'It is darkest at the start and fades as the tyre finds its grip.' },
  { name: 'Flat tyre scuff', art: flat, why: 'Only the two edges press on the road when there is too little air.' },
  { name: 'Gap skid', art: gap, why: 'One clear break. The brake was released and applied again.' },
  { name: 'Skip skid', art: skip, why: 'Short breaks at even intervals. The locked wheels bounced.' },
  { name: 'Impression', art: imp, why: 'The tread is pressed into soil, in three dimensions. It can be cast.' },
]);
