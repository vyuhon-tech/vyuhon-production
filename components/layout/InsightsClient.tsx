'use client';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Insight } from '@/data/insights';

/**
 * Category filter row (Labs-style) over a set of pre-rendered cards.
 * Cards are rendered on the server and passed in keyed by slug so the
 * generative art never ships as client JS.
 */
export default function InsightsClient({
  insights, cards, limit,
}: { insights: Insight[]; cards: Record<string, ReactNode>; limit?: number }) {
  const cats = useMemo(() => ['All', ...Array.from(new Set(insights.map(i => i.cat)))], [insights]);
  const [cat, setCat] = useState('All');
  const [shown, setShown] = useState(limit ?? 9);

  useEffect(() => { setShown(limit ?? 9); }, [cat, limit]);

  const list = insights.filter(i => cat === 'All' || i.cat === cat);
  const visible = list.slice(0, shown);

  return (
    <>
      <div className="filters reveal" role="group" aria-label="Filter insights by category" style={{ marginBottom: 40 }}>
        {cats.map(c => (
          <button key={c} className="filter" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {c}
            {c !== 'All' && <span style={{ opacity: 0.5, marginLeft: 6, fontSize: '0.8em' }}>{insights.filter(i => i.cat === c).length}</span>}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty">Nothing here yet.</div>
      ) : (
        <div className="icards" key={cat}>
          {visible.map(i => (
            <div key={i.slug} className="journey-fade">{cards[i.slug]}</div>
          ))}
        </div>
      )}

      {!limit && list.length > shown && (
        <div style={{ textAlign: 'center', marginTop: 56 }}>
          <button className="btn btn-line" onClick={() => setShown(s => s + 6)}>Load more insights</button>
        </div>
      )}
    </>
  );
}
