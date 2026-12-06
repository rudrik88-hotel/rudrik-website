import { BedDouble, UtensilsCrossed, Trees, Users, MapPin } from 'lucide-react';

const HIGHLIGHTS = [
  { icon: BedDouble, label: 'Premium\nRooms & Cottages' },
  { icon: UtensilsCrossed, label: 'Delicious\nCuisine' },
  { icon: Trees, label: 'Peaceful\nSurroundings' },
  { icon: Users, label: 'Family\nFriendly' },
  { icon: MapPin, label: 'Prime\nLocations' },
];

export default function WhyChooseBand() {
  return (
    <section
      id="why-choose"
      className="relative bg-[#4E0912] text-white overflow-hidden scroll-mt-20"
    >
      {/* Top Curved Cream Wave Divider */}
      <div className="w-full overflow-hidden leading-none bg-[#F9F2EA]">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 text-[#4E0912]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0,45 C360,0 1080,85 1440,25 L1440,70 L0,70 Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left/Center: Heading + 5 Gold Circular Icons */}
        <div className="lg:col-span-8 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-3 mb-2">
            <span className="h-px w-8 bg-[#E5BD76]/50" />
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#E5BD76]">
              Why Choose Rudrik Stays
            </span>
            <span className="h-px w-8 bg-[#E5BD76]/50" />
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-white mb-8">
            More Than Just a Stay
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 rounded-full border border-[#E5BD76]/70 bg-[#3D080E]/70 flex items-center justify-center text-[#E5BD76] mb-2.5 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-medium text-white/90 whitespace-pre-line leading-snug">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Script Accent + Tilted Framed Room Photo */}
        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center justify-center gap-4">
          <p className="font-script-accent text-2xl sm:text-3xl text-[#E5BD76] text-center leading-tight -rotate-3">
            Stay Closer to
            <br />
            What Matters...
          </p>

          <div className="relative w-52 sm:w-56 h-36 rounded-xl overflow-hidden border-4 border-[#FDF9F5] shadow-2xl rotate-2 shrink-0">
            <img
              src="/images/tarapith-deluxe.jpg"
              alt="Hotel Rudrik Room Interior"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Bottom Curved Cream Wave Divider */}
      <div className="w-full overflow-hidden leading-none bg-[#F9F2EA]">
        <svg
          viewBox="0 0 1440 70"
          preserveAspectRatio="none"
          className="w-full h-10 sm:h-14 text-[#4E0912]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M0,0 L1440,0 L1440,35 C1080,85 360,0 0,55 Z" />
        </svg>
      </div>
    </section>
  );
}
