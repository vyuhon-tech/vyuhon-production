'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollRevealInit() {
  const pathname = usePathname();

  // 1. Force scroll position reset to top (scrollY = 0) immediately on route change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual';
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
  }, [pathname]);

  // 2. Initialize fresh animations starting from top of page
  useEffect(() => {
    let killed = false;

    const run = async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (killed) return;

      // Ensure scroll position is strictly at top (0,0) before measuring bounding boxes
      window.scrollTo(0, 0);

      // Kill previous route's ScrollTriggers to avoid lingering spacer / position calculations
      ScrollTrigger.getAll().forEach((t) => t.kill());

      // Wait for React DOM commit
      await new Promise((r) => requestAnimationFrame(r));
      await new Promise((r) => requestAnimationFrame(r));
      if (killed) return;

      const vh = window.innerHeight;

      document.querySelectorAll<HTMLElement>('.reveal').forEach((el, i) => {
        const rect = el.getBoundingClientRect();

        // Hero and top fold elements — animate cleanly from top viewport
        if (rect.top < vh * 0.85) {
          gsap.fromTo(
            el,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              ease: 'power3.out',
              delay: Math.min(i * 0.05, 0.4),
            }
          );
          return;
        }

        // Elements below fold — animate smoothly as user scrolls down
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          onEnter: () =>
            gsap.to(el, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }),
        });
      });

      ScrollTrigger.refresh();
    };

    run();

    return () => {
      killed = true;
    };
  }, [pathname]);

  return null;
}

