import { ArrowRight, Check, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const PACKAGES = [
  {
    id: 'tarapith-family-darshan',
    propertyId: 'tarapith',
    roomName: 'Family Suite',
    badge: 'Pilgrimage & Family',
    title: 'Tarapith Temple Walk & Family Stay',
    subtitle: 'Hotel Rudrik • ~550 m to Maa Tara Temple',
    image: '/images/tarapith-family.jpg',
    points: [
      'Interconnected Family Suites with lift access for elders',
      '2–3 min walk to Mundamali Tala; 5–6 min walk to Maa Tara Temple',
      'On-site dine-in area & room service for stress-free meals',
    ],
    ctaLabel: 'Inquire for Family Stay',
  },
  {
    id: 'purulia-hilltop-retreat',
    propertyId: 'purulia',
    roomName: 'Decorated Nature Cottage',
    badge: 'Hilltop Eco-Retreat',
    title: 'Ajodhya Hills Quiet Cottage Getaway',
    subtitle: 'Rudrik Nature Camp • Ajodhya Hill, Purulia',
    image: '/images/purulia-dining-bonfire.jpg',
    points: [
      'Quiet, noise-free decorated cottages surrounded by greenery',
      'Close to Chalchalia Waterfall (~2.33 km) & Mayur Pahar (~5.56 km)',
      'Fresh homestyle on-site meals available for couples & groups',
    ],
    ctaLabel: 'Inquire for Hilltop Stay',
  },
];

export default function SeasonalPackages({ onInquirePackage }) {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F9F1E8]/60 border-y border-[#E8D9CE]/70">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-9">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Experiences
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
              Designed Around Your Journey
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
              Zero OTA commissions — customize your stay, extra beds, and meal preferences directly on WhatsApp
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 100}>
              <article className="bg-white rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row h-full">
                <div className="relative sm:w-56 aspect-[16/10] sm:aspect-auto shrink-0 overflow-hidden bg-stone-200">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#7A121D] text-white text-[11px] font-semibold shadow-sm">
                    {pkg.badge}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-semibold text-[#7A121D] uppercase tracking-wide">
                      {pkg.subtitle}
                    </p>
                    <h3 className="font-serif-display text-xl font-bold text-[#291D18] mt-1">
                      {pkg.title}
                    </h3>

                    <ul className="mt-3.5 space-y-2">
                      {pkg.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-xs sm:text-[13px] text-[#5C4B45]"
                        >
                          <Check className="w-4 h-4 text-[#7A121D] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onInquirePackage(pkg.propertyId, pkg.roomName)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#7A121D] hover:bg-[#5E0B14] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
                    >
                      <span>{pkg.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
