'use client';
import { useEffect, useRef } from 'react';
import { hexRgb, mixRgb, rng, startCanvasLoop } from '@/lib/canvasLoop';
import { ICONS, type IconKey } from '@/lib/icons';

export type { IconKey };

/**
 * A living field of grey dots that gathers into an icon.
 * - Idle: the field drifts in slow waves and softly twinkles.
 * - Hover: dots under the cursor swell, part slightly and pick up the
 *   discipline colour (a "lens"), and the icon assembles in a ripple that
 *   starts at the dot you're on. Leaving dissolves it back from that point.
 * - Touch: the icon forms from the centre when the panel is well in view.
 */


type Dot = { hx: number; hy: number; tx: number; ty: number; on: boolean; jit: number; ph: number };

const GREY: [number, number, number] = [10, 10, 18];

export default function MorphIcon({ icon, color, label }: { icon: IconKey; color: string; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const tint = hexRgb(color);
    let dots: Dot[] = [];
    let p = 0; // formation progress 0..1
    let goal = 0;
    let diag = 1;
    // where the reveal ripples out from (the hovered dot), in canvas px
    const origin = { x: 0, y: 0 };
    // cursor lens: position + eased strength (0 when the cursor is away)
    const lens = { x: -999, y: -999, on: false, amt: 0 };

    const stop = startCanvasLoop(canvas, {
      resize: ({ w, h, reduced }) => {
        const R = rng(icon.length * 97 + 13);
        // 1) home positions — jittered grid
        const gap = w < 420 ? 11 : 13;
        dots = [];
        for (let y = gap / 2; y < h; y += gap) {
          for (let x = gap / 2; x < w; x += gap) {
            dots.push({ hx: x + (R() - 0.5) * gap * 0.7, hy: y + (R() - 0.5) * gap * 0.7, tx: 0, ty: 0, on: false, jit: R() * 0.08, ph: R() * 6.283 });
          }
        }
        // 2) rasterise the icon and sample target points along its strokes
        // narrow panels: smaller icon, lifted clear of the chips along the bottom edge
        const narrow = w < 480;
        const S = Math.round(Math.min(w, h) * (narrow ? 0.5 : 0.6));
        const off = document.createElement('canvas');
        off.width = off.height = S;
        const o = off.getContext('2d', { willReadFrequently: true })!;
        o.scale(S / 24, S / 24);
        o.lineWidth = 1.7; o.lineCap = 'round'; o.lineJoin = 'round';
        o.strokeStyle = '#000';
        o.stroke(new Path2D(ICONS[icon]));
        const img = o.getImageData(0, 0, S, S).data;
        const step = Math.max(4, gap * 0.62);
        const ox = (w - S) / 2, oy = (h - S) / 2 - h * (narrow ? 0.11 : 0.04);
        const targets: [number, number][] = [];
        for (let y = 0; y < S; y += step) {
          for (let x = 0; x < S; x += step) {
            const sx = Math.min(S - 1, Math.round(x + (R() - 0.5) * step * 0.5));
            const sy = Math.min(S - 1, Math.round(y + (R() - 0.5) * step * 0.5));
            if (img[(sy * S + sx) * 4 + 3] > 100) targets.push([ox + sx, oy + sy]);
          }
        }
        // 3) send the nearest free dot to each target (grid-bucketed greedy match)
        const cell = gap * 2;
        const cols = Math.ceil(w / cell) + 1;
        const buckets = new Map<number, number[]>();
        dots.forEach((d, i) => {
          const k = Math.floor(d.hy / cell) * cols + Math.floor(d.hx / cell);
          (buckets.get(k) ?? buckets.set(k, []).get(k)!).push(i);
        });
        for (const [tx, ty] of targets) {
          const cx = Math.floor(tx / cell), cy = Math.floor(ty / cell);
          let best = -1, bestD = Infinity;
          for (let rad = 0; rad < 8 && best < 0; rad++) {
            for (let yy = cy - rad; yy <= cy + rad; yy++) {
              for (let xx = cx - rad; xx <= cx + rad; xx++) {
                for (const i of buckets.get(yy * cols + xx) ?? []) {
                  const d = dots[i];
                  if (d.on) continue;
                  const dd = (d.hx - tx) ** 2 + (d.hy - ty) ** 2;
                  if (dd < bestD) { bestD = dd; best = i; }
                }
              }
            }
          }
          if (best >= 0) {
            const d = dots[best];
            d.on = true; d.tx = tx; d.ty = ty;
          }
        }
        diag = Math.hypot(w, h);
        origin.x = w / 2; origin.y = h / 2;
        if (reduced) { p = 1; goal = 1; }
      },
      frame: ({ ctx, w, h, reduced }, t, dt) => {
        const ease = (k: number) => (reduced ? 1 : 1 - Math.exp(-dt * k));
        p += (goal - p) * ease(goal > p ? 2.6 : 3.4); // assemble a touch slower than it dissolves
        lens.amt += ((lens.on ? 1 : 0) - lens.amt) * ease(6);
        ctx.clearRect(0, 0, w, h);

        const LENS_R = Math.min(w, h) * 0.11;
        const bg = new Path2D();
        const lensPaths: Path2D[] = [new Path2D(), new Path2D(), new Path2D()];
        const lit: Path2D[] = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
        const add = (path: Path2D, x: number, y: number, r: number) => { path.moveTo(x + r, y); path.arc(x, y, r, 0, 6.283); };

        for (const d of dots) {
          // slow travelling waves rather than random jitter — the field "breathes" together
          const wx = reduced ? 0 : Math.sin(d.hy * 0.035 + t * 0.8 + d.ph * 0.35) * 1.6;
          const wy = reduced ? 0 : Math.cos(d.hx * 0.03 + t * 0.65 + d.ph * 0.35) * 1.6;
          const twinkle = reduced ? 0 : Math.sin(t * 1.4 + d.ph) * 0.18;

          // reveal ripple: dots nearer the hovered point leave first
          let e = 0;
          if (d.on) {
            const delay = 0.5 * Math.hypot(d.hx - origin.x, d.hy - origin.y) / diag + d.jit;
            e = Math.min(1, Math.max(0, (p * 1.55 - delay) / 1));
            e = e < 0.5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2; // easeInOutCubic
          }
          let x = d.hx + (d.tx - d.hx) * e + wx * (1 - e * 0.75);
          let y = d.hy + (d.ty - d.hy) * e + wy * (1 - e * 0.75);

          // cursor lens: nearby resting dots swell, part slightly and take on the colour
          let l = 0;
          if (lens.amt > 0.01 && e < 0.98) {
            const dx = x - lens.x, dy = y - lens.y;
            const dist = Math.hypot(dx, dy);
            if (dist < LENS_R * 1.8) {
              l = Math.exp(-((dist / LENS_R) ** 2)) * lens.amt * (1 - e);
              const push = l * 4 / (dist || 1);
              x += dx * push; y += dy * push;
            }
          }

          if (e > 0.02) {
            add(lit[Math.min(3, Math.floor(e * 4))], x, y, 1.05 + e * 0.75 + l * 0.6);
          } else if (l > 0.12) {
            add(lensPaths[Math.min(2, Math.floor(l * 3))], x, y, 1.05 + l * 1.2 + twinkle * 0.5);
          } else {
            add(bg, x, y, 1.05 + twinkle);
          }
        }

        ctx.globalAlpha = 0.2 - p * 0.08;
        ctx.fillStyle = 'rgb(10,10,18)';
        ctx.fill(bg);
        for (let k = 0; k < 3; k++) {
          const m = (k + 0.5) / 3;
          ctx.globalAlpha = 0.22 + m * 0.43;
          ctx.fillStyle = mixRgb(GREY, tint, 0.3 + m * 0.45);
          ctx.fill(lensPaths[k]);
        }
        for (let k = 0; k < 4; k++) {
          const m = (k + 0.5) / 4;
          ctx.globalAlpha = 0.22 + m * 0.78;
          ctx.fillStyle = mixRgb(GREY, tint, m);
          ctx.fill(lit[k]);
        }
        ctx.globalAlpha = 1;
      },
    });

    // hover on mouse devices; on touch, form while the panel is well in view
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onEnter = (e: PointerEvent) => {
      const q = local(e);
      origin.x = q.x; origin.y = q.y; // reveal ripples out from the dot under the cursor
      lens.x = q.x; lens.y = q.y; lens.on = true;
      goal = 1;
    };
    const onMove = (e: PointerEvent) => {
      const q = local(e);
      lens.x = q.x; lens.y = q.y; lens.on = true;
    };
    const onLeave = (e: PointerEvent) => {
      const q = local(e);
      origin.x = q.x; origin.y = q.y; // dissolve back from where the cursor left
      lens.on = false;
      goal = 0;
    };
    const onFocus = () => { origin.x = canvas.clientWidth / 2; origin.y = canvas.clientHeight / 2; goal = 1; };
    const onBlur = () => { goal = 0; };
    let io: IntersectionObserver | undefined;
    if (fine) {
      host.addEventListener('pointerenter', onEnter);
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
      host.addEventListener('focusin', onFocus);
      host.addEventListener('focusout', onBlur);
    } else {
      io = new IntersectionObserver(([e]) => {
        origin.x = canvas.clientWidth / 2; origin.y = canvas.clientHeight / 2;
        goal = e.intersectionRatio > 0.6 ? 1 : 0;
      }, { threshold: [0, 0.6, 1] });
      io.observe(host);
    }
    return () => {
      stop();
      io?.disconnect();
      host.removeEventListener('pointerenter', onEnter);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('focusin', onFocus);
      host.removeEventListener('focusout', onBlur);
    };
  }, [icon, color]);

  return <canvas ref={ref} role="img" aria-label={label ?? `${icon} icon`} />;
}
