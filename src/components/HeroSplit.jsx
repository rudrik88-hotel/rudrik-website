import {
  MapPin,
  Star,
  ArrowRight,
  Sparkles,
  Building2,
  Trees,
  Phone,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';

function HeroPropertyCard({ property, onSelectProperty, onOpenDestination }) {
  const isTarapith = property.id === 'tarapith';

  return (
    <article className="group bg-[#FDF9F5]/95 backdrop-blur-md rounded-2xl border border-white/95 shadow-xl p-3 sm:p-4 flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch hover:-translate-y-1 transition-all duration-300">
      {/* Left Thumbnail with Top-Center Pill */}
      <div
        onClick={() => onOpenDestination && onOpenDestination(property.id)}
        className={`relative w-full sm:w-48 lg:w-52 rounded-xl overflow-hidden shrink-0 cursor-pointer ${
          isTarapith
            ? 'h-72 sm:h-auto bg-[#EFE9E1]'
            : 'h-44 sm:h-auto bg-stone-200'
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <span
          className={`absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold shadow-sm whitespace-nowrap text-white ${
            isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
          }`}
        >
          <MapPin className="w-3 h-3" />
          {property.location}
        </span>
        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/95 text-[#291D18] text-[11px] font-bold shadow-sm">
          <Star className="w-3 h-3 fill-[#F59E0B] text-[#F59E0B]" />
          {property.googleRating}/5 ({property.googleReviewsCount})
        </span>
      </div>

      {/* Right Details */}
      <div className="flex-1 flex flex-col justify-between min-w-0 py-0.5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A121D]">
                {property.category}
              </p>
              <h2 className="font-serif-display text-xl sm:text-[22px] font-bold text-[#291D18] leading-tight mt-0.5">
                {property.name}
              </h2>
            </div>
          </div>

          <div className="border-t border-[#E8D9CE] my-2.5" />

          {/* 3 Bullet Highlights */}
          <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#291D18]">
            {property.heroBullets.map((bullet, idx) => (
              <li key={bullet} className="flex items-center gap-2">
                {idx === 0 ? (
                  <MapPin className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
                ) : idx === 1 ? (
                  <Sparkles className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
                ) : isTarapith ? (
                  <Building2 className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
                ) : (
                  <Trees className="w-3.5 h-3.5 text-[#1B3B2B] shrink-0" />
                )}
                <span className="truncate font-medium">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Row */}
        <div className="mt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectProperty(property.id)}
            className={`w-full sm:w-auto sm:flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-white text-xs sm:text-sm font-semibold transition-all shadow-sm cursor-pointer whitespace-nowrap ${
              isTarapith
                ? 'bg-[#7A121D] hover:bg-[#5E0B14]'
                : 'bg-[#1B3B2B] hover:bg-[#132a1e]'
            }`}
          >
            <span>Book {property.location}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDestination && onOpenDestination(property.id)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center px-3.5 py-2.5 rounded-full border border-[#E8D9CE] bg-white hover:bg-[#F6ECE2] text-[#291D18] text-xs font-semibold transition-colors cursor-pointer"
            >
              Rooms &amp; Photos
            </button>

            <a
              href={property.telHref}
              title={`Call ${property.phoneDisplay}`}
              className="inline-flex items-center justify-center p-2.5 rounded-full border border-[#E8D9CE] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
              aria-label={`Call ${property.fullName}`}
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={property.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View on Google Maps"
              className="inline-flex items-center justify-center p-2.5 rounded-full border border-[#E8D9CE] bg-white hover:bg-[#F6ECE2] text-[#7A121D] transition-colors shrink-0"
              aria-label={`Open ${property.fullName} on Google Maps`}
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function HeroSplit({ onSelectProperty, onOpenDestination }) {
  return (
    <section id="properties" className="relative pt-6 pb-8 sm:pt-12 sm:pb-12 lg:pb-24 overflow-hidden">
      {/* True 50/50 Split Scenic Background: Tarapith Maa Tara Temple + Purulia Ajodhya Hills */}
      <div className="absolute inset-0 z-0 flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/tarapith-temple.jpg"
            alt="Maa Tara Temple in Tarapith, Birbhum"
            className="w-full h-full object-cover object-center animate-slow-zoom"
          />
          <div className="hidden sm:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#FDF8F3]/85 to-transparent" />
          <div className="sm:hidden absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FDF8F3]/90 to-transparent" />
        </div>
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/purulia-camp.jpg"
            alt="Ajodhya Hills Nature Camp in Purulia"
            className="w-full h-full object-cover object-center animate-slow-zoom"
          />
          <div className="hidden sm:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#FDF8F3]/85 to-transparent" />
          <div className="sm:hidden absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FDF8F3]/90 to-transparent" />
        </div>
        {/* Soft warm cream radial & top-center veil so headline & lotus divider read crisply */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 78% 60% at 50% 24%, rgba(253,248,243,0.95) 0%, rgba(253,248,243,0.78) 55%, rgba(41,29,24,0.20) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F2E6D8] via-[#F2E6D8]/80 to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Pill + Centered Serif Headline */}
        <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/95 border border-[#E8D9CE] shadow-sm text-[10px] sm:text-xs font-semibold text-[#291D18] mb-3 sm:mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
            <span>Zero OTA Fees &bull; Direct Desk &bull; 4.4★ &amp; 4.6★</span>
          </div>

          <h1 className="font-serif-display text-[28px] sm:text-5xl font-bold tracking-tight text-[#291D18] leading-[1.15]">
            Sacred Comfort
            <br />
            in <span className="text-[#7A121D]">Tarapith.</span>
            <br />
            Hilltop Calm in <span className="text-[#1B3B2B]">Purulia.</span>
          </h1>

          {/* Decorative Lotus Divider */}
          <div className="flex items-center justify-center gap-3 my-3.5">
            <span className="h-px w-14 bg-[#7A121D]/45" />
            <svg
              viewBox="0 0 32 22"
              className="w-6 h-4 text-[#7A121D]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 2C13.5 6.5 12 10.5 12 14C12 16.5 13.8 18.5 16 18.5C18.2 18.5 20 16.5 20 14C20 10.5 18.5 6.5 16 2ZM10.5 15.5C6.5 13.5 3.5 10 2.5 6.5C6.5 7 9.5 9.5 11 13C10.8 13.8 10.6 14.7 10.5 15.5ZM21.5 15.5C25.5 13.5 28.5 10 29.5 6.5C25.5 7 22.5 9.5 21 13C21.2 13.8 21.4 14.7 21.5 15.5Z" />
            </svg>
            <span className="h-px w-14 bg-[#7A121D]/45" />
          </div>

          <p className="font-serif-display text-sm sm:text-base font-medium text-[#291D18] tracking-wide">
            Stay &bull; Explore &bull; Rejuvenate
          </p>
        </div>

        {/* Two Floating Side-by-Side Property Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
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
