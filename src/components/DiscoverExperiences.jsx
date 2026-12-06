import { ArrowRight } from 'lucide-react';

const EXPERIENCE_CARDS = [
  {
    title: 'Tarapith\nTemple Visit',
    image: '/images/real-tarapith-temple.jpg?v=3',
    target: 'tarapith',
  },
  {
    title: 'Nature Trails\nin Purulia',
    image: '/images/real-ajodhya-hills.jpg?v=3',
    target: 'purulia',
  },
  {
    title: 'Local Culture\n& Heritage',
    image: '/images/purulia-dining-bonfire.jpg',
    target: 'purulia',
  },
  {
    title: 'Relax &\nRejuvenate',
    image: '/images/purulia-camp-2.jpg?v=3',
    target: 'purulia',
  },
];

export default function DiscoverExperiences({ onOpenDestination, onExploreClick }) {
  return (
    <section
      id="experiences"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F9F2EA] scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Intro */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#560B14]">
              Our Experiences
            </span>
            <span className="h-px w-10 bg-[#C89B4B]/60" />
          </div>

          <h2 className="font-serif-display text-3xl sm:text-4xl font-bold text-[#2B1618] leading-tight">
            Discover the Best
            <br />
            of Bengal
          </h2>

          <p className="text-xs sm:text-sm text-[#644A4D] leading-relaxed">
            From divine darshan to scenic hills, create unforgettable memories with us.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#560B14] hover:bg-[#3D080E] text-white text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer"
            >
              <span>Explore Experiences</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right 4 Portrait Experience Cards */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4">
          {EXPERIENCE_CARDS.map((card) => (
            <article
              key={card.title}
              onClick={() => onOpenDestination(card.target)}
              className="group relative h-48 sm:h-56 rounded-2xl overflow-hidden shadow-md border border-[#E5D6C7] cursor-pointer"
            >
              <img
                src={card.image}
                alt={card.title.replace('\n', ' ')}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                <h3 className="font-serif-display text-sm sm:text-base font-bold text-white whitespace-pre-line leading-snug">
                  {card.title}
                </h3>
                <span className="w-7 h-7 rounded-full bg-[#FDF9F5] text-[#560B14] flex items-center justify-center shrink-0 shadow-sm group-hover:bg-[#E5BD76] transition-colors">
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
