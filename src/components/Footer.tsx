import { NAV_LINKS } from '../data/content';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p>Virtual assistant for operations, automation and email.</p>
        <nav aria-label="Footer">
          {NAV_LINKS.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          <a href="#book">Book a Call</a>
        </nav>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Sheena Laguerta</p>
    </footer>
  );
}
