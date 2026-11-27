/**
 * Illustrative product UIs for the AI Platform showcase rows.
 * Pure HTML/CSS (styles: .m-* in globals.css). They depict how the platform
 * works — no invented performance figures.
 */

const Check = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export function AgentsMock() {
  const steps = [
    { t: 'Classify incoming claim', s: 'Classifier agent', state: 'done' },
    { t: 'Retrieve policy clauses', s: 'RAG · policy index', state: 'done' },
    { t: 'Draft recommendation', s: 'Reasoning agent', state: 'active' },
    { t: 'Human review', s: 'Claims lead', state: 'todo' },
  ];
  return (
    <div className="mock">
      <div className="m-head">
        <span className="m-title">Claims triage <span className="m-muted">· agent run</span></span>
        <span className="m-pill m-live">Running</span>
      </div>
      <ol className="m-steps">
        {steps.map(s => (
          <li key={s.t} className={`m-step ${s.state}`}>
            <span className="m-step-ico">{s.state === 'done' ? <Check /> : null}</span>
            <span className="m-step-t">{s.t}<small>{s.s}</small></span>
            {s.state === 'active' && <span className="m-shimmer" aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <div className="m-prompt"><span>Ask the agents anything…</span><kbd>↵</kbd></div>
    </div>
  );
}

const SPARKS = {
  latency: '0,22 12,20 24,23 36,18 48,19 60,15 72,17 84,14 96,15 108,12 120,13',
  drift: '0,16 12,17 24,15 36,16 48,16 60,15 72,16 84,15 96,16 108,15 120,15',
  cost: '0,8 12,10 24,9 36,12 48,13 60,15 72,16 84,18 96,19 108,21 120,22',
};

export function ObservabilityMock() {
  const tiles = [
    { k: 'p95 latency', v: 'Within SLO', d: SPARKS.latency },
    { k: 'Data drift', v: 'Stable', d: SPARKS.drift },
    { k: 'Inference cost', v: 'Trending down', d: SPARKS.cost },
  ];
  return (
    <div className="mock">
      <div className="m-head">
        <span className="m-title">Model health <span className="m-muted">· last 24h</span></span>
        <span className="m-pill m-ok">All systems normal</span>
      </div>
      <div className="m-tiles">
        {tiles.map(t => (
          <div key={t.k} className="m-tile">
            <small>{t.k}</small>
            <b>{t.v}</b>
            <svg viewBox="0 0 120 28" preserveAspectRatio="none" aria-hidden="true">
              <polyline className="m-spark" points={t.d} />
            </svg>
          </div>
        ))}
      </div>
      <div className="m-chart">
        <div className="m-chart-h"><small>Requests</small><small className="m-muted">by hour</small></div>
        <svg viewBox="0 0 240 60" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="m-area" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="currentColor" stopOpacity="0.28" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path className="m-area" d="M0 46 C20 44 30 38 45 40 S70 30 85 26 110 34 125 28 150 14 170 18 200 22 215 12 240 10 V60 H0Z" fill="url(#m-area)" />
          <path className="m-spark" d="M0 46 C20 44 30 38 45 40 S70 30 85 26 110 34 125 28 150 14 170 18 200 22 215 12 240 10" />
        </svg>
      </div>
      <div className="m-row"><span className="m-dotc" />Alerts route to on-call before thresholds break</div>
    </div>
  );
}

export function DataMock() {
  const stages = ['Sources', 'Ingest', 'Feature store', 'Serving'];
  return (
    <div className="mock">
      <div className="m-head">
        <span className="m-title">Unified data layer</span>
        <span className="m-pill m-ok">Point-in-time correct</span>
      </div>
      <div className="m-flowrow">
        {stages.map((s, i) => (
          <div key={s} className="m-flowcell">
            <div className="m-node"><span>{String(i + 1).padStart(2, '0')}</span>{s}</div>
            {i < stages.length - 1 && <div className="m-flow" aria-hidden="true"><i /><i /><i /></div>}
          </div>
        ))}
      </div>
      <div className="m-chips">
        {['CRM', 'ERP', 'Documents', 'Events', 'Warehouse'].map(c => <span key={c}>{c}</span>)}
      </div>
      <div className="m-table" role="table" aria-label="Feature store">
        {[['customer_risk_score', 'batch + stream'], ['policy_embeddings', 'vector index'], ['claim_history_30d', 'rolling window']].map(([f, k]) => (
          <div key={f} className="m-tr" role="row"><code role="cell">{f}</code><span role="cell">{k}</span><span role="cell" className="m-fresh">Fresh</span></div>
        ))}
      </div>
      <div className="m-row"><span className="m-dotc" />Same features in training and production</div>
    </div>
  );
}

export function EvaluationMock() {
  const rows = [
    { k: 'Factual accuracy', w: 0.86 },
    { k: 'Retrieval quality', w: 0.78 },
    { k: 'Safety & policy', w: 0.93 },
    { k: 'Domain tone', w: 0.7 },
  ];
  return (
    <div className="mock">
      <div className="m-head">
        <span className="m-title">Release candidate <span className="m-muted">· eval suite</span></span>
        <span className="m-pill m-ok">Gate passed</span>
      </div>
      <div className="m-evals">
        {rows.map((r, i) => (
          <div key={r.k} className="m-eval">
            <span>{r.k}</span>
            <div className="m-bar"><i style={{ ['--w' as string]: r.w, ['--i' as string]: i }} /></div>
            <span className="m-pass"><Check /></span>
          </div>
        ))}
      </div>
      <div className="m-runs">
        <div className="m-chart-h"><small>Recent runs</small><small className="m-muted">one flagged for review</small></div>
        <div className="m-run-grid" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => <i key={i} className={i === 17 ? 'warn' : ''} style={{ ['--i' as string]: i }} />)}
        </div>
      </div>
      <div className="m-row"><span className="m-dotc" />Runs automatically before and after every deployment</div>
    </div>
  );
}

export function DeployMock() {
  return (
    <div className="mock">
      <div className="m-head">
        <span className="m-title">Inference service <span className="m-muted">· production</span></span>
        <span className="m-pill m-live">Scaling</span>
      </div>
      <div className="m-replicas" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => <i key={i} style={{ ['--i' as string]: i }} />)}
      </div>
      <div className="m-toggles">
        {['Auto-scaling', 'Model caching', 'Request batching'].map(t => (
          <div key={t} className="m-toggle"><span>{t}</span><b aria-label="on" /></div>
        ))}
      </div>
    </div>
  );
}
