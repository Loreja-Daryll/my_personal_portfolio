
import { motion, type Variants } from 'framer-motion';
import site1 from '../assets/images/web-project-1.jpg';
import site2 from '../assets/images/web-project-2.jpg';
import site3 from '../assets/images/web-project-3.jpg';
import site4 from '../assets/images/web-project-4.jpg';
import site5 from '../assets/images/web-project-5.jpg';
import site6 from '../assets/images/web-project-6.png';

import portfolioTopGlow from '../assets/images/portfolio-top-glow.png';

// Static screenshots, but the whole card is now a click-through link to the
// live website (opens in a new tab). Cards are wide "browser window" style
// (matching the Design Rocket reference and what Daryll already built), NOT
// iPhone frames — Sheena confirmed this replaces the original iPhone frame
// spec. Update the name/description/url fields below with the real site
// details once Sheena provides them — url is REQUIRED for the link to work,
// leave it as '#' only as a temporary placeholder.


const SITES = [
  { image: site1, name: 'The VA Library', description: '', url: 'https://thevalibrary.com/' },
  { image: site2, name: 'Sorsogon Blue Waves', description: '', url: 'https://sbwac.org/' },
  { image: site3, name: 'N Care', description: '', url: 'https://tvl29.github.io/n_care/' },
  { image: site4, name: 'Garther Garage', description: '', url: '#' },
  { image: site5, name: 'Lisa Website', description: '', url: '#' },
  { image: site6, name: 'SVDC', description: '', url: 'https://tvl29.github.io/svdc_website/' },
];


const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Portfolio() {
  return (
    <section id="work" className="relative min-h-screen w-full px-6 md:px-14 py-20 md:py-1">
      {/* PARTITION GLOW — Sheena designed and supplied this as a real
          image asset (src/assets/images/portfolio-top-glow.png) instead
          of the earlier CSS-drawn boxes. It's stretched full-width across
          the top of the section and fades out toward the bottom via a
          mask so it blends into the rest of the section, matching how
          the earlier CSS version behaved. If she supplies a taller/wider
          version later, this just needs the same filename swapped. */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-[280px] md:h-[400px] pointer-events-none overflow-hidden"
        style={{
          backgroundImage: `url(${portfolioTopGlow})`,
          backgroundSize: 'cover',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 text-center max-w-3xl mx-auto mb-16"
      >
        <span className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wide px-4 py-2 rounded-full mb-6">
          Portfolio
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">
          Sites I've designed and built
        </h2>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-[1320px] mx-auto"
      >
        {SITES.map((site, i) => (
          <motion.div key={site.name} variants={item}>
            {/* Wide browser-window style card — clickable, opens the live
                site in a new tab */}
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block relative rounded-xl overflow-hidden border border-white/10 bg-[#151018] transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(168,85,247,0.15)] cursor-pointer"
            >
              {/* Window chrome bar with number badge */}
              <div className="flex items-center gap-1.5 px-3 py-2 bg-white/5">
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="ml-auto text-[10px] text-white/40">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <div className="aspect-video w-full overflow-hidden">
                <img
                  src={site.image}
                  alt={site.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </a>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-white">{site.name}</div>
                <div className="text-xs text-white/60 mt-1">{site.description}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
