import { useState, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { ALL_ROOMS } from '../data/properties';
import Reveal from './Reveal';

const FILTERS = [
  { id: 'all', label: 'All Stays' },
  { id: 'tarapith', label: 'Tarapith' },
  { id: 'purulia', label: 'Purulia' },
];

export default function RoomsGrid({ onCheckAvailability }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const scrollContainerRef = useRef(null);

  const filteredRooms =
    activeFilter === 'all'
      ? ALL_ROOMS
      : ALL_ROOMS.filter((room) => room.propertyId === activeFilter);

  const scrollRow = (direction) => {
    if (!scrollContainerRef.current) return;
    const offset = direction === 'left' ? -280 : 280;
    scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="rooms"
      className="py-14 sm:py-18 px-4 sm:px-6 lg:px-8 bg-[#F7EAE0]/55 border-y border-[#E8D9CE] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Header with Decorative Horizontal Rules */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-10 sm:w-24 bg-[#7A121D]/30" />
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#7A121D]">
                Our Rooms &amp; Cottages
              </h2>
              <span className="h-px w-10 sm:w-24 bg-[#7A121D]/30" />
            </div>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
              Thoughtfully prepared stays for temple pilgrims, families, and nature travelers
            </p>

            {/* Centered Filter Pills */}
            <div
              className="mt-5 inline-flex p-1 rounded-full bg-white border border-[#E8D9CE] shadow-2xs"
              role="tablist"
              aria-label="Filter rooms by property"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#7A121D] text-white shadow-xs'
                        : 'text-[#5C4B45] hover:text-[#291D18]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Card Grid */}
        <div className="relative">
          <button
            type="button"
            onClick={() => scrollRow('left')}
            aria-label="Scroll rooms left"
            className="hidden xl:flex absolute -left-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#7A121D] text-white items-center justify-center shadow-lg hover:bg-[#5E0B14] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Mobile Swipe Hint */}
          <p className="sm:hidden text-[11px] font-semibold text-[#7A121D] text-center mb-2.5">
            Swipe left/right to browse stays &rarr;
          </p>

          <div
            ref={scrollContainerRef}
            className={`flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:gap-5 ${
              activeFilter === 'all'
                ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
                : 'sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
            }`}
          >
            {filteredRooms.map((room, idx) => {
              const isTarapith = room.propertyId === 'tarapith';
              return (
                <Reveal
                  key={room.id}
                  delay={idx * 60}
                  className="min-w-[80vw] sm:min-w-0 snap-center shrink-0 sm:shrink"
                >
                  <article className="group h-full bg-white rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className="relative aspect-[16/10] bg-stone-200 overflow-hidden">
                      <img
                        src={room.image}
                        alt={`${room.name} at ${room.propertyName}`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span
                        className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-white shadow-xs ${
                          isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                        }`}
                      >
                        {isTarapith ? 'Tarapith' : 'Purulia'}
                      </span>
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 text-[#291D18] shadow-xs">
                        {room.badge}
                      </span>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <h3 className="font-serif-display text-lg font-bold text-[#291D18] leading-snug">
                          {room.name}
                        </h3>
                        <p className="text-xs text-[#5C4B45] mt-1 leading-relaxed">
                          {room.description}
                        </p>

                        <ul className="mt-3 space-y-1">
                          {room.highlights.map((h) => (
                            <li
                              key={h}
                              className="flex items-center gap-1.5 text-[11px] font-medium text-[#291D18]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-3 border-t border-[#E8D9CE]/80 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#B45309]">
                          {room.rateLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => onCheckAvailability(room.propertyId, room.name)}
                          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#7A121D] hover:bg-[#5E0B14] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>Book</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => scrollRow('right')}
            aria-label="Scroll rooms right"
            className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-[#7A121D] text-white items-center justify-center shadow-lg hover:bg-[#5E0B14] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
