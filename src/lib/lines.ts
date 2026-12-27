/** Light with some of it missing. The band is drawn as pieces, so a gap shows whatever lies behind it. */
export const RAINBOW = [[0, '#33244f'], [0.34, '#4b2a86'], [0.42, '#3a3fc4'], [0.5, '#1f86d6'], [0.56, '#16a08a'], [0.63, '#58b339'], [0.71, '#f2d21b'], [0.78, '#f08a1c'], [0.86, '#d9321e'], [1, '#7a1414']] as const;
export const band = (id: string, gaps: number[][], w = 1000, hh = 100) => {
  let x = 0, d = ''; [...gaps].sort((a, b) => a[0] - b[0]).forEach(([c, g]) => { d += `M${x} 0H${c - g / 2}V${hh}H${x}Z`; x = c + g / 2; }); d += `M${x} 0H${w}V${hh}H${x}Z`;
  return `<defs><linearGradient id="bd-${id}" gradientUnits="userSpaceOnUse" x1="0" x2="${w}">${RAINBOW.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient></defs><path d="${d}" style="fill:url(#bd-${id})"/>`;
};
/** Metals offered on the subject page, with a common line in nm and the colour used to draw its beam. */
export const METALS = [['Arsenic', 193.7, '#6a4bb0'], ['Zinc', 213.9, '#6a4bb0'], ['Lead', 283.3, '#6a4bb0'], ['Copper', 324.8, '#6a4bb0'], ['Calcium', 422.7, '#5b3fe0'], ['Sodium', 589, '#e0a800']] as const;
/** Position on a band that runs from 190 to 780 nm. */
export const at = (nm: number) => ((nm - 180) / 600) * 1000;
