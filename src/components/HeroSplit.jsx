import { Star, Heart, Gem, Flower2 } from 'lucide-react';

const HERO_BADGES = [
  { icon: Flower2, label: 'Premium Accommodation' },
  { icon: Star, label: 'Scenic Locations' },
  { icon: Heart, label: 'Family Friendly' },
  { icon: Gem, label: 'Unmatched Hospitality' },
];

export default function HeroSplit() {
  return (
    <section
      id="properties"
      className="relative pt-10 pb-20 sm:pt-16 sm:pb-28 overflow-hidden bg-[#3D080E]"
    >
      {/* Full-Bleed Scenic Split Background: Tarapith Maa Tara Temple + Purulia */}
      <div className="absolute inset-0 z-0 flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/tarapith-temple.jpg"
            alt="Maa Tara Temple in Tarapith"
            className="w-full h-full object-cover object-center animate-slow-zoom"
          />
        </div>
        <div className="relative w-full sm:w-1/2 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/purulia-camp.jpg"
            alt="Rudrik Nature Camp in Ajodhya Hills, Purulia"
            className="w-full h-full object-cover object-center animate-slow-zoom"
          />
        </div>

        {/* Rich Deep Burgundy Left-to-Right Gradient Overlay matching uploaded design */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(61,8,14,0.96) 0%, rgba(61,8,14,0.88) 42%, rgba(61,8,14,0.45) 75%, rgba(61,8,14,0.30) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#3D080E] to-transparent pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {/* Eyebrow with gold hairline */}
          <div className="flex items-center gap-3 mb-3">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#E5BD76]">
              Premium Stays in Bengal
            </span>
            <span className="h-px w-12 sm:w-16 bg-[#E5BD76]/60" />
          </div>

          {/* Editorial Serif Headline */}
          <h1 className="font-serif-display text-[30px] sm:text-5xl lg:text-[56px] font-bold text-white leading-[1.12] tracking-tight">
            Sacred Comfort
            <br />
            in <span className="text-[#E5BD76]">Tarapith &amp; Purulia</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-lg leading-relaxed">
            Experience divine vibes, serene nature and unmatched hospitality with Rudrik Stays.
          </p>

          {/* 4 Gold Circular-Bordered Icon Badges */}
          <div className="mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-4 sm:gap-7">
            {HERO_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="flex flex-col items-center text-center w-24 sm:w-24"
                >
                  <div className="w-12 h-12 rounded-full border border-[#E5BD76]/70 bg-black/25 backdrop-blur-xs flex items-center justify-center text-[#E5BD76] mb-2 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-medium text-white/90 leading-tight">
                    {badge.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
