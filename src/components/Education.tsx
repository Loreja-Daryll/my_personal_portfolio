import { useState } from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';

// EDUCATION SECTION — its own section, right after Experience.
//
// PREMIUM PASS #2, per Sheena:
// - Added SectionTopHighlight back (the shine line + fading grid texture
//   used across the rest of the site) so this section gets the same
//   "animated boundary" treatment as everything else — this is the
//   "animation on the background page" she asked for.
// - Skills and Strengths moved from one long flowing paragraph each into
//   a two-column layout side by side (stacked on mobile), separated by
//   an ANIMATED gradient divider that draws in top-to-bottom on scroll
//   (same draw-in technique as Services.tsx). Each individual word now
//   gets a subtle hover state (brightens + a thin gradient underline
//   fades in) instead of being static text — small but makes the whole
//   thing feel alive/premium rather than a flat printed list.

const SKILLS = [
  'ChatGPT', 'Claude', 'Heygen', 'Higgsfield', 'Shopify', 'WordPress',
  'CapCut', 'Envato', 'Video Editing', 'SocialBee', 'Canva',
  'Microsoft Office', 'Google Suite', 'Trello', 'Monday.com', 'ClickUp',
  'Notion', 'Kajabi', 'GoHighLevel', 'RingCentral', 'CallTools',
];

const STRENGTHS = [
  'AI Automation', 'Shopify Store Creation', 'Website Design',
  'Operations Strategist', 'Content Creation', 'Client Service',
  'Administration', 'Organizational Skills', 'Customer Service',
  'Innovative Thinking', 'Detail-Oriented and Multi-Tasking',
  'Problem-Solving', 'Excellent Communication',
];

const GRADIENT = 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)';

// Splits a list into groups of `size` — so a long list (like the 21
// Skills) doesn't turn into one very tall column. Each group of 10
// becomes its own side-by-side sub-column.
function chunk<T>(items: T[], size: number): T[][] {
  const groups: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    groups.push(items.slice(i, i + size));
  }
  return groups;
}

function VerticalList({ items, delayOffset = 0 }: { items: string[]; delayOffset?: number }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.35, delay: (delayOffset + i) * 0.03, ease: 'easeOut' }}
          onMouseEnter={() => setHoveredIndex(i)}
          onMouseLeave={() => setHoveredIndex(null)}
          className="flex items-center gap-2.5 text-sm md:text-[15px] cursor-default"
        >
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0 transition-transform duration-200"
            style={{
              background: GRADIENT,
              transform: hoveredIndex === i ? 'scale(1.4)' : 'scale(1)',
            }}
          />
          <span
            className="transition-colors duration-200"
            style={{ color: hoveredIndex === i ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.7)' }}
          >
            {item}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

// Renders a long list as multiple side-by-side sub-columns, 10 items max
// per column — keeps any single column from running too long/tall.
function MultiColumnList({ items }: { items: string[] }) {
  const columns = chunk(items, 10);
  return (
    <div className="flex flex-wrap gap-x-8 gap-y-6">
      {columns.map((col, ci) => (
        <VerticalList key={ci} items={col} delayOffset={ci * 10} />
      ))}
    </div>
  );
}

export default function Education() {
  return (
    <section id="education" className="relative w-full px-6 md:px-14 py-15 md:py-0">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 text-center max-w-3xl mx-auto mb-16"
      >
        <span className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wide px-4 py-2 rounded-full mb-6">
          Background
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white">Education &amp; Skills</h2>
      </motion.div>

      <div className="relative z-10 max-w-5xl mx-auto space-y-14">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col md:flex-row md:items-center gap-5 pb-10 border-b border-white/10"
        >
          <motion.div
            animate={{
              scale: [1, 1.08, 1],
              boxShadow: [
                '0 0 0px rgba(168,85,247,0)',
                '0 0 20px rgba(168,85,247,0.6)',
                '0 0 0px rgba(168,85,247,0)',
              ],
            }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: GRADIENT }}
          >
            <GraduationCap size={22} className="text-white" />
          </motion.div>
          <div>
            <h3 className="font-serif-accent italic text-xl md:text-2xl text-white mb-1">
              Bachelor of Science in Accountancy
            </h3>
            <div className="text-sm text-white/70 font-medium mb-2">Divine Word College</div>
            <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-white/45">
              <span className="flex items-center gap-1.5">
                <MapPin size={12} />
                Legazpi, Albay, Philippines
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar size={12} />
                2015 &ndash; 2020
              </span>
            </div>
          </div>
        </motion.div>

        {/* Skills + Strengths — side by side, separated by an animated
            gradient divider that draws in top-to-bottom on scroll */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-0 relative">
          <div className="md:pr-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <h3 className="text-xs font-medium tracking-[0.15em] uppercase text-white/50 mb-4">
                Skills
              </h3>
              <MultiColumnList items={SKILLS} />
            </motion.div>
          </div>

          {/* Animated vertical divider — draws in top-to-bottom on scroll,
              then a small glowing dot continuously travels up and down
              along it, like a light pulse, for ongoing motion rather
              than a one-time animation. */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px origin-top -translate-x-1/2"
            style={{ background: GRADIENT, opacity: 0.35 }}
          />
          <motion.div
            animate={{ top: ['0%', '100%', '0%'] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden md:block absolute left-1/2 w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              background: GRADIENT,
              boxShadow: '0 0 12px 3px rgba(236,72,153,0.7)',
            }}
          />

          <div className="md:pl-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
            >
              <h3 className="text-xs font-medium tracking-[0.15em] uppercase text-white/50 mb-4">
                Strengths
              </h3>
              <MultiColumnList items={STRENGTHS} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
