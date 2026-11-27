import Link from 'next/link';
import type { ReactNode } from 'react';
import Split from '@/components/ui/Split';

type Part = string | { text: string; className?: string };

interface Props {
  crumb: string;
  lines: Part[][];
  lead?: string;
  aside?: ReactNode;
  dark?: boolean;
  children?: ReactNode;
}

/** Shared hero for inner pages: breadcrumb, rising headline, lead, ambient glow. */
export default function PageHero({ crumb, lines, lead, aside, dark, children }: Props) {
  return (
    <section className={`phero ${dark ? 'night night-hero' : ''}`}>
      <div className="phero-art" aria-hidden="true">
        <div className="glow g1" style={dark ? { opacity: 0.35 } : undefined} />
        <div className="glow g2" />
        <div className="glow g3" />
      </div>
      <div className="wrap">
        <div className="crumbs reveal">
          <Link href="/">Vyuhon</Link><span>/</span><span style={{ color: dark ? '#fff' : 'var(--ink)' }}>{crumb}</span>
        </div>
        <div className="phero-grid">
          <Split as="h1" className="d-xl" lines={lines} />
          <div className="reveal" style={{ ['--d' as string]: '0.3s' }}>
            {aside}
            {lead && <p className="lead">{lead}</p>}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}
