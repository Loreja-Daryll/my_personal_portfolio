import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTopHighlight from './SectionTopHighlight';

// Stats line below is a PLACEHOLDER — Sheena must confirm real numbers
// before this ships. Never invent a number.

export default function Footer() {
  return (
    <footer id="contact" className="relative w-full px-6 md:px-14 py-16">
      <SectionTopHighlight />
      {/* No divider line here at all — matching the reference Sheena liked,
          where sections separate purely through spacing/padding, not a
          visible border. A literal border-t used to draw a hard horizontal
          line right here, which is what read as a "line break" on scroll. */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="pt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <p className="text-sm text-white/60">
          Have a system that needs building or a site that needs fixing?{' '}
          <Link
            to="/contact"
            className="font-medium underline decoration-transparent hover:decoration-current transition-all"
            style={{
              backgroundImage: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Let's talk about it
          </Link>
        </p>

        <p className="text-xs text-white/40">
          {/* PLACEHOLDER — confirm real numbers with Sheena */}
          6 websites built &bull; 7 years of experience
        </p>
      </motion.div>
    </footer>
  );
}
