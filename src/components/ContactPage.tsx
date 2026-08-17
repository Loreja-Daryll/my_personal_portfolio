import { motion } from 'framer-motion';
import { Clock, Video, CalendarDays, Check, ArrowRight } from 'lucide-react';
import SectionTopHighlight from './SectionTopHighlight';

// CONTACT / DISCOVERY CALL PAGE — PREMIUM PASS. Sheena asked for this page
// to feel more premium, matching the polish level of the rest of the site
// (gradient-bordered glass card like Stats, animated entrance, hover
// glows, staggered calendar reveal). Every clickable element STILL
// redirects to Calendly, per her explicit instruction — no real date/time
// logic, that hasn't changed, this pass is purely visual/motion polish.
//
// IMPORTANT — this is her real Calendly link, already filled in:
const CALENDLY_URL = 'https://calendly.com/laguertasheena-work/30min';

function goToCalendly() {
  window.location.href = CALENDLY_URL;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

const TIME_SLOTS = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
];

const GRADIENT = 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)';

function buildCalendarGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

export default function ContactPage() {
  const today = new Date();
  const cells = buildCalendarGrid(today.getFullYear(), today.getMonth());
  const monthLabel = today.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <section className="relative min-h-screen w-full px-6 md:px-14 pt-32 pb-20">
      <SectionTopHighlight />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center max-w-2xl mx-auto mb-4"
      >
        <span className="inline-block bg-white/10 text-white/80 text-xs font-medium tracking-wide px-4 py-2 rounded-full mb-6">
          Let's talk
        </span>
        <p className="text-sm md:text-base text-white/70 leading-relaxed">
          A 30-minute conversation to figure out what's slowing your
          business down, and what to do about it.
        </p>
      </motion.div>

      {/* GRADIENT-BORDERED GLASS CARD — same technique as the Stats
          section (1px padding wrapper revealing a gradient border), plus
          a soft ambient glow behind the whole card for depth. */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
        className="relative max-w-4xl mx-auto mt-12"
      >
        <div
          className="absolute -inset-6 rounded-[32px] opacity-25 blur-3xl pointer-events-none"
          style={{ background: GRADIENT }}
        />

        <div className="relative rounded-2xl p-[1px]" style={{ background: 'linear-gradient(135deg, rgba(168,85,247,0.4), rgba(236,72,153,0.4), rgba(249,115,22,0.4))' }}>
          <div className="rounded-2xl bg-[#120d16]/85 backdrop-blur-xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
            {/* LEFT — info panel */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
            >
              <h1 className="font-serif-accent italic text-3xl md:text-4xl text-white mb-6">
                Discovery Call
              </h1>

              <div className="space-y-3 mb-8">
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <Clock size={16} className="text-white/50" />
                  30 minutes
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <Video size={16} className="text-white/50" />
                  Google Meet
                </div>
                <div className="flex items-center gap-2 text-sm text-white/80">
                  <CalendarDays size={16} className="text-white/50" />
                  Mon &mdash; Sat
                </div>
              </div>

              <div className="space-y-3">
                {['Operations audit', 'Bottleneck mapping', 'Custom automation plan'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-white/80">
                    <span
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: GRADIENT }}
                    >
                      <Check size={10} className="text-white" strokeWidth={3} />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* RIGHT — calendar + time slots + confirm */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
            >
              <div className="font-serif-accent italic text-lg text-white mb-4">{monthLabel}</div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {WEEKDAYS.map((d, i) => (
                  <div key={i} className="text-center text-xs text-white/40 py-1">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1 mb-8">
                {cells.map((day, i) => {
                  if (day === null) return <div key={i} />;
                  const isToday = day === today.getDate();
                  return (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.5 + i * 0.008, ease: 'easeOut' }}
                      onClick={goToCalendly}
                      className={`aspect-square rounded-lg text-sm transition-all hover:scale-[1.08] ${
                        isToday
                          ? 'text-white font-medium shadow-[0_4px_16px_rgba(168,85,247,0.5)]'
                          : 'text-white/70 border border-white/10 hover:border-white/30 hover:bg-white/5'
                      }`}
                      style={
                        isToday
                          ? { background: GRADIENT }
                          : undefined
                      }
                    >
                      {day}
                    </motion.button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
                {TIME_SLOTS.map((slot, i) => (
                  <motion.button
                    key={slot}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.7 + i * 0.05, ease: 'easeOut' }}
                    onClick={goToCalendly}
                    className={`text-sm py-3 rounded-full border transition-all hover:scale-[1.03] ${
                      i === 0
                        ? 'text-white'
                        : 'text-white/70 border-white/10 hover:border-white/30 hover:bg-white/5'
                    }`}
                    style={
                      i === 0
                        ? {
                            borderColor: 'transparent',
                            backgroundImage:
                              'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(236,72,153,0.25), rgba(249,115,22,0.25))',
                            borderWidth: 1,
                            borderStyle: 'solid',
                          }
                        : undefined
                    }
                  >
                    {slot}
                  </motion.button>
                ))}
              </div>

              {/* FEATURED GLOW on the confirm button — same technique used
                  on the hero's primary CTA: a soft rounded-rectangle glow
                  behind it, larger than the button, heavily blurred. */}
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-full pointer-events-none opacity-50 blur-xl"
                  style={{ background: GRADIENT }}
                />
                <button
                  onClick={goToCalendly}
                  className="relative w-full flex items-center justify-center gap-2 text-center text-white text-sm font-medium tracking-wide uppercase py-4 rounded-full hover:opacity-90 hover:scale-[1.01] transition-all shadow-[0_8px_24px_rgba(168,85,247,0.4)]"
                  style={{ background: GRADIENT }}
                >
                  Confirm Discovery Call
                  <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
