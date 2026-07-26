import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES } from '@/data/services';
import CTABanner from '@/components/ui/CTABanner';
import JsonLd from '@/components/seo/JsonLd';

export const metadata: Metadata = {
  title: 'AI Consulting & Product Engineering Services | Vyuhon',
  description: 'Seven disciplines under one roof — strategy, product, design, AI & data, engineering, enterprise implementation, and managed services.',
  alternates: {
    canonical: 'https://vyuhon.com/services',
  },
  openGraph: {
    title: 'AI Consulting & Product Engineering Services | Vyuhon',
    description: 'Seven disciplines under one roof — strategy, product, design, AI & data, engineering, enterprise implementation, and managed services.',
    url: 'https://vyuhon.com/services',
  },
  twitter: {
    title: 'AI Consulting & Product Engineering Services | Vyuhon',
    description: 'Seven disciplines under one roof — strategy, product, design, AI & data, engineering, enterprise implementation, and managed services.',
  },
};

const STATS_BAR = [
  { val: '100%', lbl: 'AI-First across every engagement' },
  { val: '9-Stage', lbl: 'End-to-end transformation journey' },
  { val: '1-Week', lbl: 'Rapid discovery & scoping sprints' },
  { val: 'SOC 2', lbl: 'Ready enterprise architecture' },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://vyuhon.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Services",
                "item": "https://vyuhon.com/services"
              }
            ]
          },
          ...SERVICES.map((s) => ({
            "@type": "Service",
            "name": s.title,
            "description": s.desc,
            "provider": {
              "@id": "https://vyuhon.com/#organization"
            }
          }))
        ]
      }} />

      {/* ===== HERO & STATS ===== */}
      <section className="page-hero">
        <div className="hero-wash" aria-hidden="true"></div>
        <div className="container page-hero-inner">
          <div className="eyebrow reveal">What We Do</div>
          <h1 className="display-lg reveal">
            One studio.<br />
            <span className="display-it accent-purple">Seven disciplines.</span>
          </h1>
          <p className="body-lg reveal">
            Everything an intelligent business needs — strategy, product, design, AI,
            engineering, implementation, and operations — delivered by one team without handoff friction.
          </p>
        </div>

        {/* Full-width Stats Bar */}
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="services-stats-bar reveal">
            {STATS_BAR.map((st) => (
              <div key={st.val} className="services-stat-pill">
                <div className="services-stat-val">{st.val}</div>
                <div className="services-stat-lbl">{st.lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STACKED 7 DISCIPLINE BENTO BLOCKS ===== */}
      <section className="sec-tight">
        <div className="container">
          {SERVICES.map((svc) => (
            <div 
              key={svc.num} 
              id={`discipline-${svc.num}`}
              className="discipline-block reveal"
              style={{
                '--disc-accent': svc.accentColor,
              } as React.CSSProperties}
            >
              <div className="discipline-grid">
                {/* Left Column Header & Pill CTA */}
                <div className="discipline-left">
                  <div className="eyebrow" style={{ color: svc.accentColor }}>
                    {svc.num} / {svc.title.toUpperCase()}
                  </div>
                  <h2 className="discipline-title">{svc.title}</h2>
                  <p className="discipline-desc">{svc.desc}</p>
                  <Link href="/contact" className="btn btn-ink btn-sm">
                    <span>Get Started</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>

                {/* Right Column Bento Cards & Takeaway */}
                <div className="discipline-right">
                  <p className="discipline-summary">{svc.summaryParagraph}</p>

                  {/* 2x2 Bento Sub-capabilities */}
                  <div className="bento-2x2">
                    {svc.subCapabilities.map((sub) => (
                      <div key={sub.title} className="bento-card">
                        <h3 className="bento-title">{sub.title}</h3>
                        <p className="bento-desc">{sub.desc}</p>
                      </div>
                    ))}
                  </div>

                  {/* Takeaway Highlight Box */}
                  <div className="takeaway-box" style={{ borderLeftColor: svc.accentColor }}>
                    <span className="takeaway-icon" aria-hidden="true">✦</span>
                    <div>{svc.keyTakeaway}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== BOTTLENECK CTA ===== */}
      <CTABanner
        title="Tell us the bottleneck. We'll outline the approach."
        subtitle="Tell us about your business, your challenges, and where you want to be."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="Book a discovery call"
        secondaryHref="/contact"
      />
    </>
  );
}

