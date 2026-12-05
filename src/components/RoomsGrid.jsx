import { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ALL_ROOMS } from '../data/properties';
import Reveal from './Reveal';

const FILTERS = [
  { id: 'all', label: 'All Stays' },
  { id: 'tarapith', label: 'Tarapith' },
  { id: 'purulia', label: 'Purulia' },
];

export default function RoomsGrid({ onCheckAvailability }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredRooms =
    activeFilter === 'all'
      ? ALL_ROOMS
      : ALL_ROOMS.filter((room) => room.propertyId === activeFilter);

  return (
    <section
      id="rooms"
      className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F7EAE0]/55 border-y border-[#E8D9CE] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered Header with Decorative Horizontal Rules */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <span className="h-px w-8 sm:w-24 bg-[#7A121D]/30" />
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#7A121D]">
                Our Rooms &amp; Cottages
              </h2>
              <span className="h-px w-8 sm:w-24 bg-[#7A121D]/30" />
            </div>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
              Thoughtfully prepared stays for temple pilgrims, families, and nature travelers
            </p>

            {/* Centered Filter Pills */}
            <div
              className="mt-4 sm:mt-5 inline-flex p-1 rounded-full bg-white border border-[#E8D9CE] shadow-2xs"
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
                    className={`px-4 sm:px-5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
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

        {/* Responsive Grid: Compact Horizontal Cards on Mobile, Vertical Grid on Tablet/Desktop */}
        <div
          className={`grid grid-cols-1 gap-3.5 sm:gap-5 ${
            activeFilter === 'all'
              ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
              : 'sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
          }`}
        >
          {filteredRooms.map((room, idx) => {
            const isTarapith = room.propertyId === 'tarapith';
            return (
              <Reveal key={room.id} delay={idx * 50}>
                <article className="group h-full bg-white rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-xs hover:shadow-xl sm:hover:-translate-y-1 transition-all duration-300 flex flex-row sm:flex-col">
                  {/* Thumbnail: compact left square-ish on mobile, 16:10 top on sm+ */}
                  <div className="relative w-32 sm:w-full min-h-[132px] sm:min-h-0 sm:aspect-[16/10] shrink-0 bg-stone-200 overflow-hidden">
                    <img
                      src={room.image}
                      alt={`${room.name} at ${room.propertyName}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span
                      className={`absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold text-white shadow-xs ${
                        isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                      }`}
                    >
                      {isTarapith ? 'Tarapith' : 'Purulia'}
                    </span>
                    <span className="hidden sm:inline-block absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 text-[#291D18] shadow-xs">
                      {room.badge}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2 sm:gap-3 min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-1.5">
                        <h3 className="font-serif-display text-sm sm:text-lg font-bold text-[#291D18] leading-snug">
                          {room.name}
                        </h3>
                      </div>
                      <p className="text-[11px] sm:text-xs text-[#5C4B45] mt-1 leading-relaxed line-clamp-2 sm:line-clamp-none">
                        {room.description}
                      </p>

                      {/* Highlights: show top 2 on mobile, all 3 on sm+ */}
                      <ul className="mt-2 sm:mt-3 space-y-1">
                        {room.highlights.map((h, hIdx) => (
                          <li
                            key={h}
                            className={`items-center gap-1.5 text-[11px] font-medium text-[#291D18] ${
                              hIdx > 1 ? 'hidden sm:flex' : 'flex'
                            }`}
                          >
                            <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#7A121D] shrink-0" />
                            <span className="truncate">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 sm:pt-3 border-t border-[#E8D9CE]/80 flex items-center justify-between gap-2">
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#B45309] truncate">
                        {room.rateLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onCheckAvailability(room.propertyId, room.name)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#7A121D] hover:bg-[#5E0B14] text-white text-[11px] sm:text-xs font-semibold transition-colors cursor-pointer shrink-0"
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
      </div>
    </section>
  );
}
