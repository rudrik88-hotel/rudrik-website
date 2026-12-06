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
  Accessibility,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';

function HeroPropertyCard({ property, onSelectProperty, onOpenDestination }) {
  const isTarapith = property.id === 'tarapith';

  return (
    <article
      className={`group backdrop-blur-md rounded-2xl border border-white shadow-2xl p-3 sm:p-4 flex flex-row gap-3 sm:gap-4 items-stretch hover:-translate-y-1 transition-all duration-300 border-t-4 ${
        isTarapith
          ? 'bg-gradient-to-br from-[#FFFDFB]/98 to-[#FFF5F2]/95 border-t-[#7A121D]'
          : 'bg-gradient-to-br from-[#FCFFFD]/98 to-[#F0FDF4]/95 border-t-[#15803D]'
      }`}
    >
      {/* Left Thumbnail */}
      <div
        onClick={() => onOpenDestination && onOpenDestination(property.id)}
        className={`relative w-28 sm:w-48 lg:w-52 min-h-[144px] sm:h-auto rounded-xl overflow-hidden shrink-0 cursor-pointer ring-1 ring-black/10 ${
          isTarapith ? 'bg-[#EFE9E1]' : 'bg-stone-200'
        }`}
      >
        <img
          src={property.image}
          alt={property.fullName}
          className={`w-full h-full transition-transform duration-500 ${
            isTarapith
              ? 'object-contain sm:object-cover sm:object-[50%_65%]'
              : 'object-cover object-center group-hover:scale-105'
          }`}
        />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        <span
          className={`absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 inline-flex items-center gap-1 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[9px] sm:text-[11px] font-bold shadow-md whitespace-nowrap text-white ${
            isTarapith ? 'bg-[#7A121D]' : 'bg-[#15803D]'
          }`}
        >
          <MapPin className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
          {property.location}
        </span>
        <span className="absolute bottom-1.5 left-1.5 sm:bottom-2.5 sm:left-2.5 inline-flex items-center gap-0.5 px-1.5 py-0.5 sm:px-2.5 rounded-full bg-[#15803D] text-white text-[9px] sm:text-[11px] font-bold shadow-md">
          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-[#FDE68A] text-[#FDE68A]" />
          {property.googleRating}/5
          <span className="hidden sm:inline font-medium text-white/90">
            {' '}
            ({property.googleReviewsCount})
          </span>
        </span>
      </div>

      {/* Right Details */}
      <div className="flex-1 flex flex-col justify-between min-w-0 py-0.5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p
              className={`text-[9px] sm:text-[11px] font-extrabold uppercase tracking-wider truncate ${
                isTarapith ? 'text-[#7A121D]' : 'text-[#15803D]'
              }`}
            >
              {property.category}
            </p>
            <span
              className={`hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                isTarapith
                  ? 'bg-[#FEF3C7] text-[#B45309]'
                  : 'bg-[#D1FAE5] text-[#15803D]'
              }`}
            >
              {isTarapith ? 'Lift & AC' : 'Free Breakfast'}
            </span>
          </div>

          <h2 className="font-serif-display text-base sm:text-[22px] font-bold text-[#291D18] leading-tight mt-0.5 truncate">
            {property.name}
          </h2>

          <div className="border-t border-[#E8D9CE] my-1.5 sm:my-2" />

          <ul className="space-y-1 sm:space-y-1.5 text-[11px] sm:text-[13px] text-[#291D18]">
            {property.heroBullets.map((bullet, idx) => (
              <li
                key={bullet}
                className={`items-center gap-1.5 sm:gap-2 ${
                  idx > 1 ? 'hidden sm:flex' : 'flex'
                }`}
              >
                {idx === 0 ? (
                  <MapPin className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#7A121D] shrink-0" />
                ) : idx === 1 ? (
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#D97706] shrink-0" />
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

        {/* Vibrant Action Row */}
        <div className="mt-2.5 sm:mt-3 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => onSelectProperty(property.id)}
            className={`btn-sheen flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-2 sm:px-4 sm:py-2.5 rounded-full text-white text-[11px] sm:text-sm font-bold transition-all shadow-md cursor-pointer whitespace-nowrap ${
              isTarapith
                ? 'bg-gradient-to-r from-[#7A121D] to-[#B45309] hover:from-[#5E0B14] hover:to-[#92400E]'
                : 'bg-gradient-to-r from-[#1B3B2B] to-[#15803D] hover:from-[#132a1e] hover:to-[#166534]'
            }`}
          >
            <span>Book</span>
            <span className="hidden sm:inline">{property.location}</span>
            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onOpenDestination && onOpenDestination(property.id)}
            className="inline-flex items-center justify-center px-2.5 py-2 sm:px-3.5 sm:py-2.5 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#FEF3C7]/60 text-[#291D18] text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shadow-2xs"
          >
            <span className="sm:hidden">Photos</span>
            <span className="hidden sm:inline">Rooms &amp; Photos</span>
          </button>

          <a
            href={property.telHref}
            title={`Call ${property.phoneDisplay}`}
            className="hidden sm:inline-flex items-center justify-center p-2.5 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
            aria-label={`Call ${property.fullName}`}
          >
            <Phone className="w-4 h-4" />
          </a>

          <a
            href={property.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="View on Google Maps"
            className="hidden sm:inline-flex items-center justify-center p-2.5 rounded-full border border-[#DFCBB9] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
            aria-label={`Open ${property.fullName} on Google Maps`}
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
}

const CONVERSION_CHIPS = [
  { icon: BadgePercent, text: '0% OTA Commission', color: 'text-[#7A121D]' },
  { icon: Accessibility, text: 'Lift & Family Suites', color: 'text-[#B45309]' },
  { icon: Coffee, text: 'Free Purulia Breakfast', color: 'text-[#15803D]' },
];

export default function HeroSplit({ onSelectProperty, onOpenDestination }) {
  return (
    <section
      id="properties"
      className="relative pt-5 pb-8 sm:pt-7 sm:pb-10 overflow-hidden"
    >
      {/* True 50/50 Split Scenic Background: Tarapith Maa Tara Temple + Purulia Ajodhya Hills */}
      <div className="absolute inset-0 z-0 flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/tarapith-temple.jpg"
            alt="Maa Tara Temple in Tarapith, Birbhum"
            className="w-full h-full object-cover object-center animate-slow-zoom brightness-105 saturate-110"
          />
          <div className="hidden sm:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#FFF8EE]/80 to-transparent" />
          <div className="sm:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FFF8EE]/85 to-transparent" />
        </div>
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/purulia-camp.jpg?v=3"
            alt="Ajodhya Hills Nature Camp in Purulia"
            className="w-full h-full object-cover object-center animate-slow-zoom brightness-105 saturate-110"
          />
          <div className="hidden sm:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#FFF8EE]/80 to-transparent" />
          <div className="sm:hidden absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FFF8EE]/85 to-transparent" />
        </div>

        {/* Bright Warm Sunrise Radial Veil */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 58% at 50% 24%, rgba(255,250,242,0.92) 0%, rgba(254,243,225,0.68) 56%, rgba(41,29,24,0.12) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F2E6D8] via-[#F2E6D8]/75 to-transparent pointer-events-none" />
      </div>

      {/* Decorative Heritage Leaf Graphics in Top Corners */}
      <svg
        viewBox="0 0 120 140"
        className="hidden lg:block absolute left-0 top-2 w-24 h-28 text-[#B45309]/25 pointer-events-none z-10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M8 130C30 90 38 50 24 8" />
        <path d="M28 90C54 82 70 66 78 46C56 50 38 68 28 90Z" />
        <path d="M30 56C54 48 68 32 74 14C54 18 38 36 30 56Z" />
      </svg>

      <svg
        viewBox="0 0 120 140"
        className="hidden lg:block absolute right-0 top-2 w-24 h-28 text-[#15803D]/25 pointer-events-none z-10 scale-x-[-1]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M8 130C30 90 38 50 24 8" />
        <path d="M28 90C54 82 70 66 78 46C56 50 38 68 28 90Z" />
        <path d="M30 56C54 48 68 32 74 14C54 18 38 36 30 56Z" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vibrant Trust Pill + Headline + Quick Conversion Perks */}
        <div className="text-center max-w-3xl mx-auto mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white shadow-md text-[10px] sm:text-xs font-bold mb-2.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
            <span>Direct Booking &bull; Zero OTA Fees &bull; 4.4★ &amp; 4.6★ Rated</span>
          </div>

          <h1 className="font-serif-display text-[28px] sm:text-4xl lg:text-[44px] font-bold tracking-tight text-[#291D18] leading-[1.12]">
            Sacred Comfort in{' '}
            <span className="bg-gradient-to-r from-[#7A121D] to-[#C2410C] bg-clip-text text-transparent">
              Tarapith.
            </span>
            <br />
            Hilltop Calm in{' '}
            <span className="bg-gradient-to-r from-[#1B3B2B] to-[#15803D] bg-clip-text text-transparent">
              Purulia.
            </span>
          </h1>

          {/* Conversion Perk Chips */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
            {CONVERSION_CHIPS.map((chip) => {
              const Icon = chip.icon;
              return (
                <span
                  key={chip.text}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 border border-[#DFCBB9] text-[10px] sm:text-xs font-semibold text-[#291D18] shadow-2xs"
                >
                  <Icon className={`w-3.5 h-3.5 ${chip.color}`} />
                  {chip.text}
                </span>
              );
            })}
          </div>
        </div>

        {/* Two Vibrant Floating Property Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <HeroPropertyCard
            property={PROPERTIES.tarapith}
            onSelectProperty={onSelectProperty}
            onOpenDestination={onOpenDestination}
          />
          <HeroPropertyCard
            property={PROPERTIES.purulia}
            onSelectProperty={onSelectProperty}
            onOpenDestination={onOpenDestination}
          />
        </div>
      </div>
    </section>
  );
}
