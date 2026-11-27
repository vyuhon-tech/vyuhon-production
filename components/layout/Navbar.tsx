'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import VyuhonLogo from '@/components/ui/VyuhonLogo';
import { Arrow } from '@/components/ui/Icons';

const NAV_LINKS = [
  { label: 'Services', href: '/services' },
  { label: 'AI Platform', href: '/ai-platform' },
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/insights' },
  { label: 'Careers', href: '/careers' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 400) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`nav ${scrolled ? 'scrolled' : ''} ${hidden && !open ? 'hidden' : ''}`}>
        <div className="nav-bar">
          <Link href="/" aria-label="Vyuhon home" style={{ display: 'flex', alignItems: 'center' }}>
            <VyuhonLogo variant="light" width={112} />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {NAV_LINKS.map(l => (
              <Link key={l.href} href={l.href} className={`nav-link ${pathname.startsWith(l.href) ? 'active' : ''}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="nav-right">
            <Link href="/contact" className="btn btn-ink btn-sm">Start a project <Arrow size={16} className="arr" /></Link>
            <button
              className="nav-burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(o => !o)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="site-menu" className={`menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <nav className="menu-links" aria-label="Mobile">
          {[{ label: 'Home', href: '/' }, ...NAV_LINKS, { label: 'Contact', href: '/contact' }].map((l, i) => (
            <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1} style={{ transitionDelay: open ? `${0.12 + i * 0.05}s` : '0s' }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="menu-foot">
          <a href="mailto:hello@vyuhon.com" tabIndex={open ? 0 : -1}>hello@vyuhon.com</a>
          <span>Bengaluru · Remote-first, globally</span>
          <Link href="/contact" className="btn btn-light" tabIndex={open ? 0 : -1}>Start a project <Arrow size={16} className="arr" /></Link>
        </div>
      </div>
    </>
  );
}
