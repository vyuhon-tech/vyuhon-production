import Link from 'next/link';
import { JOURNEY_STEPS } from '@/data/services';
import { INSIGHTS } from '@/data/insights';
import CTABanner from '@/components/ui/CTABanner';
import TransformationEngine from '@/components/ui/TransformationEngine';

const JOURNEY_DESC: Record<string, string> = {
  Understand: 'Deep discovery across business, data, and people to find the highest-leverage opportunities.',
  Discover: "Research, stakeholder mapping, and technical assessment to define what's actually possible.",
  Strategize: 'A clear roadmap and prioritised initiatives executives can fund and teams can execute.',
  Design: 'UX research, product design, and design systems that make complex systems feel effortless.',
  Build: 'Full-stack engineering, AI integration, and QA — built to ship on time and stay maintainable.',
  Implement: 'Enterprise systems deployed with the change management that makes adoption stick.',
  Adopt: 'Training, feedback loops, and iteration so the technology gets used — not just installed.',
  Optimize: 'Continuous monitoring, model improvement, and performance tuning after go-live.',
  Scale: 'Expand across functions, geographies, and use cases with a team who knows your business.',
};

const PILLARS_DARK = [
  { title: 'Strategy first, technology second', body: 'We start with your business problem, not a tool recommendation. Every engagement begins with honest scoping — AI only where it genuinely adds value.' },
  { title: 'AI built into every engagement', body: "AI isn't an add-on we bolt on at the end. It's woven into strategy, design, and engineering from week one — so you get transformation, not automation." },
  { title: 'One team from start to scale', body: 'The same people who scoped your strategy build the product, deploy it, and support it after launch. No re-briefing. No context lost. No handoffs.' },
];

const STATS = [
  { v: '7', l: 'Service disciplines under one roof' },
  { v: '9', l: 'Stage transformation journey' },
  { v: '100', suffix: '%', l: 'AI-first across every engagement' },
  { v: '24', suffix: 'h', l: 'Average first response time' },
];

export default function Home() {
  return (
    <>
      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero-wash" aria-hidden="true"></div>
        <div className="container hero-inner">
          <div className="hero-badge reveal">
            <span className="dot" aria-hidden="true"></span>
            AI-first business transformation partner
          </div>
          <h1 className="display-xl reveal corner-frame" style={{ display: 'inline-block', padding: '0 6px' }}>
            Intelligent businesses,<br />
            <span className="display-it accent-purple">built end to end.</span>
          </h1>
          <p className="hero-sub reveal">
            Vyuhon partners with organisations to imagine, design, build, implement,
            and continuously optimise intelligent businesses — from strategy to scale,
            with one trusted partner.
          </p>
          <div className="hero-ctas reveal">
            <Link href="/contact" className="btn btn-ink btn-lg">Start a project</Link>
            <Link href="/services" className="btn btn-ghost btn-lg">Explore services</Link>
          </div>
        </div>
      </section>

      {/* ===== TRANSFORMATION ENGINE ===== */}
      <TransformationEngine />

      {/* ===== DARK PANEL — WHY VYUHON ===== */}
      <section className="sec-tight">
        <div className="container">
          <div className="night-panel reveal">
            <div style={{ maxWidth: 560, marginBottom: 48 }}>
              <div className="eyebrow on-dark" style={{ marginBottom: 18 }}>Why Vyuhon</div>
              <h2 className="night-title display-lg">Powering the AI-first enterprise</h2>
              <p className="night-body" style={{ marginTop: 16, fontSize: '1.05rem', lineHeight: 1.7 }}>
                We are not a software development company or a traditional IT services
                provider. We are a transformation partner.
              </p>
            </div>
            <div className="grid-3">
              {PILLARS_DARK.map(p => (
                <div key={p.title} className="night-card">
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 44 }}>
              <Link href="/about" className="btn btn-on-dark">About Vyuhon</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== JOURNEY ===== */}
      <section className="sec">
        <div className="container">
          <div className="sec-head center reveal">
            <div className="eyebrow">How we work</div>
            <h2 className="display-lg">The nine-stage journey</h2>
            <p className="body-md">A sequence, not a menu. Each stage hands cleanly into the next — carried by the same team from first conversation to long-term scale.</p>
          </div>
          <div className="journey reveal">
            {JOURNEY_STEPS.map((name, i) => (
              <div key={name} className="journey-cell">
                <div className="journey-num">Stage {String(i + 1).padStart(2, '0')}</div>
                <div className="journey-name">{name}</div>
                <p className="body-sm">{JOURNEY_DESC[name]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="sec-tight">
        <div className="container">
          <div className="stat-row reveal">
            {STATS.map(s => (
              <div key={s.l} className="stat-cell">
                <div className="stat-v">{s.v}<em>{s.suffix ?? ''}</em></div>
                <div className="stat-l">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== INSIGHTS ===== */}
      <section className="sec sec-alt sec-rule-top">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 24, flexWrap: 'wrap', marginBottom: 48 }}>
            <div className="reveal">
              <div className="eyebrow" style={{ marginBottom: 16 }}>Insights</div>
              <h2 className="display-lg">Research &amp; perspectives</h2>
            </div>
            <Link href="/insights" className="btn btn-ghost reveal">View all insights</Link>
          </div>
          <div className="grid-3">
            {INSIGHTS.slice(0, 3).map(ins => (
              <Link key={ins.slug} href={`/insights/${ins.slug}`} className="insight-card reveal" aria-label={`Read insight: ${ins.title}`}>
                <div className="insight-meta">
                  <span className="cat">{ins.cat}</span>
                  <span>·</span>
                  <span>{ins.date}</span>
                  <span>·</span>
                  <span>{ins.rt}</span>
                </div>
                <div className="insight-title">{ins.title}</div>
                <p className="body-sm">{ins.excerpt.length > 150 ? ins.excerpt.slice(0, 148).trimEnd() + '…' : ins.excerpt}</p>
                <span className="tlink">Read insight <span aria-hidden="true">→</span></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <CTABanner
        title="Build the intelligent enterprise with Vyuhon"
        subtitle="Tell us about your business, your challenges, and where you want to be."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="Book a discovery call"
        secondaryHref="/contact"
      />
    </>
  );
}
