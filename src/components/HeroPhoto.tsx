import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import heroNatural from '../assets/images/red_front.png';
import heroFuturistic from '../assets/images/red_back.png';

// HOVER-SWAP CROSSFADE — this is the ORIGINAL interaction Sheena and Claude
// built together before the "x-ray cursor circle" version. Reverted back
// to this per Sheena's request — she preferred the whole photo crossfading
// on hover over the small circular reveal that follows the cursor.
//
// Desktop (real hover): hovering anywhere over the photo crossfades from
// the natural photo to the futuristic silver/chrome photo; moving away
// crossfades back.
// Mobile/touch (no hover): auto-loops forever — holds natural ~4s,
// crossfades to futuristic over 800ms, holds ~4s, crossfades back.
//
// All the LATER styling fixes (edge fade mask, bottom fade into the next
// section, face-centered crop position) are kept exactly as they were,
// this only changes the interaction model back to a full crossfade.
//
// Don't change HOLD_DURATION / CROSSFADE_DURATION without checking with
// Sheena first.

const HOLD_DURATION = 4000;
const CROSSFADE_DURATION = 800;

export default function HeroPhoto() {
  const [isFuturistic, setIsFuturistic] = useState(false);
  const [supportsHover, setSupportsHover] = useState(true);
  const loopTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setSupportsHover(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setSupportsHover(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (supportsHover) {
      if (loopTimerRef.current) window.clearTimeout(loopTimerRef.current);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return; // don't auto-loop for users who asked for reduced motion

    function runLoop() {
      loopTimerRef.current = window.setTimeout(() => {
        setIsFuturistic(true);
        loopTimerRef.current = window.setTimeout(() => {
          setIsFuturistic(false);
          runLoop();
        }, HOLD_DURATION + CROSSFADE_DURATION);
      }, HOLD_DURATION);
    }

    runLoop();

    return () => {
      if (loopTimerRef.current) window.clearTimeout(loopTimerRef.current);
    };
  }, [supportsHover]);

  const handlePointerEnter = (e: PointerEvent<HTMLDivElement>) => {
    if (supportsHover && e.pointerType === 'mouse') setIsFuturistic(true);
  };
  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (supportsHover && e.pointerType === 'mouse') setIsFuturistic(false);
  };

  // Sheena wants the photo CENTERED in the frame, not pushed to the right.
  // On DESKTOP, both the left AND right inner edges meet side text, so the
  // mask fades symmetrically on both sides. On MOBILE the layout stacks
  // vertically (no side text to blend into), and this same fade was
  // cropping/fading too much of her figure on a narrow screen, making the
  // photo look like only "half" of her was visible — so the fade is now
  // DESKTOP-ONLY, defined as a CSS class (see index.css) with a media
  // query, not an inline style, since inline styles can't respond to
  // breakpoints. On mobile this class applies no mask at all — full photo.

  const opacityTransition: CSSProperties = {
    transition: `opacity ${CROSSFADE_DURATION}ms ease-out`,
  };

  return (
    <div
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-full overflow-hidden"
    >
      {/* Base layer — the natural photo */}
      <img
        src={heroNatural}
        alt="Sheena Laguerta"
        className="absolute inset-0 w-full h-full object-cover hero-photo-edge-fade"
        style={{
          objectPosition: '50% 15%',
          opacity: isFuturistic ? 0 : 1,
          ...opacityTransition,
        }}
      />
      {/* Reveal layer — crossfades in on hover (desktop) or on the mobile
          auto-loop timer */}
      <img
        src={heroFuturistic}
        alt="Sheena Laguerta, futuristic style"
        className="absolute inset-0 w-full h-full object-cover pointer-events-none hero-photo-edge-fade"
        style={{
          objectPosition: '50% 15%',
          opacity: isFuturistic ? 1 : 0,
          ...opacityTransition,
        }}
      />
      {/* BOTTOM FADE — Sheena flagged a hard visible line where the photo
          cut off abruptly into the Results section below it (the photo's
          container has a fixed height, and nothing was blending its
          bottom edge into the page background). This overlay sits on top
          of both photo layers and fades to the page's base color near the
          bottom, so the photo dissolves into the next section instead of
          stopping with a sharp edge. Height is a percentage of the photo
          container so it scales sensibly at any screen size. */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{
          height: '40%',
          background: 'linear-gradient(to bottom, transparent, rgba(13,7,16,0.8) 60%, #0D0710)',
        }}
      />
    </div>
  );
}
