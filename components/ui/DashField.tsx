'use client';
import { useEffect, useRef } from 'react';
import { rng, startCanvasLoop } from '@/lib/canvasLoop';

/**
 * Full-bleed field of tiny brand-coloured dashes. A soft ring of "lit" dashes
 * forms around a centre that glides toward the cursor (or idles in free space).
 * Every dash points at that centre, so the field reads like iron filings
 * around a magnet. Everything else stays faint, so copy remains clean.
 */

export type Anchor = { x: number; y: number; r: number };

interface Props {
  /** idle centre + ring radius, in canvas px. Re-read on resize / font load. */
  getAnchor?: (w: number, h: number, canvas: DOMRect) => Anchor | null;
  palette?: string[];
  /** 'dark' = luminous dashes for night panels */
  tone?: 'light' | 'dark';
}

const DEFAULT_PALETTE = ['#9775FF', '#3B75FD', '#29DCA4', '#FFB02E', '#7B5CFF'];
const DARK_PALETTE = ['#6E9BFF', '#3B75FD', '#9775FF', '#8FB4FF', '#29DCA4'];
const LEVELS = 5; // brightness buckets (batched into one stroke each)
const ALPHA = [0.2, 0.38, 0.58, 0.8, 0.97];
const ALPHA_DARK = [0.3, 0.45, 0.65, 0.85, 1];
const WIDTH = [1.15, 1.45, 1.8, 2.15, 2.5];

type Dash = { hx: number; hy: number; a: number; b: number; c: number };

export default function DashField({ getAnchor, palette: paletteProp, tone = 'light' }: Props) {
  const palette = paletteProp ?? (tone === 'dark' ? DARK_PALETTE : DEFAULT_PALETTE);
  const ref = useRef<HTMLCanvasElement>(null);
  const anchorFn = useRef(getAnchor);
  anchorFn.current = getAnchor;

  useEffect(() => {
    const canvas = ref.current!;
    let dashes: Dash[] = [];
    let anchor: Anchor = { x: 0, y: 0, r: 200 };
    const centre = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0, active: false };
    let ready = false;

    const measure = (w: number, h: number) => {
      const a = anchorFn.current?.(w, h, canvas.getBoundingClientRect());
      anchor = a ?? { x: w * 0.68, y: h * 0.42, r: Math.min(w, h) * 0.3 };
      if (!ready) { centre.x = anchor.x; centre.y = anchor.y; ready = true; }
    };

    const stop = startCanvasLoop(canvas, {
      resize: ({ w, h }) => {
        // jittered grid ≈ evenly spaced, no clumps
        const gap = w < 700 ? 19 : 23;
        const R = rng(7);
        dashes = [];
        for (let y = gap / 2; y < h; y += gap) {
          for (let x = gap / 2; x < w; x += gap) {
            dashes.push({ hx: x + (R() - 0.5) * gap * 0.8, hy: y + (R() - 0.5) * gap * 0.8, a: R() * 6.283, b: R() * 6.283, c: R() });
          }
        }
        measure(w, h);
      },
      frame: ({ ctx, w, h, reduced }, t, dt) => {
        // centre glides toward the pointer, else idles with a slow orbit around the anchor
        const tx = pointer.active ? pointer.x : anchor.x + Math.cos(t * 0.23) * anchor.r * 0.12;
        const ty = pointer.active ? pointer.y : anchor.y + Math.sin(t * 0.31) * anchor.r * 0.1;
        const k = reduced ? 1 : 1 - Math.exp(-dt * (pointer.active ? 3.2 : 1.2));
        centre.x += (tx - centre.x) * k;
        centre.y += (ty - centre.y) * k;

        const Rr = anchor.r * (1 + Math.sin(t * 0.6) * 0.04);
        const W = Rr * 0.3;
        const n = palette.length;
        const paths: Path2D[] = Array.from({ length: n * LEVELS }, () => new Path2D());
        const spin = t * 0.05;

        for (let i = 0; i < dashes.length; i++) {
          const d = dashes[i];
          // gentle organic drift
          let x = d.hx + Math.sin(d.hy * 0.011 + t * 0.55 + d.a) * 5 + Math.cos(d.hx * 0.009 + t * 0.4 + d.b) * 5;
          let y = d.hy + Math.cos(d.hx * 0.012 + t * 0.5 + d.b) * 5 + Math.sin(d.hy * 0.008 + t * 0.35 + d.a) * 5;
          const dx = x - centre.x, dy = y - centre.y;
          const dist = Math.hypot(dx, dy) || 1;
          const ux = dx / dist, uy = dy / dist;

          // ring influence + a pulse that travels outward + faint interior
          const ring = Math.exp(-(((dist - Rr) / W) ** 2));
          const pulse = 0.78 + 0.22 * Math.sin(dist * 0.028 - t * 1.8);
          const inner = dist < Rr ? 0.16 * (1 - dist / Rr) : 0;
          const infl = Math.min(1, ring * pulse + inner);

          x += ux * ring * Rr * 0.07; // lit dashes lean outward
          y += uy * ring * Rr * 0.07;

          const level = Math.min(LEVELS - 1, Math.floor(infl * LEVELS));
          const len = 3 + infl * 7.5;
          const ang = Math.atan2(dy, dx) + Math.sin(d.a + t * 0.7) * 0.3;
          const cx = Math.cos(ang) * len * 0.5, cy = Math.sin(ang) * len * 0.5;

          // colour sweeps around the centre and slowly rotates
          const hue = ((Math.atan2(dy, dx) / 6.283 + 0.5 + spin + d.c * 0.18) % 1 + 1) % 1;
          const ci = Math.floor(hue * n) % n;

          const p = paths[ci * LEVELS + level];
          p.moveTo(x - cx, y - cy);
          p.lineTo(x + cx, y + cy);
        }

        ctx.clearRect(0, 0, w, h);
        ctx.lineCap = 'round';
        for (let ci = 0; ci < n; ci++) {
          ctx.strokeStyle = palette[ci];
          for (let l = 0; l < LEVELS; l++) {
            ctx.globalAlpha = (tone === 'dark' ? ALPHA_DARK : ALPHA)[l];
            ctx.lineWidth = WIDTH[l];
            ctx.stroke(paths[ci * LEVELS + l]);
          }
        }
        ctx.globalAlpha = 1;
      },
    });

    // cursor tracking on the whole hero (mouse / pen only — touch keeps the idle orbit)
    const host = canvas.closest('section') ?? canvas;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top; pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    host.addEventListener('pointermove', onMove as EventListener);
    host.addEventListener('pointerleave', onLeave);
    // text reflows once web fonts arrive — re-measure the free space
    document.fonts?.ready.then(() => {
      const r = canvas.getBoundingClientRect();
      if (r.width) { ready = false; measure(r.width, r.height); }
    });

    return () => {
      stop();
      host.removeEventListener('pointermove', onMove as EventListener);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, [palette, tone]);

  return <canvas ref={ref} aria-hidden="true" />;
}
