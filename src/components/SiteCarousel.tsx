import { useRef, useState, type CSSProperties } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from 'lucide-react';
import { SITES } from '../data/content';

const COUNT = SITES.length;
const OPACITY = [1, 0.6, 0.22, 0];

/** Steps from the front card, going the short way round: -3 to 2 for six sites. */
function place(index: number, current: number): CSSProperties {
  const offset = ((index - current + COUNT + COUNT / 2) % COUNT) - COUNT / 2;
  const distance = Math.abs(offset);
  return {
    transform: `translateX(${offset * 58}%) translateZ(${distance * -190}px) rotateY(${offset * -34}deg)`,
    opacity: OPACITY[distance] ?? 0,
    zIndex: 10 - distance,
    visibility: distance > 2 ? 'hidden' : 'visible',
  };
}

export default function SiteCarousel() {
  const [current, setCurrent] = useState(0);
  const touchStart = useRef(0);
  const step = (by: number) => setCurrent((now) => (now + by + COUNT) % COUNT);
  const site = SITES[current];

  return (
    <div role="group" aria-label="Website projects" className="carousel">
      <div
        className="carousel-stage"
        onTouchStart={(e) => { touchStart.current = e.changedTouches[0].clientX; }}
        onTouchEnd={(e) => {
          const moved = e.changedTouches[0].clientX - touchStart.current;
          if (Math.abs(moved) > 45) step(moved < 0 ? 1 : -1);
        }}
      >
        {SITES.map((item, i) => (
          <button
            key={item.name}
            type="button"
            className="site-card"
            aria-label={`Show ${item.name}`}
            aria-current={i === current}
            style={place(i, current)}
            onClick={() => setCurrent(i)}
          >
            <span className="window-bar" aria-hidden="true">
              <i /><i /><i />
              <span><Lock size={11} />{item.url ? new URL(item.url).host : 'Preview'}</span>
            </span>
            <img src={item.image} alt="" width={1320} height={742} loading="lazy" />
          </button>
        ))}
      </div>
      <div className="carousel-bar surface">
        <button type="button" aria-label="Previous website" onClick={() => step(-1)}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <div className="carousel-caption" aria-live="polite">
          <h3>{site.name}</h3>
          <p>{site.text}</p>
        </div>
        {site.url ? (
          <a className="button" href={site.url} target="_blank" rel="noopener noreferrer">
            Visit website <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ) : (
          <span className="carousel-note">Preview only</span>
        )}
        <button type="button" aria-label="Next website" onClick={() => step(1)}>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="carousel-dots" aria-hidden="true">
        {SITES.map((item, i) => <i key={item.name} className={i === current ? 'is-on' : ''} />)}
      </div>
    </div>
  );
}
