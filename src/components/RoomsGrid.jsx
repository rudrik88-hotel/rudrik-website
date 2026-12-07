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
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Camera,
} from 'lucide-react';
import { ALL_ROOMS, PROPERTIES } from '../data/properties';
import Reveal from './Reveal';

function getRoomGallery(room) {
  if (Array.isArray(room.gallery) && room.gallery.length > 0) {
    return room.gallery;
  }

  if (room.propertyId === 'tarapith') {
    const candidates = [
      { src: room.image, label: `${room.name} View` },
      { src: '/images/tarapith-deluxe.jpg', label: 'AC Room Interior' },
      { src: '/images/tarapith-executive.jpg', label: 'Suite & Seating' },
      { src: '/images/tarapith-family.jpg', label: 'Family Layout' },
      { src: '/images/tarapith-washroom.jpg', label: 'Attached Washroom' },
      { src: '/images/tarapith-hotel.jpg?v=3', label: 'Hotel Exterior & Lift' },
    ];
    const seen = new Set();
    return candidates
      .filter((c) => {
        if (seen.has(c.src)) return false;
        seen.add(c.src);
        return true;
      })
      .slice(0, 4);
  }

  const candidates = [
    { src: room.image, label: `${room.name} View` },
    { src: '/images/purulia-cottage.jpg', label: 'Cottage Exterior' },
    { src: '/images/purulia-camp-2.jpg?v=3', label: 'Hilltop Lawn & Veranda' },
    { src: '/images/purulia-washroom.jpg', label: 'Attached Washroom' },
    { src: '/images/purulia-dining-bonfire.jpg', label: 'Dining & Bonfire' },
  ];
  const seen = new Set();
  return candidates
    .filter((c) => {
      if (seen.has(c.src)) return false;
      seen.add(c.src);
      return true;
    })
    .slice(0, 4);
}

const PROPERTY_CARDS = [
  {
    id: 'tarapith',
    title: 'Hotel Rudrik',
    location: 'Tarapith, Birbhum',
    countLabel: '9 Room Categories',
    perk: 'Lift, AC & 400m to Temple',
    image: '/images/tarapith-hotel.jpg?v=3',
  },
  {
    id: 'purulia',
    title: 'Rudrik Nature Camp',
    location: 'Ajodhya Hills, Purulia',
    countLabel: '3 Cottage & Room Types',
    perk: 'Free Breakfast & Bonfire',
    image: '/images/purulia-camp.jpg?v=3',
  },
];

const TARAPITH_TIERS = [
  { id: 'Standard', label: 'Standard', count: 3, next: 'Deluxe' },
  { id: 'Deluxe', label: 'Deluxe', count: 2, next: 'Super Deluxe' },
  { id: 'Super Deluxe', label: 'Super Deluxe', count: 3, next: 'Suite' },
  { id: 'Suite', label: 'Family Suite', count: 1, next: 'Standard' },
];

export default function RoomsGrid({ onCheckAvailability }) {
  const [activeProperty, setActiveProperty] = useState('tarapith');
  const [tierFilter, setTierFilter] = useState('Standard');
  const [detailRoom, setDetailRoom] = useState(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0);

  const openRoomDetails = (room) => {
    setDetailRoom(room);
    setModalPhotoIdx(0);
  };

  const visibleRooms = ALL_ROOMS.filter((room) => {
    if (room.propertyId !== activeProperty) return false;
    if (activeProperty === 'tarapith' && tierFilter !== 'All') {
      return room.tier === tierFilter;
    }
    return true;
  });

  const activeTierMeta = TARAPITH_TIERS.find((t) => t.id === tierFilter) || TARAPITH_TIERS[0];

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
        {/* Section Title */}
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B45309] mb-1">
              Room &amp; Cottage Categories
            </p>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
              Choose Your Stay
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
              Tap a destination below to switch between <strong className="text-[#7A121D]">Tarapith (9 rooms)</strong> and{' '}
              <strong className="text-[#15803D]">Purulia (3 cottages &amp; rooms)</strong>.
            </p>
          </div>
        </Reveal>

        {/* STEP 1: Visual 2-Card Destination Selector (Unmistakable on Mobile & Desktop) */}
        <div
          className="grid grid-cols-2 gap-2.5 sm:gap-4 mb-5 max-w-4xl mx-auto"
          role="tablist"
          aria-label="Select property rooms"
        >
          {PROPERTY_CARDS.map((card) => {
            const isActive = activeProperty === card.id;
            const isTarapith = card.id === 'tarapith';
            return (
              <button
                key={card.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveProperty(card.id)}
                className={`group relative text-left rounded-2xl p-2.5 sm:p-3.5 border-2 transition-all duration-300 flex items-center gap-2.5 sm:gap-3.5 cursor-pointer ${
                  isActive
                    ? isTarapith
                      ? 'bg-white border-[#7A121D] shadow-lg ring-2 ring-[#7A121D]/15'
                      : 'bg-white border-[#15803D] shadow-lg ring-2 ring-[#15803D]/15'
                    : 'bg-[#FCF7F1]/85 border-[#DFCBB9] hover:bg-white hover:border-[#B45309]/50 opacity-85 hover:opacity-100'
                }`}
              >
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden shrink-0 bg-stone-200 ring-1 ring-black/10">
                  <img
                    src={card.image}
                    alt={card.title}
                    className={`w-full h-full object-cover ${
                      isTarapith ? 'object-[50%_62%]' : 'object-center'
                    }`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold text-white ${
                        isTarapith ? 'bg-[#7A121D]' : 'bg-[#15803D]'
                      }`}
                    >
                      {card.countLabel}
                    </span>
                    <span
                      className={`hidden sm:inline-flex items-center gap-0.5 text-[10px] font-bold ${
                        isActive
                          ? isTarapith
                            ? 'text-[#7A121D]'
                            : 'text-[#15803D]'
                          : 'text-[#5C4B45]'
                      }`}
                    >
                      {isActive ? 'Viewing Now' : 'Tap to Switch →'}
                    </span>
                  </div>
                  <h3 className="font-serif-display text-xs sm:text-lg font-bold text-[#291D18] truncate mt-1">
                    {card.title}
                  </h3>
                  <p className="text-[10px] sm:text-xs text-[#5C4B45] truncate">
                    {card.perk}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* STEP 2: Clear Category Tabs + Property Info Strip */}
        {activeProperty === 'tarapith' ? (
          <div className="mb-5 space-y-3">
            <div className="p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-[#5E0B14] to-[#7A121D] text-white flex flex-wrap items-center justify-between gap-2 shadow-sm text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDE68A]">
                <Clock className="w-3.5 h-3.5" />
                Check-in: <strong>{PROPERTIES.tarapith.checkInTime}</strong> &bull; Check-out:{' '}
                <strong>{PROPERTIES.tarapith.checkOutTime}</strong>
              </span>
              <span className="text-white/90 font-medium">
                Lift Access &bull; Room Service &bull; ~550 m to Maa Tara Temple
              </span>
            </div>

            {/* STEP 2: Prominent Tactile Room Category Selector */}
            <div className="bg-white p-3.5 sm:p-4 rounded-2xl border-2 border-[#7A121D]/25 shadow-md space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#7A121D] animate-pulse" />
                  <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#7A121D]">
                    Step 2 &bull; Tap Any Room Type to Switch
                  </span>
                </div>

                {tierFilter !== 'All' && (
                  <button
                    type="button"
                    onClick={() => setTierFilter(activeTierMeta.next)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FFF5F5] border border-[#7A121D]/30 text-[11px] sm:text-xs font-bold text-[#7A121D] hover:bg-[#7A121D] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Next: {activeTierMeta.next}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {TARAPITH_TIERS.map((tier) => {
                  const active = tierFilter === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierFilter(tier.id)}
                      className={`px-3 py-2.5 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                        active
                          ? 'bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white border-transparent shadow-md scale-[1.01]'
                          : 'bg-[#FCF7F1] text-[#291D18] border-[#DFCBB9] hover:border-[#7A121D]/60 hover:bg-[#FFF5F5] shadow-2xs'
                      }`}
                    >
                      <span className="text-xs font-bold truncate">{tier.label}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold shrink-0 ${
                          active
                            ? 'bg-white/20 text-[#FDE68A]'
                            : 'bg-white text-[#7A121D] border border-[#DFCBB9]'
                        }`}
                      >
                        {tier.count}
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setTierFilter('All')}
                  className={`col-span-2 sm:col-span-1 px-3 py-2.5 rounded-xl border-2 text-left transition-all cursor-pointer flex items-center justify-between gap-1.5 ${
                    tierFilter === 'All'
                      ? 'bg-[#291D18] text-[#FDE68A] border-[#291D18] shadow-md scale-[1.01]'
                      : 'bg-[#FCF7F1] text-[#291D18] border-[#DFCBB9] hover:border-[#291D18]/50 hover:bg-[#F2E6D8] shadow-2xs'
                  }`}
                >
                  <span className="text-xs font-bold">View All</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      tierFilter === 'All'
                        ? 'bg-[#FDE68A] text-[#291D18]'
                        : 'bg-white text-[#291D18] border border-[#DFCBB9]'
                    }`}
                  >
                    9
                  </span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mb-5 p-3 sm:p-3.5 rounded-2xl bg-gradient-to-r from-[#1B3B2B] to-[#132a1e] text-white flex flex-wrap items-center justify-between gap-2 shadow-sm text-xs">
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

        {/* Compact Room Cards Grid (Max 1 row on Desktop, compact list on Mobile) */}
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
            const roomPhotos = getRoomGallery(room);

            return (
              <article
                key={room.id}
                className={`bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] ring-1 ring-[#C59B27]/15 border-l-4 overflow-hidden luxury-shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-col ${
                  isTarapith ? 'border-l-[#7A121D]' : 'border-l-[#15803D]'
                }`}
              >
                {/* Top Row: Natural Aspect Photo + Thumbnails Stack */}
                {room.isPortraitGallery ? (
                  <div className="p-3 pb-0 grid grid-cols-12 gap-2.5 items-stretch">
                    <div
                      onClick={() => openRoomDetails(room)}
                      className="col-span-8 relative aspect-[3/4] rounded-xl bg-stone-200 overflow-hidden cursor-pointer group ring-1 ring-black/10"
                    >
                      <img
                        src={room.image}
                        alt={`${room.name} at ${prop.fullName}`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15 pointer-events-none" />
                      <span className="inline-flex items-center gap-1 absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-[#291D18] shadow-sm">
                        <BedDouble className="w-3 h-3 text-[#7A121D]" />
                        {room.capacityLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/75 text-[#FDE68A] text-[9px] font-bold shadow-sm">
                        <Camera className="w-3 h-3" />
                        <span>{roomPhotos.length} Photos</span>
                      </span>
                    </div>

                    {/* Vertical Stack of 4 Portrait Thumbnails */}
                    <div className="col-span-4 grid grid-rows-4 gap-1.5">
                      {roomPhotos.map((photo, pIdx) => (
                        <button
                          key={`${room.id}-thumb-${pIdx}`}
                          type="button"
                          onClick={() => {
                            setDetailRoom(room);
                            setModalPhotoIdx(pIdx);
                          }}
                          title={photo.label}
                          className="relative w-full h-full rounded-lg overflow-hidden border border-[#DFCBB9] hover:border-[#7A121D] transition-all cursor-pointer group/thumb"
                        >
                          <img
                            src={photo.src}
                            alt={photo.label}
                            className="w-full h-full object-cover object-center group-hover/thumb:scale-105 transition-transform"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    <div
                      onClick={() => openRoomDetails(room)}
                      className="relative w-full aspect-[16/10] shrink-0 bg-stone-200 overflow-hidden cursor-pointer group"
                    >
                      <img
                        src={room.image}
                        alt={`${room.name} at ${prop.fullName}`}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15 pointer-events-none" />

                      <span className="inline-flex items-center gap-1 absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-[#291D18] shadow-sm">
                        <BedDouble className="w-3 h-3 text-[#7A121D]" />
                        {room.capacityLabel}
                      </span>

                      <span className="inline-flex items-center gap-1 absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-xs text-[#FDE68A] text-[10px] font-bold shadow-sm">
                        <Camera className="w-3 h-3" />
                        <span>{roomPhotos.length} Photos &bull; Tap to View</span>
                      </span>
                    </div>

                    {/* Horizontal 4-Photo Thumbnail Strip for Landscape Rooms */}
                    <div className="px-3 pt-2.5 grid grid-cols-4 gap-1.5">
                      {roomPhotos.map((photo, pIdx) => (
                        <button
                          key={`${room.id}-thumb-${pIdx}`}
                          type="button"
                          onClick={() => {
                            setDetailRoom(room);
                            setModalPhotoIdx(pIdx);
                          }}
                          title={photo.label}
                          className="relative aspect-[4/3] rounded-lg overflow-hidden border border-[#DFCBB9] hover:border-[#7A121D] transition-all cursor-pointer group/thumb"
                        >
                          <img
                            src={photo.src}
                            alt={photo.label}
                            className="w-full h-full object-cover object-center group-hover/thumb:scale-105 transition-transform"
                          />
                        </button>
                      ))}
                    </div>
                  </>
                )}

                <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between gap-2.5 min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#15803D] text-white text-[10px] font-bold">
                        {prop.googleRating} ★
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#B45309] truncate">
                        {room.badge}
                      </span>
                    </div>

                    <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18] leading-snug truncate">
                      {room.name}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-[#5C4B45] mt-1 line-clamp-2 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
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

                  <div className="pt-2.5 border-t border-[#DFCBB9]/70 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openRoomDetails(room)}
                      className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border-2 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        isTarapith
                          ? 'border-[#7A121D]/30 bg-white hover:bg-[#FFF5F5] text-[#7A121D]'
                          : 'border-[#15803D]/30 bg-white hover:bg-[#ECFDF5] text-[#15803D]'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Photos &amp; Details ({roomPhotos.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onCheckAvailability(room.propertyId, room.name)}
                      className="inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white text-xs font-bold shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Book</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Cross-Navigation Prompt so visitors never miss the other property */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {activeProperty === 'tarapith' ? (
            <button
              type="button"
              onClick={() => setActiveProperty('purulia')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#ECFDF5] border border-[#15803D]/35 text-[#1B3B2B] text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#15803D]" />
              <span>Looking for Hilltop Cottages? Switch to Rudrik Nature Camp, Purulia</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setActiveProperty('tarapith')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-[#FFF5F5] border border-[#7A121D]/35 text-[#7A121D] text-xs font-bold shadow-2xs transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#7A121D]" />
              <span>Looking for Temple Stay? Switch to Hotel Rudrik, Tarapith (9 Rooms)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Room Detail & Multi-Photo Gallery Modal */}
      {detailRoom && (() => {
        const gallery = getRoomGallery(detailRoom);
        const safePhotoIdx = Math.min(modalPhotoIdx, gallery.length - 1);
        const activePhoto = gallery[safePhotoIdx] || gallery[0];

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-detail-title"
          >
            <div className="bg-white rounded-3xl border border-[#E8D9CE] max-w-4xl w-full overflow-hidden shadow-2xl relative max-h-[92vh] grid grid-cols-1 md:grid-cols-12">
              <button
                type="button"
                onClick={() => setDetailRoom(null)}
                aria-label="Close room details"
                className="absolute right-3 top-3 z-30 p-2 rounded-full bg-white/95 text-[#291D18] hover:bg-white shadow-md cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Portrait-Matched Photo Slider (Natural 3:4 on mobile, full column on md+) */}
              <div className="md:col-span-5 aspect-[4/4] sm:aspect-[4/3] md:aspect-auto md:h-full md:min-h-[440px] w-full bg-stone-900 relative overflow-hidden">
                <img
                  src={activePhoto.src}
                  alt={`${detailRoom.name} — ${activePhoto.label}`}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />

                <button
                  type="button"
                  onClick={() =>
                    setModalPhotoIdx((prev) =>
                      prev <= 0 ? gallery.length - 1 : prev - 1
                    )
                  }
                  aria-label="Previous room photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#291D18] flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setModalPhotoIdx((prev) =>
                      prev >= gallery.length - 1 ? 0 : prev + 1
                    )
                  }
                  aria-label="Next room photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#291D18] flex items-center justify-center shadow-lg cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-3 left-3.5 right-3.5 z-20 text-white">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#15803D] text-[10px] font-bold mb-1">
                    {detailRoom.capacityLabel} &bull; {activePhoto.label} ({safePhotoIdx + 1}/{gallery.length})
                  </span>
                  <h3
                    id="room-detail-title"
                    className="font-serif-display text-lg sm:text-xl font-bold leading-tight"
                  >
                    {detailRoom.name} &mdash; {PROPERTIES[detailRoom.propertyId].fullName}
                  </h3>
                </div>
              </div>

              {/* Right Column: Thumbnails + Details + Booking Actions */}
              <div className="md:col-span-7 flex flex-col overflow-y-auto max-h-[60vh] md:max-h-[92vh]">
                {/* 4-Photo Clickable Thumbnail Strip */}
                <div className="px-4 pt-4 pb-2 bg-[#FCF7F1] border-b border-[#E8D9CE] grid grid-cols-4 gap-2 shrink-0 md:pr-14">
                  {gallery.map((photo, idx) => (
                    <button
                      key={`modal-thumb-${idx}`}
                      type="button"
                      onClick={() => setModalPhotoIdx(idx)}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        idx === safePhotoIdx
                          ? 'border-[#7A121D] ring-2 ring-[#7A121D]/25'
                          : 'border-[#DFCBB9] opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.label}
                        className="w-full h-full object-cover object-center"
                      />
                      <span className="absolute bottom-0 inset-x-0 bg-black/65 text-white text-[9px] font-semibold px-1 py-0.5 truncate">
                        {photo.label}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="p-4 sm:p-6 space-y-4">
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
                <div className="p-3.5 rounded-xl bg-[#FFF5F5] border border-[#7A121D]/20 text-xs text-[#7A121D] font-medium">
                  <strong>Check-in:</strong> {PROPERTIES.tarapith.checkInTime} &bull;{' '}
                  <strong>Check-out:</strong> {PROPERTIES.tarapith.checkOutTime}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDirectWhatsApp(detailRoom)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book on WhatsApp
                </button>
                <a
                  href={PROPERTIES[detailRoom.propertyId].telHref}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-[#DFCBB9] bg-[#FCF7F1] hover:bg-[#F2E6D8] text-[#291D18] text-sm font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#7A121D]" />
                  {PROPERTIES[detailRoom.propertyId].phoneDisplay}
                </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        );
      })()}
    </section>
  );
}
