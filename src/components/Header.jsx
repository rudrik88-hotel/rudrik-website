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
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#3D070D] via-[#5E0B14] to-[#291D18] backdrop-blur-xl border-b border-[#FDE68A]/35 shadow-[0_10px_30px_-10px_rgba(41,29,24,0.45)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[74px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleItemClick('page', 'home')}
          className="text-left focus:outline-none cursor-pointer group"
        >
          <RudrikLogo light />
        </button>

        {/* Luxury Gold-Trimmed Glass Pill Navigation Rail */}
        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/10 backdrop-blur-md border border-[#FDE68A]/25 shadow-inner"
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
                className={`px-4 py-1.5 rounded-full text-[13px] font-bold tracking-wide transition-all duration-200 inline-flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? isPurulia
                      ? 'bg-gradient-to-r from-[#86EFAC] to-[#10B981] text-[#052E16] shadow-md'
                      : 'bg-gradient-to-r from-[#FDE68A] to-[#F59E0B] text-[#3D070D] shadow-md'
                    : 'text-white/90 hover:text-[#FDE68A] hover:bg-white/10'
                }`}
              >
                {(isTarapith || isPurulia) && !isActive && (
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isTarapith ? 'bg-[#FDE68A]' : 'bg-[#86EFAC]'
                    }`}
                  />
                )}
                <span>{item.label}</span>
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
            className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-[#FDE68A]/35 bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#FDE68A]" />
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
            className="btn-sheen hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#FDE68A] via-[#FBBF24] to-[#F59E0B] hover:from-[#FEF3C7] hover:to-[#D97706] text-[#3D070D] text-xs sm:text-sm font-extrabold transition-all shadow-[0_6px_20px_-4px_rgba(251,191,36,0.45)] hover:shadow-lg cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#7A121D]" />
            <span>Book Direct</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2.5 rounded-full border border-[#FDE68A]/40 bg-white/10 text-[#FDE68A] hover:bg-white/20 transition-colors shadow-sm cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {/* Subtle Shimmer Gold Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#7A121D] via-[#FDE68A] to-[#15803D] opacity-85" />

      {/* Redesigned Luxury Boutique Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b-2 border-[#C59B27]/45 bg-gradient-to-b from-[#FFFDFB] via-[#FFF7EE] to-[#F5E6D6] px-4 py-4 space-y-3.5 shadow-2xl rounded-b-3xl">
          {/* Destination Visual Photo Cards */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleItemClick('page', 'tarapith')}
              className={`group relative overflow-hidden text-left rounded-2xl border-2 transition-all cursor-pointer ${
                activePage === 'tarapith'
                  ? 'border-[#7A121D] shadow-lg ring-2 ring-[#7A121D]/20'
                  : 'border-[#DFCBB9] hover:border-[#7A121D]/60 shadow-sm'
              }`}
            >
              <div className="relative h-20 w-full overflow-hidden bg-[#EFE9E1]">
                <img
                  src="/images/tarapith-hotel.jpg?v=3"
                  alt="Hotel Rudrik, Tarapith"
                  className="w-full h-full object-cover object-[50%_62%] group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#7A121D] text-white text-[9px] font-bold shadow-xs">
                  4.4★ &bull; 9 Rooms
                </span>
                <div className="absolute bottom-1.5 left-2 right-2 text-white">
                  <p className="font-serif-display text-sm font-bold leading-tight truncate">
                    Tarapith
                  </p>
                  <p className="text-[10px] text-[#FDE68A] font-medium truncate">
                    Hotel Rudrik
                  </p>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('page', 'purulia')}
              className={`group relative overflow-hidden text-left rounded-2xl border-2 transition-all cursor-pointer ${
                activePage === 'purulia'
                  ? 'border-[#15803D] shadow-lg ring-2 ring-[#15803D]/20'
                  : 'border-[#DFCBB9] hover:border-[#15803D]/60 shadow-sm'
              }`}
            >
              <div className="relative h-20 w-full overflow-hidden bg-stone-200">
                <img
                  src="/images/purulia-camp.jpg?v=3"
                  alt="Rudrik Nature Camp, Purulia"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-full bg-[#15803D] text-white text-[9px] font-bold shadow-xs">
                  4.6★ &bull; Cottages
                </span>
                <div className="absolute bottom-1.5 left-2 right-2 text-white">
                  <p className="font-serif-display text-sm font-bold leading-tight truncate">
                    Purulia
                  </p>
                  <p className="text-[10px] text-[#BBF7D0] font-medium truncate">
                    Nature Camp
                  </p>
                </div>
              </div>
            </button>
          </div>

          {/* Colorful Section Links Grid */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleItemClick('page', 'home')}
              className={`flex items-center gap-2.5 p-2.5 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                activePage === 'home'
                  ? 'bg-gradient-to-r from-[#7A121D] to-[#991B1B] text-white border-[#7A121D] shadow-md'
                  : 'bg-white text-[#291D18] border-[#DFCBB9] hover:bg-[#FFF5F5]'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                  activePage === 'home'
                    ? 'bg-white/20 text-[#FDE68A]'
                    : 'bg-gradient-to-br from-[#7A121D] to-[#B45309] text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span>Home</span>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('section', 'rooms')}
              className="flex items-center gap-2.5 p-2.5 rounded-2xl border border-[#DFCBB9] bg-white hover:bg-[#FFFBEB] text-xs font-bold text-[#291D18] transition-all cursor-pointer"
            >
              <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-white flex items-center justify-center shrink-0">
                <BedDouble className="w-3.5 h-3.5" />
              </span>
              <span>Rooms &amp; Stays</span>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('section', 'experiences')}
              className="flex items-center gap-2.5 p-2.5 rounded-2xl border border-[#DFCBB9] bg-white hover:bg-[#ECFDF5] text-xs font-bold text-[#291D18] transition-all cursor-pointer"
            >
              <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#10B981] to-[#15803D] text-white flex items-center justify-center shrink-0">
                <Compass className="w-3.5 h-3.5" />
              </span>
              <span>Experiences</span>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('section', 'locations')}
              className="flex items-center gap-2.5 p-2.5 rounded-2xl border border-[#DFCBB9] bg-white hover:bg-[#FFF5F5] text-xs font-bold text-[#291D18] transition-all cursor-pointer"
            >
              <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#FB7185] to-[#E11D48] text-white flex items-center justify-center shrink-0">
                <Navigation className="w-3.5 h-3.5" />
              </span>
              <span>Locations</span>
            </button>
          </div>

          {/* Direct Booking & Call Row */}
          <div className="flex items-center gap-2 pt-0.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookDirectClick();
              }}
              className="btn-sheen flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-[#15803D] to-[#25D366] text-white text-xs font-bold shadow-lg cursor-pointer"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book Direct on WhatsApp</span>
            </button>

            <a
              href={
                activePage === 'purulia'
                  ? PROPERTIES.purulia.telHref
                  : PROPERTIES.tarapith.telHref
              }
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 rounded-2xl border border-[#DFCBB9] bg-white text-[#7A121D] text-xs font-bold shadow-xs"
            >
              <Phone className="w-4 h-4" />
              <span>Call</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
