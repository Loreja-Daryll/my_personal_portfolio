import { Clock, Video, CalendarDays, Check } from 'lucide-react';

// CONTACT / DISCOVERY CALL PAGE — Sheena wanted this to look exactly like
// a reference booking screen she found (gold calendar UI with a day grid,
// time slots, and a confirm button). Per her explicit instruction, this is
// NOT a real functioning booking system, every clickable element here
// (day, time slot, confirm button) just redirects to her actual Calendly
// link. No date logic, no booking state, no backend, that's intentional.
//
// IMPORTANT — fill in your real Calendly link below before this ships:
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

function buildCalendarGrid(year: number, month: number) {
  // month is 0-indexed (0 = January)
  const firstDay = new Date(year, month, 1).getDay(); // 0 = Sunday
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
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-sm md:text-base text-white/70 leading-relaxed">
          A 30-minute conversation to figure out what's slowing your
          business down, and what to do about it.
        </p>
      </div>

      <div className="max-w-4xl mx-auto rounded-2xl border border-white/10 bg-[#120d16]/70 backdrop-blur-xl p-6 md:p-10 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10">
        {/* LEFT — info panel */}
        <div>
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
                <Check size={15} className="text-white/50 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — calendar + time slots + confirm. Every interactive
            element here redirects to Calendly, per Sheena's instruction —
            there's no real date/time selection logic on purpose. */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div className="font-serif-accent italic text-lg text-white">{monthLabel}</div>
          </div>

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
                <button
                  key={i}
                  onClick={goToCalendly}
                  className={`aspect-square rounded-lg text-sm transition-all ${
                    isToday
                      ? 'text-white font-medium'
                      : 'text-white/70 border border-white/10 hover:border-white/30 hover:bg-white/5'
                  }`}
                  style={
                    isToday
                      ? { background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)' }
                      : undefined
                  }
                >
                  {day}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
            {TIME_SLOTS.map((slot, i) => (
              <button
                key={slot}
                onClick={goToCalendly}
                className={`text-sm py-3 rounded-full border transition-all ${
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
              </button>
            ))}
          </div>

          <button
            onClick={goToCalendly}
            className="w-full text-center text-white text-sm font-medium tracking-wide uppercase py-4 rounded-full hover:opacity-90 hover:scale-[1.01] transition-all"
            style={{ background: 'linear-gradient(135deg, #a855f7, #ec4899, #f97316)' }}
          >
            Confirm Discovery Call
          </button>
        </div>
      </div>
    </section>
  );
}
