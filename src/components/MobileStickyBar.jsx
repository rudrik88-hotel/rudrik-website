import { Phone, MessageCircle } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

export default function MobileStickyBar({ selectedPropertyId, onBookDirectClick }) {
  const currentProperty = PROPERTIES[selectedPropertyId] || PROPERTIES.tarapith;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FDF8F3]/95 backdrop-blur-md border-t border-[#E8D9CE] px-3 py-2.5 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <div className="flex items-center gap-2.5 max-w-md mx-auto">
        <a
          href={currentProperty.telHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl border border-[#7A121D]/30 bg-white text-[#7A121D] text-xs font-bold active:bg-[#F6ECE2] transition-colors"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span className="truncate">Call {currentProperty.location}</span>
        </a>

        <button
          type="button"
          onClick={onBookDirectClick}
          className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 py-2 rounded-xl bg-[#7A121D] text-white text-xs font-bold active:bg-[#5E0B14] transition-colors shadow-xs cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>Book on WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
