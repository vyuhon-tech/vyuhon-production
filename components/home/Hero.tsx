'use client';
import { useCallback, useRef } from 'react';
import Link from 'next/link';
import DashField, { type Anchor } from '@/components/ui/DashField';
import Split from '@/components/ui/Split';
import { Arrow } from '@/components/ui/Icons';

const NAV_CLEAR = 96; // keep the formation below the floating nav
const GAP = 40; // breathing room between formation and text

/**
 * Home hero — deliberately quiet: one headline, one sentence, two actions.
 * Behind it, a field of brand-coloured dashes with a lit ring that follows the
 * cursor. At rest the ring sits in the free space the headline leaves
 * (measured from the real text), so the copy stays clean.
 */
export default function Hero() {
  const titleRef = useRef<HTMLDivElement>(null);
  const footRef = useRef<HTMLDivElement>(null);

  const getRegion = useCallback((w: number, h: number, canvas: DOMRect): { cx: number; cy: number; size: number } | null => {
    const title = titleRef.current?.querySelector('h1');
    const foot = footRef.current;
    if (!title || !foot) return null;
    const rel = (r: DOMRect) => ({ l: r.left - canvas.left, t: r.top - canvas.top, r: r.right - canvas.left, b: r.bottom - canvas.top });
    const lines = Array.from(title.children).map(line => {
      const words = Array.from(line.querySelectorAll('.w')).map(el => rel(el.getBoundingClientRect()));
      return { t: Math.min(...words.map(x => x.t)), r: Math.max(...words.map(x => x.r)) };
    });
    const t = rel(title.getBoundingClientRect());
    const gutter = parseFloat(getComputedStyle(title.parentElement!.parentElement!).paddingLeft) || 24;
    const fit = (x0: number, y0: number, x1: number, y1: number) => {
      const bw = x1 - x0, bh = y1 - y0;
      const size = Math.min(bw, bh, 640) * 0.9;
      return { cx: x0 + bw / 2, cy: y0 + bh / 2, size };
    };

    if (w < 900) {
      // phones / tablets: the space between the nav and the headline
      return fit(gutter, NAV_CLEAR, w - gutter, t.t - 24);
    }
    const footTop = rel(foot.getBoundingClientRect()).t;
    const right = w - gutter;
    const allRight = Math.max(...lines.map(l => l.r));
    const upperRight = Math.max(...lines.slice(0, -1).map(l => l.r));
    const lastTop = lines[lines.length - 1].t;
    const a = fit(allRight + GAP, NAV_CLEAR, right, footTop - 24); // beside the whole headline
    const b = fit(upperRight + GAP, NAV_CLEAR, right, lastTop - 16); // beside lines 1–2, above line 3
    const best = a.size >= b.size ? a : b;
    return best.size > 140 ? best : null;
  }, []);

  // ring rests in the free space; radius scales with it but never gets tiny
  const getAnchor = useCallback((w: number, h: number, canvas: DOMRect): Anchor | null => {
    const r = getRegion(w, h, canvas);
    const min = Math.min(w, h) * (w < 900 ? 0.26 : 0.2);
    return r ? { x: r.cx, y: r.cy, r: Math.max(r.size * 0.5, min) } : null;
  }, [getRegion]);

  return (
    <section className="hero">
      <div className="hero-canvas">
        <DashField getAnchor={getAnchor} />
      </div>
      <div className="hero-fade" />
      <div className="wrap hero-inner">
        <div ref={titleRef}>
          <Split
            as="h1"
            className="d-hero hero-title"
            lines={[['Intelligent'], ['businesses,'], [{ text: 'built end to end.', className: 'spectrum-text' }]]}
          />
        </div>

        <div ref={footRef} className="hero-foot reveal" style={{ ['--d' as string]: '0.35s' }}>
          <p className="lead hero-sub">
            Vyuhon is an AI-first transformation partner — from strategy to scale, with one trusted team.
          </p>
          <div className="btn-row">
            <Link href="/contact" className="btn btn-ink btn-lg">Start a project <Arrow className="arr" /></Link>
            <Link href="/services" className="btn btn-line btn-lg">Explore services</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
