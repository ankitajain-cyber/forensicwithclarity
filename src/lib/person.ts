/** A plain standing figure, drawn from separate parts, in a box 200 wide and 470 high. */
export const PARTS: Record<string, string> = {
  head: 'M100 4A27 30 0 1 1 99.9 4ZM88 60H112V76H88Z',
  trunk: 'M64 76H136Q150 78 148 96L140 232H60L52 96Q50 78 64 76Z',
  armR: 'M48 80Q34 84 31 104L16 226Q14 244 24 246Q33 247 36 232L54 132Z',
  armL: 'M152 80Q166 84 169 104L184 226Q186 244 176 246Q167 247 164 232L146 132Z',
  legR: 'M60 236H98L94 440Q94 456 80 456H64Q58 456 62 448L70 440Z',
  legL: 'M102 236H140L130 440L138 448Q142 456 136 456H120Q106 456 106 440Z',
};
export const person = (cls: (k: string) => string = () => '') => Object.entries(PARTS).map(([k, d]) => `<path class="${cls(k)}" data-p="${k}" d="${d}"/>`).join('');
