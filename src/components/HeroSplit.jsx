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
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';

const PROPERTY_ORDER = ['tarapith', 'purulia'];

const TRUST_CHIPS = [
  { icon: BadgePercent, text: '0% OTA Fees', color: 'text-[#7A121D]' },
  { icon: MessageCircle, text: 'Instant WhatsApp', color: 'text-[#15803D]' },
  { icon: CheckCircle2, text: 'Direct Best Rate', color: 'text-[#B45309]' },
];

export default function HeroSplit({ onSelectProperty, onOpenDestination }) {
  const [activeId, setActiveId] = useState('tarapith');
  const [isPaused, setIsPaused] = useState(false);

  // Auto-cycle between Tarapith & Purulia every 5s unless paused by hover/click
  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveId((prev) => (prev === 'tarapith' ? 'purulia' : 'tarapith'));
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeProperty = PROPERTIES[activeId];
  const isTarapith = activeProperty.id === 'tarapith';

  const handleSelectTab = (id) => {
    setActiveId(id);
    setIsPaused(true);
  };

  return (
    <section
      id="properties"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative overflow-hidden pt-4 pb-6 sm:pt-7 sm:pb-10 border-b border-[#DFCBB9]/70"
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

      {/* Subtle Heritage Mandala / Sunburst Graphic */}
      <svg
        viewBox="0 0 200 200"
        className="pointer-events-none absolute right-[-60px] top-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] text-[#B45309]/[0.07] animate-spin-slow"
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

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-center">
          {/* LEFT COLUMN: Headline, Interactive Dual-Property Switcher & Trust Strip */}
          <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Live Direct Booking Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white shadow-md text-[10px] sm:text-xs font-bold mb-2.5 sm:mb-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FDE68A] opacity-85" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FDE68A]" />
              </span>
              <span>Direct Booking Open &bull; Save vs OTAs</span>
              <ShieldCheck className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
            </div>

            {/* Animated Gradient Headline */}
            <h1 className="font-serif-display text-[26px] sm:text-4xl lg:text-[42px] font-bold tracking-tight text-[#291D18] leading-[1.12]">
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

            <p className="mt-2 text-xs sm:text-sm text-[#5C4B45] max-w-xl leading-relaxed">
              Two signature Bengal retreats —{' '}
              <strong className="text-[#291D18]">400m from Maa Tara Temple</strong> &amp;{' '}
              <strong className="text-[#291D18]">atop scenic Ajodhya Hills</strong>. Choose your stay below:
            </p>

            {/* Dual Interactive Destination Switcher (Side-by-Side on BOTH Mobile & Desktop) */}
            <div className="mt-3 sm:mt-4 w-full grid grid-cols-2 gap-2.5 sm:gap-3">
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
                    {active && !isPaused && (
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
          <div className="lg:col-span-6 w-full">
            <div
              key={activeProperty.id}
              className={`animate-hero-fade relative rounded-3xl bg-white/95 backdrop-blur-md border-2 shadow-2xl overflow-hidden ${
                isTarapith ? 'border-[#7A121D]/25' : 'border-[#15803D]/25'
              }`}
            >
              {/* Spotlight Image Stage */}
              <div
                onClick={() => onOpenDestination && onOpenDestination(activeProperty.id)}
                className="relative h-[185px] sm:h-[255px] lg:h-[295px] w-full overflow-hidden cursor-pointer bg-[#EFE9E1]"
              >
                <img
                  src={activeProperty.image}
                  alt={activeProperty.fullName}
                  className={`w-full h-full object-cover animate-slow-zoom ${
                    isTarapith ? 'object-[50%_58%]' : 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                {/* Floating Graphic Badge 1 (Top Left) */}
                <div
                  className={`animate-float-slow absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-lg ${
                    isTarapith ? 'bg-[#7A121D]/95' : 'bg-[#15803D]/95'
                  }`}
                >
                  {isTarapith ? (
                    <Building2 className="w-3.5 h-3.5 text-[#FDE68A]" />
                  ) : (
                    <Trees className="w-3.5 h-3.5 text-[#BBF7D0]" />
                  )}
                  <span>
                    {isTarapith ? '400m to Maa Tara Temple' : 'Ajodhya Hilltop Eco-Camp'}
                  </span>
                </div>

                {/* Floating Graphic Badge 2 (Top Right Rating) */}
                <div className="animate-float-reverse absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#291D18] text-[10px] sm:text-xs font-extrabold shadow-lg">
                  <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                  <span>{activeProperty.googleRating}/5</span>
                  <span className="text-[#5C4B45] font-semibold">
                    ({activeProperty.googleReviewsCount})
                  </span>
                </div>

                {/* Bottom Overlay Title + Highlight Chip */}
                <div className="absolute bottom-3 inset-x-3 sm:bottom-4 sm:inset-x-4 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#FDE68A] truncate">
                      {activeProperty.category}
                    </p>
                    <h2 className="font-serif-display text-lg sm:text-2xl font-bold leading-tight truncate drop-shadow-sm">
                      {activeProperty.fullName}
                    </h2>
                  </div>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-[11px] font-semibold shrink-0">
                    {isTarapith ? (
                      <>
                        <Sparkles className="w-3 h-3 text-[#FDE68A]" />
                        Lift &amp; Family Suites
                      </>
                    ) : (
                      <>
                        <Coffee className="w-3 h-3 text-[#BBF7D0]" />
                        Free Breakfast
                      </>
                    )}
                  </span>
                </div>
              </div>

              {/* Compact Highlight + Action Footer */}
              <div className="p-3 sm:p-4 bg-gradient-to-r from-[#FFFDFB] to-[#FFF7EE]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs text-[#5C4B45] mb-2.5 sm:mb-3">
                  <span className="inline-flex items-center gap-1 font-medium text-[#291D18]">
                    <Sparkles className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                    {activeProperty.heroBullets[1]}
                  </span>
                  <span className="font-semibold text-[#7A121D]">
                    {activeProperty.heroBullets[2]}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProperty(activeProperty.id)}
                    className={`btn-sheen flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-full text-white text-xs sm:text-sm font-bold shadow-lg transition-all cursor-pointer whitespace-nowrap ${
                      isTarapith
                        ? 'bg-gradient-to-r from-[#7A121D] to-[#B45309] hover:from-[#5E0B14] hover:to-[#92400E]'
                        : 'bg-gradient-to-r from-[#1B3B2B] to-[#15803D] hover:from-[#132a1e] hover:to-[#166534]'
                    }`}
                  >
                    <span>Book {activeProperty.location} Now</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenDestination && onOpenDestination(activeProperty.id)}
                    className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#291D18] text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Rooms &amp; Photos
                  </button>

                  <a
                    href={activeProperty.telHref}
                    title={`Call ${activeProperty.phoneDisplay}`}
                    className="inline-flex items-center justify-center p-2.5 sm:p-3 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
                    aria-label={`Call ${activeProperty.fullName}`}
                  >
                    <Phone className="w-4 h-4" />
                  </a>

                  <a
                    href={activeProperty.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View on Google Maps"
                    className="hidden sm:inline-flex items-center justify-center p-3 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
                    aria-label={`Open ${activeProperty.fullName} on Google Maps`}
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
