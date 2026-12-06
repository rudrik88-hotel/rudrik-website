import { useState } from 'react';
import {
  MapPin,
  Navigation,
  Phone,
  Train,
  ExternalLink,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import Reveal from './Reveal';

const LOCATION_CARDS = [
  {
    property: PROPERTIES.tarapith,
    embedUrl:
      'https://maps.google.com/maps?q=Hotel+Rudrik,+Mundamali+Tala+Rd,+Chandipur,+Tarapith,+West+Bengal+731233&t=&z=16&ie=UTF8&iwloc=&output=embed',
    thumb: '/images/tarapith-hotel.jpg?v=3',
    thumbPos: 'object-[50%_62%]',
    reachPoints: [
      'Mundamali Tala Temple: ~210 m (2–3 min walk)',
      'Maa Tara Temple: ~550 m (5–6 min walk)',
      'Tarapith Mandir Toran: ~1.45 km (5 min e-rickshaw)',
    ],
  },
  {
    property: PROPERTIES.purulia,
    embedUrl:
      'https://maps.google.com/maps?q=Rudrik+Nature+Camp,+Ajodhya+Hill+Rd,+Kalha,+Purulia,+West+Bengal+723152&t=&z=14&ie=UTF8&iwloc=&output=embed',
    thumb: '/images/purulia-camp.jpg?v=3',
    thumbPos: 'object-center',
    reachPoints: [
      'Chalchalia Waterfall: ~2.33 km • Mayur Pahar: ~5.56 km',
      'Marvel Lake (Ajodhya Hill): ~6.19 km',
      'Purulia Railway Station: ~29.07 km (~1 hr uphill drive)',
    ],
  },
];

export default function LocationsSection() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyAddress = async (id, address) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(address);
      }
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="locations"
      className="relative py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#2B0509] via-[#3D080E] to-[#1B3B2B] text-white scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Scenic Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/real-ajodhya-hills.jpg?v=3"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2B0509]/85 via-transparent to-[#1B3B2B]/85" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-11">
            <div className="flex items-center justify-center gap-3 mb-2">
              <span className="h-px w-10 bg-[#FDE68A]/50" />
              <span className="text-[11px] font-bold uppercase tracking-[0.24em] text-[#FDE68A]">
                Locations &amp; Directions
              </span>
              <span className="h-px w-10 bg-[#FDE68A]/50" />
            </div>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              Find Us on <span className="text-[#FDE68A]">Google Maps</span>
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-1.5">
              Interactive maps, verified addresses, and 1-tap navigation to both properties
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {LOCATION_CARDS.map(({ property, embedUrl, thumb, thumbPos, reachPoints }, idx) => {
            const isTarapith = property.id === 'tarapith';
            const isCopied = copiedId === property.id;

            return (
              <Reveal key={property.id} delay={idx * 90}>
                <article
                  className={`rounded-3xl overflow-hidden shadow-2xl border flex flex-col h-full text-[#291D18] ${
                    isTarapith
                      ? 'bg-gradient-to-b from-[#FFF8F7] to-[#F7EAE0] border-[#E5BD76]/40'
                      : 'bg-gradient-to-b from-[#F4FBF6] to-[#E6F4EC] border-emerald-200/50'
                  }`}
                >
                  {/* Top Property Strip with Real Photo Thumbnail */}
                  <div
                    className={`px-5 py-4 flex items-center gap-3.5 text-white ${
                      isTarapith
                        ? 'bg-gradient-to-r from-[#7A121D] to-[#5E0B14]'
                        : 'bg-gradient-to-r from-[#1B3B2B] to-[#12291E]'
                    }`}
                  >
                    <img
                      src={thumb}
                      alt={property.fullName}
                      className={`w-14 h-14 rounded-xl object-cover border-2 border-[#FDE68A]/60 shrink-0 ${thumbPos}`}
                    />
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FDE68A]">
                        {property.category}
                      </span>
                      <h3 className="font-serif-display text-lg sm:text-xl font-bold leading-snug truncate">
                        {property.fullName}
                      </h3>
                    </div>
                  </div>

                  {/* Embedded Google Map */}
                  <div className="relative h-48 sm:h-56 w-full bg-stone-200 border-b border-black/10">
                    <iframe
                      title={`${property.fullName} Google Map`}
                      src={embedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>

                  {/* Address, Landmarks & Actions */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2 bg-white/80 rounded-xl p-3 border border-black/5">
                        <p className="flex items-start gap-2 text-xs sm:text-sm text-[#291D18] leading-relaxed">
                          <MapPin
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isTarapith ? 'text-[#7A121D]' : 'text-[#1B3B2B]'
                            }`}
                          />
                          <span>{property.address}</span>
                        </p>
                        <button
                          type="button"
                          onClick={() => handleCopyAddress(property.id, property.address)}
                          title="Copy address"
                          className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#F2E6D8] hover:bg-[#EAD9C8] text-[11px] font-bold text-[#291D18] cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3 h-3 text-[#15803D]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="bg-white/75 border border-black/5 rounded-xl p-3.5 space-y-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#B45309] flex items-center gap-1.5">
                          <Train className="w-3.5 h-3.5" />
                          Key Distances &amp; Connectivity
                        </p>
                        {reachPoints.map((pt) => (
                          <p
                            key={pt}
                            className="flex items-start gap-1.5 text-xs text-[#291D18]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                      <a
                        href={property.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-bold transition-colors shadow-md ${
                          isTarapith
                            ? 'bg-[#7A121D] hover:bg-[#5E0B14]'
                            : 'bg-[#1B3B2B] hover:bg-[#132a1e]'
                        }`}
                      >
                        <Navigation className="w-4 h-4 text-[#FDE68A]" />
                        <span>Open in Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={property.telHref}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-black/15 bg-white hover:bg-[#F2E6D8] text-[#291D18] text-xs sm:text-sm font-bold transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#7A121D]" />
                        <span>{property.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
