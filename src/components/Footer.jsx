import {
  Phone,
  ArrowRight,
  Facebook,
  Instagram,
  Youtube,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import { RudrikLogo } from './Header';

export default function Footer({
  onChatWhatsAppClick,
  onNavigatePage,
  onNavigateSection,
}) {
  return (
    <footer>
      {/* Pre-Footer Atmospheric Banner matching uploaded design */}
      <div className="relative bg-gradient-to-r from-[#560B14] via-[#68101A] to-[#3D080E] text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden border-t border-[#E5BD76]/20">
        {/* Subtle Temple & Hills Silhouette */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none bg-cover bg-center"
          style={{ backgroundImage: "url('/images/tarapith-temple.jpg')" }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h2 className="font-serif-display text-2xl sm:text-4xl font-bold text-[#E5BD76]">
              Plan Your Perfect Stay Today
            </h2>
            <p className="text-xs sm:text-sm text-white/90 mt-1.5">
              Experience the divine and the natural beauty of Bengal with Rudrik Stays.
            </p>
          </div>

          <button
            type="button"
            onClick={onChatWhatsAppClick}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E5BD76] hover:bg-[#d6aa5c] text-[#2B0509] text-xs sm:text-sm font-bold transition-colors shadow-lg cursor-pointer shrink-0"
          >
            <span>Book Direct Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Deep Burgundy Footer */}
      <div className="bg-[#2B0509] text-white/85 py-10 pb-24 md:pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">
            <RudrikLogo light />

            <nav className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium">
              <button
                type="button"
                onClick={() => onNavigatePage && onNavigatePage('home')}
                className="hover:text-[#E5BD76] transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage && onNavigatePage('tarapith')}
                className="hover:text-[#E5BD76] transition-colors cursor-pointer"
              >
                Tarapith
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage && onNavigatePage('purulia')}
                className="hover:text-[#E5BD76] transition-colors cursor-pointer"
              >
                Purulia
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection && onNavigateSection('rooms')}
                className="hover:text-[#E5BD76] transition-colors cursor-pointer"
              >
                Rooms
              </button>
              <button
                type="button"
                onClick={() => onNavigateSection && onNavigateSection('locations')}
                className="hover:text-[#E5BD76] transition-colors cursor-pointer"
              >
                Locations
              </button>
            </nav>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={PROPERTIES.tarapith.telHref}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#E5BD76] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#E5BD76]" />
                <span>{PROPERTIES.tarapith.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-2">
                <a
                  href="#properties"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E5BD76] hover:text-[#2B0509] text-white flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="#properties"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E5BD76] hover:text-[#2B0509] text-white flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#properties"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E5BD76] hover:text-[#2B0509] text-white flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/60">
            <p>&copy; {new Date().getFullYear()} Rudrik Stays. All rights reserved.</p>
            <p>
              Tarapith: {PROPERTIES.tarapith.phoneDisplay} &nbsp;|&nbsp; Purulia:{' '}
              {PROPERTIES.purulia.phoneDisplay}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
