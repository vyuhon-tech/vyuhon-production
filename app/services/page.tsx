import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/data/services';
import { DISCIPLINE_HUES, DISCIPLINE_TAGLINES } from '@/lib/brand';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import MorphIcon, { type IconKey } from '@/components/ui/MorphIcon';
import BigCTA from '@/components/ui/BigCTA';
import { Arrow, Sparkle } from '@/components/ui/Icons';

const DESC = 'Seven disciplines under one roof — strategy, product, design, AI & data, engineering, enterprise implementation, and managed services.';

export const metadata: Metadata = {
  title: 'AI Consulting & Product Engineering Services | Vyuhon',
  description: DESC,
  alternates: { canonical: 'https://vyuhon.com/services' },
  openGraph: { title: 'AI Consulting & Product Engineering Services | Vyuhon', description: DESC, url: 'https://vyuhon.com/services' },
  twitter: { title: 'AI Consulting & Product Engineering Services | Vyuhon', description: DESC },
};

// the symbol each discipline's dot field assembles into
const DISCIPLINE_ICONS: Record<string, IconKey> = {
  '01': 'target', '02': 'bulb', '03': 'cursor', '04': 'sparkle', '05': 'code', '06': 'nodes', '07': 'infinity',
};

const STATS_BAR = [
  { val: '100%', lbl: 'AI-first across every engagement' },
  { val: '9-stage', lbl: 'End-to-end transformation journey' },
  { val: '1-week', lbl: 'Rapid discovery & scoping sprints' },
  { val: 'SOC 2', lbl: 'Ready enterprise architecture' },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vyuhon.com/' },
            { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://vyuhon.com/services' },
          ] },
          ...SERVICES.map(s => ({ '@type': 'Service', name: s.title, description: s.desc, provider: { '@id': 'https://vyuhon.com/#organization' } })),
        ],
      }} />

      <PageHero
        crumb="Services"
        lines={[['One studio.'], [{ text: 'Seven disciplines.', className: 'spectrum-text' }]]}
        lead="Everything an intelligent business needs — strategy, product, design, AI, engineering, implementation and operations — delivered by one team without handoff friction."
      >
        <div className="stats" style={{ marginTop: 'clamp(48px, 7vw, 96px)' }}>
          {STATS_BAR.map((s, k) => (
            <div key={s.val} className="stat reveal" style={{ ['--d' as string]: `${0.2 + k * 0.08}s` }}>
              <div className="stat-v" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}>{s.val}</div>
              <div className="stat-l">{s.lbl}</div>
            </div>
          ))}
        </div>
      </PageHero>

      {/* Index */}
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <nav className="svc-index" aria-label="Disciplines">
            {SERVICES.map((s, k) => (
              <a key={s.num} href={`#discipline-${s.num}`} className="reveal" style={{ ['--c' as string]: DISCIPLINE_HUES[s.num].c1, ['--d' as string]: `${k * 0.05}s` }}>
                <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="n">{s.num}</span><span className="dot" />
                </span>
                <span className="t">{s.title}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Disciplines */}
      <div className="wrap">
        {SERVICES.map(s => {
          const h = DISCIPLINE_HUES[s.num];
          return (
            <section key={s.num} id={`discipline-${s.num}`} className="svc" style={{ ['--c' as string]: h.c1 }}>
              <div className="svc-head">
                <div className="svc-sticky">
                  <div className="svc-num reveal">{s.num} — Discipline</div>
                  <h2 className="d-xl reveal">{s.title}</h2>
                  <p className="lead reveal" style={{ marginTop: 18, maxWidth: '36ch' }}>{DISCIPLINE_TAGLINES[s.num]}</p>
                  <div className="svc-visual reveal-scale" tabIndex={0} aria-label={`${s.title}: ${s.chips.join(', ')}`}>
                    <MorphIcon icon={DISCIPLINE_ICONS[s.num]} color={h.c1} label={`${s.title} symbol`} />
                    <div className="svc-visual-chips">
                      {s.chips.map(c => <span key={c} className="chip">{c}</span>)}
                    </div>
                  </div>
                </div>

                <div className="svc-body">
                  <p className="d-sm reveal" style={{ color: 'var(--ink)', fontWeight: 400 }}>{s.summaryParagraph}</p>
                  <div className="svc-caps">
                    {s.subCapabilities.map((c, k) => (
                      <div key={c.title} className="cap spot reveal" style={{ ['--d' as string]: `${k * 0.07}s` }}>
                        <span className="cap-i">{s.num}.{k + 1}</span>
                        <h3>{c.title}</h3>
                        <p>{c.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="takeaway reveal">
                    <Sparkle />
                    <div>{s.keyTakeaway}</div>
                  </div>
                  <div className="btn-row reveal" style={{ marginTop: 28 }}>
                    <Link href="/contact" className="btn btn-ink">Start with {s.title.split(' ')[0]} <Arrow className="arr" /></Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <BigCTA
        title="Tell us the bottleneck."
        accent="We'll outline the approach."
        subtitle="Tell us about your business, your challenges, and where you want to be."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="Book a discovery call"
        secondaryHref="https://calendar.app.google/Xfnc45qzXofR5Z4Z9"
      />
    </>
  );
}
