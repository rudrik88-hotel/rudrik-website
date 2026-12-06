import {
  UtensilsCrossed,
  Building2,
  Wind,
  Trees,
  QrCode,
  Sparkles,
  Smartphone,
  Coffee,
} from 'lucide-react';
import Reveal from './Reveal';

const QUICK_COMFORTS = [
  {
    icon: Building2,
    badgeBg: 'from-[#A855F7] to-[#7E22CE]',
    title: 'Glass Lift & Family Suites',
    sub: 'Hotel Rudrik, Tarapith',
  },
  {
    icon: Wind,
    badgeBg: 'from-[#38BDF8] to-[#0284C7]',
    title: 'AC, Geyser & Power Backup',
    sub: 'Pre-Check-In Verified',
  },
  {
    icon: UtensilsCrossed,
    badgeBg: 'from-[#FB7185] to-[#E11D48]',
    title: 'Homestyle Meals & Bonfire',
    sub: 'Tarapith & Purulia',
  },
  {
    icon: Trees,
    badgeBg: 'from-[#22C55E] to-[#15803D]',
    title: '500 sq. ft. Eco-Cottages',
    sub: 'Free Purulia Breakfast',
  },
];

export default function AmenitiesDining() {
  return (
    <section className="relative overflow-hidden py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#4A0810] via-[#7A121D] to-[#1B3B2B] text-white">
      {/* Ambient Animated Glows */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/20 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#10B981]/20 blur-3xl animate-float-reverse"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#FDE68A]/40 text-[#FDE68A] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
              <QrCode className="w-3.5 h-3.5" />
              Smart In-Room QR Hospitality
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              QR Dining, Housekeeping &amp; Comforts
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-1.5">
              Every room features a bedside QR standee — scan once to order food, book room service, or request housekeeping
            </p>
          </div>
        </Reveal>

        {/* Main Visual QR Showcase + Services */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 items-center">
          {/* LEFT: Photorealistic In-Room QR Standee Image + Floating Animated Badges */}
          <Reveal variant="left" className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border-2 border-[#FDE68A]/50 shadow-2xl bg-[#291D18] group">
              <div className="relative h-[230px] sm:h-[310px] lg:h-[350px] w-full overflow-hidden">
                <img
                  src="/images/qr-room-service.jpg"
                  alt="Bedside QR code standee for in-room food ordering and housekeeping at Rudrik Stays"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
              </div>

              {/* Floating Badge 1 (Top Left) */}
              <div className="animate-float-slow absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#7A121D]/95 backdrop-blur-md border border-[#FDE68A]/45 text-white text-[10px] sm:text-xs font-bold shadow-lg">
                <Smartphone className="w-3.5 h-3.5 text-[#FDE68A]" />
                <span>Scan Bedside QR &bull; No App Needed</span>
              </div>

              {/* Bottom Overlay Caption + Floating Action Chips */}
              <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                    In Every Room &amp; Cottage
                  </p>
                  <p className="font-serif-display text-base sm:text-xl font-bold text-white leading-tight">
                    Order Food &amp; Housekeeping in 1 Scan
                  </p>
                </div>
                <div className="animate-float-reverse inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#15803D]/95 border border-[#86EFAC]/45 text-white text-[10px] sm:text-xs font-bold shadow-md">
                  <Coffee className="w-3.5 h-3.5 text-[#BBF7D0]" />
                  <span>Instant Room Service</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* RIGHT: 2 Featured QR Service Cards + 4 Compact Colorful Comfort Tiles */}
          <Reveal variant="right" className="lg:col-span-6">
            <div className="space-y-3.5 sm:space-y-4">
              {/* Two Prominent QR Service Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
                <div className="group rounded-2xl bg-gradient-to-br from-[#FFFDFB] to-[#FFF5EB] text-[#291D18] p-4 sm:p-5 border-2 border-[#FDE68A]/70 shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:rotate-3 transition-transform">
                      <QrCode className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10px] font-extrabold uppercase tracking-wider">
                      Live Menu
                    </span>
                  </div>
                  <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18]">
                    QR Food Ordering
                  </h3>
                  <p className="text-xs text-[#5C4B45] mt-1 leading-relaxed">
                    Browse our live menu &amp; order hot meals, Bengali thalis, snacks, or tea directly to your room.
                  </p>
                </div>

                <div className="group rounded-2xl bg-gradient-to-br from-[#FCFFFD] to-[#ECFDF5] text-[#291D18] p-4 sm:p-5 border-2 border-[#86EFAC]/70 shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#10B981] to-[#15803D] text-white flex items-center justify-center shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#D1FAE5] text-[#15803D] text-[10px] font-extrabold uppercase tracking-wider">
                      1-Tap Care
                    </span>
                  </div>
                  <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18]">
                    QR Housekeeping
                  </h3>
                  <p className="text-xs text-[#5C4B45] mt-1 leading-relaxed">
                    Request room cleaning, fresh towels, linen change, water, or extra pillows anytime via QR.
                  </p>
                </div>
              </div>

              {/* 4 Compact Colorful Comforts */}
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {QUICK_COMFORTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="group rounded-2xl bg-white/10 hover:bg-white/16 backdrop-blur-md border border-white/15 hover:border-[#FDE68A]/45 p-3 sm:p-3.5 flex items-center gap-2.5 sm:gap-3 transition-all duration-300 hover:-translate-y-0.5"
                    >
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br ${item.badgeBg} text-white flex items-center justify-center shadow-md shrink-0 group-hover:scale-110 transition-transform`}
                      >
                        <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-serif-display text-xs sm:text-sm font-bold text-white leading-tight truncate">
                          {item.title}
                        </p>
                        <p className="text-[10px] text-[#FDE68A]/90 truncate mt-0.5">
                          {item.sub}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
