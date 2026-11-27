import type { Metadata } from 'next';
import { Suspense } from 'react';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import Art from '@/components/ui/Art';
import BriefNote from '@/components/ui/BriefNote';
import { Arrow, ArrowUR } from '@/components/ui/Icons';
import type { ArtKind } from '@/lib/brand';

const DESC = "Whether you're exploring your first AI initiative or planning a full business transformation — let's start with a conversation.";

export const metadata: Metadata = {
  title: 'Contact | Vyuhon',
  description: DESC,
  alternates: { canonical: 'https://vyuhon.com/contact' },
  openGraph: { title: 'Contact | Vyuhon', description: DESC, url: 'https://vyuhon.com/contact' },
  twitter: { title: 'Contact | Vyuhon', description: DESC },
};

const PATHS: { badge: string; title: string; body: string; cta: string; href: string; external?: boolean; dark: boolean; art: ArtKind; c1: string; c2: string; bg: string; tone: 'dark' | 'light' }[] = [
  { badge: 'Response in 48h', title: 'Start a project', body: "Tell us what you're building and where you want to go. We'll respond with an honest assessment within 48 hours.", cta: 'Send a brief', href: 'mailto:hello@vyuhon.com?subject=Project%20brief', dark: true, art: 'spark', c1: '#9775FF', c2: '#29DCA4', bg: '#120d2e', tone: 'dark' },
  { badge: 'Free · 60 min', title: 'Book a discovery call', body: 'A free 60-minute conversation to explore your opportunities — no obligation, just an honest conversation.', cta: 'Schedule a call', href: 'https://calendar.app.google/Xfnc45qzXofR5Z4Z9', external: true, dark: false, art: 'orbit', c1: '#3B75FD', c2: '#29DCA4', bg: '#e9f0ff', tone: 'light' },
  { badge: 'Personal reply', title: 'Email us directly', body: 'hello@vyuhon.com — we respond to every message personally, usually within a few hours.', cta: 'Open email', href: 'mailto:hello@vyuhon.com', dark: false, art: 'field', c1: '#FFB02E', c2: '#9775FF', bg: '#fff3dd', tone: 'light' },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'ContactPage', '@id': 'https://vyuhon.com/contact/#webpage', url: 'https://vyuhon.com/contact', name: 'Contact Vyuhon' },
          { '@type': 'ProfessionalService', '@id': 'https://vyuhon.com/#organization', name: 'Vyuhon', email: 'hello@vyuhon.com', url: 'https://vyuhon.com', address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressCountry: 'IN' } },
        ],
      }} />

      <PageHero
        crumb="Contact"
        lines={[["Let's start your"], [{ text: 'transformation journey.', className: 'spectrum-text' }]]}
        lead="Whether you're exploring your first AI initiative or planning a full business transformation — we're ready to listen, advise and partner with you for the long term."
      >
        <Suspense fallback={null}><BriefNote /></Suspense>
      </PageHero>

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="contact-grid">
            {PATHS.map((p, k) => (
              <a key={p.title} href={p.href} target={p.external ? '_blank' : undefined} rel={p.external ? 'noopener noreferrer' : undefined}
                className={`cpath reveal ${p.dark ? 'dark' : ''}`} style={{ ['--d' as string]: `${k * 0.08}s` }}>
                <div className="cpath-art"><Art kind={p.art} c1={p.c1} c2={p.c2} bg={p.bg} tone={p.tone} seed={p.title} /></div>
                <span className="cpath-badge">{p.badge}</span>
                <div>
                  <h2>{p.title}</h2>
                  <p>{p.body}</p>
                  <span className="tile-cta" style={p.dark ? undefined : { background: 'var(--ink)', color: '#fff' }}>
                    {p.cta} {p.external ? <ArrowUR size={15} /> : <Arrow size={15} />}
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="info-row">
            <div className="info reveal"><b>Bengaluru, India</b><span>Headquartered · Remote-first globally</span></div>
            <div className="info reveal" style={{ ['--d' as string]: '0.08s' }}><b className="live">Responds within 24h</b><span>hello@vyuhon.com</span></div>
            <div className="info reveal" style={{ ['--d' as string]: '0.16s' }}><b>MSME Registered</b><span>Working with enterprises across India and beyond</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
