import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import HeroPhoto from './HeroPhoto';

// Copy below is Sheena's own final wording (not draft) — she supplied this
// exact content. The one edit made: her original had an em dash in the
// body paragraph ("gets done — combining..."), replaced with a comma per
// her standing content rule of never using em dashes.

export default function Hero() {
  const navigate = useNavigate();
  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };
  // Now navigates to the real /contact PAGE (the Calendly-style booking
  // screen) instead of scrolling to the old footer anchor.
  const goToContact = () => {
    navigate('/contact');
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col justify-between px-6 md:px-14 pt-28 pb-10">
      {/* Portrait — CENTERED (not right-aligned), full-bleed top/bottom.
          HeroPhoto handles the object-cover internally. The left/right
          fade mask only applies on desktop now (md+) — on mobile the
          layout stacks vertically so there's no side text to blend into,
          and the mask was cropping/fading too much of her, making the
          photo look "half" instead of the full centered figure. */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[55vh] md:h-full w-full md:w-[68%] lg:w-[56%]">
        <HeroPhoto />
      </div>

      {/* Name/tagline+body+CTAs (left) + headline (right) — all pinned near
          the photo's eye level/shoulder (roughly 38% from the top), not at
          the bottom of the hero. Positioned absolutely. A drop-shadow
          filter on this whole wrapper gives every text element inside it a
          soft dark shadow, so the text stays legible even where it sits
          over lighter parts of the photo (e.g. her light blue blouse). */}
      <div
        className="absolute top-[46%] md:top-[45%] left-0 right-10 z-10 px-6 md:px-14 flex flex-col md:flex-row md:items-start md:justify-between gap-4 md:gap-6"
        style={{ filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.7))' }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-lg pl-5 md:pl-[80px]"
        >
          <div className="font-serif-accent text-2xl md:text-5xl text-white/90">I'm</div>
          <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-[0.9] text-white">
            SHEENA
          </h1>
          <div className="text-[9px] sm:text-xs md:text-sm tracking-[0.08em] md:tracking-[0.15em] uppercase text-white/60 mt-4 whitespace-nowrap">
            Virtual Assistance &middot; Operations &middot; Systems &middot; AI
          </div>

          <p className="text-sm text-white/75 leading-relaxed mt-4 mb-4 md:mt-5 md:mb-5">
            I help business owners streamline operations, solve workflow
            bottlenecks, and improve the way work gets done, combining
            hands-on support with better processes, smart systems,
            automation, and AI.
          </p>
          <div className="flex flex-wrap gap-2 md:gap-3 mt-6 md:mt-8">
            {/* FEATURED GLOW behind the primary CTA — this is the technique
                Sheena pointed to in the reference: not an ambient page-wide
                blob, but a soft-edged ROUNDED RECTANGLE gradient panel
                sized larger than the element it highlights, positioned
                directly behind it. Purple → pink → orange, heavily
                blurred, rounded corners so the edge itself is soft rather
                than a hard shape. This is what makes the button read as
                "the important one" without needing a bigger blob glowing
                across the whole section. */}
            <div className="relative inline-block">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[20px] pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)',
                  opacity: 0.45,
                  filter: 'blur(20px)',
                }}
              />
              <button
                onClick={goToContact}
                className="relative text-white text-sm font-medium px-6 py-3 rounded-full hover:opacity-90 hover:scale-[1.03] transition-all shadow-[0_8px_24px_rgba(168,85,247,0.35)]"
                style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)' }}
              >
                See how I can help &rarr;
              </button>
            </div>
            <button
              onClick={scrollToWork}
              className="text-white text-sm font-medium px-6 py-3 rounded-full border border-white/30 hover:bg-white/10 hover:scale-[1.03] transition-all top-[30%]"
            >
              View my work
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="max-w-sm md:text-right mt-20 md:mt-16"
        >
          <div className="text-xl md:text-3xl font-medium leading-tight text-white">
            I don't just do the work.
            <br />
            I find <span className="font-serif-accent italic text-white/90">better ways</span> to get it done.
          </div>
        </motion.div>
      </div>
    </section>
  );
}
