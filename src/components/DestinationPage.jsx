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
} from 'lucide-react';
import { PROPERTIES, LOCAL_GUIDES } from '../data/properties';

export default function DestinationPage({
  propertyId,
  onBackHome,
  onBookRoom,
}) {
  const property = PROPERTIES[propertyId] || PROPERTIES.tarapith;
  const guide = LOCAL_GUIDES[propertyId] || LOCAL_GUIDES.tarapith;
  const isTarapith = property.id === 'tarapith';

  const heroImage = isTarapith
    ? '/images/tarapith-temple.jpg'
    : '/images/purulia-camp.jpg';

  const handleDirectWhatsApp = (roomName = property.rooms[0].name) => {
    const msg =
      `Namaste ${property.fullName} Desk,\n` +
      `I am exploring ${property.fullName} and would like to inquire about:\n\n` +
      `Stay Type: ${roomName}\n` +
      `Please share availability and direct tariff. Thank you!`;
    window.open(
      `https://wa.me/${property.phoneRaw}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div className="bg-[#FDF8F3] min-h-screen">
      {/* Destination Atmospheric Hero */}
      <section className="relative h-72 sm:h-96 overflow-hidden">
        <img
          src={heroImage}
          alt={property.fullName}
          className="w-full h-full object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/25" />

        <div className="absolute inset-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col justify-between">
          <button
            type="button"
            onClick={onBackHome}
            className="self-start inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 hover:bg-white text-[#291D18] text-xs sm:text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-[#7A121D]" />
            Back to Rudrik Stays Home
          </button>

          <div className="text-white max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                }`}
              >
                {property.category}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 text-[#291D18] text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                {property.googleRating}/5 ({property.googleReviewsCount} Google Reviews)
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
      <div className="bg-white border-b border-[#E8D9CE] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs sm:text-sm font-medium text-[#5C4B45]">
            <strong className="text-[#291D18]">Highlights:</strong> {property.amenitySummary}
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
              Maps
            </a>
          </div>
        </div>
      </div>

      {/* Destination Rooms & Cottages */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18] mb-2">
          Stays at {property.name}
        </h2>
        <p className="text-xs sm:text-sm text-[#5C4B45] mb-6">
          Choose your room or cottage and book directly with zero OTA fees
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {property.rooms.map((room) => (
            <article
              key={room.id}
              className="bg-white rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-xs hover:shadow-lg transition-shadow flex flex-col"
            >
              <div className="h-44 bg-stone-200 overflow-hidden relative">
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/95 text-[#291D18]">
                  {room.badge}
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

                <button
                  type="button"
                  onClick={() => onBookRoom(property.id, room.name)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#7A121D] hover:bg-[#5E0B14] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
                >
                  Book {room.name}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Nearby Landmarks & Travel Tips */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 bg-[#F7EAE0]/60 border-t border-[#E8D9CE]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A121D] mb-2">
            <Compass className="w-4 h-4" />
            Local Neighborhood Guide
          </div>
          <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18] mb-6">
            {guide.tabLabel}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {guide.landmarks.map((lm) => (
              <div
                key={lm.name}
                className="bg-white rounded-2xl border border-[#E8D9CE] overflow-hidden shadow-xs"
              >
                <div className="h-40 bg-stone-200 overflow-hidden">
                  <img
                    src={lm.image}
                    alt={lm.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-bold text-[#7A121D]">
                    {lm.distance}
                  </span>
                  <h3 className="font-serif-display text-lg font-bold text-[#291D18] mt-0.5">
                    {lm.name}
                  </h3>
                  <p className="text-xs text-[#5C4B45] mt-1.5 leading-relaxed">
                    {lm.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {!isTarapith && (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E8D9CE] text-xs sm:text-sm text-[#291D18]">
              <Train className="w-4 h-4 text-[#1B3B2B]" />
              <span>Purulia Railway Station is ~29.07 km from Rudrik Nature Camp.</span>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
