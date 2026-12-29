import { h, pick, range, say } from '../lib/ui';
export default (el: HTMLElement) => {
  const q = h('p', { class: 'big' }), s = say(), list = h('ul', { class: 'state' }), on = () => draw();
  const y = range('Time since the marriage', 0, 12, 0.5, 4, (v) => `${v} years`, on), d = pick('The death', [['burn', 'Burns'], ['odd', 'Poisoning at home'], ['ill', 'Proved natural disease']], 'burn', on), c = pick('Cruelty by the husband or his relative', [['soon', 'Soon before death'], ['old', 'Long before, then ceased'], ['no', 'None']], 'soon', on), w = pick('Connected with', [['dowry', 'A demand for dowry'], ['other', 'Another quarrel']], 'dowry', on);
  const draw = () => {
    const none = c.v === 'no', T: [string, boolean][] = [['Burns, injury or abnormal circumstances', d.v !== 'ill'], ['Within seven years of marriage', y.v < 7 || y.v === 7], ['Cruelty soon before death', c.v === 'soon'], ['In connection with a demand for dowry', w.v === 'dowry' && !none]], ok = T.every((x) => x[1]);
    list.replaceChildren(...T.map(([n, k]) => h('li', { class: k ? 'on' : '' }, h('strong', {}, n), k ? 'Shown' : 'Not shown'))); q.textContent = ok ? 'Section 80 may be charged' : 'Section 80 does not apply';
    s.textContent = ok ? 'All four elements are present. The court then presumes that the accused caused the death, and the accused may rebut the presumption.' : `Missing: ${T.filter((x) => !x[1]).map((x) => x[0].charAt(0).toLowerCase() + x[0].slice(1)).join('; ')}. Other sections, such as those on murder, abetment of suicide or cruelty, may still apply.`;
  };
  el.append(h('div', { class: 'two' }, h('div', { class: 'side' }, y.el, d.el, c.el, w.el), h('div', { class: 'side' }, q, s, list))); draw();
};
