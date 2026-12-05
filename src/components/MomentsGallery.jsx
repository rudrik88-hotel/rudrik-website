import { Camera, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const GALLERY_ITEMS = [
  {
    src: '/images/hotel-rudrik-twilight.jpg',
    title: 'Hotel Rudrik Twilight Exterior',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Deluxe Room',
    span: 'col-span-2 lg:row-span-2',
  },
  {
    src: '/images/purulia-dining-bonfire.jpg',
    title: 'Hilltop Dining & Bonfire',
    location: 'Ajodhya Hill, Purulia',
    propertyId: 'purulia',
    roomName: 'Family / Group Cottage',
    span: '',
  },
  {
    src: '/images/tarapith-family.jpg',
    title: 'Interconnected Family Suite',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Family Suite',
    span: '',
  },
  {
    src: '/images/purulia-cottage.jpg',
    title: 'Cozy Cottage Interiors',
    location: 'Ajodhya Hill, Purulia',
    propertyId: 'purulia',
    roomName: 'Decorated Nature Cottage',
    span: '',
  },
  {
    src: '/images/tarapith-executive.jpg',
    title: 'Executive Suite with Work Desk',
    location: 'Tarapith',
    propertyId: 'tarapith',
    roomName: 'Executive Suite',
    span: '',
  },
];

export default function MomentsGallery({ onBookFromGallery }) {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FDF8F3]">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7EAE0] border border-[#E8D9CE] text-[11px] font-bold uppercase tracking-wider text-[#7A121D] mb-2.5">
                <Camera className="w-3.5 h-3.5" />
                Property Glimpses
              </div>
              <h2 className="font-serif-display text-2xl sm:text-3xl font-bold text-[#291D18]">
                A Closer Look at Your Stay
              </h2>
              <p className="text-xs sm:text-sm text-[#5C4B45] mt-1">
                From serene morning darshan walks in Tarapith to golden-hour breezes in Purulia
              </p>
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 auto-rows-[150px] sm:auto-rows-[190px] lg:auto-rows-[200px]">
          {GALLERY_ITEMS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 60} className={item.span}>
              <div className="group relative w-full h-full rounded-2xl overflow-hidden border border-[#E8D9CE] shadow-xs bg-stone-200">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3 sm:left-4 sm:right-4 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#FDE68A] block truncate">
                      {item.location}
                    </span>
                    <h3 className="font-serif-display text-xs sm:text-base font-bold leading-snug line-clamp-1">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookFromGallery(item.propertyId, item.roomName)}
                    aria-label={`Book ${item.title}`}
                    className="w-8 h-8 rounded-full bg-white/90 text-[#7A121D] hover:bg-white flex items-center justify-center shrink-0 transition-transform group-hover:scale-105 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
