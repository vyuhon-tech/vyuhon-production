import Link from 'next/link';
import { SERVICES } from '@/data/services';
import { Arrow, Instagram, LinkedIn, XLogo } from '@/components/ui/Icons';

const COLS = [
  { h: 'Services', links: SERVICES.map(s => [s.title, `/services#discipline-${s.num}`]) },
  { h: 'Platform', links: [['AI Platform', '/ai-platform'], ['Delivery model', '/ai-platform#delivery'], ['Capabilities', '/ai-platform#capabilities']] },
  { h: 'Company', links: [['About', '/about'], ['Insights', '/insights'], ['Careers', '/careers'], ['Contact', '/contact']] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-pitch">
            <h2 className="d-md">From strategy to scale. <span className="muted-text">One trusted partner.</span></h2>
            <Link href="/contact" className="btn btn-light">Start a project <Arrow className="arr" /></Link>
          </div>
          {COLS.map(c => (
            <div key={c.h}>
              <h5>{c.h}</h5>
              <div className="footer-col">
                {c.links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}
              </div>
            </div>
          ))}
        </div>

        <svg className="footer-mark" viewBox="0 0 1000 240" aria-hidden="true">
          <defs>
            <linearGradient id="fm-g" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#9775FF" />
              <stop offset="0.4" stopColor="#3B75FD" />
              <stop offset="0.75" stopColor="#29DCA4" />
              <stop offset="1" stopColor="#FFB02E" />
            </linearGradient>
          </defs>
          <text x="0" y="200" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#fm-g)">vyuhon</text>
        </svg>

        <div className="footer-base">
          <span>© {new Date().getFullYear()} Vyuhon · MSME Registered · Bengaluru, India</span>
          <nav aria-label="Footer">
            <a href="mailto:hello@vyuhon.com">hello@vyuhon.com</a>
          </nav>
          <div className="socials">
            <a href="https://www.linkedin.com/company/vyuhon/" target="_blank" rel="noopener noreferrer" aria-label="Vyuhon on LinkedIn"><LinkedIn /></a>
            <a href="https://www.instagram.com/vyuhon/" target="_blank" rel="noopener noreferrer" aria-label="Vyuhon on Instagram"><Instagram /></a>
            <a href="https://x.com/vyuhon" target="_blank" rel="noopener noreferrer" aria-label="Vyuhon on X"><XLogo /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
