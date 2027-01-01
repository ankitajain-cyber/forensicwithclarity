import { seed } from './marks';
/** Places of the bands in a lane, as a share of its length, with a brightness for each. */
export const lane = (i: number) => { const R = seed(i * 7919 + 31); return Array.from({ length: 4 + (i % 3) }, (_, k) => [0.1 + ((k + R() * 0.8) / (4 + (i % 3))) * 0.84, 0.55 + R() * 0.45] as const); };
