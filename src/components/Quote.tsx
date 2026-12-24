import { QUOTE_APPROVED } from '../data/content';
import { reveal } from '../hooks/reveal';

export default function Quote() {
  return (
    <section id="testimonials" className="quote-section">
      <figure ref={reveal}>
        <blockquote>
          “I appreciate our time together. … Thank you for your time you spent supporting me and my
          emails and my crazy disorganization.”
        </blockquote>
        <figcaption>
          <strong>Matthew Daley</strong>
          <span>Salinas Valley Dental Care</span>
          {!QUOTE_APPROVED && <span className="draft"></span>}
        </figcaption>
      </figure>
    </section>
  );
}
