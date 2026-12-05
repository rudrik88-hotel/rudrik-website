import { useState } from 'react';
import {
  Star,
  MapPin,
  Check,
  MessageCircle,
  Eye,
  X,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  UtensilsCrossed,
  Building2,
  Wind,
  Trees,
} from 'lucide-react';
import { ALL_ROOMS, PROPERTIES } from '../data/properties';

const FILTERS = [
  { id: 'all', label: 'All Stays (5)' },
  { id: 'tarapith', label: 'Tarapith (3)' },
  { id: 'purulia', label: 'Purulia (2)' },
];

function getAmenityIcon(label) {
  const lower = label.toLowerCase();
  if (lower.includes('air') || lower.includes('ac')) return Wind;
  if (lower.includes('lift') || lower.includes('senior')) return Building2;
  if (lower.includes('meal') || lower.includes('dine') || lower.includes('service'))
    return UtensilsCrossed;
  if (lower.includes('noise') || lower.includes('green') || lower.includes('hill'))
    return Trees;
  if (lower.includes('group') || lower.includes('interconnected') || lower.includes('kid'))
    return Users;
  return Check;
}

export default function RoomsGrid({ onCheckAvailability }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [detailRoom, setDetailRoom] = useState(null);

  const filteredRooms =
    activeFilter === 'all'
      ? ALL_ROOMS
      : ALL_ROOMS.filter((room) => room.propertyId === activeFilter);

  const handleDirectWhatsApp = (room) => {
    const prop = PROPERTIES[room.propertyId];
    const msg =
      `Namaste ${prop.fullName} Desk,\n` +
      `I would like to book / inquire about:\n\n` +
      `Room / Stay: ${room.name}\n` +
      `Property: ${prop.fullName}\n` +
      `Please share availability and direct tariff. Thank you!`;
    window.open(
      `https://wa.me/${prop.phoneRaw}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="rooms"
      className="py-10 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#EAD9C8]/75 border-y border-[#DFCBB9] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* OYO-Style Header & Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6 sm:mb-8 pb-5 border-b border-[#E8D9CE]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#7A121D]/10 text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Verified Direct Rooms &amp; Cottages
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
              Browse Rooms &amp; Book Direct
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
              Compare room amenities, inspect photos, and book directly on WhatsApp with 0% OTA fee
            </p>
          </div>

          <div
            className="inline-flex p-1 rounded-xl bg-white border border-[#E8D9CE] shadow-2xs self-start md:self-auto"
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
                  className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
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

        {/* OYO-Style Horizontal Listing Cards */}
        <div className="space-y-4 sm:space-y-5">
          {filteredRooms.map((room) => {
            const prop = PROPERTIES[room.propertyId];
            const isTarapith = room.propertyId === 'tarapith';

            return (
              <article
                key={room.id}
                className={`bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] border-l-4 overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col md:flex-row ${
                  isTarapith ? 'border-l-[#7A121D]' : 'border-l-[#15803D]'
                }`}
              >
                {/* Left Photo Column (compact h-36 on mobile, crisp 288px on md+) */}
                <div
                  onClick={() => setDetailRoom(room)}
                  className="relative h-36 sm:h-44 md:h-auto md:w-72 lg:w-80 shrink-0 bg-stone-200 overflow-hidden cursor-pointer group"
                >
                  <img
                    src={room.image}
                    alt={`${room.name} at ${prop.fullName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  <span
                    className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide text-white shadow-sm ${
                      isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                    }`}
                  >
                    {isTarapith ? 'Tarapith' : 'Purulia'}
                  </span>

                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md text-[10px] font-semibold bg-white/95 text-[#291D18] shadow-sm">
                    {room.badge}
                  </span>

                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/70 text-white text-[10px] font-medium backdrop-blur-xs">
                    <Eye className="w-3 h-3" />
                    View Details
                  </span>
                </div>

                {/* Middle Info Column */}
                <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3 min-w-0">
                  <div>
                    {/* Green OYO-style Rating Row */}
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#15803D] text-white text-xs font-bold">
                        {prop.googleRating}
                        <Star className="w-3 h-3 fill-white text-white" />
                      </span>
                      <span className="text-xs font-semibold text-[#291D18]">
                        {isTarapith ? 'Very Good' : 'Excellent'}
                      </span>
                      <span className="text-xs text-[#5C4B45]">
                        ({prop.googleReviewsCount} Google Reviews)
                      </span>
                    </div>

                    {/* Room & Property Title */}
                    <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#291D18] leading-snug">
                      {room.name}{' '}
                      <span className="font-sans text-xs sm:text-sm font-medium text-[#5C4B45]">
                        &bull; {prop.fullName}
                      </span>
                    </h3>

                    {/* Location Distance */}
                    <p className="flex items-start gap-1.5 text-xs text-[#5C4B45] mt-1">
                      <MapPin className="w-3.5 h-3.5 text-[#7A121D] shrink-0 mt-0.5" />
                      <span>{prop.distanceHighlight}</span>
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#291D18]/85 mt-2 leading-relaxed">
                      {room.description}
                    </p>

                    {/* Amenity Badges */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {room.highlights.map((item) => {
                        const Icon = getAmenityIcon(item);
                        return (
                          <span
                            key={item}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FDF8F3] border border-[#E8D9CE] text-[11px] font-medium text-[#291D18]"
                          >
                            <Icon className="w-3 h-3 text-[#7A121D] shrink-0" />
                            {item}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Booking & Tariff Column */}
                <div
                  className={`md:w-56 lg:w-64 p-4 sm:p-5 border-t md:border-t-0 md:border-l border-[#E8D9CE] flex flex-col justify-between gap-3 shrink-0 ${
                    isTarapith
                      ? 'bg-gradient-to-b from-[#FFF6F5] to-[#F7EAE0]/70'
                      : 'bg-gradient-to-b from-[#F2FBF5] to-[#E6F4EC]/70'
                  }`}
                >
                  <div>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#15803D]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      0% OTA Commission
                    </span>
                    <p className="text-base sm:text-lg font-extrabold text-[#291D18] mt-1">
                      {room.rateLabel}
                    </p>
                    <p className="text-[11px] text-[#5C4B45]">
                      Instant WhatsApp confirmation
                    </p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                    <button
                      type="button"
                      onClick={() => onCheckAvailability(room.propertyId, room.name)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold transition-colors shadow-xs cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Book Now</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDetailRoom(room)}
                      className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-[#E8D9CE] bg-white hover:bg-[#F6ECE2] text-[#291D18] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                    >
                      <Eye className="w-4 h-4 text-[#7A121D]" />
                      <span>View Details</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* OYO-Style Room Details & Direct Booking Modal */}
      {detailRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-detail-title"
        >
          <div className="bg-white rounded-2xl border border-[#E8D9CE] max-w-2xl w-full overflow-hidden shadow-2xl relative max-h-[90vh] flex flex-col">
            <button
              type="button"
              onClick={() => setDetailRoom(null)}
              aria-label="Close room details"
              className="absolute right-3 top-3 z-10 p-2 rounded-full bg-white/90 text-[#291D18] hover:bg-white shadow-md cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-44 sm:h-60 w-full bg-stone-200 shrink-0 relative">
              <img
                src={detailRoom.image}
                alt={detailRoom.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="inline-block px-2 py-0.5 rounded-md bg-[#15803D] text-[11px] font-bold mb-1">
                  {PROPERTIES[detailRoom.propertyId].googleRating} ★ Verified Stay
                </span>
                <h3
                  id="room-detail-title"
                  className="font-serif-display text-xl sm:text-2xl font-bold"
                >
                  {detailRoom.name} &mdash; {PROPERTIES[detailRoom.propertyId].fullName}
                </h3>
              </div>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              <div className="flex items-start gap-2 text-xs sm:text-sm text-[#5C4B45]">
                <MapPin className="w-4 h-4 text-[#7A121D] shrink-0 mt-0.5" />
                <span>{PROPERTIES[detailRoom.propertyId].address}</span>
              </div>

              <p className="text-sm text-[#291D18] leading-relaxed">
                {detailRoom.description}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#5C4B45] mb-2">
                  Included Amenities &amp; Highlights
                </h4>
                <div className="flex flex-wrap gap-2">
                  {detailRoom.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FDF8F3] border border-[#E8D9CE] text-xs font-medium text-[#291D18]"
                    >
                      <Check className="w-3.5 h-3.5 text-[#15803D]" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FDF8F3] border border-[#E8D9CE] text-xs text-[#5C4B45]">
                <strong className="text-[#291D18]">Nearby Landmarks:</strong>{' '}
                {PROPERTIES[detailRoom.propertyId].distanceHighlight}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDirectWhatsApp(detailRoom)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors shadow-sm cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book Directly on WhatsApp
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const propId = detailRoom.propertyId;
                    const rName = detailRoom.name;
                    setDetailRoom(null);
                    onCheckAvailability(propId, rName);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7A121D] hover:bg-[#5E0B14] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Select Dates &amp; Guests
                </button>

                <a
                  href={PROPERTIES[detailRoom.propertyId].telHref}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl border border-[#E8D9CE] bg-white hover:bg-[#F6ECE2] text-[#291D18] text-sm font-semibold transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#7A121D]" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
