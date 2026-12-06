import { MessageCircle, CalendarCheck } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

export default function MobileStickyBar({ onBookDirectClick }) {
  const tarapithWa = `https://wa.me/${PROPERTIES.tarapith.phoneRaw}?text=${encodeURIComponent(
    'Namaste Hotel Rudrik (Tarapith), I would like to inquire about room availability.'
  )}`;
  const puruliaWa = `https://wa.me/${PROPERTIES.purulia.phoneRaw}?text=${encodeURIComponent(
    'Namaste Rudrik Nature Camp (Purulia), I would like to inquire about stay availability.'
  )}`;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F2E6D8]/95 backdrop-blur-md border-t border-[#DFCBB9] px-2.5 py-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
      <div className="grid grid-cols-3 gap-1.5 max-w-md mx-auto">
        <a
          href={tarapithWa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1 min-h-[42px] px-2 py-2 rounded-xl bg-[#7A121D] text-white text-[11px] font-bold active:bg-[#5E0B14] transition-colors shadow-2xs"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
          <span className="truncate">WA Tarapith</span>
        </a>

        <a
          href={puruliaWa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1 min-h-[42px] px-2 py-2 rounded-xl bg-[#1B3B2B] text-white text-[11px] font-bold active:bg-[#132a1e] transition-colors shadow-2xs"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#FDE68A] shrink-0" />
          <span className="truncate">WA Purulia</span>
        </a>

        <button
          type="button"
          onClick={onBookDirectClick}
          className="inline-flex items-center justify-center gap-1 min-h-[42px] px-2 py-2 rounded-xl border border-[#7A121D]/30 bg-white text-[#7A121D] text-[11px] font-bold active:bg-[#F7EAE0] transition-colors cursor-pointer"
        >
          <CalendarCheck className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Book Form</span>
        </button>
      </div>
    </div>
  );
}
