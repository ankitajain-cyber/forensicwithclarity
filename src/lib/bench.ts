/** Small helpers shared by the lab benches. Everything runs and stays in the reader's browser. */
export const load = <T,>(k: string, f: T): T => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? f; } catch { return f; } };
export const keep = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
export const tried = (id: string) => keep('fwc-bench', { ...load('fwc-bench', {}), [id]: 1 });
export const rnd = (a: number, b: number) => a + Math.random() * (b - a);
export const int = (a: number, b: number) => Math.floor(rnd(a, b + 1));
export const one = <T,>(l: T[]) => l[int(0, l.length - 1)];
export const mix = <T,>(l: T[]) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Days since 1970 in India. */
export const dayNo = () => Math.floor((Date.now() + 19_800_000) / 864e5);
const NS = 'http://www.w3.org/2000/svg';
export const el = (n: string, a: Record<string, string | number>, text = '') => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, String(a[k])); if (text) e.textContent = text; return e; };
/** Lets a reader point at a drawing by tap, or with the arrow keys and Enter. */
export function aim(svg: SVGSVGElement, cursor: SVGElement, pick: (x: number, y: number) => void) {
  const { width: w, height: h } = svg.viewBox.baseVal; let x = w / 2, y = h / 2;
  const move = () => cursor.setAttribute('transform', `translate(${x} ${y})`);
  svg.addEventListener('click', (e) => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse()); x = p.x; y = p.y; move(); pick(x, y); });
  svg.addEventListener('keydown', (e) => {
    const s = e.shiftKey ? 2 : 10, d = ({ ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] } as Record<string, number[]>)[e.key];
    if (d) { x = Math.min(w, Math.max(0, x + d[0])); y = Math.min(h, Math.max(0, y + d[1])); move(); e.preventDefault(); }
    if (e.key === 'Enter' || e.key === ' ') { pick(x, y); e.preventDefault(); }
  });
}
