HeroPhoto.tsx — drop this file into src/components/

WHAT THIS DOES
- On desktop (devices that support real hover): hovering over the photo crossfades from the natural photo to the futuristic silver/chrome photo. Moving the mouse away crossfades back.
- On mobile/touch devices (no hover): the photo auto-loops on its own — holds on the natural photo for ~4 seconds, crossfades to the futuristic photo over 800ms, holds for ~4 seconds, crossfades back, repeats forever.
- It detects which behavior to use automatically with a media query, no manual toggle needed.

HOW TO USE IT
1. Save this code as src/components/HeroPhoto.tsx
2. Put your two final images in src/assets/images/ — name them exactly:
   - hero-natural.png (the light blue blouse photo)
   - hero-futuristic.png (the silver/chrome visor photo)
   (If your files have different names or extensions, just update the two import lines near the top.)
3. In Hero.tsx, import and use it like this:
   import HeroPhoto from './HeroPhoto';
   ...
   <HeroPhoto />
4. Adjust the wrapper's width/height/positioning classes (the outer div's className) to fit wherever you're placing it in the hero layout — the component itself just handles the image swap logic, not the page positioning.

────────────────────────────────────────
CODE STARTS BELOW — copy everything from here down into HeroPhoto.tsx
────────────────────────────────────────

import { useEffect, useRef, useState } from 'react';
import heroNatural from '../assets/images/hero-natural.png';
import heroFuturistic from '../assets/images/hero-futuristic.png';

export default function HeroPhoto() {
  const [isFuturistic, setIsFuturistic] = useState(false);
  const [supportsHover, setSupportsHover] = useState(true);
  const loopTimerRef = useRef<number | null>(null);

  // Detect whether this device supports real hover (desktop/mouse) or not (touch/mobile)
  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    setSupportsHover(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => setSupportsHover(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // On devices WITHOUT hover, auto-loop the crossfade forever
  useEffect(() => {
    if (supportsHover) {
      // Desktop: no auto-loop, hover handles it. Clear any running loop just in case.
      if (loopTimerRef.current) {
        window.clearTimeout(loopTimerRef.current);
      }
      return;
    }

    const HOLD_DURATION = 4000; // how long each photo stays visible
    const CROSSFADE_DURATION = 800; // matches the CSS transition duration below

    function runLoop() {
      // Show futuristic photo
      loopTimerRef.current = window.setTimeout(() => {
        setIsFuturistic(true);
        // Hold on futuristic, then switch back
        loopTimerRef.current = window.setTimeout(() => {
          setIsFuturistic(false);
          runLoop(); // repeat forever
        }, HOLD_DURATION + CROSSFADE_DURATION);
      }, HOLD_DURATION);
    }

    runLoop();

    return () => {
      if (loopTimerRef.current) {
        window.clearTimeout(loopTimerRef.current);
      }
    };
  }, [supportsHover]);

  // Desktop hover handlers — only active when supportsHover is true
  const handleMouseEnter = () => {
    if (supportsHover) setIsFuturistic(true);
  };
  const handleMouseLeave = () => {
    if (supportsHover) setIsFuturistic(false);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full overflow-hidden"
    >
      {/* Base layer: natural photo, always rendered */}
      <img
        src={heroNatural}
        alt="Sheena Laguerta"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[800ms] ease-out"
        style={{ opacity: isFuturistic ? 0 : 1 }}
      />

      {/* Top layer: futuristic photo, fades in on top when active */}
      <img
        src={heroFuturistic}
        alt="Sheena Laguerta, futuristic style"
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[800ms] ease-out"
        style={{ opacity: isFuturistic ? 1 : 0 }}
      />
    </div>
  );
}

────────────────────────────────────────
CODE ENDS ABOVE
────────────────────────────────────────

NOTES FOR DARYLL
- Don't change the HOLD_DURATION or CROSSFADE_DURATION numbers unless Sheena asks — they're set to 4000ms hold / 800ms crossfade to match what she approved.
- The two <img> tags are stacked exactly on top of each other (absolute inset-0) inside a relative parent, that's what makes the crossfade work, don't change that structure.
- If Sheena says the swap feels too fast or slow on either desktop or mobile, the only numbers you need to touch are HOLD_DURATION, CROSSFADE_DURATION (in the code), and duration-[800ms] in the two className strings (must match CROSSFADE_DURATION).
- This respects prefers-reduced-motion loosely by keeping the transition short and non-jarring, but if Sheena wants strict reduced-motion support later, wrap the auto-loop effect in a check for `window.matchMedia('(prefers-reduced-motion: reduce)').matches` and skip starting the loop if true.
