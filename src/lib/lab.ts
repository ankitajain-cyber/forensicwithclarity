/** A study model of a body in a warm room (25 °C) in an Indian summer. Times come from the Forensic Medicine notes. */
export const temp = (h: number) => (h <= 1 ? 37 : 25 + 12 * Math.exp(-(h - 1) / 6.5));
export const PARTS: [string, number][] = [['eyelids', 3], ['jaw', 4], ['neck', 6], ['arms', 8], ['legs', 10], ['fingers and toes', 12]];
export const stiff = (start: number, h: number) => h >= start && h < start + 24;

export function signs(h: number) {
  const livor = h < 0.5 ? 'None yet' : h < 3 ? 'Small patches' : h < 5 ? 'Patches joining' : h < 8 ? 'Well developed, fades on pressure' : h < 12 ? 'Becoming fixed' : 'Fixed';
  const on = PARTS.filter(([, s]) => stiff(s, h)).map(([p]) => p);
  const rigor = h < 3 ? 'Muscles loose' : h < 12 ? `Stiff: ${on.join(', ')}` : h < 27 ? 'Whole body stiff' : h < 36 ? `Passing off. Still stiff: ${on.join(', ')}` : 'Loose again';
  const decay = h < 12 ? 'No visible change' : h < 18 ? 'Green patch, lower right abdomen' : h < 24 ? 'Green colour spreading' : h < 36 ? 'Abdomen swollen with gas' : h < 48 ? 'Marbling of surface veins' : 'Blisters, skin slippage';
  return { temp: `${temp(h).toFixed(1)} °C`, livor, rigor, decay };
}
