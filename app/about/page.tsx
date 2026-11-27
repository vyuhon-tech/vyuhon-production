import type { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import PageHero from '@/components/ui/PageHero';
import Art from '@/components/ui/Art';
import Split from '@/components/ui/Split';
import CountUp from '@/components/ui/CountUp';
import BigCTA from '@/components/ui/BigCTA';
import Manifesto from '@/components/home/Manifesto';
import { Arrow, Glyph } from '@/components/ui/Icons';

const DESC = 'Vyuhon was founded on the belief that strategy without execution creates no impact, and software without adoption creates no value.';

export const metadata: Metadata = {
  title: 'About Vyuhon | AI-First Business Transformation Partner',
  description: DESC,
  alternates: { canonical: 'https://vyuhon.com/about' },
  openGraph: { title: 'About Vyuhon | AI-First Business Transformation Partner', description: DESC, url: 'https://vyuhon.com/about' },
  twitter: { title: 'About Vyuhon | AI-First Business Transformation Partner', description: DESC },
};

const STATS = [
  { v: 7, l: 'Service disciplines' },
  { v: 9, l: 'Stage transformation journey' },
  { v: 1, l: 'Accountable team throughout' },
  { v: 100, suffix: '%', l: 'AI-first across every engagement' },
];

const VALUES = [
  { title: 'Outcomes over outputs', body: 'We measure success by business impact — revenue, costs reduced, decisions improved.' },
  { title: 'One team, full journey', body: 'The same people carry the work from first conversation to long-term optimisation.' },
  { title: 'Intellectual honesty', body: "We tell you when AI isn't right, when data isn't ready, or when a simpler solution wins." },
  { title: 'AI-first by design', body: 'Every engagement is designed around what AI makes newly possible — not retrofitted after.' },
  { title: 'Human-centred engineering', body: 'Design thinking and engineering precision working as one discipline.' },
  { title: 'Long-term partnership', body: 'We stay after launch through managed services — adoption is the goal, not the delivery.' },
];
const VCOL: [string, string][] = [['#9775FF', '#29DCA4'], ['#3B75FD', '#9775FF'], ['#29DCA4', '#3B75FD'], ['#FFB02E', '#9775FF'], ['#FF6A55', '#FFB02E'], ['#7B5CFF', '#29DCA4']];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'AboutPage', mainEntity: { '@id': 'https://vyuhon.com/#organization' } }} />

      <PageHero
        crumb="About"
        lines={[['We help organisations'], [{ text: 'transform with confidence.', className: 'spectrum-text' }]]}
        lead="We don't just build software — we transform businesses. Strategy without execution creates no impact, and software without adoption creates no value."
      />

      {/* Name story */}
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="place reveal-scale">
            <div className="place-art"><Art kind="field" c1="#9775FF" c2="#3B75FD" bg="#0a0a12" seed="vyuha-name" /></div>
            <div>
              <div className="coords">VYŪHA · व्यूह · Sanskrit</div>
              <h2 className="d-lg" style={{ marginTop: 18 }}>A formation, <span className="spectrum-text">by design.</span></h2>
            </div>
            <p className="lead">
              A <em>vyūha</em> is a strategic arrangement — many parts moving as one with a shared objective.
              That&apos;s how we work: strategy, design, AI, engineering and operations moving together as a single
              formation around your business.
            </p>
          </div>
        </div>
      </section>

      {/* What we are + founder */}
      <section className="section">
        <div className="wrap about-split">
          <div>
            <div className="eyebrow">What we are</div>
            <Split className="d-lg" lines={[['An AI-first business'], ['transformation partner']]} />
            <p className="lead reveal" style={{ marginTop: 24 }}>
              Vyuhon helps organisations solve complex business challenges through consulting, product strategy,
              design, engineering, AI, enterprise implementation and managed services — all under one roof,
              delivered by one team.
            </p>
            <p className="body reveal" style={{ marginTop: 16 }}>
              We are not a software development company or a traditional IT services provider. We partner with
              organisations to imagine, design, build, implement, operate and continuously optimise intelligent businesses.
            </p>
            <div className="founder-quote reveal" style={{ marginTop: 36, paddingLeft: 20, borderLeft: '3px solid var(--violet)' }}>
              From Strategy to Scale.<br />One Trusted Partner.
            </div>
            <div className="btn-row reveal" style={{ marginTop: 36 }}>
              <Link href="/services" className="btn btn-ink">Our services <Arrow className="arr" /></Link>
              <Link href="/contact" className="btn btn-line">Talk to us</Link>
            </div>
          </div>
          <div className="founder reveal-scale">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/founder.jpg" alt="Dinesh S Doddaga, Founder & CEO of Vyuhon" />
            <div className="founder-tag">
              <div><b>Dinesh S Doddaga</b><span>Founder &amp; CEO</span></div>
              <Glyph i={0} className="value-glyph" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="stats">
            {STATS.map((s, k) => (
              <div key={s.l} className="stat reveal" style={{ ['--d' as string]: `${k * 0.08}s` }}>
                <div className="stat-v"><CountUp to={s.v} suffix={s.suffix} /></div>
                <div className="stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="section night">
        <div className="wrap">
          <div className="eyebrow" style={{ marginBottom: 32, ['--dot' as string]: '#FFB02E' }}>Our belief</div>
          <Manifesto
            text="Strategy without execution creates no impact. Software without adoption creates no value. We exist to close that gap — and stay until the results compound."
            highlight={['impact', 'value', 'compound']}
          />
        </div>
      </section>

      {/* Values */}
      <section className="section soft">
        <div className="wrap">
          <div className="shead">
            <div className="shead-l">
              <div className="eyebrow">Our principles</div>
              <Split className="d-xl" lines={[['What we'], ['stand for']]} />
            </div>
          </div>
          <div className="values">
            {VALUES.map((v, k) => (
              <div key={v.title} className="value spot reveal" style={{ ['--d' as string]: `${(k % 3) * 0.08}s` }}>
                <Glyph i={k} c1={VCOL[k][0]} c2={VCOL[k][1]} className="value-glyph" />
                <div>
                  <h3>{v.title}</h3>
                  <p>{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Place */}
      <section className="section-sm">
        <div className="wrap">
          <div className="place reveal-scale">
            <div className="place-art"><Art kind="orbit" c1="#29DCA4" c2="#9775FF" bg="#0a0a12" seed="bengaluru" /></div>
            <div>
              <div className="coords">12.9716° N · 77.5946° E</div>
              <h2 className="d-lg" style={{ marginTop: 18 }}>Headquartered in Bengaluru.<br /><span className="muted-text">Remote-first, globally.</span></h2>
            </div>
            <div>
              <p className="lead">We work with enterprises across India and beyond — with an average first response time of 24 hours.</p>
              <div className="btn-row" style={{ marginTop: 28 }}>
                <Link href="/contact" className="btn btn-light">Get in touch <Arrow className="arr" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BigCTA
        title="Let's start"
        accent="a conversation."
        subtitle="Tell us about your business, your challenges, and where you want to be."
        primaryLabel="Get in touch"
        primaryHref="/contact"
        secondaryLabel="Our services"
        secondaryHref="/services"
      />
    </>
  );
}
