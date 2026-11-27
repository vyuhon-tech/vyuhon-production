'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Site-wide motion runtime:
 *  - reveals .reveal / .reveal-scale / .split elements as they enter the viewport
 *  - drives the cursor spotlight on .spot cards (--mx / --my)
 * Re-scans on every route change.
 */
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const SEL = '.reveal:not(.in), .reveal-scale:not(.in), .split:not(.in)';
    // Only touch an element's class once React has hydrated it; otherwise the
    // server HTML and the client tree disagree and React warns.
    const hydrated = (el: Element) => Object.keys(el).some(k => k.startsWith('__reactFiber'));
    const reveal = (el: Element, tries = 0) => {
      if (hydrated(el) || tries > 90) el.classList.add('in');
      else setTimeout(() => reveal(el, tries + 1), 20);
    };
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            io.unobserve(e.target);
            reveal(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const scan = () => document.querySelectorAll<HTMLElement>(SEL).forEach(el => io.observe(el));
    scan();
    // pick up elements rendered later (filters, tabs, load-more)
    let queued = false;
    const mo = new MutationObserver(() => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; scan(); });
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, [pathname]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement | null)?.closest?.('.spot') as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  return null;
}
