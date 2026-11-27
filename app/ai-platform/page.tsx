import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/ui/PageHero';
import ParticleArch from '@/components/ui/ParticleArch';
import Split from '@/components/ui/Split';
import BigCTA from '@/components/ui/BigCTA';
import { Arrow } from '@/components/ui/Icons';
import type { ReactNode } from 'react';
import { AgentsMock, DataMock, DeployMock, EvaluationMock, ObservabilityMock } from '@/components/platform/Mocks';

const DESC = 'The complete AI solution — infrastructure, deployment, and everything in between. Built to transform organisations from first proof-of-concept to full-scale operation.';

export const metadata: Metadata = {
  title: 'Enterprise AI Implementation Platform | Vyuhon',
  description: DESC,
  alternates: { canonical: 'https://vyuhon.com/ai-platform' },
  openGraph: { title: 'Enterprise AI Implementation Platform | Vyuhon', description: DESC, url: 'https://vyuhon.com/ai-platform' },
  twitter: { title: 'Enterprise AI Implementation Platform | Vyuhon', description: DESC },
};

const FEATURES: { chip: string; title: string; body: string; tags: string[]; c1: string; c2: string; mock: ReactNode }[] = [
  { chip: 'AI Agents', title: 'Intelligent agent orchestration', body: 'Deploy, manage and monitor AI agents across your business processes. Multi-agent coordination, tool calling, memory management and human-in-the-loop workflows — built for enterprise reliability.', tags: ['LangChain', 'AutoGen', 'RAG', 'Custom Agents'], c1: '#9775FF', c2: '#3B75FD', mock: <AgentsMock /> },
  { chip: 'Observability', title: 'Real-time AI monitoring', body: 'Track model performance, data drift, latency and business KPIs with automated alerting before issues reach production.', tags: ['Drift detection', 'Alerting', 'KPIs'], c1: '#29DCA4', c2: '#3B75FD', mock: <ObservabilityMock /> },
  { chip: 'Data', title: 'Unified data layer', body: 'Consistent data pipelines from ingestion through feature serving. Point-in-time correct retrieval across training and production.', tags: ['Pipelines', 'Feature store'], c1: '#3B75FD', c2: '#9775FF', mock: <DataMock /> },
  { chip: 'Evaluation', title: 'LLM evaluation suite', body: 'Automated benchmarking for RAG pipelines, factual accuracy, safety and domain-specific quality — at scale, before and after deployment.', tags: ['Benchmarks', 'Safety', 'Accuracy'], c1: '#FFB02E', c2: '#FF6A55', mock: <EvaluationMock /> },
  { chip: 'Deployment', title: 'One-click inference serving', body: 'Optimised inference containers with auto-scaling, model caching and request batching — consistent throughput from day one.', tags: ['Auto-scaling', 'Caching', 'Batching'], c1: '#7B5CFF', c2: '#29DCA4', mock: <DeployMock /> },
];

const DELIVERY_STAGES = [
  { n: '01', name: 'Assess & Plan', desc: 'AI readiness, data audit, phased roadmap.' },
  { n: '02', name: 'Architect & Design', desc: 'AI architecture, pipelines, integration layer.' },
  { n: '03', name: 'Build & Integrate', desc: 'Models and workflows, tested against live systems.' },
  { n: '04', name: 'Deploy & Adopt', desc: 'Production rollout, change management, enablement.' },
  { n: '05', name: 'Optimise & Scale', desc: 'Monitoring, model improvement, expansion.' },
];

const CAPABILITIES = [
  'LLM & GenAI Integration', 'AI Agent Deployment', 'Process Automation', 'Enterprise AI Augmentation',
  'AI-Powered Analytics', 'Custom Model Fine-Tuning', 'RAG Pipeline Architecture', 'AI Governance & Compliance',
];
const CAP_COLORS = ['#9775FF', '#3B75FD', '#29DCA4', '#FFB02E'];

export default function AIPlatformPage() {
  return (
    <>
      <PageHero
        dark
        crumb="AI Platform"
        lines={[['From proof-of-concept'], [{ text: 'to full-scale operation.', className: 'spectrum-text' }]]}
        lead="The complete AI solution — infrastructure, deployment and everything in between. Built so your teams focus on outcomes, not plumbing."
      >
        <div className="arch-panel reveal-scale">
          <ParticleArch />
          <div className="arch-panel-foot">
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {['Agents', 'Observability', 'Data', 'Evaluation', 'Deployment'].map(t => <span key={t} className="chip">{t}</span>)}
            </div>
            <span className="chip live" style={{ color: '#fff' }}>Production-ready</span>
          </div>
        </div>
      </PageHero>

      {/* Capabilities — showcase rows: copy left, glowing product card right */}
      <section className="section" style={{ paddingTop: 'clamp(64px, 8vw, 112px)' }}>
        <div className="wrap">
          <div className="shead">
            <div className="shead-l">
              <div className="eyebrow" style={{ ['--dot' as string]: '#29DCA4' }}>Platform capabilities</div>
              <Split className="d-lg" lines={[['Everything an AI initiative'], ['needs to reach production']]} />
            </div>
            <p className="lead reveal" style={{ maxWidth: '34ch' }}>Five building blocks, delivered and run by one team — so pilots become dependable production systems.</p>
          </div>
          {FEATURES.map(f => (
            <div key={f.title} className="show">
              <div className="show-copy reveal">
                <span className="chip">{f.chip}</span>
                <h3 className="d-md">{f.title}</h3>
                <p className="body">{f.body}</p>
                <div className="show-tags">{f.tags.map(t => <span key={t}>{t}</span>)}</div>
              </div>
              <div className="glow-card reveal-scale" style={{ ['--g1' as string]: f.c1, ['--g2' as string]: f.c2 }}>
                {f.mock}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Delivery */}
      <section className="section" id="delivery">
        <div className="wrap">
          <div className="shead">
            <div className="shead-l">
              <div className="eyebrow">Delivery model</div>
              <Split className="d-xl" lines={[['Five stages to'], [{ text: 'production AI.', className: 'muted-text' }]]} />
            </div>
            <p className="lead reveal" style={{ maxWidth: '36ch' }}>A sequence carried by one team — from readiness assessment to continuous optimisation after go-live.</p>
          </div>
          <div className="stages">
            {DELIVERY_STAGES.map((s, k) => (
              <div key={s.n} className="stage reveal" style={{ ['--d' as string]: `${k * 0.1}s` }}>
                <div className="stage-dot">{s.n}</div>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities marquee */}
      <section className="section-sm soft" id="capabilities">
        <div className="wrap" style={{ marginBottom: 40 }}>
          <div className="shead center" style={{ marginBottom: 0 }}>
            <div className="shead-l">
              <div className="eyebrow">Capabilities</div>
              <Split className="d-lg" lines={[['What we build with']]} />
            </div>
          </div>
        </div>
        <div className="marquee" style={{ ['--speed' as string]: '50s' }}>
          <div className="marquee-track">
            {[...CAPABILITIES, ...CAPABILITIES].map((c, k) => (
              <span key={k} className="mq-item" aria-hidden={k >= CAPABILITIES.length} style={{ ['--c' as string]: CAP_COLORS[k % 4] }}><i />{c}</span>
            ))}
          </div>
        </div>
        <div className="marquee rev" style={{ ['--speed' as string]: '60s', marginTop: 12 }} aria-hidden="true">
          <div className="marquee-track">
            {[...CAPABILITIES.slice(4), ...CAPABILITIES.slice(0, 4), ...CAPABILITIES.slice(4), ...CAPABILITIES.slice(0, 4)].map((c, k) => (
              <span key={k} className="mq-item" style={{ ['--c' as string]: CAP_COLORS[(k + 2) % 4] }}><i />{c}</span>
            ))}
          </div>
        </div>
        <div className="reveal" style={{ textAlign: 'center', marginTop: 44 }}>
          <Link href="/insights" className="tlink">Read our AI engineering insights <Arrow size={16} /></Link>
        </div>
      </section>

      <BigCTA
        title="Ready to take AI"
        accent="to production?"
        subtitle="Start with an honest readiness assessment — we'll tell you what's possible and what's premature."
        primaryLabel="Start a project"
        primaryHref="/contact"
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />
    </>
  );
}
