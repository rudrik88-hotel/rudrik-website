import {
  UtensilsCrossed,
  Building2,
  Wind,
  Trees,
  Laptop,
  QrCode,
  Sparkles,
  Car,
  CheckCircle2,
  BellRing,
} from 'lucide-react';
import Reveal from './Reveal';

const AMENITIES = [
  {
    icon: QrCode,
    badgeBg: 'from-[#F59E0B] to-[#D97706]',
    pillClass: 'bg-[#FEF3C7]/20 text-[#FDE68A] border-[#FDE68A]/30',
    title: 'In-Room QR Food Ordering',
    location: 'Tarapith & Purulia',
    description:
      'Scan the bedside QR code to browse our menu and order fresh meals, tea, or snacks straight to your room.',
  },
  {
    icon: Sparkles,
    badgeBg: 'from-[#10B981] to-[#15803D]',
    pillClass: 'bg-[#D1FAE5]/20 text-[#86EFAC] border-[#86EFAC]/30',
    title: 'Express Housekeeping',
    location: 'On-Demand Service',
    description:
      'Request room cleaning, fresh towels, linen refresh, or extra toiletries anytime via QR or reception.',
  },
  {
    icon: UtensilsCrossed,
    badgeBg: 'from-[#FB7185] to-[#E11D48]',
    pillClass: 'bg-[#FFE4E6]/20 text-[#FDA4AF] border-[#FDA4AF]/30',
    title: 'Dine-In & Homestyle Meals',
    location: 'Tarapith & Purulia',
    description:
      'Clean family dining in Tarapith and freshly cooked homestyle Bengali meals & evening bonfire in Purulia.',
  },
  {
    icon: Building2,
    badgeBg: 'from-[#A855F7] to-[#7E22CE]',
    pillClass: 'bg-[#F3E8FF]/20 text-[#E9D5FF] border-[#E9D5FF]/30',
    title: 'Senior-Friendly Elevator',
    location: 'Hotel Rudrik, Tarapith',
    description:
      'Dedicated glass lift and interconnected Family Suites for effortless comfort for elders and kids.',
  },
  {
    icon: Wind,
    badgeBg: 'from-[#38BDF8] to-[#0284C7]',
    pillClass: 'bg-[#E0F2FE]/20 text-[#BAE6FD] border-[#BAE6FD]/30',
    title: 'AC, Geyser & Power Backup',
    location: 'Pre-Check-In Verified',
    description:
      'Every room is inspected before arrival for AC cooling, 24×7 hot water geysers, and uninterrupted power.',
  },
  {
    icon: Trees,
    badgeBg: 'from-[#22C55E] to-[#15803D]',
    pillClass: 'bg-[#DCFCE7]/20 text-[#86EFAC] border-[#86EFAC]/30',
    title: 'Quiet Hilltop Eco-Cottages',
    location: 'Rudrik Nature Camp, Purulia',
    description:
      '500 sq. ft. peaceful cottages amidst Ajodhya Hill greenery with complimentary morning breakfast.',
  },
  {
    icon: Laptop,
    badgeBg: 'from-[#F97316] to-[#C2410C]',
    pillClass: 'bg-[#FFEDD5]/20 text-[#FDBA74] border-[#FDBA74]/30',
    title: 'Wi-Fi & Executive Work Desk',
    location: 'Hotel Rudrik, Tarapith',
    description:
      'Dedicated work desk and high-speed connectivity in Executive Suites for peaceful remote stays.',
  },
  {
    icon: Car,
    badgeBg: 'from-[#14B8A6] to-[#0F766E]',
    pillClass: 'bg-[#CCFBF1]/20 text-[#99F6E4] border-[#99F6E4]/30',
    title: '24×7 Front Desk & Parking',
    location: 'Both Properties',
    description:
      'Round-the-clock temple/sightseeing assistance, attentive bell-desk support, and safe on-site parking.',
  },
];

export default function AmenitiesDining() {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#4A0810] via-[#7A121D] to-[#1B3B2B] text-white">
      {/* Ambient Colorful Orbs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#10B981]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#FDE68A]/35 text-[#FDE68A] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2.5">
              <BellRing className="w-3.5 h-3.5" />
              Smart Hospitality &amp; Comforts
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              Amenities, QR Dining &amp; Housekeeping
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-2">
              Modern in-room QR convenience paired with warm Bengali hospitality across Tarapith &amp; Purulia
            </p>
          </div>
        </Reveal>

        {/* Featured Smart Service Highlight Banner */}
        <Reveal>
          <div className="mb-6 sm:mb-8 rounded-3xl bg-gradient-to-r from-[#FFFDF9] via-[#FFF8EE] to-[#ECFDF5] text-[#291D18] p-4 sm:p-6 shadow-2xl border-2 border-[#FDE68A]/60 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#7A121D] to-[#D97706] text-white flex items-center justify-center shadow-md shrink-0">
                <QrCode className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10px] font-extrabold uppercase tracking-wider mb-1">
                  Scan &amp; Order From Bed
                </span>
                <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18]">
                  Contactless QR Food Ordering
                </h3>
                <p className="text-xs sm:text-sm text-[#5C4B45] mt-1 leading-relaxed">
                  No waiting on calls — scan your in-room QR code to order breakfast, lunch, evening snacks, or hot tea directly to your room.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 md:border-l md:border-[#DFCBB9] md:pl-6">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1B3B2B] to-[#15803D] text-white flex items-center justify-center shadow-md shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D1FAE5] text-[#15803D] text-[10px] font-extrabold uppercase tracking-wider mb-1">
                  One-Tap Room Care
                </span>
                <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18]">
                  Express Housekeeping &amp; Linen Care
                </h3>
                <p className="text-xs sm:text-sm text-[#5C4B45] mt-1 leading-relaxed">
                  Request room sanitization, fresh towels, extra bedding, or hot-water assistance anytime through our QR service or 24×7 desk.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 8 Colorful Amenity Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {AMENITIES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 55}>
                <div className="h-full bg-white/10 hover:bg-white/16 backdrop-blur-md rounded-2xl border border-white/15 hover:border-[#FDE68A]/45 p-3.5 sm:p-5 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-3 shadow-lg">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${item.badgeBg} text-white flex items-center justify-center shadow-md shrink-0`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className={`hidden sm:inline-block px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase tracking-wider truncate ${item.pillClass}`}
                      >
                        {item.location}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-sm sm:text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-white/80 leading-relaxed mt-1.5">
                      {item.description}
                    </p>
                  </div>

                  <span className="sm:hidden inline-block text-[9px] font-bold uppercase tracking-wider text-[#FDE68A]">
                    {item.location}
                  </span>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
