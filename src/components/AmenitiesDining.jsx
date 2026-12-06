import {
  QrCode,
  Sparkles,
  UtensilsCrossed,
  CheckCircle2,
  Smartphone,
  Clock,
} from 'lucide-react';
import Reveal from './Reveal';

const FOOD_FEATURES = [
  'Browse live menu with prices & chef specials right on your phone',
  'Order morning tea, breakfast, Bengali thalis, snacks & dinner',
  'Add Pure Veg, Jain, spice-level or kid-friendly kitchen notes',
  'Freshly cooked & delivered hot to your room or cottage door',
  'Easy billing — pay via UPI or settle seamlessly at check-out',
];

const HOUSEKEEPING_FEATURES = [
  'Schedule instant room cleaning & sanitization while you step out',
  'Request fresh bath towels, extra pillows & crisp bedsheet change',
  'Order packaged drinking water, kettle refills & bathroom toiletries',
  'Instant reception alert for AC, hot-water geyser, or Wi-Fi help',
];

const STEPS = [
  { num: '01', label: 'Scan Room QR', color: 'from-[#F59E0B] to-[#D97706]' },
  { num: '02', label: 'Order Food or Care', color: 'from-[#EC4899] to-[#E11D48]' },
  { num: '03', label: 'Delivered to Door', color: 'from-[#10B981] to-[#15803D]' },
];

export default function AmenitiesDining() {
  return (
    <section className="relative overflow-hidden py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#4A0810] via-[#7A121D] to-[#1B3B2B] text-white">
      {/* Ambient Colorful Orbs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/25 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#10B981]/25 blur-3xl animate-float-reverse"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-wider mb-2.5 shadow-lg">
              <QrCode className="w-3.5 h-3.5" />
              In-Room Digital Concierge
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              QR Food Ordering &amp; Housekeeping
            </h2>
            <p className="text-xs sm:text-sm text-white/85 mt-1.5">
              Scan the bedside QR standee in your room — order fresh meals, customize dishes, or request instant housekeeping without making a single call
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
          {/* LEFT: Classic Heritage-Luxury QR Photo Frame + 3-Step Flow */}
          <Reveal variant="left" className="lg:col-span-5">
            <div className="space-y-3.5">
              <div className="relative rounded-3xl p-2 bg-gradient-to-br from-[#FDE68A]/70 via-[#F59E0B]/50 to-[#10B981]/60 shadow-2xl">
                <div className="relative rounded-[20px] overflow-hidden bg-[#291D18] group">
                  <div className="relative h-[230px] sm:h-[300px] lg:h-[340px] w-full overflow-hidden">
                    <img
                      src="/images/qr-room-service.jpg?v=2"
                      alt="Guest scanning gold-and-mahogany in-room QR dining standee at Rudrik Stays"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                  </div>

                  {/* Top Floating Badge */}
                  <div className="animate-float-slow absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A121D]/95 backdrop-blur-md border border-[#FDE68A]/50 text-white text-[10px] sm:text-xs font-bold shadow-lg">
                    <Smartphone className="w-3.5 h-3.5 text-[#FDE68A]" />
                    <span>No App Download Needed</span>
                  </div>

                  {/* Bottom Overlay Banner */}
                  <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                        In Every Room &amp; Cottage
                      </p>
                      <p className="font-serif-display text-base sm:text-xl font-bold text-white leading-tight">
                        Scan Once &bull; Zero Waiting
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#15803D]/95 border border-[#86EFAC]/50 text-white text-[10px] sm:text-[11px] font-bold shadow-md">
                      <Clock className="w-3 h-3 text-[#BBF7D0]" />
                      Fast Service
                    </span>
                  </div>
                </div>
              </div>

              {/* 3-Step Visual Strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
                {STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-2.5 text-center shadow-md"
                  >
                    <span
                      className={`inline-flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br ${step.color} text-white text-[10px] font-extrabold shadow-sm mb-1`}
                    >
                      {step.num}
                    </span>
                    <p className="text-[10px] sm:text-xs font-bold text-white leading-tight">
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* RIGHT: Two Rich, Vibrant, Full-Color Explanation Cards */}
          <Reveal variant="right" className="lg:col-span-7">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Vibrant Sunset Amber-to-Crimson QR Food Ordering Card */}
              <div className="group rounded-3xl bg-gradient-to-br from-[#B45309] via-[#C2410C] to-[#7A121D] text-white p-5 sm:p-6 border-2 border-[#FDE68A]/70 shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-[#FDE68A]/50 text-[#FDE68A] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform">
                      <UtensilsCrossed className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#FDE68A] text-[#7A121D] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                      Live Room Menu
                    </span>
                  </div>

                  <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-white">
                    QR Food Ordering
                  </h3>
                  <p className="text-xs text-[#FEF3C7] mt-1 font-medium">
                    What happens when you scan the dining QR:
                  </p>

                  <ul className="mt-3.5 space-y-2 text-xs sm:text-[13px] text-white/95">
                    {FOOD_FEATURES.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#FDE68A] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] font-bold text-[#FDE68A]">
                  <span>Breakfast &bull; Lunch &bull; Dinner</span>
                  <span>Tarapith &amp; Purulia</span>
                </div>
              </div>

              {/* Card 2: Vibrant Emerald-to-Teal QR Housekeeping Card */}
              <div className="group rounded-3xl bg-gradient-to-br from-[#0F766E] via-[#15803D] to-[#1B3B2B] text-white p-5 sm:p-6 border-2 border-[#86EFAC]/70 shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-[#86EFAC]/50 text-[#BBF7D0] flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#BBF7D0] text-[#14532D] text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                      1-Tap Room Care
                    </span>
                  </div>

                  <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-white">
                    QR Housekeeping
                  </h3>
                  <p className="text-xs text-[#D1FAE5] mt-1 font-medium">
                    Instant care requests straight to our floor staff:
                  </p>

                  <ul className="mt-3.5 space-y-2 text-xs sm:text-[13px] text-white/95">
                    {HOUSEKEEPING_FEATURES.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#86EFAC] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 pt-3 border-t border-white/20 flex items-center justify-between text-[11px] font-bold text-[#BBF7D0]">
                  <span>Clean &bull; Fresh &bull; Prompt</span>
                  <span>24&times;7 Desk Support</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
