import { ArrowRight, Check, Sparkles } from 'lucide-react';
import Reveal from './Reveal';

const PACKAGES = [
  {
    id: 'tarapith-family-darshan',
    propertyId: 'tarapith',
    roomName: 'Family Suite',
    badge: 'Pilgrimage & Family',
    badgeClass: 'bg-[#D97706] text-white',
    title: 'Tarapith Temple Walk & Family Stay',
    subtitle: 'Hotel Rudrik • ~550 m to Maa Tara Temple',
    image: '/images/tarapith-family.jpg',
    points: [
      'Interconnected Family Suites with lift access for elders',
      '2–3 min walk to Mundamali Tala; 5–6 min walk to Maa Tara Temple',
      'On-site dine-in area & room service for stress-free meals',
    ],
    ctaLabel: 'Inquire for Family Stay',
    ctaClass: 'bg-[#B45309] hover:bg-[#92400E] text-white',
  },
  {
    id: 'purulia-hilltop-retreat',
    propertyId: 'purulia',
    roomName: 'Decorated Nature Cottage',
    badge: 'Hilltop Eco-Retreat',
    badgeClass: 'bg-[#15803D] text-white',
    title: 'Ajodhya Hills Quiet Cottage Getaway',
    subtitle: 'Rudrik Nature Camp • Ajodhya Hill, Purulia',
    image: '/images/purulia-dining-bonfire.jpg',
    points: [
      'Quiet, noise-free decorated cottages surrounded by greenery',
      'Close to Chalchalia Waterfall (~2.33 km) & Mayur Pahar (~5.56 km)',
      'Fresh homestyle on-site meals available for couples & groups',
    ],
    ctaLabel: 'Inquire for Hilltop Stay',
    ctaClass: 'bg-[#15803D] hover:bg-[#166534] text-white',
  },
];

export default function SeasonalPackages({ onInquirePackage }) {
  return (
    <section className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#1B3B2B] via-[#143022] to-[#0E2218] text-white">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FDE68A]/15 border border-[#FDE68A]/35 text-[11px] font-bold uppercase tracking-wider text-[#FDE68A] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Curated Experiences
            </div>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-white">
              Designed Around Your Journey
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 mt-2">
              Zero OTA commissions &mdash; customize your stay, extra beds, and meal preferences directly on WhatsApp
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delay={idx * 100}>
              <article className="bg-white text-[#291D18] rounded-2xl border border-white/20 overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 flex flex-col sm:flex-row h-full">
                <div className="relative sm:w-56 aspect-[16/10] sm:aspect-auto shrink-0 overflow-hidden bg-stone-200">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm ${pkg.badgeClass}`}
                  >
                    {pkg.badge}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold text-[#B45309] uppercase tracking-wide">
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
                          <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onInquirePackage(pkg.propertyId, pkg.roomName)}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer ${pkg.ctaClass}`}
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
