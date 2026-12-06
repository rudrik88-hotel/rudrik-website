import { useState } from 'react';
import {
  MapPin,
  Check,
  MessageCircle,
  Eye,
  X,
  Phone,
  BedDouble,
  Coffee,
  Clock,
} from 'lucide-react';
import { ALL_ROOMS, PROPERTIES } from '../data/properties';
import Reveal from './Reveal';

const PROPERTY_TABS = [
  { id: 'tarapith', label: 'Hotel Rudrik, Tarapith (9)' },
  { id: 'purulia', label: 'Rudrik Nature Camp, Purulia (3)' },
];

const TARAPITH_TIERS = [
  { id: 'Standard', label: 'Standard (3)' },
  { id: 'Deluxe', label: 'Deluxe (2)' },
  { id: 'Super Deluxe', label: 'Super Deluxe (3)' },
  { id: 'Suite', label: 'Suite (1)' },
  { id: 'All', label: 'View All (9)' },
];

export default function RoomsGrid({ onCheckAvailability }) {
  const [activeProperty, setActiveProperty] = useState('tarapith');
  const [tierFilter, setTierFilter] = useState('Standard');
  const [detailRoom, setDetailRoom] = useState(null);

  const visibleRooms = ALL_ROOMS.filter((room) => {
    if (room.propertyId !== activeProperty) return false;
    if (activeProperty === 'tarapith' && tierFilter !== 'All') {
      return room.tier === tierFilter;
    }
    return true;
  });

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
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#EAD9C8]/75 border-y border-[#DFCBB9] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header & Property Switcher */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-5 pb-4 border-b border-[#C59B27]/30">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B45309] mb-1.5">
                Room &amp; Cottage Categories
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
                Choose Your Stay
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
                Select a property and room tier below &mdash; zero clutter, instant WhatsApp booking
              </p>
            </div>

            <div
              className="grid grid-cols-1 sm:inline-flex p-1 rounded-xl bg-[#FCF7F1] border border-[#DFCBB9] shadow-2xs self-start lg:self-auto w-full sm:w-auto gap-1 sm:gap-0"
              role="tablist"
              aria-label="Select property rooms"
            >
              {PROPERTY_TABS.map((tab) => {
                const isActive = activeProperty === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveProperty(tab.id)}
                    className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      isActive
                        ? tab.id === 'tarapith'
                          ? 'bg-[#7A121D] text-white shadow-xs'
                          : 'bg-[#1B3B2B] text-white shadow-xs'
                        : 'text-[#5C4B45] hover:text-[#291D18]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Tarapith Timing Banner + Tier Sub-Tabs (keeps max 1-3 cards visible at a time) */}
        {activeProperty === 'tarapith' ? (
          <div className="space-y-3 mb-5">
            <div className="p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-[#5E0B14] to-[#7A121D] text-white flex flex-wrap items-center justify-between gap-2 shadow-sm text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDE68A]">
                <Clock className="w-3.5 h-3.5" />
                Check-in: <strong>{PROPERTIES.tarapith.checkInTime}</strong> &bull; Check-out:{' '}
                <strong>{PROPERTIES.tarapith.checkOutTime}</strong>
              </span>
              <span className="text-white/85">
                Lift Access &bull; Room Service &bull; ~550 m to Maa Tara Temple
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              {TARAPITH_TIERS.map((tier) => {
                const active = tierFilter === tier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setTierFilter(tier.id)}
                    className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#291D18] text-[#FDE68A] border-[#291D18] shadow-xs'
                        : 'bg-[#FCF7F1] text-[#5C4B45] border-[#DFCBB9] hover:border-[#7A121D]/40 hover:text-[#291D18]'
                    }`}
                  >
                    {tier.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mb-5 p-3 sm:p-3.5 rounded-xl bg-gradient-to-r from-[#1B3B2B] to-[#132a1e] text-white flex flex-wrap items-center justify-between gap-2 shadow-sm text-xs">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDE68A]">
                <Coffee className="w-3.5 h-3.5" />
                Complimentary Breakfast Included
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-300" />
                Check-in: <strong>{PROPERTIES.purulia.checkInTime}</strong> &bull; Check-out:{' '}
                <strong>{PROPERTIES.purulia.checkOutTime}</strong>
              </span>
            </div>
            <span className="text-emerald-100">
              3 Cottages (500 sq. ft./room) &bull; 12 Building Rooms (4/floor)
            </span>
          </div>
        )}

        {/* Compact 1-Row (Desktop) / Compact List (Mobile) */}
        <div
          className={`grid grid-cols-1 gap-4 sm:gap-5 ${
            visibleRooms.length === 1
              ? 'max-w-xl mx-auto'
              : visibleRooms.length === 2
              ? 'md:grid-cols-2 max-w-4xl mx-auto'
              : 'md:grid-cols-3'
          }`}
        >
          {visibleRooms.map((room) => {
            const prop = PROPERTIES[room.propertyId];
            const isTarapith = room.propertyId === 'tarapith';

            return (
              <article
                key={room.id}
                className={`bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] ring-1 ring-[#C59B27]/15 border-l-4 overflow-hidden luxury-shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-row md:flex-col ${
                  isTarapith ? 'border-l-[#7A121D]' : 'border-l-[#15803D]'
                }`}
              >
                {/* Compact Thumbnail on Mobile, 168px Banner on md+ */}
                <div
                  onClick={() => setDetailRoom(room)}
                  className="relative w-28 sm:w-36 md:w-full min-h-[128px] md:min-h-0 md:h-44 shrink-0 bg-stone-200 overflow-hidden cursor-pointer group"
                >
                  <img
                    src={room.image}
                    alt={`${room.name} at ${prop.fullName}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />

                  <span className="hidden md:inline-flex items-center gap-1 absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-white/95 text-[#291D18] shadow-sm">
                    <BedDouble className="w-3 h-3 text-[#7A121D]" />
                    {room.capacityLabel}
                  </span>

                  <span className="hidden md:inline-flex items-center gap-1 absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-medium">
                    <Eye className="w-3 h-3" />
                    Details
                  </span>
                </div>

                {/* Card Body */}
                <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between gap-2 min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#15803D] text-white text-[10px] font-bold">
                        {prop.googleRating} ★
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B45309] truncate">
                        {room.capacityLabel} &bull; {room.badge}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18] leading-snug truncate">
                      {room.name}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-[#5C4B45] mt-1 line-clamp-2 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-2.5 hidden sm:flex flex-wrap gap-1.5">
                      {room.highlights.slice(0, 3).map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-[#DFCBB9] text-[10px] font-medium text-[#291D18]"
                        >
                          <Check className="w-3 h-3 text-[#15803D] shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="pt-2 border-t border-[#DFCBB9]/70 flex items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-xs font-bold text-[#B45309] truncate">
                      {room.rateLabel}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setDetailRoom(room)}
                        className="px-2.5 py-1.5 rounded-lg border border-[#DFCBB9] bg-white hover:bg-[#F2E6D8] text-[#291D18] text-[11px] font-semibold cursor-pointer"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onCheckAvailability(room.propertyId, room.name)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white text-[11px] font-bold cursor-pointer"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>Book</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Room Detail Modal */}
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <span className="inline-block px-2 py-0.5 rounded-md bg-[#15803D] text-[11px] font-bold mb-1">
                  {detailRoom.capacityLabel} &bull; {PROPERTIES[detailRoom.propertyId].googleRating} ★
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

              {detailRoom.propertyId === 'purulia' ? (
                <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#15803D]/25 text-xs text-[#1B3B2B] font-medium">
                  <strong>Check-in:</strong> {PROPERTIES.purulia.checkInTime} &bull;{' '}
                  <strong>Check-out:</strong> {PROPERTIES.purulia.checkOutTime} &bull;{' '}
                  <strong>Breakfast:</strong> Complimentary
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-[#FFF6F5] border border-[#7A121D]/20 text-xs text-[#7A121D] font-medium">
                  <strong>Check-in:</strong> {PROPERTIES.tarapith.checkInTime} &bull;{' '}
                  <strong>Check-out:</strong> {PROPERTIES.tarapith.checkOutTime} &bull;{' '}
                  <strong>Access:</strong> Lift &amp; Room Service
                </div>
              )}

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
