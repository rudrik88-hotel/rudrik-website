import { useState } from 'react';
import { X, MapPin, ArrowUpRight, CalendarCheck } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

function WhatsAppSvg({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.647 1.787 6.667L2.667 29.333l6.84-1.792A13.28 13.28 0 0016.004 29.333c7.36 0 13.333-5.973 13.333-13.333S23.364 2.667 16.004 2.667zm7.768 18.813c-.325.915-1.91 1.75-2.64 1.856-.676.098-1.533.14-2.475-.157-.57-.181-1.3-.422-2.238-.827-3.936-1.7-6.507-5.67-6.704-5.932-.197-.263-1.6-2.13-1.6-4.063 0-1.934 1.013-2.885 1.373-3.279.36-.394.787-.492 1.05-.492.262 0 .525.003.754.014.242.012.566-.092.885.675.325.787 1.11 2.708 1.208 2.905.099.197.164.427.033.689-.131.262-.197.426-.394.656-.197.23-.414.513-.59.689-.197.197-.402.41-.172.804.23.394 1.022 1.686 2.195 2.732 1.508 1.345 2.78 1.762 3.174 1.959.394.197.624.164.853-.099.23-.262.984-1.148 1.247-1.542.262-.394.525-.328.885-.197.361.131 2.296 1.083 2.69 1.28.394.197.656.295.754.459.099.164.099.951-.226 1.866z" />
    </svg>
  );
}

export default function FloatingWhatsApp({ onBookDirectClick }) {
  const [open, setOpen] = useState(false);

  const tarapithWa = `https://wa.me/${PROPERTIES.tarapith.phoneRaw}?text=${encodeURIComponent(
    'Namaste Hotel Rudrik (Tarapith), I would like to inquire about room availability and tariff.'
  )}`;
  const puruliaWa = `https://wa.me/${PROPERTIES.purulia.phoneRaw}?text=${encodeURIComponent(
    'Namaste Rudrik Nature Camp (Purulia), I would like to inquire about stay availability and tariff.'
  )}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-2.5">
      {open && (
        <div className="bg-[#FCF7F1] border border-[#DFCBB9] rounded-2xl shadow-2xl p-3 w-72 sm:w-80">
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#DFCBB9]">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center">
                <WhatsAppSvg className="w-4 h-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#291D18] leading-none">
                  Direct WhatsApp &amp; Booking
                </p>
                <p className="text-[10px] text-[#5C4B45] mt-0.5">
                  Choose a property desk
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp menu"
              className="p-1 rounded-full text-[#5C4B45] hover:text-[#291D18] hover:bg-[#F2E6D8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-2">
            <a
              href={tarapithWa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-gradient-to-r from-[#FFF6F5] to-[#F7EAE0] border border-[#7A121D]/20 hover:border-[#7A121D] transition-all group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[#7A121D] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#FDE68A]" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#291D18] truncate">
                    Hotel Rudrik &bull; Tarapith
                  </p>
                  <p className="text-[11px] font-medium text-[#7A121D]">
                    {PROPERTIES.tarapith.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#7A121D] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            <a
              href={puruliaWa}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-2.5 p-3 rounded-xl bg-gradient-to-r from-[#F2FBF5] to-[#E6F4EC] border border-[#1B3B2B]/20 hover:border-[#1B3B2B] transition-all group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[#1B3B2B] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#FDE68A]" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#291D18] truncate">
                    Rudrik Nature Camp &bull; Purulia
                  </p>
                  <p className="text-[11px] font-medium text-[#1B3B2B]">
                    {PROPERTIES.purulia.phoneDisplay}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#1B3B2B] shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>

            {onBookDirectClick && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onBookDirectClick();
                }}
                className="w-full flex items-center justify-center gap-2 p-2.5 rounded-xl bg-[#291D18] hover:bg-[#3D080E] text-[#FDE68A] text-xs font-bold transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Open Booking Form</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Dual-Pill Floating Dock: Book Stay + Official WhatsApp */}
      <div className="flex items-center gap-2">
        {onBookDirectClick && (
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onBookDirectClick();
            }}
            aria-label="Jump to Booking Form"
            className="inline-flex items-center gap-1.5 px-3.5 py-3 sm:px-4 sm:py-3.5 rounded-full bg-[#7A121D] hover:bg-[#5E0B14] text-white font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(122,18,29,0.35)] border border-[#FDE68A]/30 hover:scale-105 transition-all cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-[#FDE68A] shrink-0" />
            <span>Book Now</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Chat with Rudrik Stays on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-3 sm:px-5 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white font-bold text-xs sm:text-sm shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:scale-105 transition-all cursor-pointer"
        >
          <WhatsAppSvg className="w-5 h-5 shrink-0" />
          <span>WhatsApp</span>
        </button>
      </div>
    </div>
  );
}
