import { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Star,
  Phone,
  MessageCircle,
  ExternalLink,
  Check,
  Compass,
  Train,
  Camera,
  Navigation,
  Quote,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
} from 'lucide-react';
import { PROPERTIES, LOCAL_GUIDES, GUEST_REVIEWS } from '../data/properties';
import { formatINR, getEffectivePriceForDate, getTodayIso } from '../lib/supabase';
import { getRoomGallery } from '../lib/roomGallery';
import BookingBar from './BookingBar';

const DESTINATION_PHOTOS = {
  tarapith: [
    { src: '/images/hotel-rudrik-twilight.jpg', title: 'Hotel Rudrik Twilight Exterior' },
    { src: '/images/tarapith-hotel.jpg', title: 'Morning Courtyard & Entrance' },
    { src: '/images/tarapith-deluxe.jpg', title: 'Air-Conditioned Deluxe Room' },
    { src: '/images/tarapith-executive.jpg', title: 'Executive Suite & Work Desk' },
    { src: '/images/tarapith-family.jpg', title: 'Interconnected Family Suite' },
    { src: '/images/tarapith-temple.jpg', title: 'Maa Tara Temple (~550 m Walk)' },
  ],
  purulia: [
    { src: '/images/purulia-camp.jpg?v=3', title: 'Rudrik Nature Camp — 3 Cottages & Watchtower' },
    { src: '/images/purulia-camp-2.jpg?v=3', title: 'Ajodhya Hill Top Cottages & Garden Lawn' },
    { src: '/images/purulia-dining-bonfire.jpg', title: 'Dusk Hilltop Dining & Bonfire' },
    { src: '/images/real-ajodhya-hills.jpg?v=3', title: 'Ajodhya Hills Surroundings' },
  ],
};

const EMBED_URLS = {
  tarapith:
    'https://maps.google.com/maps?q=Hotel+Rudrik,+Mundamali+Tala+Rd,+Chandipur,+Tarapith,+West+Bengal+731233&t=&z=16&ie=UTF8&iwloc=&output=embed',
  purulia:
    'https://maps.google.com/maps?q=Rudrik+Nature+Camp,+Ajodhya+Hill+Rd,+Kalha,+Purulia,+West+Bengal+723152&t=&z=14&ie=UTF8&iwloc=&output=embed',
};

export default function DestinationPage({
  propertyId,
  onSwitchDestination,
  onBackHome,
  selectedRoomName,
  setSelectedRoomName,
  liveData = {},
}) {
  const property = PROPERTIES[propertyId] || PROPERTIES.tarapith;
  const guide = LOCAL_GUIDES[propertyId] || LOCAL_GUIDES.tarapith;
  const photos = DESTINATION_PHOTOS[propertyId] || DESTINATION_PHOTOS.tarapith;
  const reviews = GUEST_REVIEWS.filter((r) => r.propertyId === property.id);
  const isTarapith = property.id === 'tarapith';

  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [detailRoom, setDetailRoom] = useState(null);

  const heroImage = isTarapith
    ? '/images/tarapith-temple.jpg'
    : '/images/purulia-camp.jpg?v=3';

  const scrollToDestinationBooking = (roomName) => {
    if (roomName) setSelectedRoomName(roomName);
    const el = document.getElementById('booking-bar');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDirectWhatsApp = (roomName = property.rooms[0].name) => {
    const msg =
      `Namaste ${property.fullName} Desk,\n` +
      `I am viewing ${property.fullName} and would like to book / inquire about:\n\n` +
      `Stay Type: ${roomName}\n` +
      `Please share availability and direct tariff. Thank you!`;
    window.open(
      `https://wa.me/${property.phoneRaw}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="bg-[#F2E6D8] min-h-screen">
      {/* Top Destination Switcher Bar */}
      <div className="bg-[#FCF7F1] border-b border-[#DFCBB9] py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#5C4B45] hover:text-[#7A121D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All Rudrik Stays
          </button>

          <div className="inline-flex p-1 rounded-full bg-[#F7EAE0] border border-[#E8D9CE]">
            <button
              type="button"
              onClick={() => onSwitchDestination('tarapith')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                isTarapith
                  ? 'bg-[#7A121D] text-white shadow-xs'
                  : 'text-[#5C4B45] hover:text-[#291D18]'
              }`}
            >
              Hotel Rudrik (Tarapith)
            </button>
            <button
              type="button"
              onClick={() => onSwitchDestination('purulia')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                !isTarapith
                  ? 'bg-[#1B3B2B] text-white shadow-xs'
                  : 'text-[#5C4B45] hover:text-[#291D18]'
              }`}
            >
              Nature Camp (Purulia)
            </button>
          </div>
        </div>
      </div>

      {/* Destination Atmospheric Hero */}
      <section className="relative h-64 sm:h-88 overflow-hidden">
        <img
          src={heroImage}
          alt={property.fullName}
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/20" />

        <div className="absolute inset-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col justify-end">
          <div className="text-white max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                }`}
              >
                {property.category}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#15803D] text-white text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-white text-white" />
                {property.googleRating} / 5 ({property.googleReviewsCount} Google Reviews)
              </span>
            </div>

            <h1 className="font-serif-display text-3xl sm:text-5xl font-bold leading-tight">
              {property.fullName}
            </h1>
            <p className="text-xs sm:text-base text-white/90 mt-2 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#FDE68A] shrink-0 mt-0.5" />
              <span>{property.address}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Quick Action Strip */}
      <div className="bg-[#FCF7F1] border-b border-[#DFCBB9] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#5C4B45]">
            <strong className="text-[#291D18]">Verified Amenities:</strong>{' '}
            {property.amenitySummary}
          </p>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleDirectWhatsApp()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold shadow-xs cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Desk
            </button>
            <a
              href={property.telHref}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E8D9CE] bg-[#FDF8F3] text-[#291D18] text-xs sm:text-sm font-semibold"
            >
              <Phone className="w-3.5 h-3.5 text-[#7A121D]" />
              {property.phoneDisplay}
            </a>
            <a
              href={property.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#E8D9CE] bg-[#FDF8F3] text-[#291D18] text-xs sm:text-sm font-semibold"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#7A121D]" />
              Google Maps
            </a>
          </div>
        </div>
      </div>

      {/* 1. Rooms & Cottages of this Destination */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="mb-6">
          <span
            className={`text-xs font-bold uppercase tracking-wider ${
              isTarapith ? 'text-[#7A121D]' : 'text-[#15803D]'
            }`}
          >
            Available Accommodations
          </span>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18] mt-1">
            Rooms &amp; Stays at {property.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
            Compare room details, inspect amenities, and book directly on WhatsApp
          </p>
          {!isTarapith ? (
            <div className="mt-3 p-3 rounded-xl bg-[#ECFDF5] border border-[#15803D]/25 text-xs text-[#1B3B2B] font-medium">
              <strong>Purulia Camp Info:</strong> 3 Cottages (2 rooms each, 500 sq. ft./room) &bull; 12-Room Building (4 rooms/floor) &bull; Check-in: {PROPERTIES.purulia.checkInTime} &bull; Check-out: {PROPERTIES.purulia.checkOutTime} &bull; <strong>Complimentary Breakfast</strong>
            </div>
          ) : (
            <div className="mt-3 p-3 rounded-xl bg-[#FFF6F5] border border-[#7A121D]/20 text-xs text-[#7A121D] font-medium">
              <strong>Hotel Rudrik Info:</strong> 9 Room Categories (Standard, Deluxe, Super Deluxe &amp; Suite) &bull; Check-in: {PROPERTIES.tarapith.checkInTime} &bull; Check-out: {PROPERTIES.tarapith.checkOutTime} &bull; Lift &amp; On-Site Dine-In
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {property.rooms.map((room) => {
            const dbCat = liveData.categoriesById?.[room.id];
            const rules = liveData.rulesByRoom?.[room.id] || [];
            const uploadedImgs = liveData.imagesByRoom?.[room.id] || [];
            const hiddenImgs = dbCat?.hidden_images || [];
            const cardImg =
              getRoomGallery(room, uploadedImgs, hiddenImgs)[0]?.src || room.image;
            const priceInfo = getEffectivePriceForDate(
              room.id,
              dbCat?.base_price,
              rules,
              getTodayIso()
            );

            return (
              <article
                key={room.id}
                className={`bg-[#FCF7F1] rounded-2xl border border-[#DFCBB9] border-t-4 overflow-hidden shadow-xs hover:shadow-xl transition-all flex flex-col ${
                  isTarapith ? 'border-t-[#7A121D]' : 'border-t-[#15803D]'
                }`}
              >
                <div
                  onClick={() => setDetailRoom(room)}
                  className="relative h-44 bg-stone-200 overflow-hidden cursor-pointer group"
                >
                  <img
                    src={cardImg}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-[#291D18] shadow-xs">
                    {room.badge}
                  </span>
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 text-white text-[10px] font-medium">
                    <Eye className="w-3 h-3" />
                    View Details
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <h3 className="font-serif-display text-xl font-bold text-[#291D18]">
                      {room.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C4B45] mt-1.5 leading-relaxed">
                      {room.description}
                    </p>
                    <ul className="mt-3 space-y-1.5">
                      {room.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-xs font-medium text-[#291D18]"
                        >
                          <Check className="w-3.5 h-3.5 text-[#15803D]" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#E8D9CE]/80 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-sm font-extrabold text-[#7A121D]">
                        {priceInfo.price > 0
                          ? `${formatINR(priceInfo.price)} / night`
                          : room.rateLabel}
                      </span>
                      {priceInfo.isCustomDateRate && (
                        <p className="text-[10px] font-semibold text-[#15803D]">
                          {priceInfo.label}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToDestinationBooking(room.name)}
                      className="px-4 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Complete Photo Gallery for this Destination */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#EAD9C8]/75 border-y border-[#DFCBB9]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A121D] mb-1.5">
            <Camera className="w-4 h-4" />
            {property.location} Photo Gallery
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18] mb-6">
            Inside {property.fullName}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {photos.map((photo, idx) => (
              <div
                key={photo.title}
                onClick={() => setLightboxIdx(idx)}
                className="group relative h-40 sm:h-52 rounded-2xl overflow-hidden border border-[#E8D9CE] shadow-xs bg-stone-200 cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 right-3 font-serif-display text-xs sm:text-sm font-bold text-white leading-snug">
                  {photo.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Direct Booking Form for this Destination */}
      <div className="py-12 sm:py-16">
        <BookingBar
          selectedPropertyId={property.id}
          setSelectedPropertyId={onSwitchDestination}
          selectedRoomName={selectedRoomName}
          setSelectedRoomName={setSelectedRoomName}
        />
      </div>

      {/* 4. Local Landmarks & Embedded Google Map */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#EAD9C8]/50 border-t border-[#DFCBB9]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A121D] mb-2">
              <Compass className="w-4 h-4" />
              Nearby Landmarks
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18] mb-5">
              {guide.tabLabel}
            </h2>

            <div className="space-y-3.5">
              {guide.landmarks.map((lm) => (
                <div
                  key={lm.name}
                  className="bg-[#FDF8F3] rounded-2xl border border-[#E8D9CE] p-3.5 flex gap-4 items-center"
                >
                  <img
                    src={lm.image}
                    alt={lm.name}
                    className="w-24 h-20 rounded-xl object-cover shrink-0 bg-stone-200"
                  />
                  <div>
                    <span className="text-[11px] font-bold text-[#B45309]">
                      {lm.distance}
                    </span>
                    <h3 className="font-serif-display text-base font-bold text-[#291D18]">
                      {lm.name}
                    </h3>
                    <p className="text-xs text-[#5C4B45] mt-1 leading-relaxed">
                      {lm.tip}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {!isTarapith && (
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ECFDF5] border border-[#15803D]/25 text-xs sm:text-sm text-[#1B3B2B] font-medium">
                <Train className="w-4 h-4" />
                <span>Purulia Railway Station is ~29.07 km from Rudrik Nature Camp.</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#FDF8F3] rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-sm">
              <div className="h-64 w-full bg-stone-200">
                <iframe
                  title={`${property.fullName} Google Map`}
                  src={EMBED_URLS[property.id]}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                  allowFullScreen
                />
              </div>
              <div className="p-5 space-y-3">
                <p className="text-xs sm:text-sm text-[#291D18] font-medium">
                  {property.address}
                </p>
                <a
                  href={property.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7A121D] hover:bg-[#5E0B14] text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Get Directions on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Verified Guest Reviews for this Destination */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#F2E6D8] border-t border-[#DFCBB9]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18] mb-6">
            Guest Reviews for {property.name}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className={`rounded-2xl border p-5 space-y-3 ${
                  isTarapith
                    ? 'bg-gradient-to-br from-[#FFF6F5] to-[#F7EAE0] border-[#7A121D]/20'
                    : 'bg-gradient-to-br from-[#F2FBF5] to-[#E6F4EC] border-[#1B3B2B]/20'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#291D18]">{rev.guestName}</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#15803D]">
                    <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                    {rev.rating} &bull; {rev.source}
                  </span>
                </div>
                <p className="text-sm text-[#291D18] italic flex items-start gap-2">
                  <Quote className="w-4 h-4 shrink-0 mt-1 opacity-40" />
                  <span>&ldquo;{rev.quote}&rdquo;</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Lightbox Modal */}
      {lightboxIdx !== null && photos[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo"
              className="absolute right-3 top-3 z-10 p-2 rounded-full bg-black/60 text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-72 sm:h-96 bg-black">
              <img
                src={photos[lightboxIdx].src}
                alt={photos[lightboxIdx].title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((p) => (p === 0 ? photos.length - 1 : p - 1))
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#291D18] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((p) => (p === photos.length - 1 ? 0 : p + 1))
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#291D18] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 flex items-center justify-between">
              <h3 className="font-serif-display text-lg font-bold text-[#291D18]">
                {photos[lightboxIdx].title}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setLightboxIdx(null);
                  scrollToDestinationBooking();
                }}
                className="px-4 py-2 rounded-full bg-[#15803D] text-white text-xs font-bold cursor-pointer"
              >
                Book Stay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Room Detail Modal */}
      {detailRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative">
            <button
              type="button"
              onClick={() => setDetailRoom(null)}
              aria-label="Close room details"
              className="absolute right-3 top-3 z-10 p-2 rounded-full bg-white/90 text-[#291D18] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={
                getRoomGallery(
                  detailRoom,
                  liveData.imagesByRoom?.[detailRoom.id] || [],
                  liveData.categoriesById?.[detailRoom.id]?.hidden_images || []
                )[0]?.src || detailRoom.image
              }
              alt={detailRoom.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif-display text-xl font-bold text-[#291D18]">
                  {detailRoom.name}
                </h3>
                {(() => {
                  const dbCat = liveData.categoriesById?.[detailRoom.id];
                  const rules = liveData.rulesByRoom?.[detailRoom.id] || [];
                  const info = getEffectivePriceForDate(
                    detailRoom.id,
                    dbCat?.base_price,
                    rules,
                    getTodayIso()
                  );
                  return info.price > 0 ? (
                    <span className="px-3 py-1 rounded-full bg-[#FFF5F5] border border-[#7A121D]/25 text-xs font-extrabold text-[#7A121D] shrink-0">
                      {formatINR(info.price)} / night
                    </span>
                  ) : null;
                })()}
              </div>
              <p className="text-sm text-[#5C4B45]">{detailRoom.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {detailRoom.highlights.map((h) => (
                  <span
                    key={h}
                    className="px-2.5 py-1 rounded-lg bg-[#FDF8F3] border border-[#E8D9CE] text-xs font-medium text-[#291D18]"
                  >
                    {h}
                  </span>
                ))}
              </div>
              <div className="pt-2 flex gap-2.5">
                <button
                  type="button"
                  onClick={() => handleDirectWhatsApp(detailRoom.name)}
                  className="flex-1 py-2.5 rounded-xl bg-[#15803D] text-white text-sm font-bold cursor-pointer"
                >
                  Book on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const r = detailRoom.name;
                    setDetailRoom(null);
                    scrollToDestinationBooking(r);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#7A121D] text-white text-sm font-semibold cursor-pointer"
                >
                  Select Dates
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
