import { motion } from 'framer-motion';
import SectionTopHighlight from './SectionTopHighlight';

// Timeline: pill label, big heading, ONE continuous gradient vertical
// line, every item (whether a full role or a single bullet point) gets
// its own dot marker connected to that SAME shared line — nothing is
// nested inside another entry's own local box. This is what Sheena meant
// by "connect them to the main line": the Zevorify bullets aren't a
// sub-list tucked under one entry, each bullet is its own node on the
// timeline, same as "Aug 2021 – Mar 2025 / Senior Admin.../ Amerigy
// Energy..." is its own node.
//
// To make that work, ROLES gets flattened into a single list of
// "timeline nodes" before rendering: a role node (date + title +
// description, big dot) or a bullet node (just the text, small dot, no
// date/title repeated). They're all siblings in the same flex column, so
// their dots all line up against the one shared vertical line correctly.

type RoleData = {
  date: string;
  title: string;
  description: string;
  bullets?: string[];
};

const ROLES: RoleData[] = [
  {
    date: 'Jan 2025 – Present',
    title: 'AI-Powered Executive Assistant',
    description:
      'Salinas Valley Dental Care, California — bookkeeping, AI content, and AI-driven web development.',
  },
  {
    date: 'Jul 2024 – Jan 2025',
    title: 'Executive Assistant and Customer Service',
    description: 'Zevorify, United Kingdom',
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

// Flatten into timeline nodes — a "role" node per entry, plus one
// "bullet" node per bullet (if that entry has any).
type TimelineNode =
  | { kind: 'role'; key: string; date: string; title: string; description: string }
  | { kind: 'bullet'; key: string; text: string };

const NODES: TimelineNode[] = ROLES.flatMap((role) => {
  const nodes: TimelineNode[] = [
    {
      kind: 'role',
      key: role.title,
      date: role.date,
      title: role.title,
      description: role.description,
    },
  ];
  if (role.bullets) {
    role.bullets.forEach((bullet, i) => {
      nodes.push({ kind: 'bullet', key: `${role.title}-bullet-${i}`, text: bullet });
    });
  }
  return nodes;
});

const GRADIENT = 'linear-gradient(180deg, #a855f7, #ec4899, #f97316)';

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

        {/* Timeline lives in its own right-hand column, not aligned under
            the title. ONE gradient line spans the whole thing — its
            height auto-follows however tall the content ends up being,
            since it's positioned top-2/bottom-2 inside this relative
            container. */}
        <div className="relative">
          <div
            className="absolute left-0 top-2 bottom-2 w-[2px]"
            style={{ background: GRADIENT }}
          />

          <div className="flex flex-col gap-8">
            {NODES.map((node, i) => {
              const prevWasBullet = i > 0 && NODES[i - 1].kind === 'bullet';
              return node.kind === 'role' ? (
                <motion.div
                  key={node.key}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.5, delay: i * 0.05, ease: 'easeOut' }}
                  className={`relative pl-10 ${prevWasBullet ? 'mt-6' : ''}`}
                >
                  <span
                    className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full"
                    style={{ background: GRADIENT }}
                  />
                  <div className="text-xs text-white/50 mb-2">{node.date}</div>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{node.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed">{node.description}</p>
                </motion.div>
              ) : (
                <motion.div
                  key={node.key}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: 'easeOut' }}
                  className="relative pl-10"
                >
                  <span
                    className="absolute left-[-3px] top-[7px] w-2 h-2 rounded-full"
                    style={{ background: GRADIENT }}
                  />
                  <p className="text-sm text-white/60 leading-relaxed">{node.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
