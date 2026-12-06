import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Phone,
  ArrowRight,
  ChevronDown,
  MapPin,
  BedDouble,
  Compass,
  Navigation,
} from 'lucide-react';
import { PROPERTIES } from '../data/properties';

export function RudrikLogo({ light = true }) {
  return (
    <div className="flex items-center gap-2.5 shrink-0 min-w-0">
      <svg
        viewBox="0 0 48 36"
        className={`w-9 h-7 sm:w-10 sm:h-8 shrink-0 ${
          light ? 'text-[#E5BD76]' : 'text-[#560B14]'
        }`}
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
            light ? 'text-white' : 'text-[#560B14]'
          }`}
        >
          Rudrik Stays
        </span>
        <span
          className={`font-serif-display italic text-[10px] sm:text-[11px] mt-0.5 truncate ${
            light ? 'text-[#E5BD76]' : 'text-[#644A4D]'
          }`}
        >
          Stay. Explore. Rejuvenate.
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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: 'Home', type: 'page', target: 'home' },
    { label: 'Tarapith', type: 'page', target: 'tarapith', chevron: true },
    { label: 'Purulia', type: 'page', target: 'purulia', chevron: true },
    { label: 'Rooms', type: 'section', target: 'rooms' },
    { label: 'Experiences', type: 'section', target: 'experiences' },
    { label: 'About', type: 'section', target: 'why-choose' },
    { label: 'Contact', type: 'section', target: 'locations' },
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
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled || activePage !== 'home'
          ? 'bg-[#3D080E]/95 backdrop-blur-lg border-b border-[#E5BD76]/25 shadow-lg'
          : 'bg-gradient-to-b from-[#2B0509]/85 via-[#3D080E]/55 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleItemClick('page', 'home')}
          className="text-left focus:outline-none cursor-pointer"
        >
          <RudrikLogo light />
        </button>

        {/* Center Nav matching exact uploaded mockup */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary Navigation"
        >
          {navItems.map((item) => {
            const isActive = item.type === 'page' && activePage === item.target;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleItemClick(item.type, item.target)}
                className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FDF9F5] text-[#3D080E] font-semibold shadow-sm'
                    : 'text-white/90 hover:text-[#E5BD76] hover:bg-white/10'
                }`}
              >
                <span>{item.label}</span>
                {item.chevron && <ChevronDown className="w-3.5 h-3.5 opacity-75" />}
              </button>
            );
          })}
        </nav>

        {/* Right Phone Pill + Champagne Gold Book Direct CTA */}
        <div className="flex items-center gap-2.5">
          <a
            href={
              activePage === 'purulia'
                ? PROPERTIES.purulia.telHref
                : PROPERTIES.tarapith.telHref
            }
            className="hidden xl:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/25 bg-black/25 hover:bg-black/40 text-xs font-medium text-white transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#E5BD76]" />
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
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#E5BD76] hover:bg-[#d6aa5c] text-[#2B0509] text-xs sm:text-sm font-bold transition-all shadow-sm cursor-pointer"
          >
            <span>Book Direct</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-full border border-white/20 bg-black/30 text-[#E5BD76] hover:bg-black/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/15 bg-[#3D080E] px-4 py-5 space-y-4 shadow-2xl rounded-b-3xl">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => handleItemClick('page', 'tarapith')}
              className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                activePage === 'tarapith'
                  ? 'bg-[#E5BD76] text-[#2B0509] border-[#E5BD76]'
                  : 'bg-white/10 text-white border-white/15'
              }`}
            >
              <MapPin className="w-4 h-4 mb-1" />
              <p className="font-serif-display text-sm font-bold">Tarapith</p>
              <p className="text-[10px] opacity-80">Hotel Rudrik</p>
            </button>

            <button
              type="button"
              onClick={() => handleItemClick('page', 'purulia')}
              className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                activePage === 'purulia'
                  ? 'bg-[#E5BD76] text-[#2B0509] border-[#E5BD76]'
                  : 'bg-white/10 text-white border-white/15'
              }`}
            >
              <MapPin className="w-4 h-4 mb-1" />
              <p className="font-serif-display text-sm font-bold">Purulia</p>
              <p className="text-[10px] opacity-80">Nature Camp</p>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handleItemClick('page', 'home')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold cursor-pointer"
            >
              <span>Home</span>
            </button>
            <button
              type="button"
              onClick={() => handleItemClick('section', 'rooms')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold cursor-pointer"
            >
              <BedDouble className="w-3.5 h-3.5 text-[#E5BD76]" />
              <span>Rooms</span>
            </button>
            <button
              type="button"
              onClick={() => handleItemClick('section', 'experiences')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#E5BD76]" />
              <span>Experiences</span>
            </button>
            <button
              type="button"
              onClick={() => handleItemClick('section', 'locations')}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/10 text-white text-xs font-semibold cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5 text-[#E5BD76]" />
              <span>Contact &amp; Maps</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookDirectClick();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#E5BD76] text-[#2B0509] text-sm font-bold shadow-md cursor-pointer"
          >
            <span>Book Direct</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
