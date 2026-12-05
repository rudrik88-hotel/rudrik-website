import { MapPin, Navigation, Phone, Train, ExternalLink } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import Reveal from './Reveal';

const LOCATION_CARDS = [
  {
    property: PROPERTIES.tarapith,
    embedUrl:
      'https://maps.google.com/maps?q=Hotel+Rudrik,+Mundamali+Tala+Rd,+Chandipur,+Tarapith,+West+Bengal+731233&t=&z=16&ie=UTF8&iwloc=&output=embed',
    reachNote: 'Walking distance to Maa Tara Temple (~550 m) & Mundamali Tala (~210 m).',
  },
  {
    property: PROPERTIES.purulia,
    embedUrl:
      'https://maps.google.com/maps?q=Rudrik+Nature+Camp,+Ajodhya+Hill+Rd,+Kalha,+Purulia,+West+Bengal+723152&t=&z=14&ie=UTF8&iwloc=&output=embed',
    reachNote: 'Located on Ajodhya Hill Rd (~29.07 km from Purulia Railway Station).',
  },
];

export default function LocationsSection() {
  return (
    <section
      id="locations"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F2E6D8] border-t border-[#DFCBB9] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7EAE0] border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2.5">
              <Navigation className="w-3.5 h-3.5" />
              Exact Locations &amp; Directions
            </div>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
              Find Us on <span className="text-[#7A121D]">Google Maps</span>
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
              Tap either map or &ldquo;Get Directions&rdquo; to navigate straight to our Tarapith hotel or Purulia hilltop camp
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {LOCATION_CARDS.map(({ property, embedUrl, reachNote }, idx) => {
            const isTarapith = property.id === 'tarapith';
            return (
              <Reveal key={property.id} delay={idx * 90}>
                <article className="bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] overflow-hidden shadow-sm hover:shadow-lg transition-shadow flex flex-col h-full">
                  {/* Embedded Google Map */}
                  <div className="relative h-56 sm:h-64 w-full bg-stone-200 border-b border-[#E8D9CE]">
                    <iframe
                      title={`${property.fullName} Google Map`}
                      src={embedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                      allowFullScreen
                    />
                  </div>

                  {/* Address & Direct Navigation */}
                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white ${
                            isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                          }`}
                        >
                          {property.category}
                        </span>
                        <span className="text-xs font-semibold text-[#5C4B45]">
                          {property.location}, WB
                        </span>
                      </div>

                      <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#291D18]">
                        {property.fullName}
                      </h3>

                      <p className="flex items-start gap-2 text-xs sm:text-sm text-[#291D18] leading-relaxed">
                        <MapPin className="w-4 h-4 text-[#7A121D] shrink-0 mt-0.5" />
                        <span>{property.address}</span>
                      </p>

                      <p className="flex items-start gap-2 text-xs text-[#5C4B45] bg-[#FDF8F3] border border-[#E8D9CE] rounded-xl px-3 py-2">
                        <Train className="w-3.5 h-3.5 text-[#7A121D] shrink-0 mt-0.5" />
                        <span>{reachNote}</span>
                      </p>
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
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-[#E8D9CE] bg-[#FDF8F3] hover:bg-[#F6ECE2] text-[#291D18] text-xs sm:text-sm font-semibold transition-colors"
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
