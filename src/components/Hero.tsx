import { ArrowRight } from 'lucide-react';
import HeroPhoto from './HeroPhoto';

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-photo">
        <HeroPhoto />
      </div>

      <div className="hero-text">
        <h1>
          <span className="hero-hi">Hi, I'm Sheena</span>{' '}
          Your business shouldn't need you for everything.
        </h1>
        <p className="hero-tagline">
          I don't just do the work. I find <span className="serif">better ways</span> to get it done.
        </p>
        <p className="lead">
          I run your admin, keep your books in order, automate follow-ups, send your email campaigns
          and build your website. One person, fewer handoffs.
        </p>
        <div className="hero-buttons">
          <a className="button button-main" href="#book">
            Book a Call <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="button button-outline" href="#intro">Watch my intro</a>
        </div>
        <p className="hero-note">30 minutes on Google Meet. We'll map what's slowing you down.</p>
      </div>
    </section>
  );
}
