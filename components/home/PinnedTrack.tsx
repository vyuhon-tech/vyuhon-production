'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowL, Arrow } from '@/components/ui/Icons';

/**
 * Scroll-driven horizontal card track.
 *
 * The section becomes a tall scroll area whose inner panel is `position: sticky`.
 * While the panel is pinned, the page's own vertical scroll (wheel, trackpad,
 * touch, keyboard, scrollbar) is mapped to the track's horizontal position. When
 * the last card is fully in view the pin releases and the page scrolls on.
 * Nothing intercepts or blocks scrolling, so it never feels locked.
 *
 * Falls back to a native swipeable row when pinning isn't appropriate
 * (reduced motion, very short viewports such as landscape phones, before JS).
 */

const SETTLE_MS = 170; // pause length before gently settling onto the nearest card
const MIN_PIN_HEIGHT = 520;

export default function PinnedTrack({ header, children, label, count }: { header: ReactNode; children: ReactNode; label: string; count: number }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null); // the scroll "stage" that holds the pinned panel
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLElement>(null);
  const goRef = useRef<(dir: number) => void>(() => {});
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const root = rootRef.current!, outer = outerRef.current!, sticky = stickyRef.current!, viewport = viewportRef.current!, track = trackRef.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isPinned = false;
    let distance = 0;   // horizontal travel of the track, px
    let vTotal = 0;     // vertical scroll the pinned section consumes, px
    let snaps: number[] = []; // vertical scroll offsets (from pin start) of each card's stop
    let cur = 0;        // rendered translateX (eased)
    let raf = 0, last = performance.now(), inView = true, settleTimer = 0;
    let lastActive = -1, lastStart = true, lastEnd = false;

    const cards = () => Array.from(track.children) as HTMLElement[];

    const measure = () => {
      const ok = !reduce.matches && window.innerHeight >= MIN_PIN_HEIGHT;
      if (ok !== isPinned) { isPinned = ok; setPinned(ok); root.classList.toggle('is-pinned', ok); }
      if (!ok) { outer.style.height = ''; track.style.transform = ''; root.style.removeProperty('--tile-h'); return; }
      // Only the cards pin (the heading scrolls away above), so cards keep their full original
      // size: up to 480×600 on desktop (34vw wide), 82vw on phones. They're only capped on a
      // screen too short to show a whole card plus the controls — never clipped.
      const cs = getComputedStyle(sticky);
      const foot = sticky.lastElementChild as HTMLElement;
      const vw = window.innerWidth;
      const naturalW = vw <= 640 ? vw * 0.82 : Math.min(480, Math.max(290, vw * 0.34));
      const free = sticky.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom)
        - foot.offsetHeight - parseFloat(getComputedStyle(foot).marginTop) - 14;
      const tileH = Math.max(260, Math.min(naturalW * 1.25, free));
      root.style.setProperty('--tile-h', `${Math.floor(tileH)}px`);
      distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      // one evenly spaced stop per card. Each card gets a fixed, comfortable amount of
      // scroll (~40% of the screen), so a normal wheel/trackpad gesture or swipe moves
      // about one card — a quick flick can't skip the rest of the cards.
      const n = Math.max(2, cards().length);
      const perCard = Math.min(420, Math.max(260, window.innerHeight * 0.42));
      vTotal = distance > 0 ? perCard * (n - 1) : 0;
      outer.style.height = `${sticky.offsetHeight + vTotal}px`;
      snaps = Array.from({ length: n }, (_, i) => perCard * i);
    };

    // read live so layout changes above the section (fonts, images) never desync the pin
    const startY = () => outer.getBoundingClientRect().top + window.scrollY;
    const progress = () => (vTotal > 0 ? Math.min(1, Math.max(0, -outer.getBoundingClientRect().top / vTotal)) : 0);

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!inView || !isPinned) return;
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const target = progress() * distance;
      cur += (target - cur) * (1 - Math.exp(-dt * 16)); // light easing: responsive, never laggy
      if (Math.abs(target - cur) < 0.1) cur = target;
      track.style.transform = `translate3d(${-cur.toFixed(2)}px,0,0)`;
      const p = distance ? cur / distance : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
      // the active card is the stop we're nearest to
      const a = Math.round(p * (snaps.length - 1));
      if (a !== lastActive) { lastActive = a; setActive(a); }
      const s = p < 0.005, e = p > 0.995;
      if (s !== lastStart || e !== lastEnd) { lastStart = s; lastEnd = e; setEdge({ start: s, end: e }); }
    };

    const scrollToStop = (v: number) => window.scrollTo({ top: startY() + v, behavior: reduce.matches ? 'auto' : 'smooth' });

    // after scrolling pauses inside the pinned range, glide onto the nearest card
    const onScroll = () => {
      if (!isPinned) return;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        const y = window.scrollY - startY();
        if (y <= 2 || y >= vTotal - 2) return; // at the ends: let the page flow freely
        let nearest = snaps[0];
        for (const x of snaps) if (Math.abs(x - y) < Math.abs(nearest - y)) nearest = x;
        if (Math.abs(nearest - y) > 2) scrollToStop(nearest);
      }, SETTLE_MS);
    };

    // keyboard: tabbing to an off-screen card scrolls the page so the card slides into view
    const onFocus = (e: FocusEvent) => {
      if (!isPinned) return;
      const i = cards().findIndex(el => el.contains(e.target as Node));
      if (i >= 0) scrollToStop(snaps[Math.min(i, snaps.length - 1)]);
    };

    goRef.current = (dir: number) => {
      if (isPinned) {
        const y = window.scrollY - startY();
        const i = snaps.reduce((bi, x, k) => (Math.abs(x - y) < Math.abs(snaps[bi] - y) ? k : bi), 0);
        const next = Math.min(snaps.length - 1, Math.max(0, i + dir));
        scrollToStop(snaps[next]);
      } else {
        const first = cards()[0];
        viewport.scrollBy({ left: dir * (first ? first.getBoundingClientRect().width + 20 : viewport.clientWidth * 0.8), behavior: 'smooth' });
      }
    };

    // native-scroll mode: keep progress + counter in sync with the swipe position
    const onViewportScroll = () => {
      if (isPinned) return;
      const max = viewport.scrollWidth - viewport.clientWidth;
      const p = max > 0 ? viewport.scrollLeft / max : 0;
      if (fillRef.current) fillRef.current.style.transform = `scaleX(${Math.max(0.04, p)})`;
      setActive(Math.round(p * (count - 1)));
      setEdge({ start: p < 0.01, end: p > 0.99 });
    };

    measure();
    cur = progress() * distance;
    const ro = new ResizeObserver(measure);
    ro.observe(viewport); ro.observe(track); ro.observe(sticky);
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; last = performance.now(); }, { rootMargin: '200px' });
    io.observe(outer);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    reduce.addEventListener('change', measure);
    track.addEventListener('focusin', onFocus);
    viewport.addEventListener('scroll', onViewportScroll, { passive: true });
    document.fonts?.ready.then(measure);
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf); window.clearTimeout(settleTimer);
      ro.disconnect(); io.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
      reduce.removeEventListener('change', measure);
      track.removeEventListener('focusin', onFocus);
      viewport.removeEventListener('scroll', onViewportScroll);
      outer.style.height = '';
    };
  }, [count]);

  return (
    <div ref={rootRef} className="hpin">
      {header}
      <div ref={outerRef} className="hpin-stage">
      <div ref={stickyRef} className="hpin-sticky">
        <div ref={viewportRef} className="hpin-viewport" role="region" aria-label={label} tabIndex={pinned ? -1 : 0}>
          <div ref={trackRef} className="hpin-track">{children}</div>
        </div>
        <div className="wrap hpin-foot">
          <span className="hpin-count" aria-live="polite">
            <b>{String(active + 1).padStart(2, '0')}</b> / {String(count).padStart(2, '0')}
          </span>
          <span className="hpin-progress" aria-hidden="true"><i ref={fillRef} /></span>
          <span className="hpin-btns">
            <button className="car-btn" onClick={() => goRef.current(-1)} disabled={edge.start} aria-label="Previous discipline"><ArrowL /></button>
            <button className="car-btn" onClick={() => goRef.current(1)} disabled={edge.end} aria-label="Next discipline"><Arrow /></button>
          </span>
        </div>
      </div>
      </div>
    </div>
  );
}
