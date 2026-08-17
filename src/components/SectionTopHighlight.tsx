// SECTION TOP HIGHLIGHT — a very subtle line dropped at the top of each
// section, matching a technique Sheena found in a reference site's
// DevTools: a barely-visible 1px horizontal gradient (transparent at both
// edges, faintly bright in the middle) instead of a hard solid border.
// It's not meant to be consciously noticed, it just adds a soft "shine" at
// each section boundary that reads as premium/intentional rather than a
// flat cut between sections.
//
// Usage: drop <SectionTopHighlight /> as the first child inside any
// section that needs it. The parent section must have `position: relative`
// (all of ours already do) since this is absolutely positioned.

// SECTION TOP HIGHLIGHT — sits at the top of each section, matching two
// techniques Sheena found in reference sites:
// 1. A barely-visible 1px horizontal shine line (transparent at both
//    edges, faintly bright in the middle) instead of a hard solid border.
// 2. A very subtle grid/graph-paper texture that fades in near the top of
//    the section and dissolves out by ~180px down — adds quiet depth to
//    the transition zone between sections without being a visible line.
//
// Both effects are intentionally subtle — not meant to be consciously
// noticed, they just make each section boundary read as premium/
// intentional rather than a flat cut.
//
// Usage: drop <SectionTopHighlight /> as the first child inside any
// section that needs it. The parent section must have `position: relative`
// (all of ours already do) since this is absolutely positioned.

export default function SectionTopHighlight() {
  return (
    <>
      {/* Shine line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0) 100%)',
        }}
      />
      {/* Grid texture, fading out by ~180px down */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[180px] z-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          maskImage: 'linear-gradient(to bottom, black, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, black, transparent)',
        }}
      />
    </>
  );
}
