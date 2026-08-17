import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

// LAYOUT: two columns, NOT centered. Services list on the LEFT (left-
// aligned), "Services" label + "What I do" heading + description on the
// RIGHT. No numbered rows.
//
// DIVIDER LINES: now colored with the site's purple-pink-orange gradient
// (instead of plain white) and ANIMATED — each line draws in from the
// center outward (scaleX 0 → 1) the moment it scrolls into view, instead
// of just appearing statically. This gives the section a bit of motion
// even though the content itself is simple text rows.

const SERVICES = [
  { title: 'AI Automation', detail: 'Workflows that run themselves, no manual follow-up needed' },
  { title: 'Shopify Store Creation', detail: 'Full stores built and launched, not just templated' },
  { title: 'Website Design & Development', detail: 'Built with AI, styled with intention' },
  { title: 'Operations Systems & Strategy', detail: 'The backend structure most businesses skip' },
  { title: 'AI Content Creation', detail: 'Video and graphics, produced in-house with AI tools' },
  { title: 'Administrative & Client Ops Support', detail: 'The day-to-day, handled and organized' },
];

const GRADIENT = 'linear-gradient(90deg, #a855f7, #ec4899, #f97316)';

function AnimatedDivider({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
      className="h-px w-full origin-center"
      style={{
        background: GRADIENT,
        opacity: 0.35,
      }}
    />
  );
}

function ServiceRow({ index, title, detail }: { index: number; title: string; detail: string }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group cursor-default"
    >
      <AnimatedDivider delay={index * 0.06} />

      <div className="flex items-center gap-4 py-5 md:py-6 transition-transform duration-300 group-hover:translate-x-2">
        <div className="flex-1 min-w-0">
          <div className="text-base md:text-xl font-bold text-white">{title}</div>
          <div
            className={`text-sm text-white/60 mt-1 overflow-hidden transition-all duration-300 md:max-h-0 md:opacity-0 max-h-20 opacity-100 ${
              hovered ? 'md:max-h-20 md:opacity-100' : ''
            }`}
          >
            {detail}
          </div>
        </div>

        <ArrowUpRight
          size={18}
          className="flex-shrink-0 text-white/30 transition-all duration-300 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 hidden md:block"
          style={hovered ? { color: '#ec4899' } : undefined}
        />
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="relative w-full px-6 md:px-14 py-20 md:py-25">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-10 md:gap-16 max-w-6xl mx-auto items-start">
        {/* LEFT on desktop (order-2 there), services list, left-aligned.
            On MOBILE this is order-2 so it comes AFTER "What I do" —
            Sheena wants the heading to appear first on mobile, before
            the list. */}
        <div className="order-2 md:order-1">
          {SERVICES.map((service, i) => (
            <ServiceRow key={service.title} index={i} title={service.title} detail={service.detail} />
          ))}
          <AnimatedDivider delay={SERVICES.length * 0.06} />
        </div>

        {/* RIGHT on desktop (order-2 there) — label + heading +
            description. On MOBILE this is order-1 so it appears FIRST,
            before the services list. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="order-1 md:order-2"
        >
          <span className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wide px-4 py-2 rounded-full mb-6">
            Services
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">What I do</h2>
          <p className="text-sm text-white/60 mt-4">
            I turn scattered operations into clean systems, using AI to move
            faster without cutting corners.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
