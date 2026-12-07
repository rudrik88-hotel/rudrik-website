import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Camera,
} from 'lucide-react';
import Reveal from './Reveal';

const GALLERY_ITEMS = [
  // TARAPITH
  {
    src: '/images/tarapith-hotel.jpg?v=3',
    title: 'Hotel Rudrik Front Facade, Glass Lift & Reception',
    location: 'Tarapith',
    propertyId: 'tarapith',
    categoryLabel: 'Exterior & Reception',
    roomName: 'Deluxe Room',
    isPortrait: true,
  },
  {
    src: '/images/tarapith-deluxe.jpg',
    title: 'Air-Conditioned Deluxe Room',
    location: 'Tarapith',
    propertyId: 'tarapith',
    categoryLabel: 'Rooms & Suites',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/tarapith-executive.jpg',
    title: 'Executive Suite with Private Work Area',
    location: 'Tarapith',
    propertyId: 'tarapith',
    categoryLabel: 'Rooms & Suites',
    roomName: 'Executive Suite',
  },
  {
    src: '/images/tarapith-family.jpg',
    title: 'Interconnected Family Suite',
    location: 'Tarapith',
    propertyId: 'tarapith',
    categoryLabel: 'Rooms & Suites',
    roomName: 'Family Suite',
  },
  {
    src: '/images/tarapith-washroom.jpg',
    title: 'Attached Modern Washrooms & Geyser',
    location: 'Tarapith',
    propertyId: 'tarapith',
    categoryLabel: 'Washrooms',
    roomName: 'Deluxe Room',
  },
  {
    src: '/images/tarapith-temple.jpg',
    title: 'On-Site Dine-In & ~550 m Walk to Maa Tara Temple',
    location: 'Tarapith',
    propertyId: 'tarapith',
    categoryLabel: 'Dining & Temple',
    roomName: 'Deluxe Room',
  },

  // PURULIA
  {
    src: '/images/purulia-camp.jpg?v=3',
    title: 'Rudrik Nature Camp Cottages & Watchtower',
    location: 'Purulia',
    propertyId: 'purulia',
    categoryLabel: 'Exterior & Reception',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-camp-2.jpg?v=3',
    title: 'Hilltop Lawn & Cottage Verandas',
    location: 'Purulia',
    propertyId: 'purulia',
    categoryLabel: 'Rooms & Cottages',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-washroom.jpg',
    title: 'Private Cottage Washrooms',
    location: 'Purulia',
    propertyId: 'purulia',
    categoryLabel: 'Washrooms',
    roomName: 'Decorated Nature Cottage',
  },
  {
    src: '/images/purulia-dining-bonfire.jpg',
    title: 'On-Site Homestyle Dining & Dusk Bonfire Area',
    location: 'Purulia',
    propertyId: 'purulia',
    categoryLabel: 'Dining & Bonfire',
    roomName: 'Family / Group Cottage',
  },
  {
    src: '/images/purulia-mayur-pahar.jpg',
    title: 'Ajodhya Hills & Mayur Pahar Surroundings',
    location: 'Purulia',
    propertyId: 'purulia',
    categoryLabel: 'Hilltop Surroundings',
    roomName: 'Family / Group Cottage',
  },
];

const PROPERTY_FILTERS = [
  { id: 'all', label: 'All Spaces' },
  { id: 'tarapith', label: 'Tarapith' },
  { id: 'purulia', label: 'Purulia' },
];

export default function MomentsGallery({
  onBookFromGallery,
  liveGalleryImages = [],
}) {
  const [propertyFilter, setPropertyFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const thumbStripRef = useRef(null);

  const combinedGallery =
    Array.isArray(liveGalleryImages) && liveGalleryImages.length > 0
      ? liveGalleryImages
      : GALLERY_ITEMS;

  const visibleItems = combinedGallery.filter(
    (item) => propertyFilter === 'all' || item.propertyId === propertyFilter
  );

  const safeIndex = Math.min(activeIndex, Math.max(0, visibleItems.length - 1));
  const currentItem = visibleItems[safeIndex] || visibleItems[0] || GALLERY_ITEMS[0];
  const isTarapith = currentItem.propertyId === 'tarapith';

  // Auto-advance every 2 seconds (pauses when lightbox is open or hovered)
  useEffect(() => {
    if (lightboxOpen || isHovered || visibleItems.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev >= visibleItems.length - 1 ? 0 : prev + 1));
    }, 2000);
    return () => clearInterval(timer);
  }, [lightboxOpen, isHovered, visibleItems.length]);

  // Keep active thumbnail centered inside the horizontal strip without scrolling the page
  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip) return;
    const activeBtn = strip.children[safeIndex];
    if (!activeBtn) return;
    const targetLeft =
      activeBtn.offsetLeft - strip.clientWidth / 2 + activeBtn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [safeIndex, propertyFilter]);

  const handleFilterChange = (filterId) => {
    setPropertyFilter(filterId);
    setActiveIndex(0);
    setLightboxOpen(false);
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? visibleItems.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setActiveIndex((prev) =>
      prev >= visibleItems.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section
      id="gallery"
      className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F2E6D8] to-[#EAD9C8] scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5 sm:mb-7">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white text-[10px] font-bold uppercase tracking-wider mb-2 shadow-xs">
                <Camera className="w-3 h-3 text-[#FDE68A]" />
                Property Tour &amp; Spaces
              </span>
              <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#291D18]">
                Visual Tour: <span className="text-[#7A121D]">Every Corner</span>
              </h2>
            </div>

            {/* Compact Colorful Property Filter */}
            <div
              className="grid grid-cols-3 sm:inline-flex p-1 rounded-full bg-white border border-[#DFCBB9] shadow-sm w-full sm:w-auto"
              role="tablist"
              aria-label="Filter gallery by property"
            >
              {PROPERTY_FILTERS.map((f) => {
                const active = propertyFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleFilterChange(f.id)}
                    className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      active
                        ? f.id === 'purulia'
                          ? 'bg-gradient-to-r from-[#1B3B2B] to-[#15803D] text-white shadow-xs'
                          : 'bg-gradient-to-r from-[#7A121D] to-[#B45309] text-white shadow-xs'
                        : 'text-[#5C4B45] hover:text-[#291D18]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Clean Uncluttered Featured Photo Stage (Fits 1 Mobile Screen!) */}
        <div
          key={`${currentItem.propertyId}-${currentItem.title}`}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className={`animate-hero-fade relative rounded-3xl overflow-hidden border-2 shadow-2xl bg-[#291D18] ${
            isTarapith ? 'border-[#7A121D]/35' : 'border-[#15803D]/35'
          }`}
        >
          <div className="relative h-[290px] sm:h-[400px] lg:h-[460px] w-full overflow-hidden">
            {currentItem.isPortrait && (
              <img
                src={currentItem.src}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-45"
              />
            )}
            <img
              src={currentItem.src}
              alt={currentItem.title}
              onClick={() => setLightboxOpen(true)}
              className={`relative z-10 w-full h-full cursor-pointer transition-transform duration-700 hover:scale-[1.03] ${
                currentItem.isPortrait
                  ? 'object-contain py-1'
                  : `object-cover ${currentItem.objectPos || 'object-center'}`
              }`}
            />
            <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/10 to-black/25 pointer-events-none" />

            {/* Top Badges */}
            <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 z-30 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold text-white shadow-md ${
                    isTarapith ? 'bg-[#7A121D]' : 'bg-[#15803D]'
                  }`}
                >
                  {currentItem.location}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-white/90 text-[#291D18] text-[10px] sm:text-xs font-bold shadow-md">
                  {currentItem.categoryLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Expand full screen photo"
                className="p-2 rounded-full bg-black/55 hover:bg-black/80 text-white border border-white/25 transition-colors cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>

            {/* Prev / Next Arrows */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous space"
              className="absolute left-2.5 sm:left-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#291D18] flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next space"
              className="absolute right-2.5 sm:right-4 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/90 hover:bg-white text-[#291D18] flex items-center justify-center shadow-lg transition-transform hover:scale-105 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Bottom Caption + Book CTA */}
            <div className="absolute bottom-3 inset-x-3 sm:bottom-5 sm:inset-x-5 z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs font-bold text-[#FDE68A]">
                  Photo {safeIndex + 1} of {visibleItems.length}
                </p>
                <h3 className="font-serif-display text-base sm:text-2xl font-bold text-white leading-snug">
                  {currentItem.title}
                </h3>
              </div>

              {onBookFromGallery && (
                <button
                  type="button"
                  onClick={() =>
                    onBookFromGallery(currentItem.propertyId, currentItem.roomName)
                  }
                  className={`btn-sheen self-start sm:self-auto inline-flex items-center gap-1.5 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-white text-xs sm:text-sm font-bold shadow-lg cursor-pointer whitespace-nowrap ${
                    isTarapith
                      ? 'bg-gradient-to-r from-[#7A121D] to-[#B45309]'
                      : 'bg-gradient-to-r from-[#1B3B2B] to-[#15803D]'
                  }`}
                >
                  <span>Book {currentItem.location}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Clean Horizontal Swipe Thumbnail Strip (Zero Mobile Grid Clutter) */}
        <div
          ref={thumbStripRef}
          className="mt-3.5 flex items-center gap-2.5 overflow-x-auto pb-2"
        >
          {visibleItems.map((item, idx) => {
            const active = idx === safeIndex;
            const itemTarapith = item.propertyId === 'tarapith';
            return (
              <button
                key={`${item.propertyId}-${item.title}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative shrink-0 w-20 h-14 sm:w-28 sm:h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                  active
                    ? itemTarapith
                      ? 'border-[#7A121D] ring-2 ring-[#7A121D]/30 scale-[1.03] shadow-md'
                      : 'border-[#15803D] ring-2 ring-[#15803D]/30 scale-[1.03] shadow-md'
                    : 'border-white/80 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className={`w-full h-full object-cover ${
                    item.objectPos || 'object-center'
                  }`}
                />
                <span
                  className={`absolute bottom-1 left-1 px-1.5 py-0.2 rounded text-[8px] font-bold text-white ${
                    itemTarapith ? 'bg-[#7A121D]/90' : 'bg-[#15803D]/90'
                  }`}
                >
                  {item.location}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close photo view"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full flex flex-col items-center">
            <div className="w-full max-h-[72vh] rounded-2xl overflow-hidden bg-black flex items-center justify-center">
              <img
                src={currentItem.src}
                alt={currentItem.title}
                className="max-h-[72vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-4 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#7A121D] text-[10px] font-bold mb-1">
                  {currentItem.location} &bull; {currentItem.categoryLabel}
                </span>
                <p className="font-serif-display text-lg sm:text-xl font-bold">
                  {currentItem.title}
                </p>
              </div>
              {onBookFromGallery && (
                <button
                  type="button"
                  onClick={() => {
                    setLightboxOpen(false);
                    onBookFromGallery(currentItem.propertyId, currentItem.roomName);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shrink-0"
                >
                  <span>Book {currentItem.location}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
}
