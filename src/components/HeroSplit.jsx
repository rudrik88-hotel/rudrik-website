import { useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Star,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Building2,
  Trees,
  ShieldCheck,
  BadgePercent,
  Coffee,
  MessageCircle,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';

const PROPERTY_ORDER = ['tarapith', 'purulia'];

const GUEST_MODES = [
  { id: 'Couple (2 Guests)', label: 'Couple (2)' },
  { id: 'Family (3–5 Guests)', label: 'Family (3–5)' },
  { id: 'Group (6+ Guests)', label: 'Group (6+)' },
];

const TRUST_CHIPS = [
  { icon: BadgePercent, text: '0% OTA Fees', color: 'text-[#7A121D]' },
  { icon: MessageCircle, text: 'Instant WhatsApp', color: 'text-[#15803D]' },
  { icon: CheckCircle2, text: 'Direct Best Rate', color: 'text-[#B45309]' },
  { icon: Star, text: '70+ Verified Reviews', color: 'text-[#D97706]' },
];

export default function HeroSplit({ onSelectProperty, onOpenDestination }) {
  const [activeId, setActiveId] = useState('tarapith');
  const [guestMode, setGuestMode] = useState(GUEST_MODES[0].id);
  const [isCardHovered, setIsCardHovered] = useState(false);

  // Auto-cycle between Tarapith & Purulia every 3.5s (pauses only while hovering the Spotlight Card)
  useEffect(() => {
    if (isCardHovered) return undefined;
    const timer = setInterval(() => {
      setActiveId((prev) => (prev === 'tarapith' ? 'purulia' : 'tarapith'));
    }, 3500);
    return () => clearInterval(timer);
  }, [isCardHovered]);

  const activeProperty = PROPERTIES[activeId];
  const isTarapith = activeProperty.id === 'tarapith';

  const handleSelectTab = (id) => {
    setActiveId(id);
  };

  return (
    <section
      id="properties"
      className="relative overflow-hidden pt-4 pb-6 sm:pt-7 sm:pb-10 lg:min-h-[calc(100svh-150px)] lg:flex lg:items-center lg:py-10 border-b border-[#DFCBB9]/70"
    >
      {/* True 50/50 Split Scenic Background: Tarapith Maa Tara Temple + Purulia Ajodhya Hills */}
      <div className="absolute inset-0 z-0 flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/tarapith-temple.jpg"
            alt="Maa Tara Temple in Tarapith, Birbhum"
            className="w-full h-full object-cover object-center animate-slow-zoom brightness-105 saturate-110"
          />
          <div className="hidden sm:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#FFF8EE]/75 to-transparent" />
          <div className="sm:hidden absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#FFF8EE]/80 to-transparent" />
        </div>
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/purulia-camp.jpg?v=3"
            alt="Ajodhya Hills Nature Camp in Purulia"
            className="w-full h-full object-cover object-center animate-slow-zoom brightness-105 saturate-110"
          />
          <div className="hidden sm:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#FFF8EE]/75 to-transparent" />
          <div className="sm:hidden absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#FFF8EE]/80 to-transparent" />
        </div>

        {/* Warm Sunrise Radial Veil for Crisp Readability While Keeping Scenic Photos Visible */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 80% 70% at 32% 45%, rgba(255,250,242,0.9) 0%, rgba(254,243,225,0.68) 52%, rgba(41,29,24,0.16) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F2E6D8] via-[#F2E6D8]/70 to-transparent pointer-events-none" />
      </div>

      {/* Animated Ambient Gradient Orbs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-br from-[#FDBA74]/30 via-[#FCA5A5]/20 to-transparent blur-3xl animate-float-slow z-0"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gradient-to-tl from-[#86EFAC]/25 via-[#FDE68A]/25 to-transparent blur-3xl animate-float-reverse z-0"
        aria-hidden="true"
      />

      {/* Dual Counter-Rotating Heritage Mandala / Sunburst Graphics */}
      <svg
        viewBox="0 0 200 200"
        className="pointer-events-none absolute right-[-40px] lg:right-4 top-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] lg:w-[560px] lg:h-[560px] text-[#B45309]/[0.13] animate-spin-slow"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="92" strokeDasharray="6 6" />
        <circle cx="100" cy="100" r="72" />
        <circle cx="100" cy="100" r="50" strokeDasharray="3 5" />
        {Array.from({ length: 12 }).map((_, i) => (
          <line
            key={i}
            x1="100"
            y1="10"
            x2="100"
            y2="34"
            transform={`rotate(${i * 30} 100 100)`}
          />
        ))}
      </svg>

      <svg
        viewBox="0 0 200 200"
        className="hidden lg:block pointer-events-none absolute left-[-90px] top-10 w-[340px] h-[340px] text-[#7A121D]/[0.09] animate-spin-reverse"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <circle cx="100" cy="100" r="88" strokeDasharray="4 8" />
        <circle cx="100" cy="100" r="62" strokeDasharray="2 6" />
        {Array.from({ length: 8 }).map((_, i) => (
          <path
            key={i}
            d="M100 16 C108 34 108 46 100 58 C92 46 92 34 100 16 Z"
            transform={`rotate(${i * 45} 100 100)`}
          />
        ))}
      </svg>

      {/* Subtle Pulsing Sparkle Accents */}
      <Sparkles
        className="hidden lg:block pointer-events-none absolute top-10 left-[44%] w-6 h-6 text-[#D97706]/45 animate-pulse z-10"
        aria-hidden="true"
      />
      <Sparkles
        className="hidden lg:block pointer-events-none absolute bottom-12 left-[47%] w-5 h-5 text-[#15803D]/40 animate-pulse z-10"
        aria-hidden="true"
      />

      {/* Decorative Floating Botanical Leaves */}
      <svg
        viewBox="0 0 120 140"
        className="hidden md:block pointer-events-none absolute left-2 bottom-4 w-20 h-24 text-[#7A121D]/15 animate-float-slow"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path d="M12 130C34 90 40 52 24 10" />
        <path d="M30 92C56 84 72 68 80 48C58 52 40 70 30 92Z" />
        <path d="M32 58C56 50 70 34 76 16C56 20 40 38 32 58Z" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-10 items-center">
          {/* LEFT COLUMN: Headline, Interactive Dual-Property Switcher & Trust Strip */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Live Direct Booking Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 lg:px-4 lg:py-1.5 rounded-full bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white shadow-md text-[10px] sm:text-xs lg:text-[13px] font-bold mb-2.5 sm:mb-3.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FDE68A] opacity-85" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FDE68A]" />
              </span>
              <span>Direct Booking Open &bull; Save vs OTAs</span>
              <ShieldCheck className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
            </div>

            {/* Animated Gradient Headline */}
            <h1 className="font-serif-display text-[26px] sm:text-4xl lg:text-[50px] xl:text-[54px] font-bold tracking-tight text-[#291D18] leading-[1.09]">
              Sacred Comfort in{' '}
              <span className="animate-shimmer-text bg-gradient-to-r from-[#7A121D] via-[#D97706] to-[#7A121D] bg-clip-text text-transparent">
                Tarapith.
              </span>
              <br />
              Hilltop Calm in{' '}
              <span className="animate-shimmer-text bg-gradient-to-r from-[#15803D] via-[#0D9488] to-[#15803D] bg-clip-text text-transparent">
                Purulia.
              </span>
            </h1>

            <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base text-[#5C4B45] max-w-xl leading-relaxed">
              Two signature Bengal retreats —{' '}
              <strong className="text-[#291D18]">400m from Maa Tara Temple</strong> &amp;{' '}
              <strong className="text-[#291D18]">atop scenic Ajodhya Hills</strong>. Choose your stay below:
            </p>

            {/* Dual Interactive Destination Switcher (Side-by-Side on BOTH Mobile & Desktop) */}
            <div className="mt-3 sm:mt-5 w-full grid grid-cols-2 gap-2.5 sm:gap-3.5">
              {PROPERTY_ORDER.map((id) => {
                const prop = PROPERTIES[id];
                const active = activeId === id;
                const tarapithCard = id === 'tarapith';

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectTab(id)}
                    className={`relative overflow-hidden text-left rounded-2xl p-2.5 sm:p-3.5 border transition-all duration-300 cursor-pointer ${
                      active
                        ? tarapithCard
                          ? 'bg-white border-[#7A121D] shadow-lg ring-2 ring-[#7A121D]/20 -translate-y-0.5'
                          : 'bg-white border-[#15803D] shadow-lg ring-2 ring-[#15803D]/20 -translate-y-0.5'
                        : 'bg-white/75 hover:bg-white border-[#DFCBB9] opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] sm:text-[11px] font-bold text-white ${
                          tarapithCard ? 'bg-[#7A121D]' : 'bg-[#15803D]'
                        }`}
                      >
                        <MapPin className="w-2.5 h-2.5" />
                        {prop.location}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-[10px] sm:text-xs font-bold text-[#291D18]">
                        <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
                        {prop.googleRating}
                      </span>
                    </div>

                    <p className="font-serif-display font-bold text-xs sm:text-base text-[#291D18] truncate">
                      {prop.name}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#5C4B45] truncate mt-0.5">
                      {tarapithCard ? 'Lift, AC & Family Suites' : 'Cottages & Free Breakfast'}
                    </p>

                    {/* Animated Auto-Cycle Progress Bar */}
                    {active && !isCardHovered && (
                      <div className="absolute bottom-0 inset-x-0 h-1 bg-[#F2E6D8]">
                        <div
                          key={`prog-${activeId}`}
                          className={`h-full animate-progress-fill ${
                            tarapithCard ? 'bg-[#7A121D]' : 'bg-[#15803D]'
                          }`}
                        />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Interactive Quick Guest-Size & Instant WhatsApp Quote Bar */}
            <div className="mt-3 sm:mt-4 w-full rounded-2xl bg-white/90 backdrop-blur-md border border-[#DFCBB9] p-2.5 sm:p-3 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-[10px] sm:text-xs font-bold text-[#5C4B45] mr-0.5">
                    <Users className="w-3.5 h-3.5 text-[#7A121D]" />
                    Travelling:
                  </span>
                  {GUEST_MODES.map((mode) => {
                    const selected = guestMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setGuestMode(mode.id)}
                        className={`px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold transition-all cursor-pointer ${
                          selected
                            ? 'bg-[#7A121D] text-white shadow-xs'
                            : 'bg-[#F2E6D8]/80 text-[#291D18] hover:bg-[#EAD9C8]'
                        }`}
                      >
                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                <a
                  href={`https://wa.me/${activeProperty.whatsappNumber}?text=${encodeURIComponent(
                    `Namaste Rudrik Stays! I want to check availability & best direct rate for ${activeProperty.fullName} (${guestMode}).`,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white text-[10px] sm:text-xs font-bold shadow-sm transition-all whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Instant Quote</span>
                </a>
              </div>
            </div>

            {/* Trust & Conversion Chips */}
            <div className="mt-3 sm:mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2">
              {TRUST_CHIPS.map((chip) => {
                const Icon = chip.icon;
                return (
                  <span
                    key={chip.text}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 border border-[#DFCBB9] text-[10px] sm:text-xs font-semibold text-[#291D18] shadow-2xs"
                  >
                    <Icon className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${chip.color}`} />
                    {chip.text}
                  </span>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Animated Spotlight Property Stage */}
          <div
            className="lg:col-span-7 w-full relative"
            onMouseEnter={() => setIsCardHovered(true)}
            onMouseLeave={() => setIsCardHovered(false)}
          >
            {/* Pop-Out Floating Ribbon Graphic (Desktop) */}
            <div className="hidden lg:flex animate-float-slow absolute -top-4 right-5 z-30 items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white text-xs font-extrabold shadow-xl ring-2 ring-white">
              <Sparkles className="w-3.5 h-3.5 text-[#FEF3C7]" />
              <span>Direct Best Rate &bull; 0% Fee</span>
            </div>

            <div
              key={activeProperty.id}
              className={`animate-hero-fade relative rounded-3xl bg-white/95 backdrop-blur-md border-2 overflow-hidden flex flex-row items-stretch ${
                isTarapith
                  ? 'border-[#7A121D]/30 shadow-[0_22px_50px_-12px_rgba(122,18,29,0.28)]'
                  : 'border-[#15803D]/30 shadow-[0_22px_50px_-12px_rgba(21,128,61,0.28)]'
              }`}
            >
              {/* Spotlight Image Stage — Portrait-friendly so full hotel building is visible */}
              <div
                onClick={() => onOpenDestination && onOpenDestination(activeProperty.id)}
                className={`relative w-[132px] sm:w-[225px] lg:w-[295px] xl:w-[325px] min-h-[215px] sm:min-h-[305px] lg:min-h-[415px] xl:min-h-[440px] shrink-0 overflow-hidden cursor-pointer ${
                  isTarapith ? 'bg-[#EFE9E1]' : 'bg-stone-900'
                }`}
              >
                {/* Soft blurred backdrop so portrait/landscape fills edge-to-edge cleanly */}
                <img
                  src={activeProperty.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-45"
                />
                <img
                  src={activeProperty.image}
                  alt={activeProperty.fullName}
                  className={`relative z-10 w-full h-full animate-slow-zoom ${
                    isTarapith
                      ? 'object-contain p-1'
                      : 'object-cover object-center'
                  }`}
                />
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/55 via-transparent to-black/15 pointer-events-none" />

                {/* Floating Graphic Badge (Top Left Location) */}
                <div
                  className={`animate-float-slow absolute top-2 left-2 sm:top-3 sm:left-3 z-30 inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-bold text-white shadow-lg ${
                    isTarapith ? 'bg-[#7A121D]/95' : 'bg-[#15803D]/95'
                  }`}
                >
                  {isTarapith ? (
                    <Building2 className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#FDE68A]" />
                  ) : (
                    <Trees className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#BBF7D0]" />
                  )}
                  <span>{activeProperty.location}</span>
                </div>

                {/* Floating Rating Pill (Bottom Left) */}
                <div className="animate-float-reverse absolute bottom-2 left-2 sm:bottom-3 sm:left-3 z-30 inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-white/95 text-[#291D18] text-[9px] sm:text-xs font-extrabold shadow-lg">
                  <Star className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  <span>{activeProperty.googleRating}/5</span>
                  <span className="hidden sm:inline text-[#5C4B45] font-semibold">
                    ({activeProperty.googleReviewsCount})
                  </span>
                </div>
              </div>

              {/* Right Details & Actions */}
              <div className="flex-1 min-w-0 p-3 sm:p-5 lg:p-7 bg-gradient-to-br from-[#FFFDFB] to-[#FFF7EE] flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 mb-1.5">
                    <p
                      className={`text-[9px] sm:text-[11px] lg:text-xs font-extrabold uppercase tracking-wider truncate ${
                        isTarapith ? 'text-[#7A121D]' : 'text-[#15803D]'
                      }`}
                    >
                      {activeProperty.category}
                    </p>
                    <span
                      className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 lg:px-3 lg:py-1 rounded-full text-[10px] lg:text-xs font-bold ${
                        isTarapith
                          ? 'bg-[#FEF3C7] text-[#B45309]'
                          : 'bg-[#D1FAE5] text-[#15803D]'
                      }`}
                    >
                      {isTarapith ? (
                        <>
                          <Sparkles className="w-3 h-3" />
                          Lift &amp; AC Suites
                        </>
                      ) : (
                        <>
                          <Coffee className="w-3 h-3" />
                          Free Breakfast
                        </>
                      )}
                    </span>
                  </div>

                  <h2 className="font-serif-display text-base sm:text-2xl lg:text-[28px] font-bold text-[#291D18] leading-tight">
                    {activeProperty.fullName}
                  </h2>

                  <div className="border-t border-[#E8D9CE] my-2 sm:my-3 lg:my-4" />

                  <ul className="space-y-1.5 sm:space-y-2 lg:space-y-3 text-[11px] sm:text-[13px] lg:text-[15px] text-[#291D18]">
                    {activeProperty.heroBullets.map((bullet, idx) => (
                      <li key={bullet} className="flex items-center gap-1.5 sm:gap-2">
                        {idx === 0 ? (
                          <MapPin className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
                        ) : idx === 1 ? (
                          <Sparkles className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                        ) : isTarapith ? (
                          <Building2 className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
                        ) : (
                          <Trees className="w-3.5 h-3.5 text-[#15803D] shrink-0" />
                        )}
                        <span className="truncate font-medium">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Row */}
                <div className="mt-3 sm:mt-4 lg:mt-6 space-y-2 lg:space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectProperty(activeProperty.id)}
                    className={`btn-sheen w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:px-5 sm:py-3 lg:py-3.5 rounded-full text-white text-xs sm:text-sm lg:text-base font-bold shadow-lg transition-all cursor-pointer whitespace-nowrap ${
                      isTarapith
                        ? 'bg-gradient-to-r from-[#7A121D] to-[#B45309] hover:from-[#5E0B14] hover:to-[#92400E]'
                        : 'bg-gradient-to-r from-[#1B3B2B] to-[#15803D] hover:from-[#132a1e] hover:to-[#166534]'
                    }`}
                  >
                    <span>Book {activeProperty.location} Now</span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>

                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenDestination && onOpenDestination(activeProperty.id)}
                      className="flex-1 inline-flex items-center justify-center px-2.5 py-2 sm:px-4 sm:py-2.5 lg:py-3 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#291D18] text-[11px] sm:text-xs lg:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span className="sm:hidden">Rooms &amp; Photos</span>
                      <span className="hidden sm:inline">View Rooms &amp; Photos</span>
                    </button>

                    <a
                      href={activeProperty.telHref}
                      title={`Call ${activeProperty.phoneDisplay}`}
                      className="inline-flex items-center justify-center p-2 sm:p-2.5 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
                      aria-label={`Call ${activeProperty.fullName}`}
                    >
                      <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </a>

                    <a
                      href={activeProperty.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View on Google Maps"
                      className="hidden sm:inline-flex items-center justify-center p-2.5 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
                      aria-label={`Open ${activeProperty.fullName} on Google Maps`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Showcase Dots & Quick Value Pill */}
            <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DFCBB9] text-[10px] sm:text-xs font-semibold text-[#291D18] shadow-2xs">
                <Sparkles className="w-3 h-3 text-[#D97706]" />
                <span>
                  {isTarapith
                    ? 'Tarapith: 9 Room Categories • Lift & AC'
                    : 'Purulia: 3 Cottages & 12 Rooms • Free Breakfast'}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 bg-white/85 backdrop-blur-sm px-2.5 py-1 rounded-full border border-[#DFCBB9] shadow-2xs">
                {PROPERTY_ORDER.map((id) => {
                  const active = activeId === id;
                  return (
                    <button
                      key={`dot-${id}`}
                      type="button"
                      onClick={() => handleSelectTab(id)}
                      aria-label={`Show ${PROPERTIES[id].fullName}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        active
                          ? id === 'tarapith'
                            ? 'w-6 bg-[#7A121D]'
                            : 'w-6 bg-[#15803D]'
                          : 'w-2 bg-[#DFCBB9] hover:bg-[#B45309]/60'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
