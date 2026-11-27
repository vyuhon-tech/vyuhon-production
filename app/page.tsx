import Link from 'next/link';
import { SERVICES } from '@/data/services';
import { INSIGHTS } from '@/data/insights';
import { DISCIPLINE_HUES, DISCIPLINE_TAGLINES } from '@/lib/brand';
import Hero from '@/components/home/Hero';
import IconWave from '@/components/home/IconWave';
import PinnedTrack from '@/components/home/PinnedTrack';
import Manifesto from '@/components/home/Manifesto';
import Journey from '@/components/home/Journey';
import Art from '@/components/ui/Art';
import Split from '@/components/ui/Split';
import CountUp from '@/components/ui/CountUp';
import InsightCard from '@/components/ui/InsightCard';
import InsightsClient from '@/components/layout/InsightsClient';
import { Arrow, ArrowUR, Glyph } from '@/components/ui/Icons';

const PILLARS = [
  { title: 'Strategy first, technology second', body: 'We start with your business problem, not a tool recommendation. Every engagement begins with honest scoping — AI only where it genuinely adds value.' },
  { title: 'AI built into every engagement', body: "AI isn't an add-on we bolt on at the end. It's woven into strategy, design and engineering from week one — so you get transformation, not automation." },
  { title: 'One team from start to scale', body: 'The same people who scoped your strategy build the product, deploy it and support it after launch. No re-briefing. No context lost. No handoffs.' },
];

const STATS = [
  { v: 7, l: 'Service disciplines under one roof' },
  { v: 9, l: 'Stage transformation journey' },
  { v: 100, suffix: '%', l: 'AI-first across every engagement' },
  { v: 24, suffix: 'h', l: 'Average first response time' },
];

export default function Home() {
  const cards = Object.fromEntries(INSIGHTS.map((ins, k) => [ins.slug, <InsightCard key={ins.slug} insight={ins} delay={(k % 3) * 0.08} />]));

  return (
    <>
      <Hero />

      {/* ===== DISCIPLINES — Labs-style tile carousel ===== */}
      <section className="section" style={{ paddingTop: 0 }}>
        <IconWave />
        {/* Scrolling inside this block slides the seven cards; the page moves on once the last card is in view */}
        <PinnedTrack
          label="Vyuhon service disciplines"
          count={SERVICES.length}
          header={
            <div className="wrap">
              <div className="shead hpin-head">
                <div className="shead-l">
                  <div className="eyebrow">What we do</div>
                  <Split className="d-xl" lines={[['One partner.'], [{ text: 'Seven disciplines.', className: 'muted-text' }]]} />
                </div>
                <p className="lead reveal" style={{ maxWidth: '36ch' }}>
                  Everything an intelligent business needs — delivered by one team, without handoff friction.
                </p>
              </div>
            </div>
          }
        >
          {SERVICES.map((s, k) => {
            const h = DISCIPLINE_HUES[s.num];
            return (
              <Link key={s.num} href={`/services#discipline-${s.num}`} className="tile reveal" style={{ ['--d' as string]: `${k * 0.06}s` }}>
                <div className="tile-art"><Art kind={h.art} c1={h.c1} c2={h.c2} bg={h.bg} seed={s.title} /></div>
                <span className="tile-num">{s.num} / 07</span>
                <div className="tile-tags"><span>{s.chips[0]}</span></div>
                <div className="tile-body">
                  <div className="tile-title">{s.title}</div>
                  <p className="tile-desc">{DISCIPLINE_TAGLINES[s.num]}</p>
                  <span className="tile-cta">Explore <Arrow size={15} /></span>
                </div>
              </Link>
            );
          })}
        </PinnedTrack>
      </section>

      {/* ===== MANIFESTO + PILLARS (night) ===== */}
      <section className="section night" style={{ overflow: 'hidden' }}>
        <div className="wrap">
          <div className="eyebrow" style={{ marginBottom: 32, ['--dot' as string]: '#29DCA4' }}>Why Vyuhon</div>
          <Manifesto
            text="We are not a software company. We are not an IT vendor. We are a transformation partner — strategy, design, AI and engineering moving as one formation, from first conversation to long-term scale."
            highlight={['transformation', 'partner', 'formation']}
          />
          <div className="pillars">
            {PILLARS.map((p, k) => (
              <div key={p.title} className="pillar spot reveal" style={{ ['--d' as string]: `${k * 0.1}s` }}>
                <Glyph i={k * 2 + 1} className="pillar-ico" c1={['#9775FF', '#3B75FD', '#29DCA4'][k]} c2={['#29DCA4', '#9775FF', '#FFB02E'][k]} />
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 48 }} className="reveal">
            <Link href="/about" className="btn btn-ghost-night">About Vyuhon <Arrow className="arr" /></Link>
          </div>
        </div>
      </section>

      {/* ===== JOURNEY ===== */}
      <section className="section">
        <div className="wrap">
          <div className="shead">
            <div className="shead-l">
              <div className="eyebrow" style={{ ['--dot' as string]: '#3B75FD' }}>How we work</div>
              <Split className="d-xl" lines={[['The nine-stage'], ['journey']]} />
            </div>
            <p className="lead reveal" style={{ maxWidth: '38ch' }}>
              A sequence, not a menu. Each stage hands cleanly into the next — carried by the same team from first conversation to long-term scale.
            </p>
          </div>
          <div className="reveal"><Journey /></div>
        </div>
      </section>

      {/* ===== STATS ===== */}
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

      {/* ===== AI PLATFORM TEASER ===== */}
      <section className="section-sm">
        <div className="wrap">
          <Link href="/ai-platform" className="place reveal-scale" style={{ display: 'grid' }}>
            <div className="place-art"><Art kind="neural" c1="#29DCA4" c2="#9775FF" bg="#0a0a12" seed="platform-teaser" /></div>
            <div>
              <div className="eyebrow" style={{ ['--dot' as string]: '#29DCA4' }}>AI Platform</div>
              <h2 className="d-lg" style={{ marginTop: 20 }}>From proof-of-concept <span className="spectrum-text">to production.</span></h2>
            </div>
            <div style={{ justifySelf: 'end', maxWidth: 420 }}>
              <p className="lead" style={{ marginBottom: 28 }}>Agents, observability, evaluation and inference serving — the complete stack for taking AI live, with one team accountable for all of it.</p>
              <span className="btn btn-light">See the platform <ArrowUR className="arr" /></span>
            </div>
          </Link>
        </div>
      </section>

      {/* ===== INSIGHTS ===== */}
      <section className="section">
        <div className="wrap">
          <div className="shead">
            <div className="shead-l">
              <div className="eyebrow" style={{ ['--dot' as string]: '#FFB02E' }}>Insights</div>
              <Split className="d-xl" lines={[['Research &'], ['perspectives']]} />
            </div>
            <Link href="/insights" className="btn btn-line reveal">View all insights <Arrow className="arr" /></Link>
          </div>
          <InsightsClient insights={INSIGHTS} cards={cards} limit={3} />
        </div>
      </section>

      {/* ===== STAY CONNECTED ===== */}
      <section className="section soft">
        <div className="wrap connect">
          <div>
            <div className="eyebrow">Start here</div>
            <Split className="d-xl" lines={[['Build the'], ['intelligent'], [{ text: 'enterprise.', className: 'spectrum-text' }]]} />
            <p className="lead reveal" style={{ marginTop: 22, maxWidth: '40ch' }}>Tell us about your business, your challenges, and where you want to be.</p>
          </div>
          <div className="connect-cards">
            <Link href="/contact" className="ccard spot reveal">
              <div><h3>Start a project</h3><p>Share a brief — an honest assessment within 48 hours.</p></div>
              <span className="ccard-go"><Arrow /></span>
            </Link>
            <a href="https://calendar.app.google/Xfnc45qzXofR5Z4Z9" target="_blank" rel="noopener noreferrer" className="ccard spot reveal" style={{ ['--d' as string]: '0.08s' }}>
              <div><h3>Book a discovery call</h3><p>A free 60-minute conversation. No obligation.</p></div>
              <span className="ccard-go"><ArrowUR /></span>
            </a>
            <Link href="/careers" className="ccard spot reveal" style={{ ['--d' as string]: '0.16s' }}>
              <div><h3>Join the team</h3><p>Consultants, engineers, designers and AI practitioners.</p></div>
              <span className="ccard-go"><Arrow /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
