'use client';
import { useEffect, useRef } from 'react';

/** Words light up one by one as the block scrolls through the viewport. */
export default function Manifesto({ text, highlight = [] }: { text: string; highlight?: string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current!;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('.mw'));
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle('lit', i < lit));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  return (
    <p ref={ref} className="manifesto">
      {words.map((w, i) => {
        const clean = w.replace(/[^\w-]/g, '').toLowerCase();
        return (
          <span key={i}>
            <span className={`mw ${highlight.includes(clean) ? 'hl' : ''}`}>{w}</span>{' '}
          </span>
        );
      })}
    </p>
  );
}
