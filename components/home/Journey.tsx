'use client';
import { useEffect, useRef, useState } from 'react';
import Art from '@/components/ui/Art';
import { JOURNEY } from '@/lib/brand';

const DUR = 4200;

/** Nine-stage stepper that auto-advances while in view; click any stage to jump. */
export default function Journey() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (paused || !inView) return;
    const t = setTimeout(() => setI(x => (x + 1) % JOURNEY.length), DUR);
    return () => clearTimeout(t);
  }, [i, paused, inView]);

  const s = JOURNEY[i];
  const running = inView && !paused;

  return (
    <div
      ref={ref}
      className={`journey ${running ? '' : 'paused'}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="journey-rail" role="tablist" aria-label="Transformation journey stages">
        {JOURNEY.map((st, k) => (
          <button
            key={st.name}
            role="tab"
            aria-selected={k === i}
            className={`jstep ${k === i ? 'on' : ''} ${k < i ? 'done' : ''}`}
            style={{ ['--dur' as string]: `${DUR}ms` }}
            onClick={() => setI(k)}
          >
            <span className="jstep-n">{String(k + 1).padStart(2, '0')}</span>
            <span className="jstep-t">{st.name}</span>
          </button>
        ))}
      </div>

      <div className="journey-stage" role="tabpanel" aria-live="polite">
        <div className="journey-copy journey-fade" key={`c${i}`}>
          <div className="journey-big">{String(i + 1).padStart(2, '0')}<small>/ 09</small></div>
          <div>
            <h3 className="d-lg">{s.name}</h3>
            <p className="lead" style={{ maxWidth: '40ch' }}>{s.desc}</p>
          </div>
        </div>
        <div className="journey-art journey-fade" key={`a${i}`}>
          <Art kind={s.hue.art} c1={s.hue.c1} c2={s.hue.c2} bg={s.hue.bg} seed={s.name} />
        </div>
      </div>
    </div>
  );
}
