import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import Split from '@/components/ui/Split';
import BigCTA from '@/components/ui/BigCTA';
import { ArrowUR, Glyph } from '@/components/ui/Icons';

const DESC = "We're looking for consultants, engineers, designers, and AI practitioners who believe in transformation through technology.";

export const metadata: Metadata = {
  title: 'Careers | Vyuhon',
  description: DESC,
  alternates: { canonical: 'https://vyuhon.com/careers' },
  openGraph: { title: 'Careers | Vyuhon', description: DESC, url: 'https://vyuhon.com/careers' },
  twitter: { title: 'Careers | Vyuhon', description: DESC },
};

const PERKS = [
  { label: 'Remote-first', sub: 'Work from anywhere, globally.' },
  { label: 'Equity for all', sub: 'Every team member is an owner.' },
  { label: 'Learning budget', sub: 'Annual learning & conference budget.' },
  { label: 'Build from day one', sub: 'Ship real things immediately.' },
  { label: 'Direct access', sub: 'Work with the founders daily.' },
  { label: 'Real impact', sub: 'Your work drives transformation.' },
];
const PCOL: [string, string][] = [['#9775FF', '#29DCA4'], ['#FFB02E', '#9775FF'], ['#3B75FD', '#29DCA4'], ['#29DCA4', '#3B75FD'], ['#FF6A55', '#FFB02E'], ['#7B5CFF', '#3B75FD']];


export default function CareersPage() {
  return (
    <>
      <PageHero
        crumb="Careers"
        lines={[['Help organisations'], [{ text: 'transform with AI.', className: 'spectrum-text' }]]}
        lead="We're building a team of consultants, engineers, designers and AI practitioners who believe in transformation — and want to do the work that makes it real."
      />

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="shead">
            <div className="shead-l">
              <div className="eyebrow">Why join</div>
              <Split className="d-lg" lines={[['How we work together']]} />
            </div>
          </div>
          <div className="perks reveal">
            {PERKS.map((p, k) => (
              <div key={p.label} className="perk">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="perk-n">{String(k + 1).padStart(2, '0')}</span>
                  <Glyph i={k} c1={PCOL[k][0]} c2={PCOL[k][1]} className="value-glyph" />
                </div>
                <div>
                  <h3>{p.label}</h3>
                  <p>{p.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section night" style={{ marginTop: 'clamp(48px, 7vw, 96px)' }}>
        <div className="wrap">
          <div className="shead">
            <div className="shead-l">
              <div className="eyebrow" style={{ ['--dot' as string]: '#29DCA4' }}>Always open</div>
              <Split className="d-xl" lines={[['No open roles'], [{ text: 'right now.', className: 'muted-text' }]]} />
            </div>
            <p className="lead reveal" style={{ maxWidth: '42ch' }}>
              We&apos;re not actively hiring at the moment — but we&apos;re always interested in exceptional people. If you believe in what we&apos;re building, introduce yourself anyway.
            </p>
          </div>
          <div className="roles">
            <a href="mailto:hello@vyuhon.com?subject=General%20Application%20%E2%80%94%20Vyuhon" className="role reveal">
              <span className="role-t">Send a general application</span>
              <span className="role-m">
                <span>hello@vyuhon.com · Remote</span>
                <span className="role-go"><ArrowUR /></span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <BigCTA
        title="Do work that"
        accent="transforms businesses."
        subtitle="Introduce yourself — tell us what you've built and what you want to build next."
        primaryLabel="hello@vyuhon.com"
        primaryHref="mailto:hello@vyuhon.com"
        secondaryLabel="About Vyuhon"
        secondaryHref="/about"
      />
    </>
  );
}
