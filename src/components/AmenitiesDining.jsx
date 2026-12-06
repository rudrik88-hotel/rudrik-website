import { useState } from 'react';
import {
  UtensilsCrossed,
  Building2,
  Wind,
  Trees,
  QrCode,
  Sparkles,
  CheckCircle2,
  BellRing,
} from 'lucide-react';
import Reveal from './Reveal';

const AMENITIES = [
  {
    id: 'qr-dining',
    icon: QrCode,
    badgeBg: 'from-[#F59E0B] to-[#D97706]',
    cardGlow: 'from-[#FEF3C7]/25 to-[#D97706]/10 border-[#FDE68A]/55',
    tag: 'Scan & Order From Bed',
    title: 'QR Food Ordering',
    shortDesc: 'Scan the bedside QR code to order hot meals, snacks & tea straight to your room.',
    perks: ['Live Digital Menu', 'Room Delivery', 'Zero Call Waiting'],
    property: 'Tarapith & Purulia',
  },
  {
    id: 'housekeeping',
    icon: Sparkles,
    badgeBg: 'from-[#10B981] to-[#15803D]',
    cardGlow: 'from-[#D1FAE5]/25 to-[#15803D]/10 border-[#86EFAC]/55',
    tag: 'One-Tap Room Care',
    title: 'Express Housekeeping',
    shortDesc: 'Request room sanitization, fresh towels, or crisp linen refresh anytime.',
    perks: ['Fresh Towels', 'Pre-Checked Hygiene', '24×7 Desk'],
    property: 'On-Demand Service',
  },
  {
    id: 'dining',
    icon: UtensilsCrossed,
    badgeBg: 'from-[#FB7185] to-[#E11D48]',
    cardGlow: 'from-[#FFE4E6]/25 to-[#E11D48]/10 border-[#FDA4AF]/55',
    tag: 'Freshly Cooked',
    title: 'Homestyle Dining',
    shortDesc: 'Clean family dining in Tarapith & homestyle Bengali meals with bonfire in Purulia.',
    perks: ['Pure Veg & Bengali', 'Free Purulia Breakfast', 'Evening Bonfire'],
    property: 'Both Properties',
  },
  {
    id: 'elevator',
    icon: Building2,
    badgeBg: 'from-[#A855F7] to-[#7E22CE]',
    cardGlow: 'from-[#F3E8FF]/25 to-[#7E22CE]/10 border-[#E9D5FF]/55',
    tag: 'Elder & Kids Friendly',
    title: 'Lift & Family Suites',
    shortDesc: 'Dedicated glass elevator and interconnected suites for effortless family comfort.',
    perks: ['Glass Elevator', 'Interconnected Rooms', 'Easy Temple Walk'],
    property: 'Hotel Rudrik, Tarapith',
  },
  {
    id: 'ac-geyser',
    icon: Wind,
    badgeBg: 'from-[#38BDF8] to-[#0284C7]',
    cardGlow: 'from-[#E0F2FE]/25 to-[#0284C7]/10 border-[#BAE6FD]/55',
    tag: 'Verified Before Arrival',
    title: 'AC, Geyser & Backup',
    shortDesc: 'Every room is inspected for strong AC cooling, hot water, and full power backup.',
    perks: ['24×7 Hot Water', 'Power Backup', 'Free Parking'],
    property: 'All Room Tiers',
  },
  {
    id: 'hilltop',
    icon: Trees,
    badgeBg: 'from-[#22C55E] to-[#14B8A6]',
    cardGlow: 'from-[#CCFBF1]/25 to-[#0F766E]/10 border-[#99F6E4]/55',
    tag: 'Serene Eco-Retreat',
    title: 'Hilltop Eco-Cottages',
    shortDesc: '500 sq. ft. peaceful cottages surrounded by Ajodhya Hill greenery and fresh air.',
    perks: ['500 sq. ft. Cottages', 'Quiet Nature Zone', 'Work-Friendly Wi-Fi'],
    property: 'Rudrik Nature Camp',
  },
];

export default function AmenitiesDining() {
  const [activeId, setActiveId] = useState(AMENITIES[0].id);
  const activeItem = AMENITIES.find((a) => a.id === activeId) || AMENITIES[0];
  const ActiveIcon = activeItem.icon;

  return (
    <section className="relative overflow-hidden py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#4A0810] via-[#7A121D] to-[#1B3B2B] text-white">
      {/* Subtle Ambient Orbs */}
      <div
        className="pointer-events-none absolute -top-20 -left-20 w-64 h-64 rounded-full bg-[#F59E0B]/20 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#10B981]/20 blur-3xl animate-float-reverse"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <Reveal>
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-[#FDE68A]/35 text-[#FDE68A] text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-2">
              <BellRing className="w-3.5 h-3.5" />
              Tap Any Comfort to Explore
            </span>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              Smart Comforts &amp; QR Dining
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
          {/* Left: 6 Compact Colorful Interactive Tiles */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
            {AMENITIES.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`group text-left rounded-2xl p-3 sm:p-4 border transition-all duration-300 cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? `bg-gradient-to-br ${item.cardGlow} scale-[1.02] shadow-xl`
                      : 'bg-white/8 hover:bg-white/14 border-white/15 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.badgeBg} text-white flex items-center justify-center shadow-md transition-transform duration-300 ${
                        isSelected ? 'scale-110 rotate-3' : 'group-hover:scale-105'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#FDE68A] animate-ping" />
                    )}
                  </div>

                  <div>
                    <p className="font-serif-display text-sm sm:text-base font-bold text-white leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[10px] text-[#FDE68A]/90 font-semibold mt-0.5 truncate">
                      {item.tag}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Animated Live Preview Card */}
          <div className="lg:col-span-5">
            <div
              key={activeItem.id}
              className="animate-hero-fade h-full rounded-3xl bg-gradient-to-br from-[#FFFDFB] to-[#FFF5EB] text-[#291D18] p-5 sm:p-6 shadow-2xl border-2 border-[#FDE68A]/60 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10px] sm:text-xs font-extrabold uppercase tracking-wider">
                    {activeItem.tag}
                  </span>
                  <span className="text-[10px] sm:text-xs font-bold text-[#7A121D]">
                    {activeItem.property}
                  </span>
                </div>

                <div className="flex items-center gap-3.5 mb-3">
                  <div
                    className={`animate-float-slow w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br ${activeItem.badgeBg} text-white flex items-center justify-center shadow-lg shrink-0`}
                  >
                    <ActiveIcon className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#291D18] leading-tight">
                    {activeItem.title}
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-[#5C4B45] leading-relaxed">
                  {activeItem.shortDesc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E8D9CE] flex flex-wrap gap-1.5">
                {activeItem.perks.map((perk) => (
                  <span
                    key={perk}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#DFCBB9] text-[11px] font-bold text-[#291D18] shadow-2xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D]" />
                    {perk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
