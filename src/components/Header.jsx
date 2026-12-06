import { useState } from 'react';
import {
  Menu,
  X,
  MessageCircle,
  MapPin,
  Phone,
  Sparkles,
  BedDouble,
  Compass,
  Navigation,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';

export function RudrikLogo({ light = false }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0 min-w-0">
      <svg
        viewBox="0 0 48 36"
        className={`w-9 h-7 sm:w-10 sm:h-8 shrink-0 ${light ? 'text-white' : 'text-[#7A121D]'}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M24 4C20.5 9.5 18 14.5 18 19.5C18 22.8 20.7 25.5 24 25.5C27.3 25.5 30 22.8 30 19.5C30 14.5 27.5 9.5 24 4Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 21.5C12.5 19 8.5 14.5 7 9.5C12.5 10.5 16.5 13.5 18.5 18"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M30.5 21.5C35.5 19 39.5 14.5 41 9.5C35.5 10.5 31.5 13.5 29.5 18"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 29C10 25.5 16.5 24.5 24 28C31.5 24.5 38 25.5 44 29"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col min-w-0">
        <span
          className={`font-serif-display font-bold text-lg sm:text-xl tracking-tight leading-none truncate ${
            light ? 'text-white' : 'text-[#7A121D]'
          }`}
        >
          Rudrik Stays
        </span>
        <span
          className={`font-serif-display italic text-[10px] sm:text-[11px] mt-0.5 truncate ${
            light ? 'text-white/85' : 'text-[#5C4B45]'
          }`}
        >
          Two Destinations, One Warm Welcome
        </span>
      </div>
    </div>
  );
}

export default function Header({
  activePage = 'home',
  onNavigatePage,
  onNavigateSection,
  onBookDirectClick,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const desktopNavItems = [
    { label: 'Home', type: 'page', target: 'home' },
    { label: 'Tarapith', type: 'page', target: 'tarapith' },
    { label: 'Purulia', type: 'page', target: 'purulia' },
    { label: 'Rooms', type: 'section', target: 'rooms' },
    { label: 'Experiences', type: 'section', target: 'experiences' },
    { label: 'Locations', type: 'section', target: 'locations' },
  ];

  const handleItemClick = (type, target) => {
    setMobileOpen(false);
    if (type === 'page') {
      onNavigatePage(target);
    } else {
      onNavigateSection(target);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDFB]/95 backdrop-blur-xl shadow-[0_8px_30px_-12px_rgba(41,29,24,0.14)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleItemClick('page', 'home')}
          className="text-left focus:outline-none cursor-pointer group"
        >
          <RudrikLogo />
        </button>

        {/* Sleek Editorial Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 xl:gap-2"
          aria-label="Primary Navigation"
        >
          {desktopNavItems.map((item) => {
            const isActive = item.type === 'page' && activePage === item.target;
            const isTarapith = item.target === 'tarapith';
            const isPurulia = item.target === 'purulia';

            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item.type, item.target)}
                className={`relative px-3.5 py-2 rounded-xl text-[13px] font-bold tracking-wide transition-all duration-200 inline-flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? isPurulia
                      ? 'bg-[#ECFDF5] text-[#15803D]'
                      : 'bg-[#FFF5F5] text-[#7A121D]'
                    : 'text-[#291D18]/85 hover:text-[#7A121D] hover:bg-[#F7EAE0]/60'
                }`}
              >
                {(isTarapith || isPurulia) && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isTarapith ? 'bg-[#7A121D]' : 'bg-[#15803D]'
                    }`}
                  />
                )}
                <span>{item.label}</span>
                {isActive && (
                  <span
                    className={`absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full ${
                      isPurulia ? 'bg-[#15803D]' : 'bg-[#7A121D]'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <a
            href={
              activePage === 'purulia'
                ? PROPERTIES.purulia.telHref
                : PROPERTIES.tarapith.telHref
            }
            aria-label="Call Rudrik Stays Desk"
            className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-[#DFCBB9] bg-[#FCF7F1] hover:bg-[#F2E6D8] text-xs font-bold text-[#291D18] transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#7A121D]" />
            <span>
              {activePage === 'purulia'
                ? PROPERTIES.purulia.phoneDisplay
                : PROPERTIES.tarapith.phoneDisplay}
            </span>
          </a>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookDirectClick();
            }}
            className="btn-sheen hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-[#7A121D] via-[#991B1B] to-[#B45309] hover:from-[#5E0B14] hover:to-[#92400E] text-white text-xs sm:text-sm font-bold transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#FDE68A]" />
            <span>Book Direct</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-xl border border-[#DFCBB9] bg-[#FCF7F1] text-[#7A121D] hover:bg-[#F2E6D8] transition-colors shadow-2xs cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {/* Delicate Luxury Crimson-Gold-Forest Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#7A121D] via-[#D97706] to-[#15803D] opacity-75" />

      {/* Redesigned Boutique Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DFCBB9] bg-[#F2E6D8] px-4 py-5 space-y-4 shadow-2xl rounded-b-3xl">
          {/* Destination Quick Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleItemClick('page', 'tarapith')}
              className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                activePage === 'tarapith'
                  ? 'bg-[#7A121D] text-white border-[#7A121D] shadow-md'
                  : 'bg-gradient-to-br from-[#FFF6F5] to-[#F7EAE0] text-[#291D18] border-[#7A121D]/20'
              }`}
            >
              <MapPin
                className={`w-4 h-4 mb-1 ${
                  activePage === 'tarapith' ? 'text-[#FDE68A]' : 'text-[#7A121D]'
                }`}
              />
              <p className="font-serif-display text-sm font-bold leading-tight">
                Tarapith
              </p>
              <p
                className={`text-[10px] mt-0.5 ${
                  activePage === 'tarapith' ? 'text-white/80' : 'text-[#5C4B45]'
                }`}
              >
                Hotel Rudrik
              </p>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('page', 'purulia')}
              className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                activePage === 'purulia'
                  ? 'bg-[#1B3B2B] text-white border-[#1B3B2B] shadow-md'
                  : 'bg-gradient-to-br from-[#F2FBF5] to-[#E6F4EC] text-[#291D18] border-[#1B3B2B]/20'
              }`}
            >
              <MapPin
                className={`w-4 h-4 mb-1 ${
                  activePage === 'purulia' ? 'text-[#FDE68A]' : 'text-[#1B3B2B]'
                }`}
              />
              <p className="font-serif-display text-sm font-bold leading-tight">
                Purulia
              </p>
              <p
                className={`text-[10px] mt-0.5 ${
                  activePage === 'purulia' ? 'text-white/80' : 'text-[#5C4B45]'
                }`}
              >
                Nature Camp
              </p>
            </button>
          </div>

          {/* Section Links Grid */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleItemClick('page', 'home')}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                activePage === 'home'
                  ? 'bg-[#7A121D] text-white border-[#7A121D]'
                  : 'bg-white text-[#291D18] border-[#E8D9CE]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('section', 'rooms')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E8D9CE] bg-white text-xs font-semibold text-[#291D18] cursor-pointer"
            >
              <BedDouble className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
              <span>Rooms &amp; Stays</span>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('section', 'experiences')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E8D9CE] bg-white text-xs font-semibold text-[#291D18] cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
              <span>Experiences</span>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('section', 'locations')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[#E8D9CE] bg-white text-xs font-semibold text-[#291D18] cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-[#7A121D] shrink-0" />
              <span>Locations</span>
            </button>
          </div>

          {/* Direct Booking CTA */}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookDirectClick();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#7A121D] to-[#991B1B] text-white text-sm font-bold shadow-md cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#FDE68A]" />
            <span>Book Direct on WhatsApp</span>
          </button>
        </div>
      )}
    </header>
  );
}
