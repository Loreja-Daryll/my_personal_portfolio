import { useState } from 'react';
import { Play } from 'lucide-react';
import cover from '../assets/images/intro-cover.webp';
import phone from '../assets/images/iphone-frame.webp';
import { INTRO_VIDEO } from '../data/content';
import { reveal } from '../hooks/reveal';
import PlayIcon from './PlayIcon';
import { openedInDrive, usePlayer, VideoFrame } from './VideoPlayer';

export default function VideoIntro() {
  const [started, setStarted] = useState(false);
  const { playing } = usePlayer();
  // The intro stops when another video opens, so two never play at once.
  if (started && playing) setStarted(false);

  const start = () => {
    if (!openedInDrive(INTRO_VIDEO)) setStarted(true);
  };

  return (
    <section id="intro" className="intro">
      <div ref={reveal} className="intro-stage">
        <div className="phone">
          <div className="phone-screen">
            {started ? (
              <VideoFrame video={INTRO_VIDEO} />
            ) : (
              <button
                type="button"
                aria-label="Watch Sheena's video intro, 1 minute 33 seconds"
                onClick={start}
              >
                <img src={cover} alt="" width={555} height={989} loading="lazy" />
                <PlayIcon size={60} />
              </button>
            )}
          </div>
          <img className="phone-frame" src={phone} alt="" width={685} height={1348} loading="lazy" />
        </div>
      </div>
      <div className="intro-text">
        <h2 className="h2-large">
          I'm the virtual assistant <span className="serif">who leads the AI</span>
        </h2>
        <p className="lead">
          This intro uses an AI version of me, but the story is mine. It's also a sample of my work:
          you're seeing the kind of video I can make for you.
        </p>
        <button type="button" className="button button-outline" onClick={start}>
          <Play size={16} fill="currentColor" strokeWidth={0} aria-hidden="true" /> Watch the intro (1:33)
        </button>
      </div>
    </section>
  );
}
