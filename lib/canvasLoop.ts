// Shared driver for the site's particle canvases.
// Handles DPR sizing, pausing when off-screen or the tab is hidden,
// frame-rate-independent timing, and prefers-reduced-motion.

export interface LoopState {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  dpr: number;
  reduced: boolean;
}

interface Options {
  /** called whenever the canvas size changes (and once at start) */
  resize: (s: LoopState) => void;
  /** draw one frame; t = seconds since start, dt = seconds since last frame (clamped) */
  frame: (s: LoopState, t: number, dt: number) => void;
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function startCanvasLoop(canvas: HTMLCanvasElement, { resize, frame }: Options) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const s: LoopState = { ctx, w: 0, h: 0, dpr: 1, reduced: prefersReducedMotion() };
  let raf = 0;
  let visible = true;
  let last = performance.now();
  const t0 = last;

  const doResize = () => {
    const r = canvas.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) return;
    s.dpr = Math.min(window.devicePixelRatio || 1, 2);
    s.w = r.width;
    s.h = r.height;
    canvas.width = Math.round(s.w * s.dpr);
    canvas.height = Math.round(s.h * s.dpr);
    ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
    resize(s);
    if (s.reduced) frame(s, 0, 0); // a single still frame
  };

  const tick = (now: number) => {
    raf = requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!visible || document.hidden || s.w === 0) return;
    frame(s, (now - t0) / 1000, dt);
  };

  doResize();
  const ro = new ResizeObserver(doResize);
  ro.observe(canvas);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: '100px' });
  io.observe(canvas);
  if (!s.reduced) raf = requestAnimationFrame(tick);

  return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
}

/** deterministic pseudo-random generator */
export function rng(seed = 1) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** "#rrggbb" → [r, g, b] */
export function hexRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

export function mixRgb(a: [number, number, number], b: [number, number, number], t: number) {
  return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
}
