import {
  QrCode,
  Sparkles,
  UtensilsCrossed,
  Smartphone,
  ArrowRight,
  Coffee,
  CreditCard,
  BookOpen,
  Droplets,
  Wrench,
  BedDouble,
  DoorOpen,
} from 'lucide-react';
import Reveal from './Reveal';

const PROCESS_STEPS = [
  {
    num: '1',
    icon: Smartphone,
    title: 'Scan QR',
    sub: 'Bedside card',
    bg: 'from-[#F59E0B] to-[#D97706]',
  },
  {
    num: '2',
    icon: QrCode,
    title: 'Pick Service',
    sub: 'Food or Care',
    bg: 'from-[#EC4899] to-[#E11D48]',
  },
  {
    num: '3',
    icon: DoorOpen,
    title: 'Delivered',
    sub: 'To your door',
    bg: 'from-[#10B981] to-[#15803D]',
  },
];

const FOOD_ICONS = [
  { icon: BookOpen, label: 'Live Menu', chipBg: 'from-[#FDE68A] to-[#F59E0B] text-[#451A03]' },
  { icon: UtensilsCrossed, label: 'Hot Meals', chipBg: 'from-[#FED7AA] to-[#D97706] text-[#431407]' },
  { icon: Coffee, label: 'Tea & Snacks', chipBg: 'from-[#FECACA] to-[#DC2626] text-[#450A0A]' },
  { icon: CreditCard, label: 'Pay at Checkout', chipBg: 'from-[#FDE68A] to-[#B45309] text-[#451A03]' },
];

const HOUSEKEEPING_ICONS = [
  { icon: Sparkles, label: 'Room Cleaning', chipBg: 'from-[#BBF7D0] to-[#15803D] text-[#052E16]' },
  { icon: BedDouble, label: 'Towels & Linen', chipBg: 'from-[#FDE68A] to-[#D97706] text-[#451A03]' },
  { icon: Droplets, label: 'Water & Kettle', chipBg: 'from-[#A7F3D0] to-[#0D9488] text-[#042F2E]' },
  { icon: Wrench, label: 'AC / Geyser Help', chipBg: 'from-[#FED7AA] to-[#B45309] text-[#431407]' },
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

      <div className="relative z-10 max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-wider mb-2 shadow-lg">
              <QrCode className="w-3.5 h-3.5" />
              In-Room QR Concierge
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              Scan &amp; Order From Your Room
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
          {/* LEFT: Classic Heritage-Luxury QR Photo */}
          <Reveal variant="left" className="lg:col-span-5">
            <div className="relative rounded-3xl p-2 bg-gradient-to-br from-[#FDE68A]/70 via-[#F59E0B]/50 to-[#10B981]/60 shadow-2xl">
              <div className="relative rounded-[20px] overflow-hidden bg-[#291D18] group">
                <div className="relative h-[220px] sm:h-[290px] lg:h-[330px] w-full overflow-hidden">
                  <img
                    src="/images/qr-room-service.jpg?v=2"
                    alt="Guest scanning bedside QR standee for food and housekeeping at Rudrik Stays"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                </div>

                <div className="animate-float-slow absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A121D]/95 backdrop-blur-md border border-[#FDE68A]/50 text-white text-[10px] sm:text-xs font-bold shadow-lg">
                  <Smartphone className="w-3.5 h-3.5 text-[#FDE68A]" />
                  <span>No App Needed</span>
                </div>

                <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                    Tarapith &amp; Purulia Rooms
                  </p>
                  <p className="font-serif-display text-base sm:text-xl font-bold text-white leading-tight">
                    1 Scan = Food + Housekeeping
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: Visual 1→2→3 Process Diagram + Visual Icon Cards */}
          <Reveal variant="right" className="lg:col-span-7">
            <div className="space-y-4">
              {/* Visual 1 → 2 → 3 Connected Flow */}
              <div className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-3 sm:p-4 shadow-xl">
                <div className="grid grid-cols-3 gap-2 sm:gap-3 relative">
                  {PROCESS_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    return (
                      <div key={step.num} className="relative flex flex-col items-center text-center">
                        <div className="relative">
                          <div
                            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br ${step.bg} text-white flex items-center justify-center shadow-lg`}
                          >
                            <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                          </div>
                          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-white text-[#291D18] text-[10px] font-extrabold flex items-center justify-center shadow-sm">
                            {step.num}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm font-bold text-white mt-2 leading-tight">
                          {step.title}
                        </p>
                        <p className="text-[10px] sm:text-[11px] text-[#FDE68A] font-medium">
                          {step.sub}
                        </p>

                        {idx < PROCESS_STEPS.length - 1 && (
                          <ArrowRight className="hidden sm:block absolute -right-3 top-4 w-4 h-4 text-[#FDE68A]/80" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Compact Visual Feature Grids (Matched to Rudrik Crimson-Gold & Forest-Emerald) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* QR Food Ordering — Signature Tarapith Crimson & Gold */}
                <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#7A121D] via-[#8F1D27] to-[#B45309] p-4 sm:p-5 border-2 border-[#FDE68A]/75 shadow-[0_18px_40px_-10px_rgba(122,18,29,0.5)] hover:-translate-y-1 transition-all duration-300">
                  <div
                    className="pointer-events-none -top-10 -right-10 absolute w-28 h-28 rounded-full bg-[#FDE68A]/20 blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-md border border-[#FDE68A]/40 flex items-center justify-center text-[#FDE68A] shadow-sm">
                        <UtensilsCrossed className="w-4 h-4" />
                      </span>
                      <h3 className="font-serif-display text-base sm:text-lg font-bold text-white">
                        QR Food Ordering
                      </h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FDE68A] text-[#5E0B14] text-[9px] font-extrabold uppercase shadow-sm">
                      Dining
                    </span>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 gap-2.5">
                    {FOOD_ICONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="rounded-2xl bg-black/20 hover:bg-black/30 backdrop-blur-md border border-[#FDE68A]/20 p-2.5 flex flex-col items-center text-center gap-1.5 transition-all hover:scale-[1.03]"
                        >
                          <span
                            className={`w-8 h-8 rounded-xl bg-gradient-to-br ${item.chipBg} flex items-center justify-center shadow-md`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="text-[11px] font-bold text-white leading-tight">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* QR Housekeeping — Signature Purulia Forest & Emerald */}
                <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1B3B2B] via-[#15803D] to-[#0F766E] p-4 sm:p-5 border-2 border-[#86EFAC]/65 shadow-[0_18px_40px_-10px_rgba(21,128,61,0.45)] hover:-translate-y-1 transition-all duration-300">
                  <div
                    className="pointer-events-none -top-10 -right-10 absolute w-28 h-28 rounded-full bg-[#86EFAC]/20 blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-2 mb-3.5">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-xl bg-white/15 backdrop-blur-md border border-[#86EFAC]/40 flex items-center justify-center text-[#BBF7D0] shadow-sm">
                        <Sparkles className="w-4 h-4" />
                      </span>
                      <h3 className="font-serif-display text-base sm:text-lg font-bold text-white">
                        QR Housekeeping
                      </h3>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#BBF7D0] text-[#14532D] text-[9px] font-extrabold uppercase shadow-sm">
                      Room Care
                    </span>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 gap-2.5">
                    {HOUSEKEEPING_ICONS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.label}
                          className="rounded-2xl bg-black/20 hover:bg-black/30 backdrop-blur-md border border-[#86EFAC]/20 p-2.5 flex flex-col items-center text-center gap-1.5 transition-all hover:scale-[1.03]"
                        >
                          <span
                            className={`w-8 h-8 rounded-xl bg-gradient-to-br ${item.chipBg} flex items-center justify-center shadow-md`}
                          >
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="text-[11px] font-bold text-white leading-tight">
                            {item.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
