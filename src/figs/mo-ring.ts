import { rounds } from '../lib/rounds'; import { beside, pan, tx } from '../lib/target';
type X = [string, number, number, string];
const A: X[] = [['Gold, 19.3', 19.3, 9.65, 'A solid gold article.'], ['Silver, 10.5', 10.5, 8.4, 'The value of pure silver.'], ['Brass, 8.5', 8.5, 10.2, 'A gilded brass ring may look like gold, but it loses far more weight in water.'], ['Lead, 11.3', 11.3, 11.3, 'Lead is heavier than silver of the same size.'], ['Aluminium, 2.7', 2.7, 5.4, 'Aluminium is light and loses more than a third of its weight.'], ['Tungsten, 19.3', 19.3, 5.79, '']].slice(0, 5) as X[];
export default (el: HTMLElement) => {
  const d = pan('An article weighed in air and then in water');
  const r = rounds<X>(el, A, { word: 'article', ask: 'Which metal is it? Divide the weight in air by the loss of weight.', opts: A.map((x) => x[0]), cls: 'two2', ans: (x) => x[0], why: (x) => `${x[2]} ÷ ${(x[2] / x[1]).toFixed(2)} = ${x[1]}. ${x[3]}`, show: (x) => { const w = x[2] / x[1]; d.set(`<path class="wh" d="M150 30V150M450 30V170"/><rect class="rd" x="60" y="40" width="180" height="62"/><rect class="rd" x="360" y="40" width="180" height="62"/>${tx(150, 84, `${x[2].toFixed(2)} g`, 'w')}${tx(450, 84, `${(x[2] - w).toFixed(2)} g`, 'w')}<path class="wa" d="M340 190H560V320H340Z"/><path class="wh" d="M340 150V320H560V150"/><circle class="ring" cx="150" cy="186" r="34"/><circle class="ring" cx="450" cy="236" r="34"/>${tx(150, 364, 'In air', 'w')}${tx(450, 364, 'In water', 'w')}`); } });
  el.append(beside(d.el, r)); r.open();
};
