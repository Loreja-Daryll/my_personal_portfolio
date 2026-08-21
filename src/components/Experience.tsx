import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionTopHighlight from './SectionTopHighlight';

// Timeline: pill label, big heading, a single gradient vertical line with
// dot markers, each entry as date range + bold title + summary.
//
// EXPANDABLE ENTRIES — Zevorify has a long bullet list (8 items) instead
// of a short one-line description like the other roles. Rather than
// dumping all 8 bullets on the page and breaking the clean timeline
// rhythm, that entry gets a chevron toggle: collapsed by default (just
// date/title/company, matching every other entry's height), click to
// expand the full bullet list with a smooth height animation. Any entry
// can opt into this by giving it a `bullets` array instead of a plain
// `description` string — the component below handles both automatically.

type Role = {
  date: string;
  title: string;
  company: string;
  description?: string;
  bullets?: string[];
};

const ROLES: Role[] = [
  {
    date: 'Jan 2025 – Present',
    title: 'AI-Powered Executive Assistant',
    company: 'Salinas Valley Dental Care, California',
    description: 'Bookkeeping, AI content, and AI-driven web development.',
  },
  {
    date: 'Jul 2024 – Jan 2025',
    title: 'Executive Assistant and Customer Service',
    company: 'Zevorify, United Kingdom',
    bullets: [
      "Managed the company's Gmail inbox, responding to customer inquiries promptly and maintaining brand tone and style.",
      'Followed up on outstanding quotes to secure orders, ensuring timely and accurate communication.',
      'Processed purchase orders with suppliers using Shopify and coordinated with the team to meet order timelines and client expectations.',
      'Handled customer refund, return, and replacement requests in accordance with company policies, ensuring customer satisfaction and brand reputation.',
      'Maintained an organized Gmail inbox with proper labels, filters, and archiving for streamlined communication.',
      'Recorded and tracked common customer inquiries to suggest improvements to FAQs and internal processes.',
      'Provided general administrative support to support smooth daily operations for the e-commerce team.',
      'Created ad creatives using Higgsfield and Canva.',
    ],
  },
  {
    date: 'Aug 2021 – Mar 2025',
    title: 'Senior Admin & Social Media Assistant',
    company: 'Amerigy Energy, Texas',
    description: 'Recovered 80% of outstanding accounts receivable, AI content creation, and social media management.',
  },
  {
    date: 'Jan 2020 – Aug 2021',
    title: 'Administration & Client Services',
    company: 'Capitalwise Financial Services, Sydney, Australia',
    description: 'Client file management, insurance coordination, and written client communications.',
  },
];

const GRADIENT = 'linear-gradient(180deg, #a855f7, #ec4899, #f97316)';
const GRADIENT_HORIZONTAL = 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)';

function ExperienceEntry({ role, index }: { role: Role; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const hasBullets = Boolean(role.bullets && role.bullets.length > 0);

  // AUTO-EXPAND ON SCROLL — per Sheena, entries with bullet lists should
  // open by themselves once the user scrolls to them, without needing a
  // click. Uses the same useInView pattern as the rest of the site's
  // scroll animations (once: true, so it only auto-opens the first time
  // it's scrolled into view, not every time). The manual click toggle
  // still works too, in case she wants people to be able to collapse it
  // back after it auto-opens.
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-150px' });

  useEffect(() => {
    if (inView && hasBullets) setExpanded(true);
  }, [inView, hasBullets]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      className="relative pl-10"
    >
      <span
        className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full"
        style={{ background: GRADIENT }}
      />
      <div className="text-xs text-white/50 mb-2">{role.date}</div>

      {hasBullets ? (
        <button
          onClick={() => setExpanded((e) => !e)}
          className="w-full text-left group"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-white/90 transition-colors">
                {role.title}
              </h3>
              <p className="text-sm text-white/60">{role.company}</p>
            </div>
            {/* Always-visible gradient badge, not just plain gray — this
                needs to read as clickable at a glance, not just on hover. */}
            <span
              className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300"
              style={{
                background: expanded
                  ? GRADIENT_HORIZONTAL
                  : 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(236,72,153,0.25), rgba(249,115,22,0.25))',
                transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
              }}
            >
              <ChevronDown size={16} className="text-white" strokeWidth={2.5} />
            </span>
          </div>
        </button>
      ) : (
        <>
          <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{role.title}</h3>
          <p className="text-sm text-white/60 leading-relaxed">
            {role.company}
            {role.description ? <>, {role.description}</> : null}
          </p>
        </>
      )}

      {hasBullets && (
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="overflow-hidden"
            >
              <div className="relative pl-5 mt-4">
                {/* Animated gradient line, colored instead of plain white,
                    draws in from the top when the list opens */}
                <motion.div
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="absolute left-0 top-0 bottom-0 w-[2px] origin-top"
                  style={{ background: GRADIENT }}
                />
                <ul className="space-y-3">
                  {role.bullets!.map((bullet, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.05, ease: 'easeOut' }}
                      className="flex items-start gap-2.5 text-sm text-white/60 leading-relaxed"
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                        style={{ background: GRADIENT_HORIZONTAL }}
                      />
                      {bullet}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative w-full px-6 md:px-14 py-24 md:py-32">
      <SectionTopHighlight />
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-12 lg:gap-20 max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wide px-4 py-2 rounded-full mb-6">
            Experience
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">Where I've worked</h2>
        </motion.div>

        {/* Timeline lives in its own right-hand column, not aligned under the title */}
        <div className="relative">
          <div
            className="absolute left-0 top-2 bottom-2 w-[2px]"
            style={{ background: GRADIENT }}
          />

          <div className="flex flex-col gap-16">
            {ROLES.map((role, i) => (
              <ExperienceEntry key={role.title} role={role} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
