import { useState } from 'react';
import { ArrowRight, Sparkles, Check, MapPin } from 'lucide-react';
import { ALL_ROOMS } from '../data/properties';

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
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            Rooms &amp; Cottages
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-8 sm:w-20 bg-[#7A121D]/30" />
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
              Choose Your <span className="text-[#7A121D]">Sanctuary</span>
            </h2>
            <span className="h-px w-8 sm:w-20 bg-[#7A121D]/30" />
          </div>

          <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
            Pre-inspected rooms &amp; hilltop cottages &mdash; tap Book to check live WhatsApp rates
          </p>

          {/* Filter Pills */}
          <div
            className="mt-4 sm:mt-5 inline-flex p-1 rounded-full bg-white border border-[#E8D9CE] shadow-xs"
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

        {/* Mobile Compact List (< md) — Fixed 96x96px Thumbnails, Zero Giant Images, Effortless Scrolling */}
        <div className="md:hidden space-y-3">
          {filteredRooms.map((room) => {
            const isTarapith = room.propertyId === 'tarapith';
            return (
              <article
                key={room.id}
                className="bg-white rounded-2xl border border-[#E8D9CE] p-3 shadow-xs flex items-center gap-3.5"
              >
                {/* Fixed 96x96 Thumbnail */}
                <div className="relative w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-stone-200">
                  <img
                    src={room.image}
                    alt={`${room.name} at ${room.propertyName}`}
                    className="w-full h-full object-cover"
                  />
                  <span
                    className={`absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-bold text-white shadow-xs ${
                      isTarapith ? 'bg-[#7A121D]/95' : 'bg-[#1B3B2B]/95'
                    }`}
                  >
                    {isTarapith ? 'Tarapith' : 'Purulia'}
                  </span>
                </div>

                {/* Compact Info + Book CTA */}
                <div className="flex-1 min-w-0 flex flex-col justify-between gap-1.5">
                  <div>
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[10px] font-semibold text-[#7A121D] uppercase tracking-wide truncate">
                        {room.badge}
                      </span>
                    </div>
                    <h3 className="font-serif-display text-base font-bold text-[#291D18] leading-tight truncate">
                      {room.name}
                    </h3>
                    <p className="text-[11px] text-[#5C4B45] mt-0.5 truncate">
                      {room.shortSubtitle}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-[11px] font-bold text-[#B45309] truncate">
                      {room.rateLabel}
                    </span>

                    <button
                      type="button"
                      onClick={() => onCheckAvailability(room.propertyId, room.name)}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-white text-[11px] font-semibold shrink-0 cursor-pointer ${
                        isTarapith
                          ? 'bg-[#7A121D] active:bg-[#5E0B14]'
                          : 'bg-[#1B3B2B] active:bg-[#132a1e]'
                      }`}
                    >
                      <span>Book</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tablet & Desktop Grid (md+) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room) => {
            const isTarapith = room.propertyId === 'tarapith';
            return (
              <article
                key={room.id}
                className="group bg-white rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 w-full bg-stone-200 overflow-hidden shrink-0">
                  <img
                    src={room.image}
                    alt={`${room.name} at ${room.propertyName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold text-white shadow-sm ${
                        isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                      }`}
                    >
                      <MapPin className="w-3 h-3" />
                      {isTarapith ? 'Tarapith' : 'Purulia'}
                    </span>

                    <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/95 text-[#291D18] shadow-sm">
                      {room.badge}
                    </span>
                  </div>

                  <div className="absolute bottom-3 left-3.5 right-3.5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#FDE68A]">
                      {room.propertyName}
                    </p>
                    <h3 className="font-serif-display text-xl font-bold leading-snug">
                      {room.name}
                    </h3>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-sm text-[#5C4B45] leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {room.highlights.map((feature) => (
                        <span
                          key={feature}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDF8F3] border border-[#E8D9CE] text-[11px] font-medium text-[#291D18]"
                        >
                          <Check className="w-3 h-3 text-[#7A121D] shrink-0" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3.5 border-t border-[#E8D9CE]/80 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#5C4B45]">
                        Direct Tariff
                      </span>
                      <span className="text-sm font-bold text-[#B45309]">
                        {room.rateLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onCheckAvailability(room.propertyId, room.name)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-white text-sm font-semibold transition-colors shadow-xs cursor-pointer ${
                        isTarapith
                          ? 'bg-[#7A121D] hover:bg-[#5E0B14]'
                          : 'bg-[#1B3B2B] hover:bg-[#132a1e]'
                      }`}
                    >
                      <span>Check Availability</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
