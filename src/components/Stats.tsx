import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Zap, TrendingUp, Star } from 'lucide-react';
import SectionTopHighlight from './SectionTopHighlight';

// PREMIUM REDESIGN of the stats/results cards — Sheena flagged this section
// as needing to feel more polished since it's the very next thing visitors
// see right after the hero (the "second slide").
//
// What changed from the previous version:
// - Glass-morphism cards: subtle gradient border (via a padding-trick
//   wrapper), backdrop-blur, soft inner glow — reads as "premium SaaS"
//   instead of a flat bordered box
// - Icon badge above each label (gradient-filled circle, white icon) for
//   visual anchoring, matching the pattern from the Design Rocket reference
// - Bigger, more confident sizing: wider section (max-w-5xl, was max-w-3xl),
//   larger padding, larger stat numbers (text-4xl/5xl, was text-3xl)
// - Hover lift + glow shadow per card (matching that card's position in the
//   gradient — purple-leaning, pink-leaning, orange-leaning) so the section
//   responds to the cursor, consistent with Portfolio/Reels cards elsewhere
// - Each card animates in independently with its own stagger delay, instead
//   of the whole row fading in as one block
// - A soft decorative radial glow sits behind each card for depth
//
// Captions are the same confirmed copy as before — nothing about the actual
// numbers or wording changed, this is a pure visual/motion upgrade.

const GRADIENT = 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)';

function CardShell({
  children,
  glowColor,
  delay,
}: {
  children: React.ReactNode;
  glowColor: string;
  delay: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
      className="relative group"
    >
      {/* Decorative glow behind the card */}
      <div
        className="absolute -inset-4 rounded-[28px] opacity-0 group-hover:opacity-40 blur-2xl transition-opacity duration-500 pointer-events-none"
        style={{ background: glowColor }}
      />

      {/* Gradient border wrapper (1px padding reveals the gradient as a border) */}
      <div
        className="relative rounded-2xl p-[1px] transition-transform duration-300 group-hover:-translate-y-2"
        style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.5), rgba(236,72,153,0.5), rgba(249,115,22,0.5))' }}
      >
        <div className="rounded-2xl bg-[#120d16]/80 backdrop-blur-xl px-6 py-8 sm:px-8 sm:py-10 text-center h-full shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          {children}
        </div>
      </div>
    </motion.div>
  );
}

function IconBadge({ icon }: { icon: React.ReactNode }) {
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center mx-auto mb-5"
      style={{ background: GRADIENT }}
    >
      {icon}
    </div>
  );
}

function GaugeCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <CardShell glowColor="radial-gradient(circle, #a855f7, transparent 70%)" delay={0}>
      <div ref={ref}>
        <IconBadge icon={<Zap size={18} className="text-white" fill="white" />} />
        <div className="text-[11px] uppercase tracking-wider text-white/50 mb-1">Saved Overhead</div>
        <div className="text-[11px] text-white/35 mb-4">&amp; Labor Cost</div>
        <svg width="150" height="92" viewBox="0 0 150 92" className="mx-auto">
          <path
            d="M 15 82 A 60 60 0 0 1 135 82"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 15 82 A 60 60 0 0 1 135 82"
            fill="none"
            stroke="url(#gaugeGrad)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="301"
            style={{
              strokeDashoffset: inView ? 75 : 301,
              transition: 'stroke-dashoffset 1.4s ease-out',
              filter: 'drop-shadow(0 0 6px rgba(168,85,247,0.6))',
            }}
          />
          <defs>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
        <div
          className="text-4xl sm:text-5xl font-bold mt-1"
          style={{
            backgroundImage: GRADIENT,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          70%
        </div>
        <p className="text-xs text-white/60 mt-3 leading-relaxed max-w-[200px] mx-auto">
          For clients through AI-powered workflows and automated ops systems
        </p>
      </div>
    </CardShell>
  );
}

function LineChartCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <CardShell glowColor="radial-gradient(circle, #ec4899, transparent 70%)" delay={0.12}>
      <div ref={ref}>
        <IconBadge icon={<TrendingUp size={18} className="text-white" />} />
        <div className="text-[11px] uppercase tracking-wider text-white/50 mb-1">Average</div>
        <div className="text-[11px] text-white/35 mb-4">Response Lift</div>
        <svg width="150" height="92" viewBox="0 0 150 92" className="mx-auto">
          <polyline
            points="12,68 42,56 72,62 102,32 138,16"
            fill="none"
            stroke="url(#lineGrad)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="340"
            style={{
              strokeDashoffset: inView ? 0 : 340,
              transition: 'stroke-dashoffset 1.4s ease-out',
              filter: 'drop-shadow(0 0 6px rgba(249,115,22,0.5))',
            }}
          />
          {inView && (
            <circle cx="138" cy="16" r="5" fill="#f97316" style={{ filter: 'drop-shadow(0 0 6px rgba(249,115,22,0.8))' }} />
          )}
          <defs>
            <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </svg>
        <div
          className="text-4xl sm:text-5xl font-bold mt-1"
          style={{
            backgroundImage: GRADIENT,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          32%
        </div>
        <p className="text-xs text-white/60 mt-3 leading-relaxed max-w-[200px] mx-auto">
          In client response times after automating inquiry handling
        </p>
      </div>
    </CardShell>
  );
}

function RatingCard() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [visibleStars, setVisibleStars] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let i = 0;
    const interval = setInterval(() => {
      i += 1;
      setVisibleStars(i);
      if (i >= 5) clearInterval(interval);
    }, 100);
    return () => clearInterval(interval);
  }, [inView]);

  return (
    <CardShell glowColor="radial-gradient(circle, #f97316, transparent 70%)" delay={0.24}>
      <div ref={ref}>
        <IconBadge icon={<Star size={16} className="text-white" fill="white" />} />
        <div className="text-[11px] uppercase tracking-wider text-white/50 mb-1">Client</div>
        <div className="text-[11px] text-white/35 mb-4">Satisfaction</div>
        <div className="flex justify-center gap-1.5" style={{ minHeight: 92, alignItems: 'center' }}>
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="text-3xl transition-transform"
              style={{
                backgroundImage: GRADIENT,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'drop-shadow(0 0 4px rgba(236,72,153,0.4))',
                transform: visibleStars > i ? 'scale(1)' : 'scale(0)',
                opacity: visibleStars > i ? 1 : 0,
                transition: 'all 0.3s ease-out',
              }}
            >
              &#9733;
            </span>
          ))}
          <span
            className="text-3xl text-white/20"
            style={{
              transform: visibleStars > 4 ? 'scale(1)' : 'scale(0)',
              opacity: visibleStars > 4 ? 1 : 0,
              transition: 'all 0.3s ease-out',
            }}
          >
            &#9733;
          </span>
        </div>
        <div
          className="text-4xl sm:text-5xl font-bold mt-1"
          style={{
            backgroundImage: GRADIENT,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          4.8
        </div>
        <p className="text-xs text-white/60 mt-3 leading-relaxed max-w-[200px] mx-auto">
          Average client rating across website builds and automation projects
        </p>
      </div>
    </CardShell>
  );
}

export default function Stats() {
  return (
    <section className="relative w-full px-6 md:px-14 py-24 md:py-32">
      <SectionTopHighlight />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <span className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wide px-4 py-2 rounded-full mb-6">
          Results
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          What that actually looks like
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
        <GaugeCard />
        <LineChartCard />
        <RatingCard />
      </div>
    </section>
  );
}
