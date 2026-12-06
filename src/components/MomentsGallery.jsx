import { useState } from 'react';
import {
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MessageCircle,
  Camera,
} from 'lucide-react';
import Reveal from './Reveal';
import { PROPERTIES } from '../data/properties';

const GALLERY_ITEMS = [
  // TARAPITH
  {
    src: '/images/tarapith-hotel.jpg?v=3',
    title: 'Hotel Rudrik Front Facade, Glass Lift & Reception Entrance',
    location: 'Tarapith',
    propertyId: 'tarapith',
    category: 'exterior-reception',
    categoryLabel: 'Exterior & Reception',
    roomName: 'Deluxe Room',
    objectPos: 'object-[50%_62%]',
  },
  {
    src: '/images/tarapith-deluxe.jpg',
    title: 'Air-Conditioned Deluxe Room',
    location: 'Tarapith',
    propertyId: 'tarapith',
    category: 'rooms',
    categoryLabel: 'Rooms & Suites',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/tarapith-executive.jpg',
    title: 'Executive Suite with Private Work Area',
    location: 'Tarapith',
    propertyId: 'tarapith',
    category: 'rooms',
    categoryLabel: 'Rooms & Suites',
    roomName: 'Executive Suite',
  },
  {
    src: '/images/tarapith-family.jpg',
    title: 'Interconnected Family Suite',
    location: 'Tarapith',
    propertyId: 'tarapith',
    category: 'rooms',
    categoryLabel: 'Rooms & Suites',
    roomName: 'Family Suite',
  },
  {
    src: '/images/tarapith-washroom.jpg',
    title: 'Attached Modern Washrooms & Geyser',
    subtitle: 'Pre-check-in sanitized washrooms with hot & cold water',
    location: 'Tarapith',
    propertyId: 'tarapith',
    category: 'restrooms',
    categoryLabel: 'Restrooms / Washrooms',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/tarapith-temple.jpg',
    title: 'On-Site Dine-In & ~550 m Walk to Maa Tara Temple',
    location: 'Tarapith',
    propertyId: 'tarapith',
    category: 'dining-surroundings',
    categoryLabel: 'Dining & Surroundings',
    roomName: 'Deluxe Room',
  },

  // PURULIA
  {
    src: '/images/purulia-camp.jpg?v=3',
    title: 'Rudrik Nature Camp Cottages & Watchtower',
    location: 'Purulia',
    propertyId: 'purulia',
    category: 'exterior-reception',
    categoryLabel: 'Exterior & Reception',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-camp-2.jpg?v=3',
    title: 'Hilltop Lawn & Cottage Verandas',
    location: 'Purulia',
    propertyId: 'purulia',
    category: 'rooms',
    categoryLabel: 'Rooms & Cottages',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-washroom.jpg',
    title: 'Private Cottage Washrooms',
    subtitle: 'Clean attached western-style restrooms inside every cottage',
    location: 'Purulia',
    propertyId: 'purulia',
    category: 'restrooms',
    categoryLabel: 'Restrooms / Toilets',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-dining-bonfire.jpg',
    title: 'On-Site Homestyle Dining & Dusk Bonfire Area',
    location: 'Purulia',
    propertyId: 'purulia',
    category: 'dining-surroundings',
    categoryLabel: 'Dining & Surroundings',
    roomName: 'Family / Group Cottage',
  },
  {
    src: '/images/purulia-mayur-pahar.jpg',
    title: 'Ajodhya Hills & Mayur Pahar Surroundings',
    location: 'Purulia',
    propertyId: 'purulia',
    category: 'dining-surroundings',
    categoryLabel: 'Dining & Surroundings',
    roomName: 'Family / Group Cottage',
  },
];

const PROPERTY_FILTERS = [
  { id: 'all', label: 'Both Properties' },
  { id: 'tarapith', label: 'Hotel Rudrik (Tarapith)' },
  { id: 'purulia', label: 'Rudrik Nature Camp (Purulia)' },
];

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Spaces' },
  { id: 'exterior-reception', label: 'Exterior & Reception' },
  { id: 'rooms', label: 'Rooms & Cottages' },
  { id: 'restrooms', label: 'Restrooms & Toilets' },
  { id: 'dining-surroundings', label: 'Dining & Surroundings' },
];

export default function MomentsGallery({ onBookFromGallery }) {
  const [propertyFilter, setPropertyFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems = GALLERY_ITEMS.filter((item) => {
    const propMatch =
      propertyFilter === 'all' || item.propertyId === propertyFilter;
    const catMatch =
      categoryFilter === 'all' || item.category === categoryFilter;
    return propMatch && catMatch;
  });

  const photoItems = visibleItems.filter((item) => item.src);
  const activeLightboxItem =
    lightboxIdx !== null ? photoItems[lightboxIdx] : null;

  const openPhotoInLightbox = (item) => {
    const idx = photoItems.findIndex((p) => p.title === item.title);
    if (idx >= 0) setLightboxIdx(idx);
  };

  const prevPhoto = () => {
    setLightboxIdx((prev) => (prev === 0 ? photoItems.length - 1 : prev - 1));
  };

  const nextPhoto = () => {
    setLightboxIdx((prev) => (prev === photoItems.length - 1 ? 0 : prev + 1));
  };

  const requestLivePhotoOnWhatsApp = (item) => {
    const prop = PROPERTIES[item.propertyId];
    const msg =
      `Namaste ${prop.fullName} Desk,\n` +
      `Could you please share live WhatsApp photos of "${item.title}" (${item.categoryLabel})? Thank you!`;
    window.open(
      `https://wa.me/${prop.phoneRaw}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <section
      id="gallery"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#F2E6D8] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 pb-4 border-b border-[#C59B27]/25">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#B45309] mb-1.5">
                Property Tour &amp; Spaces
              </p>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
                Visual Archive: <span className="text-[#7A121D]">Every Corner</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
                Browse Reception, Rooms, Restrooms, and Dining spaces for both Tarapith &amp; Purulia
              </p>
            </div>

            {/* Property Level Switcher */}
            <div
              className="inline-flex flex-wrap p-1 rounded-full bg-[#FCF7F1] border border-[#DFCBB9] shadow-2xs self-start lg:self-auto"
              role="tablist"
              aria-label="Filter gallery by property"
            >
              {PROPERTY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={propertyFilter === f.id}
                  onClick={() => {
                    setPropertyFilter(f.id);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    propertyFilter === f.id
                      ? 'bg-[#7A121D] text-white shadow-xs'
                      : 'text-[#5C4B45] hover:text-[#291D18]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Space Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-7">
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = categoryFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setCategoryFilter(cat.id);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#291D18] text-white border-[#291D18] shadow-xs'
                      : 'bg-[#FCF7F1] text-[#5C4B45] border-[#DFCBB9] hover:border-[#7A121D]/40 hover:text-[#291D18]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Gallery Grid: compact 2-column on mobile, 4-column on lg+ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {visibleItems.map((item) => {
            const isTarapith = item.propertyId === 'tarapith';

            if (!item.src) {
              return (
                <div
                  key={`${item.propertyId}-${item.title}`}
                  className="h-40 sm:h-52 rounded-2xl border border-dashed border-[#C59B27]/50 bg-[#FCF7F1] p-3 sm:p-5 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold text-white ${
                          isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                        }`}
                      >
                        {item.location}
                      </span>
                      <span className="text-[10px] font-semibold text-[#B45309]">
                        {item.categoryLabel}
                      </span>
                    </div>
                    <div className="w-9 h-9 rounded-xl bg-[#F2E6D8] text-[#7A121D] flex items-center justify-center mb-2">
                      <Camera className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif-display text-sm font-bold text-[#291D18]">
                      {item.title}
                    </h3>
                    <p className="text-[11px] text-[#5C4B45] mt-1 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => requestLivePhotoOnWhatsApp(item)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Request Live Photo
                  </button>
                </div>
              );
            }

            return (
              <div
                key={`${item.propertyId}-${item.title}`}
                onClick={() => openPhotoInLightbox(item)}
                className="group relative h-36 sm:h-52 rounded-2xl overflow-hidden border border-[#DFCBB9] shadow-xs bg-stone-200 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
                    item.objectPos || 'object-center'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-full text-[9px] font-bold text-white shadow-xs ${
                      isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                    }`}
                  >
                    {item.location}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold bg-white/95 text-[#291D18] shadow-xs">
                    {item.categoryLabel}
                  </span>
                </div>

                <span className="absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 text-[#7A121D] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>

                <div className="absolute bottom-2.5 left-3 right-11 text-white">
                  <h3 className="font-serif-display text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl relative">
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close photo preview"
              className="absolute right-3 top-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-72 sm:h-96 bg-black">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.title}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                onClick={prevPhoto}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#291D18] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextPhoto}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-[#291D18] flex items-center justify-center shadow-md hover:bg-white cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A121D]">
                  {activeLightboxItem.location} &bull; {activeLightboxItem.categoryLabel}
                </span>
                <h3 className="font-serif-display text-lg sm:text-xl font-bold text-[#291D18]">
                  {activeLightboxItem.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  const pId = activeLightboxItem.propertyId;
                  const rName = activeLightboxItem.roomName;
                  setLightboxIdx(null);
                  onBookFromGallery(pId, rName);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#7A121D] hover:bg-[#5E0B14] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>Book {activeLightboxItem.roomName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
