import { Star, Heart, Gem, Flower2 } from 'lucide-react';

const HERO_BADGES = [
  { icon: Flower2, label: 'Premium\nAccommodation' },
  { icon: Star, label: 'Scenic\nLocations' },
  { icon: Heart, label: 'Family\nFriendly' },
  { icon: Gem, label: 'Unmatched\nHospitality' },
];

export default function HeroSplit() {
  return (
    <section
      id="properties"
      className="relative pt-24 pb-20 sm:pt-28 sm:pb-24 overflow-hidden bg-[#3D080E]"
    >
      {/* Seamless Sunset Panorama: Tarapith Temple + Purulia Cottages blended with Deep Burgundy */}
      <div className="absolute inset-0 z-0 flex flex-col sm:flex-row">
        <div className="relative w-full sm:w-3/5 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/tarapith-temple.jpg"
            alt="Maa Tara Temple in Tarapith"
            className="w-full h-full object-cover object-center animate-slow-zoom"
          />
          <div className="hidden sm:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#3D080E]/60 to-transparent" />
        </div>
        <div className="relative w-full sm:w-2/5 h-1/2 sm:h-full overflow-hidden">
          <img
            src="/images/purulia-camp.jpg?v=3"
            alt="Rudrik Nature Camp in Ajodhya Hills, Purulia"
            className="w-full h-full object-cover object-center animate-slow-zoom"
          />
          <div className="hidden sm:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#3D080E]/60 to-transparent" />
        </div>

        {/* Rich Deep Burgundy Left-to-Right Gradient Overlay matching exact reference */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(55,6,12,0.97) 0%, rgba(61,8,14,0.88) 42%, rgba(61,8,14,0.42) 74%, rgba(61,8,14,0.22) 100%)',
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
          <h1 className="font-serif-display text-[32px] sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight">
            Sacred Comfort
            <br />
            in <span className="text-[#E5BD76]">Tarapith &amp; Purulia</span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-white/85 max-w-lg leading-relaxed">
            Experience divine vibes, serene nature and unmatched hospitality with Rudrik Stays.
          </p>

          {/* 4 Gold Circular-Bordered Icon Badges */}
          <div className="mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-4 sm:gap-7">
            {HERO_BADGES.map((badge) => {
              const Icon = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="flex flex-col items-center text-center w-24"
                >
                  <div className="w-12 h-12 rounded-full border border-[#E5BD76]/75 bg-black/25 backdrop-blur-xs flex items-center justify-center text-[#E5BD76] mb-2 shadow-sm">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-medium text-white/90 whitespace-pre-line leading-tight">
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
