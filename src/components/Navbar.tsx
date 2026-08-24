import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

// LINKS now use react-router's <Link>, not plain <a>. "ABOUT", "WORK",
// and "REELS" point to "/#hash" so they work correctly whether you're
// currently on the home page (normal anchor scroll) or on the /contact
// page (navigates back to home, then ScrollToHash.tsx scrolls to the
// section once it renders). "CONTACT" now goes to the real /contact PAGE
// instead of scrolling to the old footer anchor.
const LINKS = [
  { label: 'ABOUT', href: '/#hero' },
  { label: 'WORK', href: '/#work' },
  { label: 'REELS', href: '/#reels' },
  { label: 'EDUCATION', href: '/#education' },
  { label: 'CONTACT', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled || menuOpen ? 'bg-[#0D0710]/80 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 md:px-14 py-5">
          {/* Logo / wordmark — Sheena asked to remove this entirely.
              Keeping the Link itself (still goes home if clicked) but
              invisible with a fixed width, so the nav pill in the middle
              doesn't shift off-center now that the left side has no
              visible content. If you'd rather this space collapse
              completely (nav pill shifts left), just delete this Link. */}
          <Link to="/" className="w-20 md:w-28 opacity-0 pointer-events-none" aria-hidden="true">
            &nbsp;
          </Link>

          {/* Desktop pill nav */}
          <nav className="hidden md:flex items-center gap-1 bg-white/10 backdrop-blur rounded-full px-2 py-2">
            {LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="px-4 py-2 text-sm tracking-wide text-white/90 rounded-full hover:bg-white/10 hover:opacity-100 opacity-90 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <Link
            to="/contact"
            className="hidden md:inline-block border border-white/30 text-white text-sm font-medium px-5 py-2.5 rounded-full hover:bg-white/10 hover:scale-[1.03] transition-all"
          >
            Let's talk
          </Link>

          {/* Mobile hamburger — toggles between Menu and X icon depending
              on open state, since this is now a dropdown, not a separate
              fullscreen overlay with its own close button. */}
          <button
            className="md:hidden p-2 text-white hover:opacity-70 transition-opacity"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* MOBILE DROPDOWN — replaces the old fullscreen overlay. This is a
            compact panel that drops down from directly under the navbar,
            NOT a fullscreen takeover. It doesn't reserve any space when
            closed (max-height: 0, overflow hidden), it only expands when
            open, and collapses the rest of the page's layout doesn't shift
            since this whole block is position: fixed under the header.
            PREMIUM PASS: small gradient dot before each link, subtle
            gradient dividers between items, links stagger in one at a
            time as the panel opens, and the CTA is now the same gradient
            fill used everywhere else on the site (was a plain outline). */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
            menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <nav className="flex flex-col px-6 pb-6 pt-2">
            {LINKS.map((link, i) => (
              <div key={link.label}>
                {i > 0 && (
                  <div
                    className="h-px mx-4"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.12) 20%, rgba(255,255,255,0.12) 80%, transparent)',
                    }}
                  />
                )}
                <Link
                  to={link.href}
                  onClick={closeMenu}
                  className="flex items-center gap-3 px-4 py-3 text-sm tracking-wide text-white/90 rounded-lg hover:bg-white/10 transition-all"
                  style={{
                    transitionDelay: menuOpen ? `${i * 40}ms` : '0ms',
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen ? 'translateX(0)' : 'translateX(-8px)',
                    transitionProperty: 'opacity, transform, background-color',
                    transitionDuration: '300ms',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)' }}
                  />
                  {link.label}
                </Link>
              </div>
            ))}
            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-4 text-center text-white text-sm font-medium px-5 py-3 rounded-full hover:opacity-90 hover:scale-[1.02] transition-all shadow-[0_8px_24px_rgba(168,85,247,0.35)]"
              style={{
                background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)',
                transitionDelay: menuOpen ? `${LINKS.length * 40}ms` : '0ms',
                opacity: menuOpen ? 1 : 0,
              }}
            >
              Let's talk
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
