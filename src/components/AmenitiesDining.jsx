import {
  QrCode,
  Sparkles,
  UtensilsCrossed,
  CheckCircle2,
  Smartphone,
  Clock,
  Coffee,
} from 'lucide-react';
import Reveal from './Reveal';

const STEPS = [
  { num: '01', label: 'Scan Room QR', color: 'from-[#7A121D] to-[#B45309]' },
  { num: '02', label: 'Pick Food or Care', color: 'from-[#D97706] to-[#F59E0B]' },
  { num: '03', label: 'Served to Door', color: 'from-[#15803D] to-[#10B981]' },
];

export default function AmenitiesDining() {
  return (
    <section className="relative overflow-hidden py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#5E0B14] via-[#7A121D] to-[#1B3B2B] text-white">
      {/* Subtle Warm Gold & Emerald Ambient Orbs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/20 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#10B981]/20 blur-3xl animate-float-reverse"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#B45309]/80 to-[#D97706]/80 border border-[#FDE68A]/50 text-[#FEF3C7] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2.5 shadow-md">
              <QrCode className="w-3.5 h-3.5" />
              In-Room Digital Concierge
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              QR Food Ordering &amp; Housekeeping
            </h2>
            <p className="text-xs sm:text-sm text-white/85 mt-1.5">
              Classic hospitality meets effortless comfort — scan your room&apos;s QR standee for fresh meals and instant room care
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
          {/* LEFT: Classic Heritage-Luxury QR Photo Frame */}
          <Reveal variant="left" className="lg:col-span-6">
            <div className="relative rounded-3xl p-2 bg-gradient-to-br from-[#FDE68A]/60 via-[#D97706]/40 to-[#86EFAC]/50 shadow-2xl">
              <div className="relative rounded-[20px] overflow-hidden bg-[#291D18] group">
                <div className="relative h-[240px] sm:h-[320px] lg:h-[360px] w-full overflow-hidden">
                  <img
                    src="/images/qr-room-service.jpg?v=2"
                    alt="Guest scanning gold-and-mahogany in-room QR dining standee at Rudrik Stays"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                </div>

                {/* Top Floating Badge */}
                <div className="animate-float-slow absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A121D]/95 backdrop-blur-md border border-[#FDE68A]/50 text-white text-[10px] sm:text-xs font-bold shadow-lg">
                  <Smartphone className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>Scan With Any Phone Camera</span>
                </div>

                {/* Bottom Overlay Banner */}
                <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                      Tarapith &amp; Purulia Suites
                    </p>
                    <p className="font-serif-display text-base sm:text-xl font-bold text-white leading-tight">
                      Zero Calls &bull; Instant Room Service
                    </p>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#15803D]/95 border border-[#86EFAC]/50 text-white text-[11px] font-bold shadow-md">
                    <Clock className="w-3 h-3 text-[#BBF7D0]" />
                    20-Min Delivery
                  </span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: 2 Colorful Classic QR Cards + 3-Step Flow */}
          <Reveal variant="right" className="lg:col-span-6">
            <div className="space-y-3.5 sm:space-y-4">
              {/* Card 1: QR Food Ordering */}
              <div className="group rounded-3xl bg-gradient-to-br from-[#FFFDFB] via-[#FFF9F2] to-[#FEF3C7]/70 text-[#291D18] p-4 sm:p-5 border-2 border-[#FDE68A] shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7A121D] via-[#B45309] to-[#D97706] text-white flex items-center justify-center shadow-lg shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                    <UtensilsCrossed className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#7A121D]">
                        QR Food Ordering
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#7A121D] text-[#FDE68A] text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                        Live Menu
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C4B45] mt-1 leading-relaxed">
                      Browse dishes, order breakfast, Bengali thalis, snacks, or hot tea directly to your room.
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {['Freshly Cooked', 'Tea & Snacks', 'In-Room Dining'].map((chip) => (
                        <span
                          key={chip}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#F59E0B]/40 text-[10px] sm:text-[11px] font-bold text-[#291D18]"
                        >
                          <Coffee className="w-3 h-3 text-[#D97706]" />
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: QR Housekeeping Services */}
              <div className="group rounded-3xl bg-gradient-to-br from-[#FCFFFD] via-[#F0FDF4] to-[#D1FAE5]/70 text-[#291D18] p-4 sm:p-5 border-2 border-[#86EFAC] shadow-xl hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1B3B2B] via-[#15803D] to-[#10B981] text-white flex items-center justify-center shadow-lg shrink-0 group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#1B3B2B]">
                        QR Housekeeping Service
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#15803D] text-white text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                        1-Tap Care
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5C4B45] mt-1 leading-relaxed">
                      Request room cleaning, fresh towels, crisp linen change, drinking water, or toiletries anytime.
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {['Room Cleaning', 'Fresh Towels & Linen', 'Water & Toiletries'].map(
                        (chip) => (
                          <span
                            key={chip}
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white border border-[#10B981]/40 text-[10px] sm:text-[11px] font-bold text-[#291D18]"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#15803D]" />
                            {chip}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3-Step How It Works Strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-1">
                {STEPS.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-2.5 sm:p-3 text-center"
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
        </div>
      </div>
    </section>
  );
}
