import { useState } from 'react';
import {
  ArrowRight,
  Sparkles,
  Check,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ALL_ROOMS } from '../data/properties';

const FILTERS = [
  { id: 'all', label: 'All Stays' },
  { id: 'tarapith', label: 'Tarapith' },
  { id: 'purulia', label: 'Purulia' },
];

export default function RoomsGrid({ onCheckAvailability }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedRoomId, setSelectedRoomId] = useState(ALL_ROOMS[0].id);

  const filteredRooms =
    activeFilter === 'all'
      ? ALL_ROOMS
      : ALL_ROOMS.filter((room) => room.propertyId === activeFilter);

  const activeIndex = Math.max(
    0,
    filteredRooms.findIndex((r) => r.id === selectedRoomId)
  );
  const activeRoom = filteredRooms[activeIndex] || filteredRooms[0];
  const isTarapith = activeRoom.propertyId === 'tarapith';

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
    const nextList =
      filterId === 'all'
        ? ALL_ROOMS
        : ALL_ROOMS.filter((room) => room.propertyId === filterId);
    if (nextList.length > 0) {
      setSelectedRoomId(nextList[0].id);
    }
  };

  const handlePrev = () => {
    const prevIdx =
      activeIndex === 0 ? filteredRooms.length - 1 : activeIndex - 1;
    setSelectedRoomId(filteredRooms[prevIdx].id);
  };

  const handleNext = () => {
    const nextIdx =
      activeIndex === filteredRooms.length - 1 ? 0 : activeIndex + 1;
    setSelectedRoomId(filteredRooms[nextIdx].id);
  };

  return (
    <section
      id="rooms"
      className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F7EAE0]/60 border-y border-[#E8D9CE] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-9">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2.5 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5" />
            Rooms &amp; Cottages
          </div>

          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="h-px w-8 sm:w-20 bg-[#7A121D]/30" />
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
              Explore Our <span className="text-[#7A121D]">Accommodations</span>
            </h2>
            <span className="h-px w-8 sm:w-20 bg-[#7A121D]/30" />
          </div>

          <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5">
            Select any room or cottage below to preview amenities and book directly
          </p>

          {/* Property Filter Pills */}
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
                  onClick={() => handleFilterChange(filter.id)}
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

        {/* Interactive Boutique Room Showcase */}
        <div className="bg-white rounded-3xl border border-[#E8D9CE] shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left / Top: Compact Room Selector List with Small 48x48px Thumbnails */}
          <div className="lg:col-span-5 bg-[#FDF8F3] border-b lg:border-b-0 lg:border-r border-[#E8D9CE] p-3.5 sm:p-5">
            <div className="flex items-center justify-between mb-3 px-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C4B45]">
                Select Stay ({filteredRooms.length})
              </span>
              <div className="flex items-center gap-1.5 lg:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous room"
                  className="w-7 h-7 rounded-full border border-[#E8D9CE] bg-white text-[#7A121D] flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next room"
                  className="w-7 h-7 rounded-full border border-[#E8D9CE] bg-white text-[#7A121D] flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 sm:gap-2.5">
              {filteredRooms.map((room) => {
                const isSelected = room.id === activeRoom.id;
                const roomIsTarapith = room.propertyId === 'tarapith';
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setSelectedRoomId(room.id)}
                    className={`w-full text-left p-2 sm:p-2.5 rounded-xl border transition-all flex items-center gap-2.5 sm:gap-3 cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#7A121D] ring-1 ring-[#7A121D] shadow-sm'
                        : 'bg-white/70 border-[#E8D9CE] hover:bg-white hover:border-[#7A121D]/40'
                    }`}
                  >
                    {/* Small 40px/48px Square Thumbnail */}
                    <img
                      src={room.image}
                      alt={room.name}
                      className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-cover shrink-0 bg-stone-200"
                    />
                    <div className="min-w-0 flex-1">
                      <span
                        className={`inline-block text-[9px] sm:text-[10px] font-bold uppercase tracking-wider ${
                          roomIsTarapith ? 'text-[#7A121D]' : 'text-[#1B3B2B]'
                        }`}
                      >
                        {roomIsTarapith ? 'Tarapith' : 'Purulia'}
                      </span>
                      <p className="font-serif-display text-xs sm:text-sm font-bold text-[#291D18] truncate leading-snug">
                        {room.name}
                      </p>
                      <p className="hidden sm:block text-[11px] text-[#5C4B45] truncate">
                        {room.shortSubtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right / Bottom: Active Room Spotlight Preview */}
          <div className="lg:col-span-7 p-4 sm:p-6 lg:p-7 flex flex-col justify-between gap-4 sm:gap-5">
            <div className="space-y-4">
              {/* Single Clean Bounded Preview Image: compact 112px on mobile, 224-256px on sm+ */}
              <div className="relative h-28 sm:h-56 lg:h-64 w-full rounded-xl sm:rounded-2xl overflow-hidden bg-stone-200">
                <img
                  src={activeRoom.image}
                  alt={`${activeRoom.name} at ${activeRoom.propertyName}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-sm ${
                      isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                    }`}
                  >
                    <MapPin className="w-3 h-3" />
                    {activeRoom.propertyName}
                  </span>

                  <span className="px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-semibold bg-white/95 text-[#291D18] shadow-sm">
                    {activeRoom.badge}
                  </span>
                </div>
              </div>

              {/* Room Title, Description & Feature Chips */}
              <div>
                <h3 className="font-serif-display text-xl sm:text-2xl font-bold text-[#291D18]">
                  {activeRoom.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5 leading-relaxed">
                  {activeRoom.description}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-2">
                  {activeRoom.highlights.map((feature) => (
                    <span
                      key={feature}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#FDF8F3] border border-[#E8D9CE] text-xs font-medium text-[#291D18]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Booking Bar */}
            <div className="pt-4 border-t border-[#E8D9CE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#5C4B45]">
                  Direct Booking Tariff
                </span>
                <span className="text-sm sm:text-base font-bold text-[#B45309]">
                  {activeRoom.rateLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  onCheckAvailability(activeRoom.propertyId, activeRoom.name)
                }
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white text-xs sm:text-sm font-bold transition-colors shadow-sm cursor-pointer ${
                  isTarapith
                    ? 'bg-[#7A121D] hover:bg-[#5E0B14]'
                    : 'bg-[#1B3B2B] hover:bg-[#132a1e]'
                }`}
              >
                <span>Check Availability for {activeRoom.name}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
