import { createContext, use, useEffect, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { Video } from '../data/content';

type Player = { playing: Video | null; play: (video: Video) => void };
const PlayerContext = createContext<Player>({ playing: null, play: () => {} });

// eslint-disable-next-line react/only-export-components
export const usePlayer = () => use(PlayerContext);

// Google Drive's embedded player draws videos cut off on phones,
// so on a phone a Drive video opens in Google Drive. Laptops always play it on the page. Videos with `src` always play on the page.
// eslint-disable-next-line react/only-export-components
export function openedInDrive(video: Video) {
  const phone = window.matchMedia('(pointer: coarse) and (max-width: 950px)').matches;
  if ('src' in video || !phone) return false;
  window.open(`https://drive.google.com/file/d/${video.driveId}/view`, '_blank', 'noopener');
  return true;
}

/** The video itself, with nothing around it. Fills the box it is placed in. */
export function VideoFrame({ video }: { video: Video }) {
  if ('src' in video) {
    return (
      <video
        className="video-file"
        src={video.src}
        controls
        autoPlay
        playsInline
        disablePictureInPicture
        controlsList="nodownload noplaybackrate"
      />
    );
  }
  return (
    <div className="video-drive">
      <iframe
        src={`https://drive.google.com/file/d/${video.driveId}/preview`}
        title={video.title}
        allow="autoplay; fullscreen"
        allowFullScreen
      />
    </div>
  );
}

/** One full-screen player for the page. A video loads only after someone clicks it. */
export function VideoPlayerProvider({ children }: { children: ReactNode }) {
  const [playing, setPlaying] = useState<Video | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (playing) dialog.current?.showModal();
  }, [playing]);

  const play = (video: Video) => {
    if (!openedInDrive(video)) setPlaying(video);
  };
  const close = () => dialog.current?.close();

  return (
    <PlayerContext value={{ playing, play }}>
      {children}
      {/* Closing removes the video, which also stops the sound. */}
      <dialog
        ref={dialog}
        className="player"
        aria-label={playing?.title}
        onClose={() => setPlaying(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {playing && (
          <>
            <VideoFrame video={playing} />
            <button type="button" className="player-close" aria-label="Close video" onClick={close}>
              <X size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </dialog>
    </PlayerContext>
  );
}
