import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import iphoneFrame from '../assets/images/iphone-frame.png';

// UPDATED PLAYBACK BEHAVIOR (per Sheena):
// - Videos now have SOUND (no longer muted).
// - Only ONE video plays at a time, across the whole grid. When the user
//   plays a different reel, whichever one was already playing pauses
//   automatically — enforced via a single "activeId" state lifted up into
//   the parent <Reels> component and shared by every card.
// - The first reel that scrolls into view auto-starts (attempts to, browsers
//   may block unmuted autoplay without a user gesture — see note below).
//   It does NOT auto-start a different one if something is already playing.
// - Users can pause/play by clicking/tapping the video itself. A small
//   play/pause icon shows in the corner so it's clear what will happen.
//
// BROWSER AUTOPLAY NOTE: browsers generally block autoplay-with-sound
// unless the user has already interacted with the page. The auto-start
// attempt below will silently fail on some browsers until the visitor
// clicks something first (any click on the page counts, not necessarily
// the video). This is normal browser behavior, not a bug — the manual
// play button always works regardless.
//
// VIDEOS ARE HOSTED EXTERNALLY (catbox links). Paste each real catbox
// video URL into the `url` field below — replace the
// PASTE_CATBOX_LINK_X_HERE placeholders.
//
// FRAME: uses the real iPhone mockup image Sheena provided
// (src/assets/images/iphone-frame.png) as a visual overlay on top of the
// video. The video sits underneath, positioned with the exact inset
// percentages measured from that image (left 7.15%, right 6.57%,
// top 2.82%, bottom 3.41%). The wrapper also has overflow-hidden + a
// rounded clip matching the phone's silhouette so video content can never
// visually spill outside the frame.


const REELS = [
  { url: 'https://res.cloudinary.com/tzzlzwbj/video/upload/v1786785553/Product_Sample_1.mp4', caption: 'Product promo' },
  { url: 'https://res.cloudinary.com/k7rpe9v8/video/upload/v1786950229/SALINAS_1.mp4', caption: 'Social ad' },
  { url: 'https://res.cloudinary.com/k7rpe9v8/video/upload/v1786950322/Reel_compressed.mp4', caption: 'Brand story' },
  { url: 'https://res.cloudinary.com/k7rpe9v8/video/upload/v1786951049/Product_Sample_3_compressed.mp4', caption: 'Reel 4' },
  { url: 'https://res.cloudinary.com/k7rpe9v8/video/upload/v1786951124/Product_Sample_2_compressed.mp4', caption: 'Reel 5' },
  { url: 'https://res.cloudinary.com/k7rpe9v8/video/upload/v1786951316/Product_Sample_4_compressed.mp4', caption: 'Reel 6' },
  { url: 'https://res.cloudinary.com/gxwjzlvp/video/upload/v1797997358/AI_AVATAR_REELS1.mov', caption: 'AI avatar 1' },
  { url: 'https://res.cloudinary.com/gxwjzlvp/video/upload/v1797997262/AI_AVATAR_REELS.mov', caption: 'AI avatar 2' },
  { url: 'https://res.cloudinary.com/gxwjzlvp/video/upload/v1798012388/pax-silica-draft-v1-compressed.mp4', caption: 'Pax Silica' },
  { url: 'https://res.cloudinary.com/gxwjzlvp/video/upload/v1798012778/Aetas_Price-of-Progress_v3-compressed.mp4', caption: 'Aetas: Price of Progress' },
  { url: 'https://res.cloudinary.com/gxwjzlvp/video/upload/v1798012865/The_One_Who_Needs_Saving-compressed.mp4', caption: 'The One Who Needs Saving' },
];


// Exact inset percentages for where this specific frame image's screen
// cutout is transparent — measured directly from the PNG's alpha channel.
const SCREEN_INSET = {
  top: '2.82%',
  bottom: '3.41%',
  left: '7.15%',
  right: '6.57%',
};

function ReelCard({
  id,
  url,
  caption,
  activeId,
  setActiveId,
}: {
  id: number;
  url: string;
  caption: string;
  activeId: number | null;
  setActiveId: Dispatch<SetStateAction<number | null>>;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isActive = activeId === id;

  // Play/pause the actual <video> element whenever this card's "active"
  // status changes — this is what enforces "only one plays at a time":
  // when a DIFFERENT card becomes active, this card's isActive flips to
  // false and its video pauses automatically.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isActive) {
      video.play().catch(() => {
        // Browser blocked autoplay (needs a user gesture first) — the
        // manual play button still works regardless, so fail silently.
      });
    } else {
      video.pause();
    }
  }, [isActive]);

  // Auto-start the FIRST reel that scrolls into view, but only if nothing
  // else is currently playing — doesn't steal playback from a reel the
  // user already started elsewhere.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActiveId((current) => (current === null ? id : current));
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(video);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleToggle = () => {
    setActiveId(isActive ? null : id);
  };

  return (
    <div className="flex flex-col items-center">
      <div
        onClick={handleToggle}
        className="relative w-[130px] sm:w-[170px] md:w-[190px] lg:w-[210px] aspect-[685/1348] overflow-hidden rounded-[14%] cursor-pointer"
      >
        {/* Video sits BEHIND the frame image, positioned exactly inside
            the frame's transparent screen cutout */}
        <video
          ref={videoRef}
          src={url}
          loop
          playsInline
          className="absolute w-full h-full object-cover rounded-[8%]"
          style={{
            top: SCREEN_INSET.top,
            bottom: SCREEN_INSET.bottom,
            left: SCREEN_INSET.left,
            right: SCREEN_INSET.right,
            width: `calc(100% - ${SCREEN_INSET.left} - ${SCREEN_INSET.right})`,
            height: `calc(100% - ${SCREEN_INSET.top} - ${SCREEN_INSET.bottom})`,
          }}
        />
        {/* Frame overlay — sits on top, transparent screen area lets the
            video underneath show through */}
        <img
          src={iphoneFrame}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
        />
        {/* Play/pause indicator — always visible in the corner so it's
            clear the video is tappable and what state it's in */}
        <div className="absolute bottom-[8%] right-[10%] w-7 h-7 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center pointer-events-none">
          {isActive ? (
            <Pause size={13} className="text-white" fill="white" />
          ) : (
            <Play size={13} className="text-white" fill="white" />
          )}
        </div>
      </div>
      <div className="mt-4 text-sm text-white/60">{caption}</div>
    </div>
  );
}

export default function Reels() {
  // Lifted up here so every ReelCard shares the same "which one is
  // playing" state — this is what makes them mutually exclusive.
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section id="reels" className="relative min-h-screen w-full px-6 md:px-14 py-24 md:py-32">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wide px-4 py-2 rounded-full mb-6">
          AI Content
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          AI-generated video work
        </h2>
      </motion.div>

      <div className="relative z-10 grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-8 gap-y-10 md:gap-x-12 md:gap-y-20 max-w-[1300px] mx-auto justify-items-center">
        {REELS.map((reel, i) => (
          <motion.div
            key={reel.caption}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
          >
            <ReelCard
              id={i}
              url={reel.url}
              caption={reel.caption}
              activeId={activeId}
              setActiveId={setActiveId}
            />
          </motion.div>
        ))}
      </div>

      {/* PARTITION GLOW — purple (left) + orange (right) corner glow at
          the BOTTOM of this section, marking the transition into Services
          below it. Same technique as the one at the top of Portfolio,
          just flipped to the bottom edge here. */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[300px] md:h-[400px] pointer-events-none overflow-hidden"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 0% 100%, rgba(168,85,247,0.35), transparent 70%), radial-gradient(ellipse 60% 100% at 100% 100%, rgba(249,115,22,0.30), transparent 70%)',
        }}
      />
    </section>
  );
}
