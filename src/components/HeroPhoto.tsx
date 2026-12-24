import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import heroNatural from '../assets/images/portrait.webp';
import heroFuturistic from '../assets/images/portrait-futuristic.webp';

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
// The soft edges come from .hero-photo in index.css.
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
        className="absolute inset-0 w-full h-full object-cover"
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
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{
          objectPosition: '50% 15%',
          opacity: isFuturistic ? 1 : 0,
          ...opacityTransition,
        }}
      />
    </div>
  );
}
