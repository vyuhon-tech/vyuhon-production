import Link from 'next/link';
import DashField from '@/components/ui/DashField';
import Split from '@/components/ui/Split';
import { Arrow } from '@/components/ui/Icons';

interface Props {
  title: string;
  accent?: string;
  subtitle?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/** Closing call-to-action panel used at the bottom of every page. */
export default function BigCTA({
  title, accent, subtitle, primaryLabel, primaryHref, secondaryLabel, secondaryHref,
}: Props) {
  const external = (h: string) => h.startsWith('http') || h.startsWith('mailto:');
  return (
    <section className="section-sm">
      <div className="wrap">
        <div className="bigcta reveal-scale">
          <div className="bigcta-art">
            <DashField tone="dark" />
          </div>
          <Split as="h2" className="d-xl" lines={accent ? [[title], [{ text: accent, className: 'spectrum-text' }]] : [[title]]} />
          {subtitle && <p>{subtitle}</p>}
          <div className="btn-row">
            {external(primaryHref)
              ? <a href={primaryHref} className="btn btn-light btn-lg">{primaryLabel} <Arrow className="arr" /></a>
              : <Link href={primaryHref} className="btn btn-light btn-lg">{primaryLabel} <Arrow className="arr" /></Link>}
            {secondaryLabel && secondaryHref && (
              external(secondaryHref)
                ? <a href={secondaryHref} className="btn btn-ghost-night btn-lg" target={secondaryHref.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{secondaryLabel}</a>
                : <Link href={secondaryHref} className="btn btn-ghost-night btn-lg">{secondaryLabel}</Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
