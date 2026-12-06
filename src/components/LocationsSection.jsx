import { MapPin, Navigation, Phone, Train, ExternalLink, CheckCircle2 } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import Reveal from './Reveal';

const LOCATION_CARDS = [
  {
    property: PROPERTIES.tarapith,
    embedUrl:
      'https://maps.google.com/maps?q=Hotel+Rudrik,+Mundamali+Tala+Rd,+Chandipur,+Tarapith,+West+Bengal+731233&t=&z=16&ie=UTF8&iwloc=&output=embed',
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
    reachPoints: [
      'Chalchalia Waterfall: ~2.33 km • Mayur Pahar: ~5.56 km',
      'Marvel Lake (Ajodhya Hill): ~6.19 km',
      'Purulia Railway Station: ~29.07 km (~1 hr uphill drive)',
    ],
  },
];

export default function LocationsSection() {
  return (
    <section
      id="locations"
      className="relative py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#EAD9C8] border-t border-[#DFCBB9] scroll-mt-20 overflow-hidden"
    >
      {/* Subtle Scenic Backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="/images/real-ajodhya-hills.jpg"
          alt=""
          className="w-full h-full object-cover opacity-12"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#F2E6D8]/92 via-[#EAD9C8]/88 to-[#F2E6D8]/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B45309] mb-2">
              Locations &amp; Directions
            </p>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
              Find Us on <span className="text-[#7A121D]">Google Maps</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
              Tap either map or &ldquo;Get Directions&rdquo; to navigate straight to our Tarapith hotel or Purulia hilltop camp
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {LOCATION_CARDS.map(({ property, embedUrl, reachPoints }, idx) => {
            const isTarapith = property.id === 'tarapith';
            return (
              <Reveal key={property.id} delay={idx * 90}>
                <article
                  className={`bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] border-t-4 overflow-hidden shadow-md hover:shadow-xl transition-shadow flex flex-col h-full ${
                    isTarapith ? 'border-t-[#7A121D]' : 'border-t-[#1B3B2B]'
                  }`}
                >
                  {/* Embedded Google Map */}
                  <div className="relative h-44 sm:h-60 w-full bg-stone-200 border-b border-[#DFCBB9]">
                    <iframe
                      title={`${property.fullName} Google Map`}
                      src={embedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>

                  {/* Address, Key Distances & Direct Navigation */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${
                            isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                          }`}
                        >
                          {property.category}
                        </span>
                        <span className="text-xs font-semibold text-[#5C4B45]">
                          {property.location}, West Bengal
                        </span>
                      </div>

                      <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#291D18]">
                        {property.fullName}
                      </h3>

                      <p className="flex items-start gap-2 text-xs sm:text-sm text-[#291D18] leading-relaxed">
                        <MapPin className="w-4 h-4 text-[#7A121D] shrink-0 mt-0.5" />
                        <span>{property.address}</span>
                      </p>

                      <div className="bg-white/80 border border-[#DFCBB9] rounded-xl p-3 space-y-1.5">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#B45309] flex items-center gap-1.5">
                          <Train className="w-3.5 h-3.5" />
                          Key Distances &amp; Connectivity
                        </p>
                        {reachPoints.map((pt) => (
                          <p
                            key={pt}
                            className="flex items-start gap-1.5 text-xs text-[#5C4B45]"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#15803D] shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </p>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                      <a
                        href={property.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-white text-xs sm:text-sm font-bold transition-colors shadow-xs ${
                          isTarapith
                            ? 'bg-[#7A121D] hover:bg-[#5E0B14]'
                            : 'bg-[#1B3B2B] hover:bg-[#132a1e]'
                        }`}
                      >
                        <Navigation className="w-4 h-4" />
                        <span>Get Directions on Google Maps</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={property.telHref}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-[#DFCBB9] bg-white hover:bg-[#F2E6D8] text-[#291D18] text-xs sm:text-sm font-semibold transition-colors"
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
