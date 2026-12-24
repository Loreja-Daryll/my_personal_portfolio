import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/content';
import { useActiveSection } from '../hooks/useActiveSection';

const HREFS = NAV_LINKS.map((link) => link.href);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(HREFS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={scrolled || open ? 'header is-solid' : 'header'}>
      <a className="wordmark" href="#top" onClick={() => setOpen(false)}>Sheena Laguerta</a>
      <nav className="nav-pill" aria-label="Main">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} aria-current={active === link.href ? 'true' : undefined}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="nav-book" href="#book">Book a Call</a>

      <button
        type="button"
        className="burger"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="phone-menu"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      {open && (
        <nav
          id="phone-menu"
          className="phone-menu"
          aria-label="Phone menu"
          onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        >
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>
          ))}
          <a className="button button-main" href="#book" onClick={() => setOpen(false)}>Book a Call</a>
        </nav>
      )}
    </header>
  );
}
