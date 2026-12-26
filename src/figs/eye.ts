import { clamp, h, pick, range, say, svg } from '../lib/ui';
export default function (el: HTMLElement) {
  const art = svg('0 0 600 330', 'An eye after death', `<defs><clipPath id="eyec"><path data-lid d="M60 170Q300-10 540 170Q300 340 60 170Z"/></clipPath></defs><rect width="600" height="330" fill="#d9b9a4"/><path d="M40 110Q300-60 560 110" fill="none" stroke="#a57f6b" stroke-width="7"/><g clip-path="url(#eyec)"><rect width="600" height="330" fill="#f6f1ea"/><g data-tache><path d="M92 170L206 128V214Z"/><path d="M508 170L394 128V214Z"/></g><circle cx="300" cy="166" r="92" fill="#5b3a22"/><circle cx="300" cy="166" r="58" fill="#120c0a"/><g stroke="#3d2614" stroke-width="3">${Array.from({ length: 24 }, (_, i) => `<path d="M300 104V80" transform="rotate(${i * 15} 300 166)"/>`).join('')}</g><circle data-glint cx="334" cy="128" r="15" fill="#fff"/><circle data-haze cx="300" cy="166" r="96" fill="#c9d3d6"/></g><path data-rim d="M60 170Q300-10 540 170Q300 340 60 170Z" fill="none" stroke="#7d5543" stroke-width="8"/>`);
  const $ = (k: string) => art.querySelector(`[data-${k}]`)!, s = say();
  const draw = () => {
    const open = lids.v === 'open', t = hrs.v, haze = clamp(t / (open ? 0.5 : 2)), sink = clamp((t - 0.5) / 7) * 16, tache = open ? clamp((t - 0.5) / 5) : 0;
    const d = open ? `M60 170Q300 ${-10 + sink * 1.6} 540 170Q300 ${340 - sink * 1.6} 60 170Z` : 'M60 176Q300 232 540 176Q300 240 60 176Z'; $('lid').setAttribute('d', d); $('rim').setAttribute('d', d);
    $('haze').setAttribute('opacity', String(haze * 0.72)); $('glint').setAttribute('opacity', String(1 - haze)); $('tache').setAttribute('fill', `rgb(${Math.round(214 - tache * 168)},${Math.round(180 - tache * 150)},${Math.round(96 - tache * 72)})`); $('tache').setAttribute('opacity', String(clamp(tache * 2.4)));
    s.textContent = `${haze < 1 ? 'The cornea is drying and beginning to cloud.' : 'The cornea is cloudy.'} ${open ? (tache > 0.1 ? 'On the exposed sclera, the triangular patches of tache noire are darkening from yellow towards brown and black.' : '') : 'The lids protect the sclera, so tache noire does not form.'} The corneal reflex is absent throughout.`;
  };
  const lids = pick('Eyelids', [['open', 'Remained open'], ['shut', 'Closed']], 'open', () => draw()), hrs = range('Time since death', 0, 6, 0.25, 0.25, (v) => (v < 1 ? `${v * 60} min` : `${v} h`), () => draw());
  el.append(art, h('div', { class: 'ctl' }, lids.el, hrs.el), s, h('p', { class: 'note' }, 'Clouding follows the times in this note. The pace at which tache noire darkens is illustrative.')); draw();
}
