import { h, range, say, svg } from '../lib/ui';
/** One drop, one board. Tilting the board turns the round stain into an ellipse. */
export default (el: HTMLElement) => {
  const d = svg('0 0 760 420', 'On the left, a drop falls on a board. On the right, the stain it leaves', '<path class="fl6" d="M20 380H350"/><path class="gu6" d="M185 20V236"/><g class="bo6"><rect x="-112" y="0" width="262" height="12"/></g><path class="dr6" d="M185 66a13 13 0 1 1 -0.1 0z"/><g class="ar6"><path/><text text-anchor="middle"></text></g><path class="sp6" d="M380 20V400"/><g class="sn6"></g><g class="me6"></g>', 'tilt6');
  const q = <T extends Element>(x: string) => d.querySelector<T>(x)!, s = say(), r = range('Angle of impact', 10, 90, 1, 45, (v) => `${v}°`, () => draw());
  const draw = () => {
    const t = (r.v * Math.PI) / 180, tilt = 90 - r.v, L = Math.min(66 / Math.sqrt(Math.sin(t)), 150), w = L * Math.sin(t), tail = r.v > 78 ? 0 : (L - w) * 0.6 + 6, cy = 200 - (tail / 2) * 0.6;
    q('.bo6').setAttribute('transform', `translate(185 236) rotate(${tilt})`); const A = (tilt * Math.PI) / 180, R = 74, ux = -Math.cos(A), uy = -Math.sin(A); q('.ar6 path').setAttribute('d', `M185 ${236 - R}A${R} ${R} 0 0 0 ${185 + ux * R} ${236 + uy * R}`); const tx = q('.ar6 text'); tx.setAttribute('x', '232'); tx.setAttribute('y', '176'); tx.textContent = `${r.v}°`;
    q('.sn6').innerHTML = `<g transform="translate(560 ${cy})"><ellipse rx="${w}" ry="${L}"/>${tail ? `<path d="M${-w * 0.66} ${L * 0.7}L0 ${L + tail}L${w * 0.66} ${L * 0.7}Z"/>` : ''}</g>`;
    const wx = 560, W10 = (w / 11).toFixed(1), L10 = (L / 11).toFixed(1); q('.me6').innerHTML = `<path d="M${wx - w} ${cy - L - 16}H${wx + w}M${wx - w} ${cy - L - 24}V${cy - L - 8}M${wx + w} ${cy - L - 24}V${cy - L - 8}M${wx - w - 22} ${cy - L}V${cy + L}M${wx - w - 30} ${cy - L}H${wx - w - 14}M${wx - w - 30} ${cy + L}H${wx - w - 14}"/><text x="${wx + w + 14}" y="${cy - L - 7}">${W10} mm</text><text x="${wx - w - 36}" y="${cy + 9}" text-anchor="end">${L10} mm</text>`;
    s.replaceChildren(h('strong', {}, `${W10} ÷ ${L10} = ${Math.sin(t).toFixed(2)}, and sin ${r.v}° = ${Math.sin(t).toFixed(2)}. `), r.v > 78 ? 'The stain is nearly round, so a small error in measuring changes the angle a great deal.' : r.v < 25 ? 'The stain is long and thin. The tail points in the direction of travel, and is not measured.' : 'The tail points down the board, in the direction of travel.');
  };
  el.append(h('div', { class: 'tilt6b' }, d, h('div', { class: 'side' }, r.el, s))); draw();
};
