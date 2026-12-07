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
  Calendar,
  SlidersHorizontal,
  RotateCcw,
} from 'lucide-react';
import { ALL_ROOMS, PROPERTIES } from '../data/properties';
import { formatINR, getEffectivePriceForDate, getTodayIso } from '../lib/supabase';
import { getRoomGallery } from '../lib/roomGallery';
import Reveal from './Reveal';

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

export default function RoomsGrid({ onCheckAvailability, liveData = {} }) {
  const [activeProperty, setActiveProperty] = useState('tarapith');
  const [tierFilter, setTierFilter] = useState('Standard');
  const [detailRoom, setDetailRoom] = useState(null);
  const [modalPhotoIdx, setModalPhotoIdx] = useState(0);
  const [checkDate, setCheckDate] = useState(getTodayIso());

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

        {/* Unified Filter Control Bar (Property + Category) */}
        <div className="bg-white rounded-2xl border-2 border-[#DFCBB9] p-3.5 sm:p-5 shadow-md mb-5 space-y-3.5">
          {/* Filter Header + Live Result Count + Reset */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E8D9CE]">
            <div className="inline-flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-[#FFF5F5] border border-[#7A121D]/20 text-[#7A121D] flex items-center justify-center">
                <SlidersHorizontal className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-[#291D18] uppercase tracking-wider">
                Filter Stays
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-[#FCF7F1] border border-[#DFCBB9] text-[11px] font-bold text-[#5C4B45]">
                Showing {visibleRooms.length}{' '}
                {visibleRooms.length === 1 ? 'Option' : 'Options'}
              </span>
              {(activeProperty !== 'tarapith' || tierFilter !== 'Standard') && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveProperty('tarapith');
                    setTierFilter('Standard');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FFF5F5] hover:bg-[#7A121D] text-[#7A121D] hover:text-white border border-[#7A121D]/25 text-[11px] font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* 1. Destination Segmented Filter */}
          <div
            className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#F2E6D8]"
            role="tablist"
            aria-label="Filter by destination"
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
                  className={`px-3 py-2 sm:py-2.5 rounded-lg text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    isActive
                      ? isTarapith
                        ? 'bg-[#7A121D] text-white shadow-sm'
                        : 'bg-[#15803D] text-white shadow-sm'
                      : 'text-[#291D18] hover:bg-white/70'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-7 h-7 sm:w-8 sm:h-8 rounded-md object-cover shrink-0 ring-1 ring-white/40"
                    />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold leading-tight truncate">
                        {card.title}
                      </p>
                      <p
                        className={`text-[10px] truncate ${
                          isActive ? 'text-white/85' : 'text-[#5C4B45]'
                        }`}
                      >
                        {card.location} &bull; {card.countLabel}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isActive
                        ? 'bg-white border-white text-[#291D18]'
                        : 'border-[#5C4B45]/40 bg-transparent'
                    }`}
                  >
                    {isActive && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                </button>
              );
            })}
          </div>

          {/* 2. Room Category Chips (Tarapith) OR Quick Summary (Purulia) */}
          {activeProperty === 'tarapith' ? (
            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#5C4B45] mr-1">
                  Room Type:
                </span>
                {TARAPITH_TIERS.map((tier) => {
                  const active = tierFilter === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierFilter(tier.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#7A121D] text-white border-[#7A121D] shadow-xs'
                          : 'bg-[#FCF7F1] text-[#291D18] border-[#DFCBB9] hover:border-[#7A121D]/60 hover:bg-[#FFF5F5]'
                      }`}
                    >
                      {active && <Check className="w-3 h-3 text-[#FDE68A]" />}
                      <span>{tier.label}</span>
                      <span
                        className={`text-[10px] font-extrabold ${
                          active ? 'text-[#FDE68A]' : 'text-[#7A121D]'
                        }`}
                      >
                        ({tier.count})
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => setTierFilter('All')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                    tierFilter === 'All'
                      ? 'bg-[#291D18] text-[#FDE68A] border-[#291D18] shadow-xs'
                      : 'bg-[#FCF7F1] text-[#291D18] border-[#DFCBB9] hover:bg-[#F2E6D8]'
                  }`}
                >
                  {tierFilter === 'All' && <Check className="w-3 h-3" />}
                  <span>All (9)</span>
                </button>
              </div>

              {tierFilter !== 'All' && (
                <button
                  type="button"
                  onClick={() => setTierFilter(activeTierMeta.next)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#7A121D] hover:underline cursor-pointer ml-auto"
                >
                  <span>Next: {activeTierMeta.next}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          ) : (
            <div className="p-2.5 sm:p-3 rounded-xl bg-gradient-to-r from-[#1B3B2B] to-[#15803D] text-white flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#FDE68A]">
                <Coffee className="w-3.5 h-3.5" />
                Complimentary Breakfast Included
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-200" />
                In: <strong>{PROPERTIES.purulia.checkInTime}</strong> &bull; Out:{' '}
                <strong>{PROPERTIES.purulia.checkOutTime}</strong>
              </span>
            </div>
          )}
        </div>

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
            const uploadedImgs = liveData.imagesByRoom?.[room.id] || [];
            const hiddenImgs = liveData.categoriesById?.[room.id]?.hidden_images || [];
            const roomPhotos = getRoomGallery(room, uploadedImgs, hiddenImgs);
            const primaryImg = roomPhotos[0]?.src || room.image;
            const dbCat = liveData.categoriesById?.[room.id];
            const rules = liveData.rulesByRoom?.[room.id] || [];
            const priceInfo = getEffectivePriceForDate(
              room.id,
              dbCat?.base_price,
              rules,
              getTodayIso()
            );

            return (
              <article
                key={room.id}
                className={`bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] ring-1 ring-[#C59B27]/15 border-l-4 overflow-hidden luxury-shadow hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex flex-row md:flex-col ${
                  isTarapith ? 'border-l-[#7A121D]' : 'border-l-[#15803D]'
                }`}
              >
                {/* Compact Portrait Thumbnail on Mobile (w-32 h-40), Clean Card Banner on md+ */}
                <div
                  onClick={() => openRoomDetails(room)}
                  className="relative w-32 sm:w-36 md:w-full h-40 sm:h-44 md:h-48 shrink-0 bg-stone-200 overflow-hidden cursor-pointer group"
                >
                  <img
                    src={primaryImg}
                    alt={`${room.name} at ${prop.fullName}`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15 pointer-events-none" />

                  <span className="inline-flex items-center gap-1 absolute top-2 left-2 px-2 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold bg-white/95 text-[#291D18] shadow-sm">
                    <BedDouble className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-[#7A121D]" />
                    {room.capacityLabel}
                  </span>

                  <span className="inline-flex items-center gap-1 absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/75 backdrop-blur-xs text-[#FDE68A] text-[9px] sm:text-[10px] font-bold shadow-sm">
                    <Camera className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    <span>{roomPhotos.length} Photos</span>
                  </span>
                </div>

                <div className="flex-1 p-3 sm:p-4 flex flex-col justify-between gap-2.5 min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#15803D] text-white text-[10px] font-bold">
                        {prop.googleRating} ★
                      </span>
                      {priceInfo.price > 0 ? (
                        <span className="px-2 py-0.5 rounded-full bg-[#FFF5F5] border border-[#7A121D]/25 text-[10px] sm:text-xs font-extrabold text-[#7A121D] truncate">
                          {formatINR(priceInfo.price)}
                          <span className="font-semibold text-[#5C4B45]">/night</span>
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#B45309] truncate">
                          {room.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif-display text-base sm:text-lg font-bold text-[#291D18] leading-snug truncate">
                      {room.name}
                    </h3>

                    <p className="text-[11px] sm:text-xs text-[#5C4B45] mt-1 line-clamp-2 leading-relaxed">
                      {room.description}
                    </p>

                    <div className="mt-2 hidden sm:flex flex-wrap gap-1.5">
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

                  <div className="pt-2 border-t border-[#DFCBB9]/70 flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => openRoomDetails(room)}
                      className={`flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl border-2 text-[11px] sm:text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        isTarapith
                          ? 'border-[#7A121D]/30 bg-white hover:bg-[#FFF5F5] text-[#7A121D]'
                          : 'border-[#15803D]/30 bg-white hover:bg-[#ECFDF5] text-[#15803D]'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5 shrink-0" />
                      <span className="sm:hidden">Photos ({roomPhotos.length})</span>
                      <span className="hidden sm:inline">Photos &amp; Details ({roomPhotos.length})</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onCheckAvailability(room.propertyId, room.name)}
                      className="inline-flex items-center justify-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-[#15803D] to-[#16A34A] hover:from-[#166534] hover:to-[#15803D] text-white text-[11px] sm:text-xs font-bold shadow-xs cursor-pointer whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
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
        const uploadedImgs = liveData.imagesByRoom?.[detailRoom.id] || [];
        const hiddenImgs = liveData.categoriesById?.[detailRoom.id]?.hidden_images || [];
        const gallery = getRoomGallery(detailRoom, uploadedImgs, hiddenImgs);
        const safePhotoIdx = Math.min(modalPhotoIdx, gallery.length - 1);
        const activePhoto = gallery[safePhotoIdx] || gallery[0];
        const dbCat = liveData.categoriesById?.[detailRoom.id];
        const rules = liveData.rulesByRoom?.[detailRoom.id] || [];
        const datePriceInfo = getEffectivePriceForDate(
          detailRoom.id,
          dbCat?.base_price,
          rules,
          checkDate
        );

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

              {/* Live Date-Range Pricing Lookup */}
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-[#FFF5F5] to-[#FEF3C7]/60 border border-[#7A121D]/20 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#7A121D]">
                    {datePriceInfo.label}
                  </p>
                  <p className="font-serif-display text-lg sm:text-xl font-bold text-[#291D18]">
                    {datePriceInfo.price > 0
                      ? `${formatINR(datePriceInfo.price)} / night`
                      : 'Rate on WhatsApp'}
                  </p>
                </div>
                <label className="flex items-center gap-1.5 text-xs font-bold text-[#5C4B45]">
                  <Calendar className="w-3.5 h-3.5 text-[#7A121D]" />
                  <span>Check Date:</span>
                  <input
                    type="date"
                    min={getTodayIso()}
                    value={checkDate}
                    onChange={(e) => setCheckDate(e.target.value)}
                    className="rounded-lg border border-[#DFCBB9] bg-white px-2 py-1 text-xs font-bold text-[#291D18]"
                  />
                </label>
              </div>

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
