import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SectionTopHighlight from './SectionTopHighlight';

// PREMIUM DROPDOWN TIMELINE — every entry now has a full bullet list
// (pulled directly from Sheena's resume), so every entry gets the same
// dropdown treatment — nothing looks "different" from the rest anymore,
// they're all consistent.
//
// AUTO-EXPAND ON SCROLL: each entry opens itself automatically the first
// time it scrolls into view (useInView, once: true), no click needed —
// per Sheena's request, people should see the detail without having to
// tap the arrow. The arrow still works as a manual toggle too, in case
// someone wants to collapse an entry back after it auto-opens.
//
// Visual language: gradient vertical timeline line + dot markers (same
// as before), an always-tinted gradient arrow badge (so it reads as
// interactive at a glance, not just on hover), and each bullet fades in
// with a slight stagger when the list opens, with a small gradient dot
// per bullet instead of a plain browser bullet.

type Role = {
  date: string;
  title: string;
  company: string;
  bullets: string[];
};

const ROLES: Role[] = [
  {
    date: 'Jan 2025 – Aug 2026',
    title: 'AI-Powered Executive Assistant',
    company: 'Salinas Valley Dental Care, California, USA',
    bullets: [
      'Owned full-cycle bookkeeping in QuickBooks Online, categorizing transactions, recording journal entries, and reconciling monthly accounts against source documents.',
      'Reclassified deposits and transactions across Sunbit, CareCredit, and merchant payments, cleanly separating income, fees, and patient refunds per clinic guidelines.',
      'Ran accounts payable end to end, reviewing the accounting inbox daily, creating bills in QuickBooks Online, uploading receipts, and issuing patient refund checks.',
      'Reclassified vendor expenses, including Patterson Dental, rent, CAM charges, and health insurance payments, cross-referencing supplier spreadsheets for accuracy.',
      'Tracked production reports from internal staff and supported monthly revenue reconciliation, keeping financial records organized to clinic reporting standards.',
      'Provided executive support to clinic management, handling inbox management, meeting scheduling, and day-to-day administrative operations.',
      'Ran office supply procurement via Amazon, Costco, and Instacart, keeping the clinic fully stocked and orders on budget.',
      "Generated and edited AI video and graphic content for the clinic's social media using CapCut, Heygen, and Higgsfield.",
      'Built hands-on AI web and portal development skills by working alongside clinic leadership on internal system builds, sparking a shift toward AI automation and website building.',
    ],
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
    title: 'Senior Admin and Social Media Assistant',
    company: 'Amerigy Energy, Texas, USA',
    bullets: [
      'Tracked and managed incoming commission reports, keeping system records accurate and current.',
      'Audited missing payments and helped recover 80% of accounts receivable.',
      'Sent timely reminders to the sales team on upcoming and overdue renewals.',
      'Reconciled no-match transactions to keep system reporting accurate.',
      'Managed customer records end to end, onboarding new accounts and closing out old ones.',
      'Took on additional administrative tasks to keep the office running efficiently.',
      "Generated and edited AI-assisted video and graphic content for the company's social media accounts on Facebook, Instagram, and LinkedIn.",
      "Scheduled and maintained the company's social media presence using GoHighLevel.",
      "Published weekly blog posts from Amerigy's Managing Partner in WordPress.",
      "Maintained and updated the Supplier's Rate Sheet.",
    ],
  },
  {
    date: 'Jan 2020 – Aug 2021',
    title: 'Administration & Client Services',
    company: 'Capitalwise Financial Services, Sydney, Australia',
    bullets: [
      'Provided administrative support to the Head of Client Services, including calling insurance providers to confirm benefits.',
      'Delivered client service that consistently met and exceeded expectations.',
      'Managed client files and paperwork, keeping documentation complete, accurate, and up to date.',
      'Drafted written communications tailored to client requirements, keeping messaging clear and concise.',
      'Filed and tracked incoming and outgoing emails, ensuring timely, appropriate responses.',
      'Took on additional administrative responsibilities to improve office efficiency.',
    ],
  },
];

const GRADIENT = 'linear-gradient(180deg, #a855f7, #ec4899, #f97316)';
const GRADIENT_DIAGONAL = 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)';

function ExperienceEntry({ role, index }: { role: Role; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-150px' });

  useEffect(() => {
    if (inView) setExpanded(true);
  }, [inView]);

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

      <button onClick={() => setExpanded((e) => !e)} className="w-full text-left group">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-white/90 transition-colors">
              {role.title}
            </h3>
            <p className="text-sm text-white/60">{role.company}</p>
          </div>
          {/* Always-tinted gradient badge so it reads as clickable at a
              glance, not just on hover — fills solid + rotates when open. */}
          <span
            className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-transform duration-300"
            style={{
              background: expanded
                ? GRADIENT_DIAGONAL
                : 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(236,72,153,0.25), rgba(249,115,22,0.25))',
              transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
            }}
          >
            <ChevronDown size={16} className="text-white" strokeWidth={2.5} />
          </span>
        </div>
      </button>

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
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute left-0 top-0 bottom-0 w-[2px] origin-top"
                style={{ background: GRADIENT }}
              />
              <ul className="space-y-3">
                {role.bullets.map((bullet, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.04, ease: 'easeOut' }}
                    className="flex items-start gap-2.5 text-sm text-white/60 leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5"
                      style={{ background: GRADIENT_DIAGONAL }}
                    />
                    {bullet}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
