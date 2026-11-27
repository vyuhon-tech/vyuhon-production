import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INSIGHTS, getAllSlugs, getInsightBySlug } from '@/data/insights';
import { INSIGHT_BODIES } from '@/data/insightBodies';
import JsonLd from '@/components/seo/JsonLd';
import InsightCard, { InsightVisual, hueFor } from '@/components/ui/InsightCard';
import ReadProgress from '@/components/ui/ReadProgress';
import { Arrow, ArrowL, Sparkle } from '@/components/ui/Icons';

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllSlugs();
}

function isoDate(d?: string) {
  if (!d) return undefined;
  const t = new Date(d);
  return isNaN(t.getTime()) ? undefined : t.toISOString();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) return { title: 'Insight Not Found | Vyuhon' };
  const images = insight.image ? [{ url: insight.image.src, alt: insight.image.alt }] : undefined;
  return {
    title: `${insight.title} | Vyuhon`,
    description: insight.excerpt,
    alternates: { canonical: `https://vyuhon.com/insights/${slug}` },
    openGraph: {
      title: `${insight.title} | Vyuhon`, description: insight.excerpt, url: `https://vyuhon.com/insights/${slug}`,
      type: 'article', publishedTime: isoDate(insight.date), modifiedTime: isoDate(insight.updated), section: insight.cat, authors: [insight.author], images,
    },
    twitter: { title: `${insight.title} | Vyuhon`, description: insight.excerpt, images: images?.map(i => i.url) },
  };
}

export default async function InsightDetailPage({ params }: Props) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);
  if (!insight) notFound();

  const body = INSIGHT_BODIES[slug] || '<p>Article content coming soon.</p>';
  const sameCat = INSIGHTS.filter(i => i.slug !== slug && i.cat === insight.cat);
  const related = [...sameCat, ...INSIGHTS.filter(i => i.slug !== slug && i.cat !== insight.cat)].slice(0, 3);
  const h = hueFor(insight.cat);

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vyuhon.com/' },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://vyuhon.com/insights' },
            { '@type': 'ListItem', position: 3, name: insight.title, item: `https://vyuhon.com/insights/${slug}` },
          ] },
          {
            '@type': 'Article', '@id': `https://vyuhon.com/insights/${slug}/#article`, url: `https://vyuhon.com/insights/${slug}`,
            headline: insight.title, description: insight.excerpt,
            datePublished: isoDate(insight.date), dateModified: isoDate(insight.updated ?? insight.date),
            articleSection: insight.cat,
            image: insight.image ? `https://vyuhon.com${insight.image.src}` : undefined,
            author: { '@type': 'Organization', name: insight.author, '@id': 'https://vyuhon.com/#organization' },
            publisher: { '@id': 'https://vyuhon.com/#organization' },
            citation: insight.sources.map(s => s.url),
          },
        ],
      }} />
      <ReadProgress />

      <section className="ahero">
        <div className="wrap">
          <div className="wrap-narrow" style={{ padding: 0, maxWidth: 980 }}>
            <Link href="/insights" className="tlink reveal"><ArrowL size={16} /> All insights</Link>
            <h1 className="d-xl reveal" style={{ ['--d' as string]: '0.05s' }}>{insight.title}</h1>
            <div className="ameta reveal" style={{ ['--d' as string]: '0.1s' }}>
              <span className="chip"><span style={{ width: 7, height: 7, borderRadius: '50%', background: h.c1 }} />{insight.cat}</span>
              <span className="chip">{insight.author}</span>
              <span className="chip">{insight.date}</span>
              {insight.updated && <span className="chip">Updated {insight.updated}</span>}
              <span className="chip">{insight.rt} read</span>
            </div>
          </div>
          {/* Photo credit is kept as an internal record in data/insights.ts (Unsplash License needs no attribution). */}
          <div className="acover reveal-scale"><InsightVisual insight={insight} sizes="(max-width: 1360px) 100vw, 1264px" priority /></div>
        </div>
      </section>

      <section className="section-sm">
        <div className="wrap">
          <aside className="glance" aria-labelledby="glance-h">
            <h2 id="glance-h"><Sparkle size={16} /> At a glance</h2>
            <ul>{insight.takeaways.map(t => <li key={t}>{t}</li>)}</ul>
          </aside>

          <article className="article" dangerouslySetInnerHTML={{ __html: body }} />

          {insight.sources.length > 0 && (
            <section className="sources" aria-labelledby="sources-h">
              <h2 id="sources-h">Sources</h2>
              <ol>
                {insight.sources.map(s => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
                    <span> — {s.publisher}, {s.year}</span>
                  </li>
                ))}
              </ol>
              <p className="sources-note">Vyuhon Insights cites published research and primary sources. Figures are reported as stated by their authors; read the originals before relying on exact numbers.</p>
            </section>
          )}

          <div className="article-foot">
            <Link href="/insights" className="btn btn-line btn-sm"><ArrowL size={16} /> Back to insights</Link>
            <Link href="/contact" className="btn btn-ink btn-sm">Talk to Vyuhon <Arrow size={16} className="arr" /></Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section soft">
          <div className="wrap">
            <div className="shead">
              <div className="shead-l">
                <div className="eyebrow">Keep reading</div>
                <h2 className="d-lg">Related insights</h2>
              </div>
            </div>
            <div className="icards">
              {related.map((r, k) => <InsightCard key={r.slug} insight={r} delay={k * 0.08} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
