import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

export default function FloatingWhatsApp() {
  const [open, setOpen] = useState(true);

  const tarapithWa = `https://wa.me/${PROPERTIES.tarapith.phoneRaw}?text=${encodeURIComponent(
    'Namaste Hotel Rudrik (Tarapith), I would like to inquire about room availability and tariff.'
  )}`;
  const puruliaWa = `https://wa.me/${PROPERTIES.purulia.phoneRaw}?text=${encodeURIComponent(
    'Namaste Rudrik Nature Camp (Purulia), I would like to inquire about cottage/room availability and tariff.'
  )}`;

  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2">
      {open && (
        <div className="bg-[#FCF7F1] border border-[#DFCBB9] rounded-2xl shadow-2xl p-2.5 flex flex-col gap-2 w-60">
          <div className="flex items-center justify-between px-1.5 pb-1 border-b border-[#DFCBB9]/70">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#5C4B45]">
              Direct WhatsApp Desk
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Minimize WhatsApp widget"
              className="p-0.5 rounded-full text-[#5C4B45] hover:text-[#291D18] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <a
            href={tarapithWa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#7A121D] hover:bg-[#5E0B14] text-white transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4 text-[#FDE68A] shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold leading-none">WhatsApp Tarapith</p>
              <p className="text-[10px] text-white/80 mt-0.5">
                {PROPERTIES.tarapith.phoneDisplay}
              </p>
            </div>
          </a>

          <a
            href={puruliaWa}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#1B3B2B] hover:bg-[#132a1e] text-white transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4 text-[#FDE68A] shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-bold leading-none">WhatsApp Purulia</p>
              <p className="text-[10px] text-white/80 mt-0.5">
                {PROPERTIES.purulia.phoneDisplay}
              </p>
            </div>
          </a>
        </div>
      )}

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#15803D] hover:bg-[#166534] text-white text-sm font-bold shadow-2xl border border-white/20 hover:scale-105 transition-all cursor-pointer"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Tarapith / Purulia</span>
        </button>
      )}
    </div>
  );
}
