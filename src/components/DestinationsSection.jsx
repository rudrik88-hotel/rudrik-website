import { MapPin, Star, ArrowRight } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

const DESTINATION_CARDS = [
  {
    property: PROPERTIES.tarapith,
    badge: 'Divine Stay',
    shortLocation: 'Near Maa Tara Temple, Tarapith',
    reviewsText: '4.4/5 (65+ reviews)',
    ctaLabel: 'Explore Tarapith',
    imgClass: 'object-[50%_62%]',
  },
  {
    property: PROPERTIES.purulia,
    badge: 'Nature Retreat',
    shortLocation: 'Ajodhya Hills, Purulia',
    reviewsText: '4.6/5 (5+ reviews)',
    ctaLabel: 'Explore Purulia',
    imgClass: 'object-center',
  },
];

export default function DestinationsSection({ onOpenDestination }) {
  return (
    <section className="relative py-14 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F9F2EA] overflow-hidden">
      {/* Subtle Mountain Valley Silhouette behind section */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-12 w-full h-56 text-[#E5D6C7]/35 pointer-events-none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M0,180L140,120L280,160L460,80L640,150L820,65L1020,140L1220,75L1440,130L1440,240L0,240Z" />
      </svg>

      {/* Subtle Botanical Leaf Line-Art Accents on Left & Right */}
      <svg
        viewBox="0 0 120 180"
        className="hidden md:block absolute left-0 top-10 w-28 h-44 text-[#C89B4B]/30 pointer-events-none"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M10 170C35 120 45 70 30 10" />
        <path d="M35 120C65 110 85 90 95 65C70 70 48 92 35 120Z" />
        <path d="M38 80C68 70 85 50 92 25C68 32 48 54 38 80Z" />
        <path d="M28 50C12 40 2 22 0 5C18 14 28 30 28 50Z" />
      </svg>

      <svg
        viewBox="0 0 120 180"
        className="hidden md:block absolute right-0 top-10 w-28 h-44 text-[#C89B4B]/30 pointer-events-none scale-x-[-1]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        aria-hidden="true"
      >
        <path d="M10 170C35 120 45 70 30 10" />
        <path d="M35 120C65 110 85 90 95 65C70 70 48 92 35 120Z" />
        <path d="M38 80C68 70 85 50 92 25C68 32 48 54 38 80Z" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Centered Header */}
        <div className="text-center max-w-xl mx-auto mb-9 sm:mb-12">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-px w-8 bg-[#C89B4B]/60" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#560B14]">
              Our Destinations
            </span>
            <span className="h-px w-8 bg-[#C89B4B]/60" />
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#2B1618]">
            Two Beautiful Getaways
          </h2>
          <p className="text-xs sm:text-sm text-[#644A4D] mt-1.5">
            Choose your perfect destination for a memorable stay
          </p>
        </div>

        {/* Two Full-Bleed Image Destination Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {DESTINATION_CARDS.map(({ property, badge, shortLocation, reviewsText, ctaLabel, imgClass }) => (
            <article
              key={property.id}
              onClick={() => onOpenDestination(property.id)}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-xl border border-[#E5D6C7] cursor-pointer"
            >
              <img
                src={property.image}
                alt={property.fullName}
                className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ${imgClass}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/15" />

              {/* Top-left Burgundy Pill */}
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#560B14]/90 backdrop-blur-xs text-white text-[11px] font-semibold shadow-sm">
                <MapPin className="w-3 h-3 text-[#E5BD76]" />
                {badge}
              </span>

              {/* Bottom Overlay Content */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="text-white">
                  <h3 className="font-serif-display text-2xl sm:text-[26px] font-bold leading-tight">
                    {property.name}
                  </h3>
                  <p className="flex items-center gap-1.5 text-xs text-white/90 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-[#E5BD76] shrink-0" />
                    <span>{shortLocation}</span>
                  </p>
                  <p className="flex items-center gap-1 text-xs font-semibold text-[#E5BD76] mt-1">
                    <Star className="w-3.5 h-3.5 fill-[#E5BD76] text-[#E5BD76]" />
                    <span>{reviewsText}</span>
                  </p>
                </div>

                <span className="self-start sm:self-end inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FDF9F5] group-hover:bg-[#E5BD76] text-[#2B1618] text-xs font-bold transition-colors shadow-md whitespace-nowrap">
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
