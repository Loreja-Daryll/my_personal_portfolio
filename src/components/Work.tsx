import { useState } from 'react';
import { EMAILS, FEATURED_VIDEO_COUNT, VIDEOS } from '../data/content';
import { reveal } from '../hooks/reveal';
import PlayIcon from './PlayIcon';
import SiteCarousel from './SiteCarousel';
import { usePlayer } from './VideoPlayer';

const TABS = ['Websites', 'Email and automation', 'Videos'] as const;

function EmailGrid() {
  return (
    <div className="email-grid">
      {EMAILS.map((email) => (
        <article key={email.name} ref={reveal} className="email surface spot">
          <div className="email-image">
            <img src={email.image} alt={email.name} style={{ objectPosition: email.position }} />
          </div>
          <div className="email-text">
            <h3>{email.name}</h3>
            <p>{email.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}

function VideoGrid() {
  const { play } = usePlayer();
  const [showAll, setShowAll] = useState(false);
  const videos = showAll ? VIDEOS : VIDEOS.slice(0, FEATURED_VIDEO_COUNT);
  const hidden = VIDEOS.length - videos.length;

  return (
    <>
      <div className="video-grid">
        {videos.map((video) => (
          <button
            key={video.title}
            ref={reveal}
            type="button"
            className="video-card"
            aria-label={`Play ${video.title}. ${video.text}`}
            onClick={() => play(video)}
          >
            <img src={video.image} alt="" />
            <span className="video-info">
              <span>
                <strong>{video.title}</strong>
                <span className="video-label">{video.text}</span>
              </span>
              <PlayIcon size={44} />
            </span>
          </button>
        ))}
      </div>
      {hidden > 0 && (
        <button type="button" className="button button-outline more-button" onClick={() => setShowAll(true)}>
          Show {hidden} more videos
        </button>
      )}
    </>
  );
}

export default function Work() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Websites');

  return (
    <section id="work" className="section work">
      <div className="work-head">
        <h2>Selected <span className="serif">work</span></h2>
        <div className="tabs" role="group" aria-label="Type of work">
          {TABS.map((name) => (
            <button key={name} type="button" aria-pressed={tab === name} onClick={() => setTab(name)}>
              {name === 'Email and automation' ? <>Email<span className="tab-more"> and automation</span></> : name}
            </button>
          ))}
        </div>
      </div>
      {tab === 'Websites' && <SiteCarousel />}
      {tab === 'Email and automation' && <EmailGrid />}
      {tab === 'Videos' && <VideoGrid />}
    </section>
  );
}
