import Link from 'next/link';
import Image from 'next/image';
import Art from '@/components/ui/Art';
import type { Insight } from '@/data/insights';
import { CATEGORY_HUES, FALLBACK_HUE } from '@/lib/brand';

export function hueFor(cat: string) {
  return CATEGORY_HUES[cat] ?? FALLBACK_HUE;
}

export function InsightArt({ insight }: { insight: Insight }) {
  const h = hueFor(insight.cat);
  return <Art kind={h.art} c1={h.c1} c2={h.c2} bg={h.bg} seed={insight.slug} />;
}

/** Article photo when available (self-hosted Unsplash), otherwise the generative brand art. */
export function InsightVisual({ insight, sizes, priority = false }: { insight: Insight; sizes: string; priority?: boolean }) {
  if (!insight.image) return <InsightArt insight={insight} />;
  return <Image src={insight.image.src} alt={insight.image.alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />;
}

/** "Updated Nov 2026" for revised pieces, otherwise the publication month. */
export function insightDateLabel(insight: Insight) {
  return insight.updated ? `Updated ${insight.updated}` : insight.date;
}

export default function InsightCard({ insight, featured = false, delay = 0 }: { insight: Insight; featured?: boolean; delay?: number }) {
  const h = hueFor(insight.cat);
  const excerpt = !featured && insight.excerpt.length > 140 ? insight.excerpt.slice(0, 138).trimEnd() + '…' : insight.excerpt;

  if (featured) {
    return (
      <Link href={`/insights/${insight.slug}`} className="icard ifeature reveal" aria-label={`Read: ${insight.title}`}>
        <div className="icard-art">
          <span className="icard-cat" style={{ ['--c' as string]: h.c1 }}><i />Featured · {insight.cat}</span>
          <InsightVisual insight={insight} sizes="(max-width: 960px) 100vw, 56vw" priority />
        </div>
        <div>
          <div className="icard-meta"><span>{insightDateLabel(insight)}</span><span>·</span><span>{insight.rt} read</span></div>
          <h2 className="icard-title">{insight.title}</h2>
          <p className="lead" style={{ fontSize: '1.05rem' }}>{excerpt}</p>
          <span className="btn btn-ink" style={{ marginTop: 28 }}>Read the essay</span>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/insights/${insight.slug}`} className="icard reveal" style={{ ['--d' as string]: `${delay}s` }} aria-label={`Read: ${insight.title}`}>
      <div className="icard-art">
        <span className="icard-cat" style={{ ['--c' as string]: h.c1 }}><i />{insight.cat}</span>
        <InsightVisual insight={insight} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw" />
      </div>
      <div className="icard-meta"><span>{insightDateLabel(insight)}</span><span>·</span><span>{insight.rt} read</span></div>
      <h3 className="icard-title">{insight.title}</h3>
      <p className="icard-ex">{excerpt}</p>
    </Link>
  );
}
