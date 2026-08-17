import { useEffect, useRef } from 'react';

// Fixed, full-viewport animated background: dark purple/near-black base,
// three slow-drifting nebula glows (purple, magenta, orange), and a
// twinkling starfield. Sits behind every section on the site (z-index -10),
// so the whole page feels like one continuous space as the user scrolls.
//
// Star positions are generated once on mount and kept stable — we do NOT
// regenerate them on every render (that would be wasteful and would make
// the stars "jump" around).

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
}

function generateStars(count: number): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 2 + 1,
      delay: Math.random() * 4,
      duration: 3 + Math.random() * 4,
    });
  }
  return stars;
}

export default function GalaxyBackground() {
  const starsRef = useRef<Star[]>(generateStars(80));

  useEffect(() => {
    // Stars are generated once via useRef's initial value above.
    // Nothing to do here on mount besides letting CSS animations run.
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: '#0D0710' }}
    >
      {/* Nebula glow 1 — orange, bottom-left, slow drift.
          TONED WAY DOWN per Sheena's reference comparison: in the
          Design Rocket reference, the actual page background is nearly
          solid black/near-black — purple/orange only shows up as ACCENTS
          (buttons, icon badges, small pills), not as a colorful wash
          across the whole background. Our glow was too strong/saturated,
          making the page read as "purple-orange background" instead of
          "near-black background with a whisper of color". Opacity cut
          roughly in half and the blob made smaller/softer. */}
      <div
        className="absolute rounded-full"
        style={{
          width: '32%',
          height: '40%',
          left: '-10%',
          bottom: '-10%',
          background: 'radial-gradient(circle, rgba(249,115,22,0.08), transparent 65%)',
          filter: 'blur(80px)',
          animation: 'driftA 32s ease-in-out infinite',
        }}
      />

      {/* Nebula glow 2 — purple, top-right, slow drift (also toned down) */}
      <div
        className="absolute rounded-full"
        style={{
          width: '30%',
          height: '36%',
          right: '-10%',
          top: '-10%',
          background: 'radial-gradient(circle, rgba(107,33,168,0.10), transparent 65%)',
          filter: 'blur(80px)',
          animation: 'driftB 38s ease-in-out infinite',
        }}
      />

      {/* Nebula glow 3 — pink/magenta, bottom-right, slow drift (also toned down) */}
      <div
        className="absolute rounded-full"
        style={{
          width: '22%',
          height: '26%',
          right: '15%',
          bottom: '0%',
          background: 'radial-gradient(circle, rgba(219,39,119,0.06), transparent 65%)',
          filter: 'blur(70px)',
          animation: 'driftA 44s ease-in-out infinite reverse',
        }}
      />

      {/* Starfield */}
      <div className="absolute inset-0">
        {starsRef.current.map((star) => (
          <div
            key={star.id}
            className="absolute rounded-full bg-white"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animation: `twinkle ${star.duration}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
