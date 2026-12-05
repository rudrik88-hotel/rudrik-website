import { useState } from 'react';
import { Camera, ArrowRight, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import Reveal from './Reveal';

const GALLERY_ITEMS = [
  {
    src: '/images/hotel-rudrik-twilight.jpg',
    title: 'Hotel Rudrik Twilight Exterior',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/tarapith-hotel.jpg',
    title: 'Morning Courtyard & Entrance',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/tarapith-deluxe.jpg',
    title: 'Air-Conditioned Deluxe Room',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/tarapith-executive.jpg',
    title: 'Executive Suite & Work Desk',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Executive Suite',
  },
  {
    src: '/images/tarapith-family.jpg',
    title: 'Interconnected Family Suite',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Family Suite',
  },
  {
    src: '/images/tarapith-temple.jpg',
    title: 'Maa Tara Temple (~550 m Walk)',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/purulia-camp.jpg',
    title: 'Hilltop Nature Cottages',
    location: 'Purulia',
    propertyId: 'purulia',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-cottage.jpg',
    title: 'Decorated Nature Cottage Interior',
    location: 'Purulia',
    propertyId: 'purulia',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-dining-bonfire.jpg',
    title: 'Dusk Hilltop Dining & Bonfire',
    location: 'Purulia',
    propertyId: 'purulia',
    roomName: 'Family / Group Cottage',
  },
  {
    src: '/images/purulia-mayur-pahar.jpg',
    title: 'Mayur Pahar & Ajodhya Hills',
    location: 'Purulia',
    propertyId: 'purulia',
    roomName: 'Family / Group Cottage',
  },
];

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Photos (10)' },
  { id: 'tarapith', label: 'Tarapith (6)' },
  { id: 'purulia', label: 'Purulia (4)' },
];

export default function MomentsGallery({ onBookFromGallery }) {
  const [filter, setFilter] = useState('all');
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.propertyId === filter);

  const activeLightboxItem =
    lightboxIdx !== null ? visibleItems[lightboxIdx] : null;

  const prevPhoto = () => {
    setLightboxIdx((prev) => (prev === 0 ? visibleItems.length - 1 : prev - 1));
  };

  const nextPhoto = () => {
    setLightboxIdx((prev) => (prev === visibleItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="gallery"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FDF8F3] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7EAE0] border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2.5">
                <Camera className="w-3.5 h-3.5" />
                Complete Photo Gallery
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
                Every Corner of <span className="text-[#7A121D]">Rudrik Stays</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
                Tap any photo to inspect full screen or book that stay directly
              </p>
            </div>

            <div
              className="inline-flex p-1 rounded-full bg-white border border-[#E8D9CE] shadow-2xs self-start md:self-auto"
              role="tablist"
              aria-label="Filter gallery photos"
            >
              {GALLERY_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => {
                    setFilter(f.id);
                    setLightboxIdx(null);
                  }}
                  className={`px-3.5 sm:px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    filter === f.id
                      ? 'bg-[#7A121D] text-white shadow-xs'
                      : 'text-[#5C4B45] hover:text-[#291D18]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {visibleItems.map((item, idx) => {
            const isTarapith = item.propertyId === 'tarapith';
            return (
              <div
                key={item.title}
                onClick={() => setLightboxIdx(idx)}
                className="group relative h-40 sm:h-48 rounded-2xl overflow-hidden border border-[#E8D9CE] shadow-xs bg-stone-200 cursor-pointer"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                <span
                  className={`absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full text-[9px] font-bold text-white shadow-xs ${
                    isTarapith ? 'bg-[#7A121D]' : 'bg-[#1B3B2B]'
                  }`}
                >
                  {item.location}
                </span>

                <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/45 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>

                <div className="absolute bottom-2.5 left-3 right-3 text-white">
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

            <div className="relative h-64 sm:h-96 bg-black">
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
                  {activeLightboxItem.location}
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
