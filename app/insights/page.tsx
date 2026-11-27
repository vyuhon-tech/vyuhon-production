import type { Metadata } from 'next';
import { INSIGHTS } from '@/data/insights';
import InsightsClient from '@/components/layout/InsightsClient';
import InsightCard from '@/components/ui/InsightCard';
import PageHero from '@/components/ui/PageHero';
import JsonLd from '@/components/seo/JsonLd';
import BigCTA from '@/components/ui/BigCTA';

const DESC = 'Research and perspectives on enterprise AI, product strategy, experience design, and engineering — from the Vyuhon team.';

export const metadata: Metadata = {
  title: 'AI & Digital Transformation Insights | Vyuhon',
  description: DESC,
  alternates: { canonical: 'https://vyuhon.com/insights' },
  openGraph: { title: 'AI & Digital Transformation Insights | Vyuhon', description: DESC, url: 'https://vyuhon.com/insights' },
  twitter: { title: 'AI & Digital Transformation Insights | Vyuhon', description: DESC },
};

export default function InsightsPage() {
  const featured = INSIGHTS.find(i => i.featured) ?? INSIGHTS[0];
  const rest = INSIGHTS.filter(i => i.slug !== featured.slug);
  const cards = Object.fromEntries(rest.map((ins, k) => [ins.slug, <InsightCard key={ins.slug} insight={ins} delay={(k % 3) * 0.08} />]));

  return (
    <>
      <JsonLd data={{
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://vyuhon.com/' },
            { '@type': 'ListItem', position: 2, name: 'Insights', item: 'https://vyuhon.com/insights' },
          ] },
          { '@type': 'Blog', '@id': 'https://vyuhon.com/insights/#blog', url: 'https://vyuhon.com/insights', name: 'Vyuhon Insights', publisher: { '@id': 'https://vyuhon.com/#organization' } },
        ],
      }} />

      <PageHero
        crumb="Insights"
        lines={[['Research &'], [{ text: 'perspectives.', className: 'spectrum-text' }]]}
        lead="What we're learning from enterprise AI engagements — strategy, product, design and engineering, written by the people doing the work."
      />

      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <InsightCard insight={featured} featured />
          <InsightsClient insights={rest} cards={cards} />
        </div>
      </section>

      <BigCTA
        title="Have a problem worth"
        accent="writing about?"
        subtitle="Most of these essays started as a client conversation. Let's have yours."
        primaryLabel="Talk to Vyuhon"
        primaryHref="/contact"
      />
    </>
  );
}
