'use client';
import { useEffect, useRef } from 'react';
import { hexRgb, rng, startCanvasLoop } from '@/lib/canvasLoop';

/**
 * A glowing arch woven from rows of particles on a dark panel — the "lift-off"
 * moment for the AI Platform page. The ribbon breathes and ripples, its apex
 * cycles through the brand spectrum while the legs stay blue, and faint dotted
 * orbits turn slowly around it. The apex leans gently toward the cursor.
 */

const BASE = hexRgb('#3B75FD');
const SPECTRUM = ['#9775FF', '#29DCA4', '#FFB02E', '#FF6A55', '#9775FF'].map(hexRgb);
const BUCKETS = 10;

type P = { s: number; row: number; j: number; tw: number };

function spectrumAt(t: number): [number, number, number] {
  const x = ((t % 1) + 1) % 1 * (SPECTRUM.length - 1);
  const i = Math.floor(x), f = x - i;
  const a = SPECTRUM[i], b = SPECTRUM[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}

export default function ParticleArch() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    let pts: P[] = [];
    let orbits: { a: number; ring: number }[] = [];
    const ROWS = 11;
    const lean = { x: 0, target: 0 };

    const stop = startCanvasLoop(canvas, {
      resize: ({ w }) => {
        const R = rng(42);
        const n = w < 600 ? 1100 : 2000;
        pts = Array.from({ length: n }, () => {
          // concentrate particles toward the apex (s = 0.5)
          const u = R() * 2 - 1;
          const s = 0.5 + Math.sign(u) * Math.pow(Math.abs(u), 1.12) * 0.5;
          return { s, row: Math.floor(R() * ROWS), j: (R() - 0.5) * 0.6, tw: R() * 6.283 };
        });
        orbits = Array.from({ length: 220 }, (_, i) => ({ a: R() * 6.283, ring: i % 3 }));
      },
      frame: ({ ctx, w, h, reduced }, t, dt) => {
        lean.x += (lean.target - lean.x) * (reduced ? 1 : 1 - Math.exp(-dt * 2.5));
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'lighter';

        const cx = w / 2 + lean.x * w * 0.04;
        const baseY = h * 1.02;
        const apexY = h * ((w < 600 ? 0.14 : 0.2) - Math.sin(t * 0.7) * 0.015); // gentle breathing
        const hw = Math.min(w * (w < 600 ? 0.34 : 0.2), h * 0.62); // wider on phones so it reads as an arch
        const apexColour = spectrumAt(t * 0.06);

        // soft glow along the arch (a handful of large gradients — cheap)
        for (let k = 0; k <= 12; k++) {
          const s = k / 12;
          const u = 2 * s - 1;
          const x = cx + u * hw;
          const y = baseY - (baseY - apexY) * (1 - u * u);
          const nearApex = 1 - Math.abs(u);
          const c = nearApex > 0.6 ? apexColour : BASE;
          const g = ctx.createRadialGradient(x, y, 0, x, y, hw * 0.55);
          g.addColorStop(0, `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${0.05 + nearApex * 0.07})`);
          g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.fillRect(x - hw * 0.55, y - hw * 0.55, hw * 1.1, hw * 1.1);
        }

        // faint dotted orbits around the arch
        const orbit = new Path2D();
        for (const o of orbits) {
          const rx = hw * (1.55 + o.ring * 0.42), ry = rx * 0.42;
          const a = o.a + t * (0.05 + o.ring * 0.02) * (o.ring % 2 ? -1 : 1);
          const x = w / 2 + Math.cos(a) * rx, y = h * 0.56 + Math.sin(a) * ry;
          orbit.moveTo(x + 0.9, y); orbit.arc(x, y, 0.9, 0, 6.283);
        }
        ctx.fillStyle = 'rgba(160,190,255,0.22)';
        ctx.fill(orbit);

        // the ribbon: rows of particles offset along the curve normal
        const paths: Path2D[] = Array.from({ length: BUCKETS }, () => new Path2D());
        for (const p of pts) {
          const u = 2 * p.s - 1;
          const nearApex = 1 - Math.abs(u);
          const x0 = cx + u * hw;
          const y0 = baseY - (baseY - apexY) * (1 - u * u);
          // normal of y = -(1-u²): derivative dy/du = 2u·depth/hw
          const dy = 2 * u * (baseY - apexY) / hw;
          const nl = Math.hypot(1, dy);
          const nx = -dy / nl, ny = 1 / nl;
          const thick = 5 + 44 * Math.pow(nearApex, 1.3);
          const ripple = Math.sin(p.s * 16 - t * 1.6) * 2.5;
          const off = ((p.row / (ROWS - 1)) - 0.5) * thick + p.j * 3 + ripple;
          const x = x0 + nx * off, y = y0 - ny * off;
          const twinkle = 0.75 + 0.25 * Math.sin(t * 2 + p.tw);
          const a = Math.pow(nearApex, 0.55) * twinkle;
          if (a < 0.05) continue; // legs fade out into the dark
          // colour bucket: 0 = blue legs … BUCKETS-1 = apex spectrum
          const b = Math.min(BUCKETS - 1, Math.floor(Math.pow(nearApex, 1.6) * BUCKETS));
          const r = 0.75 + nearApex * 0.45;
          paths[b].moveTo(x + r, y);
          paths[b].arc(x, y, r, 0, 6.283);
        }
        for (let b = 0; b < BUCKETS; b++) {
          const m = (b + 0.5) / BUCKETS;
          const c = [0, 1, 2].map(i => BASE[i] + (apexColour[i] - BASE[i]) * m);
          ctx.fillStyle = `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
          ctx.globalAlpha = 0.32 + m * 0.5;
          ctx.fill(paths[b]);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
      },
    });

    const host = canvas.parentElement!;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = host.getBoundingClientRect();
      lean.target = ((e.clientX - r.left) / r.width - 0.5) * 2;
    };
    const onLeave = () => { lean.target = 0; };
    host.addEventListener('pointermove', onMove as EventListener);
    host.addEventListener('pointerleave', onLeave);
    return () => { stop(); host.removeEventListener('pointermove', onMove as EventListener); host.removeEventListener('pointerleave', onLeave); };
  }, []);

  return <canvas ref={ref} aria-hidden="true" />;
}
