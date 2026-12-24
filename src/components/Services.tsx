import type { CSSProperties } from 'react';
import { Check } from 'lucide-react';
import { SERVICES } from '../data/content';
import { reveal } from '../hooks/reveal';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="section-head">
        <h2>What I can take <span className="serif">off your plate</span></h2>
        <p className="lead">
          I turn scattered operations into clean systems, using AI to move faster without cutting corners.
        </p>
      </div>
      <div className="services">
        {SERVICES.map((service) => (
          <article
            key={service.title}
            ref={reveal}
            className="service surface spot"
            style={{ '--tint': service.color } as CSSProperties}
          >
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <ul>
              {service.items.map((item) => (
                <li key={item}><Check size={17} aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
