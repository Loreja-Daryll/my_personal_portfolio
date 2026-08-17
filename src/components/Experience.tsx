import { motion } from 'framer-motion';
import SectionTopHighlight from './SectionTopHighlight';

// Restyled to match the Design Rocket "What You'll Learn" timeline look:
// pill label, big heading, a single gradient vertical line with dot
// markers, and each entry as date range + bold title + one-line
// description — no bordered boxes. Content below is DRAFT, pulled from
// Sheena's resume — confirm exact wording with her before shipping.

const ROLES = [
  {
    date: 'Jan 2025 – Present',
    title: 'AI-Powered Executive Assistant',
    description:
      'Salinas Valley Dental Care, California — bookkeeping, AI content, and AI-driven web development.',
  },
  {
    date: 'Jul 2024 – Jan 2025',
    title: 'Dental Admin Assistant',
    description:
      'Sound Dentistry, Washington — patient records, insurance verification, and scheduling.',
  },
  {
    date: 'Aug 2021 – Mar 2025',
    title: 'Senior Admin & Social Media Assistant',
    description:
      'Amerigy Energy, Texas — recovered 80% of outstanding accounts receivable, AI content creation, and social media management.',
  },
  {
    date: 'Jan 2020 – Aug 2021',
    title: 'Administration & Client Services',
    description:
      'Capitalwise Financial Services, Sydney, Australia — client file management, insurance coordination, and written client communications.',
  },
];

const GRADIENT = 'linear-gradient(180deg, #a855f7, #ec4899, #f97316)';

export default function Experience() {
  return (
    <section id="experience" className="relative w-full px-6 md:px-14 py-20 md:py-30">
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
              <motion.div
                key={role.title}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="relative pl-10"
              >
                <span
                  className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full"
                  style={{ background: GRADIENT }}
                />
                <div className="text-xs text-white/50 mb-2">{role.date}</div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{role.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{role.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
