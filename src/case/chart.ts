/** A drawing on paper or on a screen, kept sharp at any size. */
export function chart(c: HTMLCanvasElement, draw: (g: CanvasRenderingContext2D, w: number, h: number) => void) {
  const go = () => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (!w || !h) return; c.width = Math.round(w * d); c.height = Math.round(h * d); const g = c.getContext('2d')!; g.setTransform(d, 0, 0, d, 0, 0); draw(g, w, h); };
  const o = new ResizeObserver(go); o.observe(c); return { go, end: () => o.disconnect() };
}
export const FONT = '"Anek Latin Variable", sans-serif';
/** 13:05 from hours after the noon before. */
export const clock = (t: number) => { const m = Math.round((((t + 12) % 24) + 24) % 24 * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
