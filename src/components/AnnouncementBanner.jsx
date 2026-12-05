import { useState } from 'react';
import { Megaphone, X } from 'lucide-react';

export default function AnnouncementBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-[#6E0F18] text-white text-xs sm:text-[13px] py-2 px-4 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 pr-8 text-center">
        <Megaphone className="w-3.5 h-3.5 text-[#FDE68A] shrink-0 hidden sm:inline" />
        <p className="leading-snug">
          <span className="font-semibold">Direct Booking Advantage:</span>{' '}
          Zero OTA fees &amp; instant WhatsApp confirmation for Tarapith &amp; Purulia stays.
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
