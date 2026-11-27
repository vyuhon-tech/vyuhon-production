import Link from 'next/link';
import type { Metadata } from 'next';
import Art from '@/components/ui/Art';
import { Arrow } from '@/components/ui/Icons';

export const metadata: Metadata = {
  title: 'Page Not Found | Vyuhon',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="nf">
      <div style={{ position: 'absolute', inset: 0, opacity: 0.9 }} aria-hidden="true">
        <Art kind="field" c1="#9775FF" c2="#29DCA4" bg="#f5f4fa" tone="light" seed="404" />
      </div>
      <div className="wrap" style={{ position: 'relative' }}>
        <div className="eyebrow">Error 404 · Out of formation</div>
        <div className="nf-code spectrum-text" style={{ margin: '20px 0 24px' }}>404</div>
        <h1 className="d-lg" style={{ maxWidth: '16ch' }}>This page drifted out of formation.</h1>
        <p className="lead" style={{ margin: '18px 0 36px', maxWidth: '40ch' }}>The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="btn-row">
          <Link href="/" className="btn btn-ink">Return home <Arrow className="arr" /></Link>
          <Link href="/contact" className="btn btn-line">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
