import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer id="contact" className="relative w-full py-16 px-6 flex justify-center items-center overflow-hidden">
      {/* Background ambient light glow para sa premium modern feel */}
      <div 
        className="absolute inset-0 pointer-events-none flex justify-center items-center opacity-30 blur-3xl"
        aria-hidden="true"
      >
        <div 
          className="w-80 h-32 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.6) 0%, rgba(236,72,153,0.3) 50%, transparent 100%)' }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative z-10 w-full flex justify-center items-center"
      >
        <Link
  to="/contact"
  /* w-full sa mobile, tapos w-[320px] o w-1/3 sa desktop para medyo mahaba at maayos tingnan */
  className="w-full max-w-[px] sm:w-1/3 text-center text-white text-sm font-medium px-8 py-3.5 rounded-full hover:opacity-90 hover:scale-[1.03] transition-all border border-white/20 backdrop-blur-md"
  style={{ 
    background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)',
    boxShadow: '0 8px 24px rgba(168, 85, 247, 0.35)'
  }}
>
  Book a Call
</Link>
      </motion.div>
    </footer>
  );
}