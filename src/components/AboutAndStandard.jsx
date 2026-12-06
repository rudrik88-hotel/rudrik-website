import { ShieldCheck, Users, UtensilsCrossed, Headphones, ArrowRight } from 'lucide-react';
import { RUDRIK_STANDARD_ITEMS } from '../data/properties';
import Reveal from './Reveal';

const ICON_MAP = {
  ShieldCheck,
  Users,
  UtensilsCrossed,
  Headphones,
};

export default function AboutAndStandard({ onKnowMoreClick }) {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Tilted 3-Photo Collage + About Copy */}
        <Reveal variant="left" className="lg:col-span-7">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
          {/* Tilted Photo Collage (hidden on compact mobile to avoid redundant vertical scroll) */}
          <div className="hidden sm:flex sm:col-span-5 relative h-60 sm:h-72 items-center justify-center overflow-hidden py-2">
            {/* Subtle warm radial glow behind collage */}
            <div className="absolute inset-4 rounded-full bg-[#F7EAE0]/70 blur-xl pointer-events-none" />
            <div className="relative w-full max-w-[250px] h-56 sm:h-64">
              <img
                src="/images/tarapith-temple.jpg"
                alt="Tarapith Temple"
                className="absolute top-1 left-1 w-32 sm:w-36 h-24 sm:h-28 object-cover rounded-xl border-4 border-white shadow-md -rotate-6"
              />
              <img
                src="/images/purulia-mayur-pahar.jpg"
                alt="Ajodhya Hills Purulia"
                className="absolute top-3 right-1 w-32 sm:w-36 h-24 sm:h-28 object-cover rounded-xl border-4 border-white shadow-md rotate-6"
              />
              <img
                src="/images/tarapith-deluxe.jpg"
                alt="Hotel Rudrik Deluxe Room"
                className="absolute bottom-1 left-1/2 -translate-x-1/2 w-44 sm:w-48 h-28 sm:h-32 object-cover rounded-xl border-4 border-white shadow-lg -rotate-2 z-10"
              />
            </div>
          </div>

          {/* About Text */}
          <div className="sm:col-span-7 space-y-3">
            <p className="font-serif-display text-sm font-semibold text-[#7A121D]">
              About Rudrik Stays
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18] leading-snug">
              A Perfect Stay, Two Beautiful Destinations
            </h2>
            <p className="text-sm text-[#5C4B45] leading-relaxed">
              Whether you seek divine blessings at Tarapith or a peaceful retreat in the lap of
              nature at Purulia, Rudrik Stays offers the perfect blend of comfort, convenience and
              warm hospitality.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onKnowMoreClick}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#7A121D] hover:bg-[#5E0B14] text-white text-xs sm:text-sm font-semibold transition-colors shadow-xs cursor-pointer"
              >
                Know More About Us
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Right: Soft Peach "The Rudrik Standard" Card */}
        <Reveal variant="right" delay={100} className="lg:col-span-5">
          <div className="relative overflow-hidden bg-[#F7EAE0] border border-[#E8D9CE] rounded-2xl p-6 sm:p-7 shadow-sm">
            {/* Delicate Lotus Watermark SVG */}
            <svg
              viewBox="0 0 120 80"
              className="absolute -right-4 -top-3 w-28 h-20 text-[#7A121D]/[0.06] pointer-events-none"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M60 6C50 22 44 36 44 50C44 60 51 68 60 68C69 68 76 60 76 50C76 36 70 22 60 6ZM38 54C22 46 10 34 6 20C20 22 32 32 39 46C38.4 48.5 38 51.2 38 54ZM82 54C98 46 110 34 114 20C100 22 88 32 81 46C81.6 48.5 82 51.2 82 54Z" />
            </svg>
            <div className="relative z-10 text-center mb-6">
              <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#7A121D]">
                The Rudrik Standard
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
                Your Comfort, Our Commitment
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 text-center">
              {RUDRIK_STANDARD_ITEMS.map((item) => {
                const Icon = ICON_MAP[item.iconName] || ShieldCheck;
                return (
                  <div
                    key={item.id}
                    className="flex flex-col items-center bg-white/75 sm:bg-transparent rounded-xl sm:rounded-none p-3 sm:p-0 border border-[#E8D9CE]/70 sm:border-0"
                  >
                    <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-[#E8D9CE] text-[#7A121D] flex items-center justify-center shadow-2xs mb-2">
                      <Icon className="w-5 h-5" />
                    </div>
                    <p className="text-xs font-bold text-[#291D18] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#5C4B45] mt-0.5 leading-tight">
                      {item.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
